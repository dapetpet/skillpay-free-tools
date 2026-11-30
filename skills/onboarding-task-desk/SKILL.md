---
name: onboarding-task-desk
description: Build an Excel onboarding checklist from role templates, start dates, and progress. Generate a handover page, overdue tasks, and a reusable progress CSV.
version: "1.0.0"
license: LicenseRef-SkillPay-Free-Tools-Public-Use-1.0
display_name: "按岗位做入职清单与交班表"
display_name_en: "Role-based Onboarding Checklist"
description_zh: "按岗位清单和到岗时间生成报到待办、到期交班表和可续办 CSV。请使用最少必要字段，需 Python 3.11+。"
description_en: "Build an Excel onboarding checklist from role templates, start dates, and progress. Generate a handover page, overdue tasks, and a reusable progress CSV."
---

# 新人到岗事项排期

用户要安排新人入职、追踪岗位清单、交接到期事项时使用。先确定观察日、三份 UTF-8 CSV 和新的本地输出目录。仅需可运行 Python 3.11+ 的宿主和标准库。

1. 按 references/usage.md 的字段解释准备 people.csv、template.csv 和 progress.csv，首次准备只有表头的进度表。示范可直接使用 examples。
2. 在本技能目录运行 `python -I -S -B scripts/onboard.py --case examples --on 2026-11-03 --out ../入职结果`。按实际需要替换输入、日期和输出。
3. 检查执行是否成功，交付 onboarding.xlsx、handover.html、progress-next.csv 和 audit.json。报告人数、事项数、逾期未办、今日到期、逾期完成和待人工复核历史。说明没有适用事项的人员。
4. 下次办理时将上次 progress-next.csv 复制为新输入中的 progress.csv，保持代号和指纹原值，只填写完成日期、简短备注。模板更改后旧记录保留在本次“历史待核”，由经办人决定是否重新确认。请保留此前底稿。

用随包的虚构案例即可试跑。未经用户提供实际资料时，按示例说明，避免把样例结果归为真实人员履约。
