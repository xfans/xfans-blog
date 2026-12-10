{
  "title": "混合 PDF 只给扫描页做 OCR？用同一份样例比较小米 OCR 和 PaddleOCR",
  "date": "2026-12-03T00:00:00+08:00",
  "lastmod": "2026-12-10T00:00:00+08:00",
  "description": "附同一份两页 PDF、标准答案和比较步骤。先确认哪一页需要 OCR，再谈哪个模型更准。",
  "translationKey": "xiaomi-paddleocr-mixed-pdf",
  "source_kind": "practice",
  "topics": [
    "models",
    "open",
    "practice"
  ],
  "featured": false,
  "author": "xfans.me",
  "facts": [
    {
      "label": "能做什么",
      "value": "比较混合 PDF 的直接提取和按页 OCR。"
    },
    {
      "label": "怎么试",
      "value": "用随文样例跑 direct、auto、ocr，再用 PaddleOCR 解析。"
    },
    {
      "label": "适合谁",
      "value": "处理讲义、表格和扫描件的开发者。"
    },
    {
      "label": "限制",
      "value": "提供复现方案，没有编造模型实测数据。"
    }
  ],
  "sources": [
    {
      "name": "小米 OCR 模型与日期 / model and dates",
      "url": "https://github.com/xiaomi-research/Xiaomi-OCR-0",
      "kind": "原文"
    },
    {
      "name": "Any2Markdown modes",
      "url": "https://github.com/SeerRay-Lab/Any2Markdown",
      "kind": "原文"
    },
    {
      "name": "PaddleOCR-VL 1.8 model card",
      "url": "https://huggingface.co/PaddlePaddle/PaddleOCR-VL-1.8",
      "kind": "原文"
    }
  ]
}

对一份有文字层也有扫描页的 PDF，最先该问的不是「哪个 OCR 排名高」，而是「哪些页根本不需要 OCR」。小米 OCR 权重在 9 月发布，11 月的 Any2Markdown 接入是另一件事；PaddleOCR-VL 1.8 则在 12 月 3 日可用。把它们放在同一个可检查的任务上，比摘两张跑分表更有用。

## 先下测试文件

[下载两页混合 PDF](/news-assets/mixed-ocr-fixture.pdf)（自制、无隐私数据）。第一页有可复制的 `Unit 02`；第二页只有图像，包含两列表格 `Item | Count`、`Pencil | 7`、`Eraser | 3`，以及公式 `3 × 7 = 21`。只靠复制粘贴应该读不到第二页文字。

## 保持输入相同

按 [Any2Markdown 安装文档](https://github.com/SeerRay-Lab/Any2Markdown)接好模型后，分别运行：

```bash
any2md mixed-ocr-fixture.pdf --parse-mode direct
any2md mixed-ocr-fixture.pdf --parse-mode auto
any2md mixed-ocr-fixture.pdf --parse-mode ocr
```

`direct` 检查文本层能拿到什么，`auto` 检查哪些页被送去识别，`ocr` 则对照全页识别。再用 [PaddleOCR-VL 1.8 的本地示例或在线 Demo](https://huggingface.co/PaddlePaddle/PaddleOCR-VL-1.8)处理同一份文件，导出 Markdown。在线演示只上传这类公开样本，不上传学校讲义或个人文件。

## 结果怎么记？

逐项记下：第一页文字是否完整；第二页每个单元格是否归到正确行列；公式是否缺乘号；有没有失败页；耗时是否含启动和模型加载。程序返回成功，不代表两页都解析成功。首次加载和后续热跑也分开记。

这是可复现的两页验收，不是本站的跑分。它能检查混合**页**，不能证明同一页里混着文字和图片时也会正确识别。要覆盖那种情况，再单独加第三份混合内容样例。
