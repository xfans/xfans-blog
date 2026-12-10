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
  ]
}

## Summary

On December 7, MiniMax opened the remote NVMe SSD engine used in MFlashKV. The announcement includes the M4 test charts and explains how it compares SSD and HBM costs per gigabyte.

## Original excerpt

> In our MiniMax M4 tests, the SSD-backed KV cache matched the all-HBM baseline on metrics such as time per output token.

[MiniMax’s announcement](https://www.minimax.io/blog/mflashkv-open)
