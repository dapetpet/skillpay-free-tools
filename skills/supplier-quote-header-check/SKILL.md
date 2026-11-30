---
name: supplier-quote-header-check
description: Check a supplier quote header for quantity tiers, unit price, currency, freight, tax basis, trade terms, dates and ambiguous aliases.
metadata:
  version: "1.0.0"
license: LicenseRef-SkillPay-Free-Tools-Public-Use-1.0
---

# Supplier quote header check / 供应商报价表检查

仅用供应商报价单的表头检查货号、数量档、单价、币种、税运口径、交货条款和有效期。 Price comparison, tier eligibility, tax or freight conversion and vendor ranking need a separate workflow.

1. Use a **header-only copy** as input. Ask the user to copy only the first row into a UTF-8 CSV or TSV before providing files to the host. Do not open or upload original order or quote workbooks. 用户只需提供第一行列名，建议在自己的表格软件里先制作单行副本，避免宿主预览业务正文。
2. For a no-install check, open [the local checker](index.html), select English or 中文, paste one line per table and run the check. For an agent workflow, run the command below from the installed skill directory, replacing sample paths with the approved header-only files. Python 3.9+ standard library; no network, account or API key needed.

   ```text
   python -I -S -B -X utf8 scripts/check_headers.py --quote examples/quote-headers.csv
   ```

3. Use the role definitions in [roles.json](roles.json) to translate each issue. Report missing required roles, conflicting aliases, duplicate/blank column positions and any extra columns. State optional absences separately. Use the user's confirmation before renaming a source column. HEADER_READY means required labels are uniquely matched; value accuracy remains unknown. 报告表头结构，不推断价格或交易事实。

[Bilingual guide / 双语教程](GUIDE.md) · [Scoped free-use license / 免费许可](LICENSE)
