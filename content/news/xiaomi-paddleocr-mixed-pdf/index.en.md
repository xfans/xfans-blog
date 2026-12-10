{
  "title": "Should a mixed PDF OCR only its scanned pages? A Xiaomi and PaddleOCR test plan",
  "date": "2026-12-03T00:00:00+08:00",
  "lastmod": "2026-12-10T00:00:00+08:00",
  "description": "Download one two-page PDF, its expected output and a comparison plan before judging either OCR model.",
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
      "label": "What it does",
      "value": "Compare direct extraction and page-level OCR on one PDF."
    },
    {
      "label": "How to try it",
      "value": "Run direct, auto and ocr on the fixture, then parse it with PaddleOCR."
    },
    {
      "label": "Who it is for",
      "value": "Developers processing handouts, tables and scans."
    },
    {
      "label": "Limitations",
      "value": "A reproduction plan, not invented benchmark results."
    }
  ],
  "sources": [
    {
      "name": "小米 OCR 模型与日期 / model and dates",
      "url": "https://github.com/xiaomi-research/Xiaomi-OCR-0",
      "kind": "Source"
    },
    {
      "name": "Any2Markdown modes",
      "url": "https://github.com/SeerRay-Lab/Any2Markdown",
      "kind": "Source"
    },
    {
      "name": "PaddleOCR-VL 1.8 model card",
      "url": "https://huggingface.co/PaddlePaddle/PaddleOCR-VL-1.8",
      "kind": "Source"
    }
  ]
}

For a PDF with both a text layer and scanned pages, start by asking which pages need OCR at all. Xiaomi OCR weights arrived in September; the Any2Markdown announcement in November was separate. PaddleOCR-VL 1.8 was available on December 3. Compare these tools on one inspectable task instead of ranking two unrelated benchmark tables.

## Download the test file

[Download the two-page mixed PDF](/news-assets/mixed-ocr-fixture.pdf). It is synthetic and contains no private information. Page one has selectable text including `Unit 02`. Page two is an image containing `Item | Count`, `Pencil | 7`, `Eraser | 3` and `3 × 7 = 21`. Copying text should miss page two.

## Keep the input fixed

Configure a model using the [Any2Markdown instructions](https://github.com/SeerRay-Lab/Any2Markdown), then run:

```bash
any2md mixed-ocr-fixture.pdf --parse-mode direct
any2md mixed-ocr-fixture.pdf --parse-mode auto
any2md mixed-ocr-fixture.pdf --parse-mode ocr
```

Use `direct` to check what the text layer yields, `auto` to check which pages are routed to OCR, and `ocr` as an all-pages comparison. Run the same file through the local example or public demo linked in the [PaddleOCR-VL 1.8 model card](https://huggingface.co/PaddlePaddle/PaddleOCR-VL-1.8). Export the Markdown. Only upload public test fixtures to hosted demos.

## Score the result

Check page-one text, table cell positions, the multiplication sign, failed pages and elapsed time. Separate cold model loading from warm runs. A successful process exit is not proof that both pages were parsed.

This is a two-page acceptance test, not an xfans.me benchmark. It tests mixed **pages**, not mixed text and images within a single page; that needs a separate fixture.
