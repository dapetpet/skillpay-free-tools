# Install and run the free office skills

[返回中文首页](../README.zh-CN.md)

Install inside an agent project, or download this repository and run the scripts directly. Use a new output filename or directory for each run.

| Tool | Local runtime | Start with |
| --- | --- | --- |
| CSV header comparison | Python 3.9+ standard library | Two UTF-8 copies containing the header row only |
| Onboarding checklist | Python 3.11+ standard library | Three UTF-8 CSVs for people, role tasks and progress |

## Try the three browser checks

Open the [free tools page](https://dapetpet.github.io/skillpay-free-tools/) and choose a built-in synthetic example. The two checks for settlement and quote headers also run with Python 3.9+ using their local guides. The URL mapping check has a Node 18+ CLI. Use only header rows with the two spreadsheet checks.

[Worked checks and direct-run links](free-tools-worked-checks.md) · [中文实跑与直接运行说明](free-tools-worked-checks.zh-CN.md)

## Install inside a project

```sh
npx skills add dapetpet/skillpay-free-tools
```

Select the skill you need, open its SKILL.md in the project and give the agent the approved sample inputs. Running Python directly uses the same local scripts.

## Run the synthetic examples from the repository root

```sh
python skills/sheet-intake-lite/scripts/headers.py skills/sheet-intake-lite/examples/east.csv skills/sheet-intake-lite/examples/west.csv --out header-mapping-demo.csv
```

```sh
python -I -S -B skills/onboarding-task-desk/scripts/onboard.py --case skills/onboarding-task-desk/examples --on 2026-11-03 --out onboarding-demo
```

Open the mapping CSV or the onboarding Excel workbook and handover page. The worked guides explain what to review and what to keep for the next run.

- [CSV header comparison in English](excel-csv-handoff.md) · [中文 Excel 合表前检查](excel-csv-handoff.zh-CN.md)
- [Onboarding and handover in English](onboarding-checklist.md) · [中文入职交接案例](onboarding-checklist.zh-CN.md)

如果 CSV 输入含业务明细，先另存仅第一行的副本。首次入职进度表可以保留表头并清空记录。用合成案例确认输出位置后，再填入获准处理的真实输入。
