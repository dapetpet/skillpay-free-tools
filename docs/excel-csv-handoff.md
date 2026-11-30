# Check CSV headers before merging Excel exports

[简体中文](excel-csv-handoff.zh-CN.md)

When two teams export an Excel report, labels can differ even when the fields have the same meaning. Start with two UTF-8 CSV copies containing the header rows. This protects detail rows and gives the team a concrete mapping to review.

## Worked example

The [east sample](../skills/sheet-intake-lite/examples/east.csv) uses 业务编号, 金额 and 联系人岗位. The [west sample](../skills/sheet-intake-lite/examples/west.csv) uses 单据编号, 金额 and 经办岗位.

1. Follow the [install guide](INSTALL.md) or run the CSV example directly. The tool produces one shared heading and four unmatched headings.
2. Confirm whether 金额 has the same currency and unit in both files. Confirm the intended meaning of the two ID fields and the two role fields with the data owner.
3. Fill the mapping CSV with the approved field pairs. Keep headings that cannot be safely mapped for later review.

![Actual output from the synthetic CSV comparison](csv-result.png)

The free comparison tool gives you an editable mapping CSV. Once the mapping is reviewed, a professional consolidation workflow can combine approved Excel workbooks and check duplicates and missing values. [Excel consolidation product](https://skillpay.alipay.com/shelf/product?productId=P0806000215835118&merchantId=2088502638152455)
