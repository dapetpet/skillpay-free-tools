# Installation & synthetic examples

Install inside a project with the skills CLI, or clone this public repository and use the scripts directly. CSV headers requires Python 3.9+. Onboarding requires Python 3.11+. Both use the Python standard library.

## CSV headers

Run from the repository root with a fresh output filename.

```sh
python skills/sheet-intake-lite/scripts/headers.py skills/sheet-intake-lite/examples/east.csv skills/sheet-intake-lite/examples/west.csv --out header-mapping-demo.csv
```

Ask the agent to compare the two bundled header-only CSVs and provide a mapping table. The example has one shared header and four unmatched headers. Confirm the meaning of shared labels before using a mapping.

## Onboarding

Run from the root with a fresh output directory.

```sh
python -I -S -B skills/onboarding-task-desk/scripts/onboard.py --case skills/onboarding-task-desk/examples --on 2026-11-03 --out onboarding-demo
```

Open onboarding.xlsx and handover.html. The example uses two synthetic people and six tasks. For the next round, save progress-next.csv as progress.csv and retain the identifiers and fingerprints. [Input field guide](../skills/onboarding-task-desk/references/usage.md)

## 中文快速试跑

- 表头工具用随包两份只含首行的 UTF-8 CSV。对 Agent 说“对照这两份表头，给我可填写的映射表”，再核对同名列在业务上是否相同。
- 入职工具使用随包合成三表。对 Agent 说“按 2026 年 11 月 3 日做入职交接，给我 Excel 和到期表”。正式使用时替换为已获准的代号、岗位和到岗日，输出到新目录。
