# -*- coding: utf-8 -*-
"""Check header names locally. File bodies are never opened as spreadsheet data."""
import argparse
import csv
import json
import os
from pathlib import Path
import re
import sys
import unicodedata

ROOT = Path(__file__).resolve().parents[1]
MAX_BYTES = 16384
MAX_COLUMNS = 128


def norm(text):
    return re.sub(r"[\s_-]+", " ", unicodedata.normalize("NFKC", text).strip().lower()).strip()


def read_header(path):
    if path.suffix.lower() not in (".csv", ".tsv") or path.is_symlink() or not path.is_file():
        raise ValueError("Use a regular header-only .csv or .tsv. 请提供仅含一行列名的 CSV 或 TSV。")
    with path.open("rb",buffering=0) as stream:
        size=os.fstat(stream.fileno()).st_size
        if not 0<size<=MAX_BYTES:
            raise ValueError("Header copy must be 1–16384 bytes. 表头副本须为1–16384字节。")
        raw=stream.readline(MAX_BYTES+1)
        if len(raw)!=size:
            raise ValueError("Additional lines detected; use a header-only copy. 多行文件已拒绝，请只保留表头。")
    line=raw.decode("utf-8-sig").removesuffix("\n").removesuffix("\r")
    if not line or "\r" in line or "\n" in line:
        raise ValueError("One physical header line is required. 需要单行表头。")
    delimiter="\t" if path.suffix.lower()==".tsv" else ","
    if delimiter=="," and "\t" in line:
        raise ValueError("Use .tsv for tab-separated headers. 制表符表头请另存为 TSV。")
    cols=next(csv.reader([line],delimiter=delimiter,strict=True))
    if not 1<=len(cols)<=MAX_COLUMNS or any(len(v)>128 or any(ord(c)<32 or 127<=ord(c)<=159 for c in v) for v in cols):
        raise ValueError("Invalid or oversized columns. 最多128列，每列最多128字符且不能含控制符。")
    return cols


def inspect(section, cols):
    names={}
    blank=[]
    for position,value in enumerate(cols,1):
        key=norm(value)
        if key:names.setdefault(key,[]).append(position)
        else:blank.append(position)
    available={alias for field in section["fields"] for alias in map(norm,field["aliases"])}
    unknown=sorted(i for k,items in names.items() if k not in available for i in items)
    duplicates=[items for items in names.values() if len(items)>1]
    matched={};ambiguous={};missing=[];optional=[]
    for role in section["fields"]:
        positions=sorted({i for name in role["aliases"] for i in names.get(norm(name),[])})
        key=role["key"]
        if len(positions)==1:matched[key]=positions[0]
        elif positions:ambiguous[key]=positions
        elif role["required"]:missing.append(key)
        else:optional.append(key)
    return {"status":"REVIEW" if blank or duplicates or ambiguous or missing else "HEADER_READY",
            "column_count":len(cols),"matched":matched,"missing_required":missing,"optional_absent":optional,
            "ambiguous_roles":ambiguous,"duplicate_columns":duplicates,"blank_columns":blank,"unrecognized_columns":unknown}


def main():
    schema=json.loads((ROOT/"roles.json").read_text(encoding="utf8"))
    parser=argparse.ArgumentParser(description=__doc__)
    for section in schema["sections"]:
        parser.add_argument("--"+section,type=Path,required=True,help="header-only UTF-8 .csv or .tsv")
    parser.add_argument("--out",type=Path,help="optional new .json file")
    args=parser.parse_args()
    report={k:inspect(s,read_header(getattr(args,k))) for k,s in schema["sections"].items()}
    payload={"schema_version":1,"status":"HEADER_READY" if all(v["status"]=="HEADER_READY" for v in report.values()) else "REVIEW","tables":report}
    data=json.dumps(payload,ensure_ascii=False,indent=2)+"\n"
    if args.out:
        if args.out.suffix.lower()!=".json":raise ValueError("Output must be .json. 输出扩展名须为 .json。")
        with args.out.open("x",encoding="utf8",newline="\n") as stream:stream.write(data)
    else:sys.stdout.write(data)


if __name__=="__main__":
    try:main()
    except (OSError,ValueError,csv.Error) as e:
        message=str(e) if isinstance(e,ValueError) and not isinstance(e,UnicodeError) else "Unreadable input or output blocked. 请检查UTF-8编码、分隔符和新输出位置。"
        print("BLOCKED: "+message,file=sys.stderr)
        sys.exit(2)
