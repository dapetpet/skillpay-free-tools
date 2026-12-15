# Check CSV headers before merging Excel exports

[简体中文](excel-csv-handoff.zh-CN.md)

When two teams export an Excel report, labels can differ even when the fields have the same meaning. Start with two UTF-8 CSV copies containing the header rows. This protects detail rows and gives the team a concrete mapping to review.

## Worked example

The [east sample](../skills/sheet-intake-lite/examples/east.csv) uses 业务编号, 金额 and 联系人岗位. The [west sample](../skills/sheet-intake-lite/examples/west.csv) uses 单据编号, 金额 and 经办岗位.

1. Follow the [install guide](INSTALL.md) or run the CSV example directly. The tool produces one shared heading and four unmatched headings.
2. Confirm whether 金额 has the same currency and unit in both files. Confirm the intended meaning of the two ID fields and the two role fields with the data owner.
3. Fill the mapping CSV with the approved field pairs. Keep headings that cannot be safely mapped for later review.

![Actual output from the synthetic CSV comparison](csv-result.png)

The free comparison tool gives you an editable mapping CSV. Once the mapping is reviewed, a professional consolidation workflow can combine approved Excel workbooks and check duplicates and missing values. [Excel consolidation product](https://skillpay.alipay.com/shelf/product?productId=P0806000215835118&merchantCode=office-trade-tools)


[Try two workbooks first](https://dapetpet.github.io/skillpay-free-tools/office-file-practice/excel-merge.html)


## Do the column names match?

**Trace every merged row**　The fixed shift example yields five rows, including one hidden row. The free browser tool also merges 2–4 of your own single-sheet XLSX files with matching headers in any order. When headers differ, the optional paid tool uses a confirmed column map, retains duplicates and traces each row to its source. Python 3.11+　[支付宝 ¥9.90](https://skillpay.alipay.com/shelf/product?productId=P0806000215820281&merchantCode=office-trade-tools) · [WorkBuddy ¥9](https://www.workbuddy.cn/share/asset?shareCode=9Eg7KfPrJMvEC9ALm22Khl&sig=YlmXqnJTPlTFBuK7)

Paid tools are optional. Each store sells its own license. Check local file access, runtime and host support first. WorkBuddy opens a share page for its desktop app. No inputs transfer from this page.


## Merge store reports without losing leading zeroes

[Merge Excel locally](https://dapetpet.github.io/skillpay-free-tools/office-file-practice/excel-merge.html#local) · [Templates, finished workbook and video](https://github.com/dapetpet/skillpay-free-tools/releases/tag/excel-merge-practice-2026-12). Check for 5 rows and 36 units. Keep IDs as text. Columns can move if their names match.

[Compress an image](https://dapetpet.github.io/skillpay-free-tools/office-file-practice/image-compress.html#local) · [Split an inbound freight charge](https://dapetpet.github.io/skillpay-free-tools/freight-allocation/#freight-split). Files stay in your browser.
