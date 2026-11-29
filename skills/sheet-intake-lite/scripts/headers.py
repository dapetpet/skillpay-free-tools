"""Compare two authorized UTF-8 CSV headers without loading their body."""
import argparse
import csv
from pathlib import Path
import sys


def read_header(source):
    with source.open(encoding="utf-8-sig", newline="") as stream:
        fields = [item.strip() for item in next(csv.reader(stream), ())]
    if not fields or any(not item for item in fields) or len(set(fields)) != len(fields):
        raise ValueError(f"表头为空、有漏项或重名：{source.name}")
    return fields


def safe_cell(text):
    return "'" + text if text.startswith(("=", "+", "-", "@")) else text


def compare(left, right, target):
    columns_left, columns_right = read_header(left), read_header(right)
    set_left, set_right = set(columns_left), set(columns_right)
    with target.open("x", encoding="utf-8-sig", newline="") as stream:
        output = csv.writer(stream)
        output.writerow(["字段名", "左表有", "右表有", "是否同名", "人工确认的统一列名"])
        for column in dict.fromkeys(columns_left + columns_right):
            output.writerow([safe_cell(column), "是" if column in set_left else "",
                             "是" if column in set_right else "", "是" if column in set_left & set_right else "", ""])


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("left", type=Path)
    parser.add_argument("right", type=Path)
    parser.add_argument("--out", type=Path, required=True)
    args = parser.parse_args()
    try:
        compare(args.left, args.right, args.out)
    except (OSError, UnicodeError, ValueError, csv.Error) as error:
        print(error, file=sys.stderr)
        raise SystemExit(2)

