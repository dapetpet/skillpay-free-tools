# 把售后段落做成可以改的流程图

先找每个判断的触发条件，再找它会通向的出口。补拿凭证、正常结案和异常归档要独立标出。如果某一步有多个去向，给它写成明确的判断节点。遇到返回箭头，标清回到哪一步和为什么要复验。

在一份合成换货案例里，经办人先核凭证，再看仓库库存，最后检查签收。补件回到凭证核对，到货后回到库存核对。出图包含 13 个节点、16 条连线、两条回路和三个出口。同事可改编辑源，再查看逐线出处表，确认每条箭头在原说明里都有依据。

[用包裹分支练习试两条路径](https://dapetpet.github.io/skillpay-free-tools/parcel-branch-game/)。先走一次返工，再试异常出口，最后下载原创结案贴纸。另有[表格出图前的缺值练习](monthly-chart-gaps.zh-CN.md)及[实际可购买的短视频剪辑工作流](https://skillpay.alipay.com/shelf/product?productId=P0806000215847877&merchantCode=office-trade-tools)，可对照源文件与成品的检查方式。

## 对应付费商品

这篇教程的练习可以免费完成。需要把自己的 SOP 交付成可编辑源、SVG、高清图和逐线出处时，可查看[支付宝《文字变流程图》详情](https://skillpay.alipay.com/shelf/product?productId=P0806000215844614&merchantCode=office-trade-tools)。本地运行需要 Python、Pillow 和可用字体。
