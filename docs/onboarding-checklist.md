# Build a role-based onboarding checklist in Excel

[简体中文](onboarding-checklist.zh-CN.md)

A useful onboarding handover tells the next coordinator who owns each task, when it is due, and what is still open. Start with a role template and the minimum authorized staff information.

## Worked example

1. Use the three [synthetic input files](../skills/onboarding-task-desk/examples/) and set the observation date to November 3, 2026. The templates cover common tasks and role-specific tasks.
2. Run the [onboarding example](INSTALL.md). Its Excel workbook and handover page show 2 people and 6 tasks, with 2 overdue and open, and 1 open and due that day.
3. For the next review, copy progress-next.csv to progress.csv. Retain the identifiers and task fingerprints and update completion dates. A changed role or template sends the old work to the history review tab.

![Actual handover from the two-person synthetic example](onboarding-result.png)

Use aliases or internal IDs, and share the workbook with authorized coordinators. The separate attendance tool is for missing punches and overnight work hours after staff are onboarded. [Attendance review product](https://skillpay.alipay.com/shelf/product?productId=P0806000215838374&merchantCode=office-trade-tools)
