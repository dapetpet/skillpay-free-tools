# Compare CSV Headers and Build Onboarding Checklists

[简体中文](README.zh-CN.md)

Two free office skills with self-contained synthetic examples. Compare column names before merging Excel exports, or turn new-hire start dates and role templates into an Excel onboarding checklist and a handover page.

| Free skill | Input | Output |
| --- | --- | --- |
| [CSV Header Comparison 1.0.1](skills/sheet-intake-lite/SKILL.md) | Two header-only UTF-8 CSVs | Shared and unmatched column names plus an editable mapping CSV |
| [Role-based Onboarding 1.0.0](skills/onboarding-task-desk/SKILL.md) | Start dates, role templates and optional progress in UTF-8 CSVs | Excel checklist, due-date handover and progress CSV for the next round |

## Install or run directly

Run from the project folder of a compatible agent.

```sh
npx skills add dapetpet/skillpay-free-tools
```

Use Python 3.9+ for CSV comparison and Python 3.11+ for onboarding. Both scripts use the Python standard library and also work after downloading the repository. [Installation and startup guide](docs/INSTALL.md)

## Worked examples

- [Compare two CSV exports before merging in Excel](docs/excel-csv-handoff.md). The synthetic exports share one heading and have four unmatched headings. Confirm the meaning of each proposed mapping.
- [Build a role-based onboarding and handover checklist](docs/onboarding-checklist.md). Follow two synthetic starters through six tasks and carry completed work into the next review.

![Actual CSV comparison for two synthetic header-only files](docs/csv-result.png)

![Actual role-based onboarding handover for two synthetic people](docs/onboarding-result.png)

Create header-only copies of sensitive tabular files before attaching them. Use internal identifiers and approved inputs for onboarding. The tools are available under the [public-use license](LICENSE).

## Related professional workflows

For consolidating workbooks, use the separate Excel consolidation and duplicate-review product. The attendance review product handles shift times and missing punches. [Alipay public shelf](https://skillpay.alipay.com/public/office-trade-tools) · [Excel consolidation](https://skillpay.alipay.com/shelf/product?productId=P0806000215835118&merchantId=2088502638152455) · [Attendance review](https://skillpay.alipay.com/shelf/product?productId=P0806000215838374&merchantId=2088502638152455)
