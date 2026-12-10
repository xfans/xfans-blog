{
  "title": "Xiaomi-OCR-0: official demo, examples, and evaluation",
  "date": "2026-09-30T00:00:00+08:00",
  "lastmod": "2026-12-10T00:00:00+08:00",
  "description": "See Xiaomi’s original handwritten formula, receipt, and calligraphy examples with reference output.",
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
      "name": "Official project and results",
      "url": "https://github.com/xiaomi-research/Xiaomi-OCR-0",
      "kind": "Official"
    },
    {
      "name": "Local web demo guide",
      "url": "https://github.com/xiaomi-research/Xiaomi-OCR-0/blob/main/demo/README.md",
      "kind": "Official"
    },
    {
      "name": "Official evaluation pipeline",
      "url": "https://github.com/xiaomi-research/Xiaomi-OCR-0/blob/main/evaluation_pipeline/README.md",
      "kind": "Official"
    }
  ]
}

## Summary

Xiaomi released the weights and technical report on September 30. The repository pairs sample images with reference Markdown, so you can inspect the examples without installing the model.

| Official example | Input | Reference output |
| --- | --- | --- |
| Handwritten formulas | [Image](https://github.com/xiaomi-research/Xiaomi-OCR-0/blob/main/example_pics/handwrite-formula.jpg) | [Markdown](https://github.com/xiaomi-research/Xiaomi-OCR-0/blob/main/example_pics/handwrite-formula.md) |
| Receipt | [Image](https://github.com/xiaomi-research/Xiaomi-OCR-0/blob/main/example_pics/receipt.jpg) | [Markdown](https://github.com/xiaomi-research/Xiaomi-OCR-0/blob/main/example_pics/receipt.md) |
| Thousand Character Classic | [Image](https://github.com/xiaomi-research/Xiaomi-OCR-0/blob/main/example_pics/qianziwen.jpeg) | [Markdown](https://github.com/xiaomi-research/Xiaomi-OCR-0/blob/main/example_pics/qianziwen.md) |

The local demo supports whole-page OCR, PDF parsing, and field extraction. The evaluation guide documents both whole-page recognition and a two-stage approach that starts with layout detection. These are Xiaomi’s examples; xfans.me did not run a comparison.
