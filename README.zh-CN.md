# CSV 表头对照与新人入职清单

[English](README.md)

合并 Excel 之前，先检查两份导出的列名是否对得上。安排新人入职时，把到岗日和岗位模板展开成一张可交班的 Excel。两款免费工具均可独立运行，随包提供合成示例。

| 工具 | 提供什么 | 得到什么 |
| --- | --- | --- |
| [CSV 表头对照 1.0.1](skills/sheet-intake-lite/SKILL.md) | 两份只保留表头的 UTF-8 CSV | 同名列、各自独有列和可填写映射表 |
| [按岗位做入职清单 1.0.0](skills/onboarding-task-desk/SKILL.md) | 人员代号、到岗日、岗位模板与可选进度 | 入职 Excel、到期交接页和可续办 CSV |

## 安装和直接运行

在 Agent 项目目录运行以下命令，再选择需要的技能。表头工具需 Python 3.9+，入职工具需 Python 3.11+，都使用标准库。下载仓库也可以直接运行脚本。[安装与试跑教程](docs/INSTALL.md)

```sh
npx skills add dapetpet/skillpay-free-tools
```

## 按案例使用

- [Excel 合表前，先对照两份 CSV 表头](docs/excel-csv-handoff.zh-CN.md)。示例得到 1 个同名列和 4 个独有列，说明怎样确认字段用途。
- [用岗位模板生成新人入职与交班表](docs/onboarding-checklist.zh-CN.md)。示例为 2 人 6 项，说明怎样区分到期和逾期待办，以及如何承接上次进度。

![CSV 对照合成案例实跑结果](docs/csv-result.png)

![入职到期清单合成案例实跑结果](docs/onboarding-result.png)

敏感表先另存只含首行的副本，入职资料使用获准处理的代号和必要字段。按 [公开使用许可](LICENSE) 免费运行。

## 关联专业工具

实际合并工作簿并逐行查重，可选 Excel 合表工具。需要核对缺卡与跨夜工时，可选考勤复核。[支付宝公开货架](https://skillpay.alipay.com/public/office-trade-tools) · [Excel 合表查重](https://skillpay.alipay.com/shelf/product?productId=P0806000215835118&merchantId=2088502638152455) · [考勤工时复核](https://skillpay.alipay.com/shelf/product?productId=P0806000215838374&merchantId=2088502638152455)
