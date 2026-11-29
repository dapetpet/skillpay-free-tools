"""Shared original release helpers; local inputs and new complete output directories only."""
import csv,io,json,os,tempfile
from hashlib import sha256
from pathlib import Path
def check(condition,message):
    if not condition:raise ValueError(message)
def sig(raw):return sha256(raw).hexdigest()
def take(path,ext,limit):
    check(path.is_file() and not path.is_symlink() and path.suffix.lower()==ext,"请选普通本地 "+ext+" 文件")
    with path.open("rb") as f:data=f.read(limit+1)
    check(len(data)<=limit,"来源文件超过容量")
    return data
def plain(v,limit=100):
    return bool(v) and v.strip()==v and len(v)<=limit and not any(ord(c)<32 or 127<=ord(c)<=159 for c in v)
def table(raw,columns,maximum,allow_empty=False):
    reader=csv.reader(io.StringIO(raw.decode("utf-8-sig"),newline=""),strict=True)
    header=next(reader,None)
    check(header is not None and sorted(header)==sorted(columns) and reader.line_num==1,"表头应恰好包含 "+"、".join(columns))
    rows=[]
    for line,cells in enumerate(reader,2):
        check(len(rows)<maximum and reader.line_num==line and len(cells)==len(header),f"行数超限、跨行或列数错误，原行 {line}")
        rows.append((line,dict(zip(header,cells))))
    check(allow_empty or rows,"来源只有表头")
    return rows
def commit(out,files):
    out=out.resolve();check(not out.exists(),"请选择尚不存在的输出目录")
    out.parent.mkdir(parents=True,exist_ok=True)
    with tempfile.TemporaryDirectory(dir=out.parent) as t:
        staged=Path(t)/"complete";staged.mkdir()
        for name,payload in files.items():(staged/name).write_bytes(payload)
        staged.rename(out)
def js(obj):return (json.dumps(obj,ensure_ascii=False,indent=2)+"\n").encode("utf-8")

