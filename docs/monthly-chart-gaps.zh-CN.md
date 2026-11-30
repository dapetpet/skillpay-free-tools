# Excel 月报出图前，先对表头和缺失月份

两个月的导出表，列名变了，某个渠道还少一个月的数据。先核对数据含义，再画折线，可以避免把漏报画成业务下滑。

## 用两行合成数据试一次

把下面两行分别保存为 UTF-8 CSV。每个文件只保留一行。

```csv
月份,渠道,办结件数
```

```csv
月份,渠道,完结数量
```

在[免费 CSV 表头对照工具](../skills/sheet-intake-lite/SKILL.md)目录运行 `python scripts/headers.py january.csv february.csv --out mapping.csv`。输出中「月份」「渠道」同名，「办结件数」「完结数量」分开列出。先找数据负责人确认统计状态、期间和单位，再决定是否合并。涉及真实业务时，只提供脱敏后的表头副本。

## 折线断开时，告诉读者发生了什么

用一份合成的月报举例，直营网店 6 月 42 件、11 月 62 件。合作门店 9 月没有记录，线条在当月断开。实测值明确是 0 时，图上才画 0。交件保留单位、筛选条件、原表行和缺失期处理说明。

免费工具完成表头对照。正式出图可用单独的图表工具，从获准的 Excel 或 CSV 交付 PNG、SVG、作图数据与图注。[查看表格出图工具](https://skillpay.alipay.com/shelf/product?productId=P0806000215847767&merchantCode=office-trade-tools)
