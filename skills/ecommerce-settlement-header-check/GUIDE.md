# 电商结算表头检查 / Ecommerce settlement header check

只检查销售退款、费率和结算三张表的列名，列出缺项、重列和别名冲突。

## 中文使用

1. 双击本目录的 [index.html](index.html)，或打开该工具的静态网页。点“试用示例”可直接看到缺项与冲突。界面支持中文和英语。
2. 只复制每张表的第一行列名。粘贴多行会被拒绝；不要提交商业数据行或联系人资料。程序只显示匹配的字段和未知/冲突列的位置。
3. 需要在助手中使用时，另存仅含一行的 UTF-8 CSV 或 TSV，向助手说：“先检查这些店铺销售退款、费率规则、结算账单的表头，把缺项和同义重列告诉我。” 文件版会拒绝多行，而不会读入正文行。每份最多16 KiB、128列，每个字段名最多128个字符。

示例销售退款表的九个角色均能配对。费率表缺“佣金率%”，账单的第7和第8列分别用 Posted commission 和 Booked commission，两列都可能是“账载佣金”，需经办人选择。

## English quick start

Open [index.html](index.html) in a browser, choose **Try sample** and switch languages if needed. Paste only a single row of column names from each table. There is no upload, account, network request, tracking or local storage in the checker. To use the command line, supply a one-line UTF-8 CSV/TSV copy; the program rejects files containing extra rows. Python 3.9 or later is sufficient.

**Example request:** Check the headers for my sales/refund events, affiliate rate rules and settlement statement. List missing fields and conflicting aliases.

All nine event fields match. The rules header lacks a commission rate. Statement columns 7 and 8 both match posted commission, so the owner must choose the intended column.

## 字段 / Field roles

- **销售退款表 / Sales and refund events** — 店铺、事件号、类型、原销售事件号、订单号、合作方、币种、发生时间、计佣基数。 Store, Event ID, Event type, Original sale event ID, Order ID, Partner, Currency, Event time, Commission base.
- **费率规则表 / Commission rules** — 店铺、合作方、币种、规则号、生效日、截止日、佣金率%。 Store, Partner, Currency, Rule ID, Effective from, Effective to, Commission rate.
- **结算账单 / Settlement statement** — 店铺、账单行号、事件号、合作方、币种、账单日期、账载佣金。 Store, Statement line ID, Event ID, Partner, Currency, Statement date, Posted commission.

Exact aliases are listed in [roles.json](roles.json). Labels are normalized for case, common full-width characters and spaces, hyphens and underscores. A recognized alias mapped twice is ambiguous even if the spellings differ. Unknown columns show by position; their names are never copied into the report. A header with only unrecognized fields will require review. No fuzzy guessing. 同义列、重列、空白列分别标示，程序不会自动删除或改名。

## Local CLI / 本地命令

从本技能目录运行 / Run from this skill's directory:

```text
python -I -S -B -X utf8 scripts/check_headers.py --events examples/events-headers.csv --rules examples/rules-headers.csv --bills examples/bills-headers.csv
```

Append `--out review.json` to write a new report; an existing path is preserved. Without it the tool prints JSON to standard output. Both HEADER_READY and REVIEW exit with status 0. Invalid or multi-line input exits with status 2 before generating output. 演示结果见 [expected.json](examples/expected.json)。

**Scope / 适用范围**　跨表匹配、原费率退佣、结算差异和付款状态需要另一套业务核对。 Transaction-level commission, refund reversals and statement reconciliation require a separate workflow. No paid logic or professional quote/settlement data is included. This skill is free for the uses stated in [LICENSE](LICENSE).
