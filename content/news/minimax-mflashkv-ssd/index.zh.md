{
  "title": "MiniMax 开源 MFlashKV：SSD 存储 KV 缓存",
  "date": "2026-12-07T00:00:00+08:00",
  "lastmod": "2026-12-10T00:00:00+08:00",
  "description": "MiniMax 发布了面向长上下文推理的 NVMe SSD 读写引擎。",
  "translationKey": "minimax-mflashkv-ssd",
  "source_kind": "official",
  "topics": [
    "models",
    "open"
  ],
  "featured": true,
  "author": "xfans.me",
  "sources": [
    {
      "name": "读 MiniMax 官方原文",
      "url": "https://www.minimax.io/blog/mflashkv-open",
      "kind": "官方"
    },
    {
      "name": "源码与论文",
      "url": "https://github.com/MiniMax-AI/MFlashKV",
      "kind": "官方"
    }
  ]
}

## 总结

12 月 7 日，MiniMax 开源了 MFlashKV 中的远程 NVMe SSD 读写引擎。官方原文附 M4 的测试图，以及 SSD 与 HBM 的每 GB 成本口径。

## 原文摘录

> In our MiniMax M4 tests, the SSD-backed KV cache matched the all-HBM baseline on metrics such as time per output token.

[MiniMax 官方公告（英文）](https://www.minimax.io/blog/mflashkv-open)
