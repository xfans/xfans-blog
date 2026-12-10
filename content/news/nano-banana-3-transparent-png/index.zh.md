{
  "title": "Google 发布 Nano Banana 3，API 可直接生成透明 PNG",
  "date": "2026-12-08T00:00:00+08:00",
  "lastmod": "2026-12-10T00:00:00+08:00",
  "description": "新版生图模型支持原生 RGBA，可输出带透明通道的贴纸、图标和图层。",
  "translationKey": "nano-banana-3-transparent-png",
  "source_kind": "official",
  "topics": [
    "models",
    "api"
  ],
  "featured": false,
  "author": "xfans.me",
  "sources": [
    {
      "name": "Google",
      "url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/",
      "kind": "官方"
    },
    {
      "name": "Google Cloud",
      "url": "https://docs.cloud.google.com/gemini/platform/models/capabilities/transparent-images",
      "kind": "官方"
    }
  ]
}

**[Google 官方发布](https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/) · [官方演示视频](https://www.youtube.com/watch?v=Yi4oCQBBYg4) · [透明图开发文档](https://docs.cloud.google.com/gemini/platform/models/capabilities/transparent-images)**

12 月 8 日，Google 发布 Nano Banana 3。开发者可以通过 Gemini 平台直接请求带透明通道的 PNG，用于贴纸、图标或游戏道具。也可以把合成图拆成背景和对齐的透明前景图层。

Google Cloud 的[开发者示例](https://cloud.google.com/blog/topics/developers-practitioners/devs-guide-to-nano-banana-3)展示了如何请求透明背景。拿到输出后可叠在深浅两种底色上看边缘，或直接检查文件的 alpha 通道。API 接入条件以 Google 的入口说明为准。
