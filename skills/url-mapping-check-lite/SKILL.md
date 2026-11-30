---
name: url-mapping-check-lite
description: Check a local website migration mapping CSV for missing or invalid URLs, repeated sources, conflicting destinations, self-maps and potential many-to-one merges. Use before handing a URL migration plan to a site owner or engineer. Produces row-level CSV and JSON. Requires no network, crawl or HTTP export.
metadata:
  version: "1.0.0"
  runtime: "Node.js 18+ built-ins for the CLI; browser edition needs no installation"
---

# 网站迁移映射体检 / URL mapping check

读取用户获准使用的一份 UTF-8 CSV/TSV，识别旧网址和新网址两列。用一句“检查这份旧新网址迁移表，列出重复旧址和需要确认的合并”即可开始。不要索取服务器账号、抓取结果或私人请求头。新建输出目录；审阅结果中的记录编号从 CSV 表头为 1 开始。

Use the supplied file only. Run the command below in the unpacked Skill directory. Give the user the two actual outputs and explain the difference between a row that needs correction and a possible intentional merger. The check uses no third-party dependency and makes no network request.

```text
node scripts/check.cjs examples/mapping.csv out-review
```

交付 mapping-review.csv 和 mapping-report.json。演练例表有 7 条，4 条需修正、2 条待确认、1 条未标记。相同旧址指向不同目标时，涉及的全部记录均标明冲突；不同旧址汇入同一目标时，请编辑确认内容是否合并。

Consult [中文实操](references/guide-zh.md) or [English walkthrough](references/guide-en.md) for searchable terms, column aliases, comparison scope and exercises. “Unflagged” applies only to the submitted mapping. HTTP status, actual redirect behavior, indexing and search performance need separate evidence.
