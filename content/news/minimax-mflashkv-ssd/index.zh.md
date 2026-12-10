{
  "title": "MiniMax 把 KV Cache 放到 SSD，99.4% 到底省的是什么？",
  "date": "2026-12-07T00:00:00+08:00",
  "lastmod": "2026-12-10T00:00:00+08:00",
  "description": "MFlashKV 用提前读取把一部分 KV 缓存放到 NVMe SSD。省的是每 GB 缓存存储成本，不是整个推理账单。",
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
      "label": "能做什么",
      "value": "扩展长上下文推理的 KV 缓存容量。"
    },
    {
      "label": "怎么试",
      "value": "看代码与论文，先确认硬件和推理栈。"
    },
    {
      "label": "适合谁",
      "value": "关注长上下文、高并发推理的开发者。"
    },
    {
      "label": "限制",
      "value": "99.4% 是存储介质每 GB 价格对比。"
    }
  ],
  "sources": [
    {
      "name": "MiniMax 官方公告 / announcement",
      "url": "https://www.minimax.io/blog/mflashkv-open",
      "kind": "原文"
    },
    {
      "name": "MFlashKV 源码与论文 / repository and paper",
      "url": "https://github.com/MiniMax-AI/MFlashKV",
      "kind": "原文"
    }
  ]
}

12 月 7 日，MiniMax [公开了 MFlashKV 的读写引擎](https://www.minimax.io/blog/mflashkv-open)。决定要不要关注它，先把两个问题分开：**缓存放在哪**，以及**要用的时候来不来得及读**。

## 放到 SSD 的是什么？

模型每生成一个 token，都要利用先前上下文。KV Cache 保存已经算好的注意力相关数据，避免反复计算。多个长会话并发时，缓存容易占掉大块高带宽显存（HBM）。MFlashKV 把可以延后读取的缓存块放到 NVMe SSD，再按需拿回。模型权重并没有因此全搬到 SSD。

## SSD 慢，为什么还可能跟上？

关键不是让 SSD 变成显存，而是**提前知道下一步读什么**。MiniMax 的 MSA2 可以提前两层选出所需缓存块，读取和当前计算并行。可以把它想成一条流水线：

1. 选出后面计算会用到的缓存块。
2. 批量提交异步读取。
3. 当前层继续计算，后面一层需要时再消费已读回的块。

这依赖稀疏注意力和相应的推理、存储实现。读不及就会暴露 I/O 等待，并不是只要插一块 SSD 就能复现。

## 99.4% 该怎么看？

这是按 2026 年 11 月均价比较 **SSD 和 HBM 的每 GB 存储成本**。MiniMax 还报告，在它的 M4 配置里，每输出 token 的时间接近全 HBM 基线。这是厂商在特定配置下的结果，不能推出首 token 延迟、P95 或总成本也下降了同样比例。

如果你要做选型，先拿同一模型、上下文长度和并发量对比**首 token 延迟、每输出 token 时间、吞吐量、HBM 占用**，再把 SSD 和设备成本一起算进去。[开源仓库](https://github.com/MiniMax-AI/MFlashKV)也能帮助你核对实现支持的硬件。
