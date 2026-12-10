{
  "title": "MiniMax puts KV cache on SSDs. What does 99.4% actually save?",
  "date": "2026-12-07T00:00:00+08:00",
  "lastmod": "2026-12-10T00:00:00+08:00",
  "description": "MFlashKV uses prefetching to place some KV cache on NVMe SSDs. The 99.4% figure is a storage comparison, not a reduction in the whole inference bill.",
  "translationKey": "minimax-mflashkv-ssd",
  "source_kind": "official",
  "topics": [
    "models",
    "open"
  ],
  "featured": true,
  "author": "xfans.me",
  "facts": [
    {
      "label": "What it does",
      "value": "Expand KV-cache capacity for long-context inference."
    },
    {
      "label": "How to try it",
      "value": "Read the code and paper; check the hardware and serving stack first."
    },
    {
      "label": "Who it is for",
      "value": "Developers working on long-context or high-concurrency inference."
    },
    {
      "label": "Limitations",
      "value": "99.4% compares storage media per GB."
    }
  ],
  "sources": [
    {
      "name": "MiniMax 官方公告 / announcement",
      "url": "https://www.minimax.io/blog/mflashkv-open",
      "kind": "Source"
    },
    {
      "name": "MFlashKV 源码与论文 / repository and paper",
      "url": "https://github.com/MiniMax-AI/MFlashKV",
      "kind": "Source"
    }
  ]
}

MiniMax [released the MFlashKV I/O engine](https://www.minimax.io/blog/mflashkv-open) on December 7. Two questions matter: where does the cache live, and can the accelerator fetch it in time?

## What stays on the SSD?

The KV cache holds intermediate attention data so an LLM can reuse previous context instead of recomputing it. Many long sessions can consume a substantial amount of high-bandwidth memory (HBM). MFlashKV places some cache blocks on NVMe SSDs and retrieves them when needed. It does not mean the model's weights all move to SSD.

## How can slower storage keep up?

MiniMax says its MSA2 sparse attention selects the needed cache blocks two layers ahead. The system can enqueue a batch of reads while the current layer is computing, then consume the blocks when the later layer needs them. If the data does not arrive in time, I/O latency becomes visible. This is model and infrastructure co-design, not a drop-in SSD upgrade.

## What does 99.4% buy?

MiniMax compares storage media **per GB** using November 2026 prices. It also reports similar time per output token against an all-HBM baseline in its M4 setup. Neither result demonstrates a 99.4% reduction in the overall bill or guarantees first-token and tail latency on another system.

For a capacity decision, hold model, context and concurrency constant. Measure time to first token, time per output token, throughput and peak HBM together. Then include the hardware cost and check which accelerators the [open implementation](https://github.com/MiniMax-AI/MFlashKV) supports.
