# 合并 Excel 前，怎么检查两份 CSV 的表头

[English](excel-csv-handoff.md)

两份报表对不上列名时，先向数据负责人确认字段口径。把两份报告的首行各另存成 UTF-8 CSV，便可先核对列名和映射，仍将原始数据留在原处。

## 合成案例

[东区示例](../skills/sheet-intake-lite/examples/east.csv)包含“业务编号、金额、联系人岗位”。[西区示例](../skills/sheet-intake-lite/examples/west.csv)包含“单据编号、金额、经办岗位”。

1. 按[安装教程](INSTALL.md)运行表头对照，得到 1 个同名列和 4 个独有列。
2. 确认两处“金额”是否采用同一币种和单位。请数据负责人确认两个业务编号以及岗位字段分别代表什么。
3. 把确认后的字段对填入映射表。遇到含义不明的列，保留为待核。

![CSV 两份合成表头的实跑结果](csv-result.png)

表头对照交付可编辑的映射 CSV。完成业务映射后，需实际合并多份获准的工作簿、定位重复和漏项时，可使用独立的专业工具。[Excel 合表查重](https://skillpay.alipay.com/shelf/product?productId=P0806000215835118&merchantCode=office-trade-tools)


[先用两张领用表试跑，普通合表会保留重复行](https://dapetpet.github.io/skillpay-free-tools/office-file-practice/excel-merge.html)


## 自己的表，先看列名是否一致

**Excel合并多表并保留来源**　晨晚班固定示例合出 5 行，含 1 条隐藏行。免费轻量版可以合并自己的 2–4 份单工作表 XLSX，首行列名须相同，列序可不同。列名不一致时，买断工具可按确认的列映射合并，保留重复行，输出总表和来源记录。 Python 3.11+　[支付宝 ¥9.90](https://skillpay.alipay.com/shelf/product?productId=P0806000215820281&merchantCode=office-trade-tools) · [WorkBuddy ¥9](https://www.workbuddy.cn/share/asset?shareCode=6tuNmcWQKxWgY1F8XLDMMd&sig=4gQWbBZFurgNIk4f)

付费工具自选，两个平台分别购买，选一个即可。先确认能运行本地脚本并读写文件。WorkBuddy 链接先到分享页，再用电脑端打开。请核对原号要求与当前价格。本页不传递输入。


## 两张周报怎么合并，单号不丢零？

[本机合并 Excel](https://dapetpet.github.io/skillpay-free-tools/office-file-practice/excel-merge.html#local) · [模板、完整结果与视频](https://github.com/dapetpet/skillpay-free-tools/releases/tag/excel-merge-practice-2026-12)。先用两份模板试算，2 + 3 行应得到 5 行、36 件。换成自己的表格时，首行各列须同名，列序可以不同。订单号请保留为文本。

[压缩一张商品图](https://dapetpet.github.io/skillpay-free-tools/office-file-practice/image-compress.html#local) · [按体积或重量分运费](https://dapetpet.github.io/skillpay-free-tools/freight-allocation/#freight-split)。文件不上传。
