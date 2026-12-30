# Peach Radar · 小红书美妆内容分析工具

[在线体验](https://peach-radar-beauty.liutroye508.chatgpt.site/) · [直接导入截图](https://peach-radar-beauty.liutroye508.chatgpt.site/#scan) · [个人作品集](https://peach-boutique-dress-up-k75.liutroye508.chatgpt.site/#projects)

做美妆选题时，点赞高的笔记未必回答了读者最关心的问题。Peach Radar 把账号对比、笔记表现和留言分类放在同一个工作台，帮助运营者提出下一轮值得测试的选题。

## 三分钟体验

1. 选择内置样本，对比 6 位博主各 10 篇笔记的点赞中位数，再看同类笔记的封面、标题和收藏表现。
2. 翻看 120 条匿名留言的分类。例如，14 条涉及型号与色号，9 条涉及使用方法。可以把单品介绍拆成「怎么选色」与「怎么用」两篇，后续用收藏和提问情况验证。样本观察不能直接推断销量或人群偏好。
3. 打开截图录入，选择有权使用的电脑端主页截图。保留昵称、粉丝栏、整排标题和点赞行，逐条核对后保存。
4. 另一天用同一主页链接和相同笔记编号再录入，比较两次记录并导出。历史趋势需要至少两次采样。主页链接用于匹配档案，不会自动抓取平台数据。

## 设计与实现

- **多列识别**　先定位封面和标题区域，再按卡片匹配点赞数。主页昵称不清时尝试从重复的作者名补全。金额、表情和中英文混排仍需复核。
- **统计口径**　主页没有显示的单篇收藏和评论留空。账号累计获赞与收藏不能代替单篇数据。内置研究样本与模拟记录分开标注。
- **浏览器端运行**　HTML、CSS、JavaScript 和 Canvas 处理页面与截图。识别在浏览器内完成，首次加载模型与运行时约 21 MB。记录保存在当前浏览器，请及时导出备份。

## 本地运行

下载仓库并解压，在项目目录执行以下命令，需要 Python 3。

```sh
python -m http.server 8080 --bind 127.0.0.1
```

访问 http://127.0.0.1:8080/ 。请使用支持 WebAssembly SIMD 的现代浏览器。直接双击 HTML 可能无法加载模型。也可以把项目根目录部署到静态托管服务，无需配置 API 密钥。

运行 `node verify.cjs` 校验样本条数、笔记关联和模型文件。该脚本不测试 OCR 准确率。

## 源码与依赖

- `index.html` 包含界面、样本、统计、导入导出与截图分区逻辑。
- `reader.js` 负责文本行预处理、模型推理和解码。
- [ONNX Runtime Web 1.17.3](https://www.npmjs.com/package/onnxruntime-web/v/1.17.3) 提供 JS 和 WASM 运行时，见 LICENSE-ORT.txt。
- [PaddleOCR](https://github.com/PaddlePaddle/PaddleOCR) 的 PP-OCRv4 中文识别模型和字典来自 [@gutenye/ocr-models 1.4.2](https://www.npmjs.com/package/@gutenye/ocr-models/v/1.4.2)，见 LICENSE-PaddleOCR.txt。

本项目用于个人作品展示和研究，与小红书无官方合作关系。内置样本是特定时间的公开观察记录，不能代表实时数据。
