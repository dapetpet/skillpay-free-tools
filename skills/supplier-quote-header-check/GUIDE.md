# 供应商报价表检查 / Supplier quote header check

仅用供应商报价单的表头检查货号、数量档、单价、币种、税运口径、交货条款和有效期。

## 中文使用

1. 双击本目录的 [index.html](index.html)，或打开该工具的静态网页。点“试用示例”可直接看到缺项与冲突。界面支持中文和英语。
2. 只复制每张表的第一行列名。粘贴多行会被拒绝；不要提交商业数据行或联系人资料。程序只显示匹配的字段和未知/冲突列的位置。
3. 需要在助手中使用时，另存仅含一行的 UTF-8 CSV 或 TSV，向助手说：“请先检查表头有没有供应商、数量档、单价、币种、税运口径、交货条款和报价有效期。” 文件版会拒绝多行，而不会读入正文行。每份最多16 KiB、128列，每个字段名最多128个字符。

示例缺“有效至”。第1列 Vendor 和第15列“供应商名称”都可表示供应商；程序会标出位置并要求核对。规格、固定运费和运费币种属于补充列，缺失会显示提示。

## English quick start

Open [index.html](index.html) in a browser, choose **Try sample** and switch languages if needed. Paste only a single row of column names from each table. There is no upload, account, network request, tracking or local storage in the checker. To use the command line, supply a one-line UTF-8 CSV/TSV copy; the program rejects files containing extra rows. Python 3.9 or later is sufficient.

**Example request:** Check my supplier quotation header for a unit price, MOQ/quantity tiers, Incoterms, named place, tax basis, freight terms and expiry.

The sample has no expiry date. Column 1 (Vendor) and column 15 (供应商名称) both mean supplier. Specification, fixed freight and freight currency are optional hints.

## 字段 / Field roles

- **供应商报价表 / Supplier quote** — 供应商、报价单号、货号、单位、起订数量、数量上限、单价、币种、运费口径、税费口径、交货条款、交货地点、报价日期、有效至。 Supplier, Quote ID, SKU, Unit, Minimum quantity, Maximum quantity, Unit price, Price currency, Freight basis, Tax basis, Trade term, Named place, Quote date, Valid until.

Exact aliases are listed in [roles.json](roles.json). Labels are normalized for case, common full-width characters and spaces, hyphens and underscores. A recognized alias mapped twice is ambiguous even if the spellings differ. Unknown columns show by position; their names are never copied into the report. A header with only unrecognized fields will require review. No fuzzy guessing. 同义列、重列、空白列分别标示，程序不会自动删除或改名。

## Local CLI / 本地命令

从本技能目录运行 / Run from this skill's directory:

```text
python -I -S -B -X utf8 scripts/check_headers.py --quote examples/quote-headers.csv
```

Append `--out review.json` to write a new report; an existing path is preserved. Without it the tool prints JSON to standard output. Both HEADER_READY and REVIEW exit with status 0. Invalid or multi-line input exits with status 2 before generating output. 演示结果见 [expected.json](examples/expected.json)。

**Scope / 适用范围**　实际供应商报价、价格排序、MOQ 档位计算及运税折算需要另行处理。 Price comparison, tier eligibility, tax or freight conversion and vendor ranking need a separate workflow. No paid logic or professional quote/settlement data is included. This skill is free for the uses stated in [LICENSE](LICENSE).
