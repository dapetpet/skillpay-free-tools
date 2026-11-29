"""Generate a role-based onboarding schedule from local CSV input."""
import argparse
import csv
from collections import Counter, defaultdict
from datetime import date, timedelta
from html import escape
import io
from pathlib import Path
import re
import sys

sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import check, commit, js, plain, sig, table, take
from xlsx_core import build_book, num_cell, text_cell

PEOPLE = ("person_id", "role", "start_date")
RULES = ("task_id", "scope", "title", "owner_role", "offset_days")
PROGRESS = ("person_id", "task_id", "assignment_sha256", "completed_on", "note")
FIELDS = {"people.csv": PEOPLE, "template.csv": RULES, "progress.csv": PROGRESS}
STATES = ("逾期未办", "今日到期", "待办理", "按期完成", "逾期完成")
CAP = 10000


def identifier(value):
    check(re.fullmatch(r"[A-Za-z0-9][A-Za-z0-9_.-]{0,39}", value), "编号需为1至40位字母、数字、点、下划线或连字符")


def day(value):
    parsed = date.fromisoformat(value)
    check(parsed.isoformat() == value and 1900 <= parsed.year <= 2200, "日期请填 1900–2200 年范围内的 YYYY-MM-DD")
    return parsed


def load_inputs(case):
    limits = {"people.csv": 1000, "template.csv": 300, "progress.csv": CAP}
    blobs = {name: take(case / name, ".csv", 3000000) for name in FIELDS}
    rows = {name: table(blobs[name], fields, limits[name], name=="progress.csv") for name, fields in FIELDS.items()}
    return blobs, rows


def plan(people, rules):
    by_scope = defaultdict(list)
    keys = set()
    for line, rule in rules:
        identifier(rule["task_id"])
        for col in ("scope", "title", "owner_role"):
            check(plain(rule[col], 90), f"第 {line} 行岗位模板缺少或含无效字段 {col}")
        offset = rule["offset_days"]
        check(re.fullmatch(r"-?(0|[1-9][0-9]?)", offset) and -30 <= int(offset) <= 90, "模板相对天数需为 -30 至 90 的整数")
        key = (rule["scope"], rule["task_id"])
        check(key not in keys, "同一适用范围的事项编号重复")
        keys.add(key)
        by_scope[rule["scope"]].append((line, rule))
    persons = {}
    tasks = {}
    for line, person in people:
        pid, role = person["person_id"], person["role"]
        identifier(pid)
        check(pid not in persons and plain(role, 90) and role != "ALL", "人员代号重复或岗位为空或使用了保留值 ALL")
        start = day(person["start_date"])
        persons[pid] = dict(person, role_specific=bool(by_scope[role]), row=line)
        assigned = by_scope["ALL"] + by_scope[role]
        check(len(tasks)+len(assigned) <= CAP, "展开事项超过10000项，按组织单元分批")
        for source, rule in assigned:
            key = (pid, rule["task_id"])
            check(key not in tasks, "通用与岗位规则的事项编号冲突，请改成唯一编号")
            due = start + timedelta(days=int(rule["offset_days"]))
            fingerprint = sig(js(["onboard/1", pid, role, start.isoformat(), [rule[k] for k in RULES]]))
            tasks[key] = dict(rule, role=role, start=str(start), due=due, fingerprint=fingerprint, person_row=line, rule_row=source)
    return persons, tasks


def progress_map(rows, on):
    result = {}
    for line, row in rows:
        for col in ("person_id","task_id"):
            identifier(row[col])
        key = (row["person_id"], row["task_id"])
        check(key not in result and re.fullmatch(r"[0-9a-f]{64}", row["assignment_sha256"]), "回填表记录重复或事项指纹无效")
        if row["completed_on"]:
            check(day(row["completed_on"]) <= on, "完成日期晚于观察日，请更正或调整观察日")
        note = row["note"]
        check(not note or plain(note, 180) and not note.startswith(("=", "+", "-", "@")), "备注过长、含控制符或以公式符号开头")
        result[key] = dict(row, row=line)
    return result


def state(due, finished, on):
    if finished:
        return "按期完成" if day(finished) <= due else "逾期完成"
    if due < on:
        return "逾期未办"
    return "今日到期" if due == on else "待办理"


def textrow(*values):
    return [text_cell(v) for v in values]


def html_report(on, counts, persons, history, cards):
    rows = "".join("<tr>" + "".join("<td>"+escape(str(v))+"</td>" for v in vals)+"</tr>" for vals in cards[:80])
    return ("""<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>到岗交接</title><style>
body{font:16px/1.6 system-ui;max-width:920px;margin:28px auto;padding:0 18px;color:#35291f}h1{color:#743f25}section{background:#f3e7db;padding:15px}table{width:100%;border-collapse:collapse}th,td{text-align:left;border-bottom:1px solid #d5c9bb;padding:7px}
</style><h1>到岗事项交接</h1>""" + f"<section>观察日 {on}　·　{len(persons)} 人　·　{sum(counts.values())} 项<br>逾期未办 {counts['逾期未办']}　｜　今日到期 {counts['今日到期']}　｜　已完成 {counts['按期完成']+counts['逾期完成']}</section>"
        + "<h2>经办人待办</h2><table><tr><th>状态</th><th>到期日</th><th>责任角色</th><th>人员代号</th><th>事项</th></tr>"+rows+"</table>"
        + f"<p>显示最早到期的前80项未结事项。完整人员、事项和 {len(history)} 条待核历史见工作簿。</p></html>").encode("utf8")


def generate(case, out, on):
    case = case.resolve()
    check(case.is_dir() and not out.resolve().is_relative_to(case), "输出目录需在输入文件夹外")
    blobs, rows = load_inputs(case)
    persons, tasks = plan(rows["people.csv"], rows["template.csv"])
    prev = progress_map(rows["progress.csv"], on)
    counts = Counter()
    people_counts = defaultdict(Counter)
    owners = defaultdict(Counter)
    history = []
    history_sheet = [textrow("人员代号","事项编号","待核原因","原指纹","原完成日期","原备注","回填源行")]
    for key, previous in sorted(prev.items()):
        if key not in tasks or previous["assignment_sha256"] != tasks[key]["fingerprint"]:
            reason = "事项已移出" if key not in tasks else "排期或模板变更"
            history_sheet.append(textrow(*key,reason,previous["assignment_sha256"],previous["completed_on"],previous["note"],previous["row"]))
            history.append({"person_id":key[0],"task_id":key[1],"reason":reason})
    detail = [textrow("人员代号","岗位","到岗日","事项编号","事项","责任角色","到期日","状态","完成日期","备注","人员源行","模板源行","事项指纹")]
    cards = []
    stream = io.StringIO(newline="")
    writer = csv.writer(stream)
    writer.writerow(PROGRESS)
    for key, assignment in sorted(tasks.items()):
        prior = prev.get(key, {})
        same = prior.get("assignment_sha256") == assignment["fingerprint"]
        finished = prior.get("completed_on","") if same else ""
        note = prior.get("note","") if same else ""
        pid, tid = key
        due, owner = assignment["due"], assignment["owner_role"]
        status = state(due, finished, on)
        counts[status] += 1
        people_counts[pid][status] += 1
        owners[owner][status] += 1
        detail.append(textrow(pid,assignment["role"],assignment["start"],tid,assignment["title"],owner,due,status,finished,note,assignment["person_row"],assignment["rule_row"],assignment["fingerprint"]))
        if not finished:
            cards.append([status,str(due),owner,pid,assignment["title"]])
        writer.writerow([pid,tid,assignment["fingerprint"],finished,note])
    cards.sort(key=lambda r:(r[1],r[2],r[3],r[4]))
    summary = [textrow("人员代号","岗位","到岗日","模板覆盖","事项数",*STATES)]
    for pid, p in sorted(persons.items()):
        person_states = people_counts[pid]
        coverage = "含岗位事项" if p["role_specific"] else ("仅通用事项" if person_states else "没有适用事项")
        summary.append(textrow(pid,p["role"],p["start_date"],coverage) + [num_cell(sum(person_states.values()))]+[num_cell(person_states[s]) for s in STATES])
    owner_sheet = [textrow("责任角色","事项数",*STATES)]
    for owner, bystate in sorted(owners.items()):
        owner_sheet.append([text_cell(owner),num_cell(sum(bystate.values()))]+[num_cell(bystate[s]) for s in STATES])
    files={"onboarding.xlsx":build_book([("人员概览",summary),("逐项待办",detail),("角色交接",owner_sheet),("历史待核",history_sheet)],{("standard",0):0}),
           "progress-next.csv":stream.getvalue().encode("utf-8-sig"), "handover.html":html_report(on,counts,persons,history,cards)}
    audit={"sku":"onboarding-task-desk","version":"1.0.0","as_of":str(on),"people":len(persons),"assignments":len(tasks),"without_applicable_tasks":[pid for pid in sorted(persons) if not people_counts[pid]],"states":{s:counts[s] for s in STATES},"history_review":history,
           "source_sha256":{k:sig(v) for k,v in blobs.items()},"output_sha256":{k:sig(v) for k,v in files.items()}}
    files["audit.json"] = js(audit)
    commit(out, files)
    print(f"已生成 {len(persons)} 人的 {len(tasks)} 项到岗事项。")


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--case", type=Path, required=True)
    parser.add_argument("--on", required=True)
    parser.add_argument("--out", type=Path, required=True)
    args = parser.parse_args()
    generate(args.case,args.out,day(args.on))

if __name__ == "__main__":
    try:
        main()
    except (ValueError, OSError, csv.Error) as exc:
        print("BLOCKED · "+str(exc), file=sys.stderr)
        sys.exit(2)
