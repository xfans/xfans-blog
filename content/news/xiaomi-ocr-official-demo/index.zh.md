{
  "title": "小米 Xiaomi-OCR-0：官方演示、样例与评测",
  "date": "2026-09-30T00:00:00+08:00",
  "lastmod": "2026-12-10T00:00:00+08:00",
  "description": "直接看小米 GitHub 上的手写公式、收据和《千字文》输入与参考输出。",
  "translationKey": "xiaomi-ocr-official-demo",
  "source_kind": "official",
  "topics": [
    "models",
    "open"
  ],
  "featured": false,
  "author": "xfans.me",
  "sources": [
    {
      "name": "官方项目与指标",
      "url": "https://github.com/xiaomi-research/Xiaomi-OCR-0/blob/main/README_zh.md",
      "kind": "官方"
    },
    {
      "name": "本地网页演示指南",
      "url": "https://github.com/xiaomi-research/Xiaomi-OCR-0/blob/main/demo/README.md",
      "kind": "官方"
    },
    {
      "name": "官方评测流程",
      "url": "https://github.com/xiaomi-research/Xiaomi-OCR-0/blob/main/evaluation_pipeline/README_zh.md",
      "kind": "官方"
    },
    {
      "name": "Xiaomi Research GitHub",
      "url": "https://github.com/xiaomi-research/Xiaomi-OCR-0",
      "kind": "官方"
    }
  ]
}

## 总结

小米在 9 月 30 日公开了 Xiaomi-OCR-0 的权重和技术报告。GitHub 已经放好输入图片和对应的参考 Markdown，可以直接点开看，不必先装模型。

| 官方样例 | 输入 | 参考输出 |
| --- | --- | --- |
| 手写公式 | [图片](https://github.com/xiaomi-research/Xiaomi-OCR-0/blob/main/example_pics/handwrite-formula.jpg) | [Markdown](https://github.com/xiaomi-research/Xiaomi-OCR-0/blob/main/example_pics/handwrite-formula.md) |
| 收据 | [图片](https://github.com/xiaomi-research/Xiaomi-OCR-0/blob/main/example_pics/receipt.jpg) | [Markdown](https://github.com/xiaomi-research/Xiaomi-OCR-0/blob/main/example_pics/receipt.md) |
| 《千字文》 | [图片](https://github.com/xiaomi-research/Xiaomi-OCR-0/blob/main/example_pics/qianziwen.jpeg) | [Markdown](https://github.com/xiaomi-research/Xiaomi-OCR-0/blob/main/example_pics/qianziwen.md) |

官方网页 Demo 在本地运行，可试整页 OCR、PDF 解析和字段提取。想复现评测，按仓库里的评测说明区分整页识别和先做版面检测的两阶段流程。以上样例来自小米，本站没有跑对比测试。
