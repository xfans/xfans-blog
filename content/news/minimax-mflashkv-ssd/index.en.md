{
  "title": "MiniMax open-sources MFlashKV for SSD-backed KV caches",
  "date": "2026-12-07T00:00:00+08:00",
  "lastmod": "2026-12-10T00:00:00+08:00",
  "description": "MiniMax released its NVMe SSD read/write engine for long-context inference.",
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
      "name": "Read MiniMax’s announcement",
      "url": "https://www.minimax.io/blog/mflashkv-open",
      "kind": "Official"
    },
    {
      "name": "Source code and paper",
      "url": "https://github.com/MiniMax-AI/MFlashKV",
      "kind": "Official"
    }
  ],
  "sources_in_body": true
}

On December 7, MiniMax open-sourced the remote NVMe SSD read/write engine behind MFlashKV. Used for long-context inference in M4, it lets the system keep some attention cache on SSD and reserve high-bandwidth memory for computation and frequently accessed blocks.

---

During decoding, the system fetches KV cache blocks from SSD as needed. MSA2 identifies those blocks two layers ahead so the accelerator can read them in batches while computation continues. MiniMax released the storage engine, not the complete M4 serving system.

MiniMax reported similar time per output token to its all-HBM baseline in its M4 test setup. The **99.4%** figure compares **storage cost per gigabyte** for SSD and HBM at average November 2026 prices, not the total cost of inference. The project also lists support for Huawei Ascend 950DT, whose AIV cores can submit batched reads and writes directly to local NVMe SSDs in the open implementation.

> In our MiniMax M4 tests, the SSD-backed KV cache matched the all-HBM baseline on metrics such as time per output token.

[MiniMax’s announcement](https://www.minimax.io/blog/mflashkv-open) · [Source code and paper](https://github.com/MiniMax-AI/MFlashKV)
