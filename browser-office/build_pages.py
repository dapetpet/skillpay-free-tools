"""Build locale-specific standalone office pages using the P14 original browser code."""
from hashlib import sha256
from html import escape
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent
BASE = "https://dapetpet.github.io/skillpay-free-tools/"
STYLE = """
*{box-sizing:border-box}html{color:#1e302c;background:#f5f2e9;font:16px/1.55 system-ui,"Microsoft YaHei",sans-serif}
body{margin:0} .desk{max-width:940px;margin:0 auto;padding:32px 22px 50px} .intro{max-width:53rem}
h1{font-size:clamp(2rem,4.6vw,3.65rem);line-height:1.06;letter-spacing:-.034em;margin:14px 0 16px} h2{font-size:1.25rem}
.kicker{font-size:.82rem;color:#4a5e54;font-weight:650}
.panel{background:#fcfbf4;border:1px solid #bcc4b6;border-radius:8px;padding:20px;margin:22px 0}
.grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:15px}
label{display:block;font-weight:680;margin:9px 0 5px}
textarea,input{font:inherit;color:inherit;border:1px solid #aeb9a9;border-radius:6px;padding:10px;background:white;width:100%;min-width:0}
textarea{min-height:94px;resize:vertical}#tasks{min-height:146px}small{display:block;color:#4a5e54;margin:8px 0 15px}
button{font:inherit;padding:8px 14px;border:1px solid #1e302c;border-radius:6px;color:#1e302c;background:#fcfbf4;cursor:pointer;margin:6px 7px 6px 0}
button.primary{background:#1e302c;color:#fff}button:disabled{opacity:.47;cursor:default}button:hover:enabled{outline:2px solid #a6bd5d;outline-offset:2px}
:focus-visible{outline:3px solid #52752b;outline-offset:3px}.result-scroll{overflow:auto}table{width:100%;border-collapse:collapse}
td,th{text-align:left;padding:9px 10px;border-bottom:1px solid #d7ddcf;overflow-wrap:anywhere}th{background:#e6ebd9}
.status-note{padding:8px 12px;background:#edf1dc;border-radius:6px;font-weight:650}#notice{color:#8e3025;font-weight:650}
[hidden]{display:none!important}@media(max-width:580px){.grid{grid-template-columns:1fr}.desk{padding:20px 14px}.panel{padding:14px}}
"""

TOOL = {
    "headers": {
        "route": "excel-header-compare",
        "zh": {
            "title": "Excel 表头对照", "intro": "两张表能不能合并？粘贴各自第一行，立即看到同名、缺列及重列，并下载可复核的 CSV。",
            "kicker": "表格交接", "left": "第一张表首行", "right": "第二张表首行",
            "hint": "支持从 Excel 粘贴制表符分隔的首行，也接受带引号的逗号 CSV。请仅粘贴字段名。",
            "row_head": ["判断", "第一张表", "第二张表"], "emptyName": "空列",
            "states": {"matched": "同名", "duplicate": "同名重列待核", "left": "第一表独有",
                       "right": "第二表独有", "blank": "列名为空"},
            "sample": ["SKU,商品名,单价", "sku,品名,单价,单价"],
        },
        "en": {
            "title": "Excel header comparison", "intro": "Paste the first row of two sheets and get a downloadable CSV of shared, missing and duplicate columns.",
            "kicker": "Spreadsheet handoff", "left": "First sheet headers", "right": "Second sheet headers",
            "hint": "Paste a tab-separated Excel header row or comma-separated CSV with quotes. Include column names only.",
            "row_head": ["Finding", "First sheet", "Second sheet"], "emptyName": "Blank column",
            "states": {"matched": "Matched", "duplicate": "Duplicate needs review", "left": "First sheet only",
                       "right": "Second sheet only", "blank": "Blank header"},
            "sample": ["SKU,Product,Unit price", "sku,Description,Unit price,Unit price"],
        },
    },
    "onboarding": {
        "route": "onboarding-checklist",
        "zh": {
            "title": "新人入职清单生成器", "intro": "填到岗日和岗位待办，按天排出责任角色和交付日期，下载 CSV 或可勾选的清单。",
            "kicker": "新人交接", "startLabel": "到岗日", "reviewLabel": "查看日期", "taskLabel": "任务、负责角色、相对到岗的天数",
            "hint": "每行三列，逗号或制表符分隔。负数表示到岗前，0 为到岗日。天数按日历计算。",
            "row_head": ["任务", "负责角色", "到期日", "相对查看日"],
            "states": {"earlier": "已过计划日期", "today": "查看日当天", "later": "后续计划"},
            "sample": ["准备设备,行政,-2", "确认上岗对接人,团队负责人,0", "复查系统权限,IT,2", "完成首周交流,导师,7"],
        },
        "en": {
            "title": "New-hire onboarding checklist generator",
            "intro": "Turn a start date and role tasks into a dated checklist. Download a CSV or an editable Markdown task list.",
            "kicker": "New-hire handoff", "startLabel": "Start date", "reviewLabel": "Review date",
            "taskLabel": "Task, responsible role, and day offset",
            "hint": "Enter three comma- or tab-separated fields per row. Negative offsets schedule before day one. Offsets are calendar days.",
            "row_head": ["Task", "Responsible role", "Due date", "Schedule"],
            "states": {"earlier": "Scheduled earlier", "today": "Due on review date", "later": "Scheduled later"},
            "sample": ["Prepare equipment,Office admin,-2", "Confirm onboarding lead,Team lead,0",
                       "Review system access,IT,2", "Complete first-week check-in,Mentor,7"],
        },
    },
}
COMMON = {
 "zh":{"run":"生成结果","sample":"载入合成示例","csv":"下载 CSV","markup":"下载可勾选清单","result":"结果",
       "privacy":"在当前浏览器处理，不上传数据。只用获准的字段名、代号及任务。下载文件请按本地数据规则保存。",
       "errors":{"empty":"请填写两张表的首行。","row":"每张表只粘贴一行列名，且不得含控制字符。",
                 "quote":"引号或分隔符格式有误。","limit":"内容超过长度或列数限制。",
                 "date":"请填写有效的查看日期和到岗日。","tasks":"请填写 1–60 行任务。",
                 "taskRow":"每行需有任务、负责角色和整数天数三列。","offset":"天数范围为 -30 至 180。"}},
 "en":{"run":"Generate result","sample":"Load synthetic example","csv":"Download CSV","markup":"Download task list","result":"Result",
       "privacy":"Runs in this browser. Use approved headers, role labels and tasks. Handle downloaded files according to your data policy.",
       "errors":{"empty":"Enter both header rows.","row":"Use one header row per sheet, without control characters.",
                 "quote":"Check how the cells are quoted or separated.","limit":"The input exceeds the column or length limit.",
                 "date":"Enter a valid start and review date.","tasks":"Enter 1–60 task rows.",
                 "taskRow":"Each task row needs a task, responsible role and integer offset.","offset":"Enter an offset from -30 to 180."}}
}


def form(kind, t):
    if kind == "headers":
        return (f'<div class="grid"><div><label for="left">{escape(t["left"])}</label>'
                '<textarea id="left" spellcheck="false"></textarea></div>'
                f'<div><label for="right">{escape(t["right"])}</label>'
                '<textarea id="right" spellcheck="false"></textarea></div></div>')
    return (f'<div class="grid"><div><label for="start">{escape(t["startLabel"])}</label><input id="start" type="date"></div>'
            f'<div><label for="review">{escape(t["reviewLabel"])}</label><input id="review" type="date"></div></div>'
            f'<label for="tasks">{escape(t["taskLabel"])}</label><textarea id="tasks" spellcheck="false"></textarea>')


def main():
    runtime = (ROOT / "source/core.cjs").read_text(encoding="utf-8") + (ROOT / "source/browser.js").read_text(encoding="utf-8")
    entries = []
    for kind, record in TOOL.items():
        route = record["route"]
        entry = {"route": route}
        for lang in ("zh", "en"):
            t, c = record[lang], COMMON[lang]
            rel = ("" if lang == "zh" else "en/") + route + "/"
            data = json.dumps({"title": t["title"], "sample": t["sample"], "states": t["states"],
                               "errors": c["errors"], "emptyName": t.get("emptyName", "")},
                              ensure_ascii=False).replace("<", "\\u003c")
            headings = "".join(f"<th scope='col'>{escape(label)}</th>" for label in t["row_head"])
            extra = f'<button type="button" id="markdown" disabled>{escape(c["markup"])}</button>' if kind == "onboarding" else ""
            complete = f"""<!doctype html>
<html lang="{ 'zh-CN' if lang == 'zh' else 'en' }"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; connect-src 'none'; base-uri 'none'; form-action 'none'">
<title>{escape(t['title'])}</title><meta name="description" content="{escape(t['intro'])}">
<link rel="canonical" href="{BASE + rel}"><style>{STYLE}</style></head><body data-tool="{kind}">
<!--P14_NAV--><main class="desk"><p class="kicker">{escape(t['kicker'])}</p><h1>{escape(t['title'])}</h1>
<p class="intro">{escape(t['intro'])}</p><section class="panel">{form(kind,t)}<small>{escape(t["hint"])}</small>
<button type="button" class="primary" id="run">{escape(c["run"])}</button>
<button type="button" id="sample">{escape(c["sample"])}</button><div id="notice" role="alert"></div></section>
<section class="panel" id="report" hidden><h2>{escape(c["result"])}</h2><p id="counts" class="status-note" aria-live="polite"></p>
<div class="result-scroll"><table><thead><tr>{headings}</tr></thead><tbody id="results"></tbody></table></div>
<button type="button" id="export" disabled>{escape(c["csv"])}</button>{extra}</section>
<small>{escape(c["privacy"])}</small></main><!--P14_FOOT-->
<script type="application/json" id="copy">{data}</script><script>{runtime}</script></body></html>
"""
            path = ROOT / "site" / rel / "index.html"
            path.parent.mkdir(parents=True, exist_ok=True)
            path.write_text(complete, encoding="utf-8", newline="\n")
            entry[lang] = {"file": path.as_posix(), "sha256": sha256(path.read_bytes()).hexdigest()}
        entries.append(entry)
    cases = (
        {"zh": {"input": "SKU、商品名、单价和另一表的 sku、品名、两列单价", "result": "1 个同名、各 1 个独有、1 组同名重列待核，可下载 CSV。"},
         "en": {"input": "Two three- and four-column headers with a repeated unit price", "result": "One match, one exclusive column per sheet, and one duplicate group."}},
        {"zh": {"input": "2026-12-07 到岗，四个岗位待办", "result": "1 项到岗前、1 项到岗日、2 项后续；导出 CSV 或可勾选清单。"},
         "en": {"input": "Four role tasks around a December 7 start", "result": "One pre-start task, one due on day one and two later tasks."}},
    )
    for entry, case in zip(entries, cases, strict=True):
        entry["case"] = case
    (ROOT / "site-manifest.json").write_text(json.dumps({"routes": entries}, ensure_ascii=False, indent=2) + "\n",
                                             encoding="utf-8", newline="\n")
    print("Four standalone locale pages and their manifest built.")

if __name__ == "__main__":
    main()
