---
name: sheet-intake-lite
description: Compare the column names of two UTF-8 CSV files and deliver an editable column mapping CSV. Use header-only copies for sensitive tables.
metadata:
  version: "1.0.1"
version: "1.0.1"
license: LicenseRef-SkillPay-Free-Tools-Public-Use-1.0
display_name: "CSV表头对照小工具"
display_name_en: "Compare CSV Headers"
description_zh: "比较两份 UTF-8 CSV 列名，交付差异和人工映射表。敏感表先另存仅含第一行的 CSV 再提交；需 Python 3.9+。"
description_en: "Compare the column names of two UTF-8 CSV files and deliver an editable column mapping CSV. Use header-only copies for sensitive tables."
---
# 表格交接神器｜两份 CSV 表头对照

提供两份 UTF-8 CSV，交付同名列、各自独有的列和空白手工映射栏。需 Python 3.9+ 标准库。

若原表含姓名、金额、订单或其他敏感明细，先在现有表格软件中各复制表头到一张空表并另存为 UTF-8 CSV，然后只提交这两份副本。宿主 Agent 可能预读提交的文件。脚本比较表头，本地目录应只包含授权处理的输入。执行前只确认文件名，避免用 Agent 的文件预览读取输入正文，运行后读取生成的映射表即可。

```
python scripts/headers.py examples/east.csv examples/west.csv --out header-mapping.csv
```

列名去除两端空白后做大小写敏感的字面比较，仅凭表头无法确定业务含义。人工核对后填写映射。输出写入新文件，源表保留原样。

