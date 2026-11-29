# SkillPay Free Tools

[简体中文](README.zh-CN.md)

Two free office skills with synthetic examples.

| Skill | Supply | Receive |
| --- | --- | --- |
| [CSV Header Comparison 1.0.1](skills/sheet-intake-lite/SKILL.md) | Two UTF-8 header-only CSVs | Shared and unmatched columns and an editable mapping table |
| [Role-based Onboarding 1.0.0](skills/onboarding-task-desk/SKILL.md) | Role templates, start dates and optional progress in three CSVs | An Excel checklist, a handover page and a progress CSV for the next round |

Run from your project folder and choose the tool you need. You can also run the scripts directly after cloning. [Installation and sample instructions](docs/INSTALL.md)

```sh
npx skills add dapetpet/skillpay-free-tools
```

## Sample results

![Actual header comparison for two synthetic header-only files](docs/csv-result.png)

![Actual onboarding output for two synthetic people and six tasks](docs/onboarding-result.png)

For sensitive tables, make header-only copies before attaching files. For onboarding, use internal identifiers and keep the handovers within your organization's access rules. The tools are available under the [public-use license](LICENSE).

For workbook consolidation or attendance review, see the [Alipay public shelf](https://skillpay.alipay.com/public/office-trade-tools), [Excel consolidation](https://skillpay.alipay.com/shelf/product?productId=P0806000215835118&merchantId=2088502638152455) or [Attendance review](https://skillpay.alipay.com/shelf/product?productId=P0806000215838374&merchantId=2088502638152455).
