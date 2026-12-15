# 在本机处理自有文件 · Local file tools

[Excel 合并](https://dapetpet.github.io/skillpay-free-tools/office-file-practice/excel-merge.html#local) 支持 2–4 个字段一致的单表文件。[图片压缩](https://dapetpet.github.io/skillpay-free-tools/office-file-practice/image-compress.html#local) 每次处理一张静态 JPG 或 PNG。文件留在浏览器。下列整包实操使用合成案例。

# Excel 合并、图片压缩和会议纪要 · 合成实操

整包解压后，用 Chrome 或 Edge 双击打开 index.html。在旧包内切换班次、图片宽度和纪要范围，生成 XLSX、JPEG、DOCX。旧包练习仅用合成材料。当前网页另有可处理自有文件的合表和压图入口。打开表格或文字文档可用兼容 Office 的阅读器。

## 完整结果

full-results 下的九个文件，来自三款已登记商品 1.0.0 在本机处理 inputs 内合成数据的一次实际运行。三组固定练习独立展示班次、尺寸和文稿范围选择。在线免费工具还能处理自有的同表头 XLSX 和单张 JPG / PNG。跨表头映射、批量处理和自有会议文字整理另见正式商品。

| 任务 | 输入 | 完整结果 | 运行正式商品的条件 |
|---|---|---|---|
| Excel 合并 | inputs/excel 下两份 XLSX 领用表和已确认映射 | merged.xlsx 两个工作表和 audit.json。晨班 2 行、晚班 3 行，共 5 行，含 1 条隐藏数据行。 | Python 3.11+、本地读写及相应 Agent。执行前确认表头、列含义与隐藏行。 |
| 图片压缩 | inputs/image 下两张原创几何 PNG 和交付规格 | images-delivery.zip、manifest.csv、summary.json、source-map.json。两张结果共 33,794 字节；蓝图变小、绿图变大。 | Python 3.9+、Pillow 10+ 及本地读写，只处理获得授权的静态图片。字节目标需实际核对。 |
| 会议纪要转 Word | inputs/minutes 下虚构摘录与已审阅提炼结果 | minutes.docx、action-tracker.csv、trace.json。包含 1 项决议、2 项行动、1 个待确认问题。 | 本次核对采用 Python 3.11 和可执行本地脚本的 Agent，从文字摘录开始。未确定日期维持待确认。 |

## 对应商品

- Excel 合并。WorkBuddy 原号 os_6277ddec308d75be。[支付宝原商品](https://skillpay.alipay.com/shelf/product?productId=P0806000215820281&merchantCode=office-trade-tools) · [WorkBuddy ¥9](https://www.workbuddy.cn/share/asset?shareCode=FA8ttqvwUctGH5vcjSeEyE&sig=dI1ubmNbUCGrlxtH)
- 图片压缩。WorkBuddy 原号 os_7718d321f37878f0。[支付宝原商品](https://skillpay.alipay.com/shelf/product?productId=P0806000215824945&merchantCode=office-trade-tools) · [WorkBuddy ¥9](https://www.workbuddy.cn/share/asset?shareCode=fWqW9OKpWMsRxVLSSaswGb&sig=cHNVtcMY-CHk5WVm)
- 会议纪要。WorkBuddy 原号 os_13ac4eb3c5fc18b5。[支付宝原商品](https://skillpay.alipay.com/shelf/product?productId=P0806000215814811&merchantCode=office-trade-tools) · [WorkBuddy ¥9](https://www.workbuddy.cn/share/asset?shareCode=aQSlyqDpYnJpdmnosqAgMp&sig=K38swBf02SyTke5F)

网页演练无需登录、模型 API、服务器或本地 Python。正式商品需相应宿主与本地运行条件，平台账户、模型用量及买家权益以各原号的实际条款为准。固定图片练习使用一张合成 PNG，不涉及视频。会议练习只用固定文字，不支持上传会议记录或录音转写。商品当前售价及买家权益见各平台原号详情。inputs 内数据为合成案例。公开包采用 SkillPay Free Tools Public Use License 1.0 的免费自用与机构内部业务使用条款，适用于本案例页、合成材料及输出。可在个人或业务中使用生成结果，复制时保留许可。转售和额外分发需另获许可。见随附 LICENSE.txt。

## English

Extract the entire archive and open index.html in Chrome or Edge. Try both source sheets or a single region, choose a JPEG width, or export a decisions-and-actions Word document. The three exercises in the original ZIP use synthetic data. The current browser pages also let you merge 2–4 single-sheet XLSX files with matching headers or resize one still JPG or PNG locally. The minutes exercise still uses fixed text. The full-results directory contains the original outputs from three version 1.0.0 product runs on the included sample inputs. The standalone exercise uses its own small implementation. Product IDs above lead to the original listings.
