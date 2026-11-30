# 合并 Excel 前，怎么检查两份 CSV 的表头

[English](excel-csv-handoff.md)

两份报表对不上列名时，先向数据负责人确认字段口径。把两份报告的首行各另存成 UTF-8 CSV，便可先核对列名和映射，仍将原始数据留在原处。

## 合成案例

[东区示例](../skills/sheet-intake-lite/examples/east.csv)包含“业务编号、金额、联系人岗位”。[西区示例](../skills/sheet-intake-lite/examples/west.csv)包含“单据编号、金额、经办岗位”。

1. 按[安装教程](INSTALL.md)运行表头对照，得到 1 个同名列和 4 个独有列。
2. 确认两处“金额”是否采用同一币种和单位。请数据负责人确认两个业务编号以及岗位字段分别代表什么。
3. 把确认后的字段对填入映射表。遇到含义不明的列，保留为待核。

![CSV 两份合成表头的实跑结果](csv-result.png)

表头对照交付可编辑的映射 CSV。完成业务映射后，需实际合并多份获准的工作簿、定位重复和漏项时，可使用独立的专业工具。[Excel 合表查重](https://skillpay.alipay.com/shelf/product?productId=P0806000215835118&merchantId=2088502638152455)
