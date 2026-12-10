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
  ],
  "sources_in_body": true
}

12 月 7 日，MiniMax 开源了 MFlashKV 的远程 NVMe SSD 读写引擎。它服务于 M4 的长上下文推理，让一部分注意力缓存放到 SSD，显存留给计算和高频访问的缓存。

---

在 MiniMax 的方案里，生成端会按需把 KV 缓存块从 SSD 读回来。MSA2 提前两层选出未来需要的块，硬件一边批量读取，一边继续计算，从而把部分读盘等待藏在计算过程里。开源的是这个读写引擎，不是整套 M4 系统。

MiniMax 称，在自己的 M4 测试配置下，使用 SSD 后的单输出 token 耗时与全显存方案接近。公告里的 **99.4%** 比的是 2026 年 11 月均价下 SSD 与 HBM **每 GB 的介质成本**，并不是总推理成本降了 99.4%。项目还列出昇腾 950DT 支持，公开的实现可让 AIV 核直接对本地 NVMe SSD 发起批量读写。

> In our MiniMax M4 tests, the SSD-backed KV cache matched the all-HBM baseline on metrics such as time per output token.

[MiniMax 官方公告（英文）](https://www.minimax.io/blog/mflashkv-open) · [源码与论文](https://github.com/MiniMax-AI/MFlashKV)
