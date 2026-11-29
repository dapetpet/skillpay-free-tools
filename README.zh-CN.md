# SkillPay 免费工具

[English](README.md)

两款可独立运行的办公技能，随包示例都是合成资料。

| 工具 | 提供什么 | 得到什么 |
| --- | --- | --- |
| [CSV 表头对照 1.0.1](skills/sheet-intake-lite/SKILL.md) | 两份只保留表头的 UTF-8 CSV | 同名列、两边独有列和可填写的映射表 |
| [按岗位做入职清单 1.0.0](skills/onboarding-task-desk/SKILL.md) | 人员代号和到岗日、岗位模板和可选进度 | 入职 Excel、到期交接页和进度 CSV |

从 Agent 的项目目录运行下方命令，选择所需工具。也可以下载仓库后用 Python 直接运行。[安装和试跑教程](docs/INSTALL.md)

```sh
npx skills add dapetpet/skillpay-free-tools
```

![CSV 表头对照实际合成结果](docs/csv-result.png)

![按岗位生成入职表实际合成结果](docs/onboarding-result.png)

敏感表先另存只含首行的副本。入职工具用代号和最少必要字段，交接结果按组织权限保管。两款按 [公开使用许可](LICENSE) 免费运行。

需要合并多张表并查重、或做出勤复核时，可另选专业工具。[支付宝公开货架](https://skillpay.alipay.com/public/office-trade-tools) · [Excel 合表查重](https://skillpay.alipay.com/shelf/product?productId=P0806000215835118&merchantId=2088502638152455) · [考勤工时复核](https://skillpay.alipay.com/shelf/product?productId=P0806000215838374&merchantId=2088502638152455)
