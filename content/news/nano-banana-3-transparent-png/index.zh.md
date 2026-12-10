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
      "name": "Google 官方发布",
      "url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/",
      "kind": "官方"
    },
    {
      "name": "官方演示视频",
      "url": "https://www.youtube.com/watch?v=Yi4oCQBBYg4",
      "kind": "官方"
    },
    {
      "name": "透明图开发文档",
      "url": "https://docs.cloud.google.com/gemini/platform/models/capabilities/transparent-images",
      "kind": "官方"
    }
  ],
  "sources_in_body": true
}

12 月 8 日，Google 发布 Nano Banana 3。新模型可以生成带真实透明通道的 PNG，适合需要直接叠在其他画面上的贴纸、图标和游戏素材。

---

- **透明图片**：Gemini 平台支持四通道 RGBA PNG，既能从文字生成透明素材，也能从现有图片提取前景。需要透明输出时，可明确选择透明背景和 PNG；JPEG 无法保留透明通道。
- **图层和编辑**：模型可以把一张合成图拆成背景和对齐的透明前景层，也支持用遮罩修改指定区域。Google 的型号文档列出了最高 8K 输出和可编辑分层 SVG。
- **入口**：Google 向 Gemini 应用等产品推送该模型，开发者可通过 Gemini 平台或付费 Gemini API 使用。不同入口开放的编辑能力以各自文档为准。[Google 官方演示](https://www.youtube.com/watch?v=Yi4oCQBBYg4)

> 4-channel RGBA PNG cutouts with transparent backgrounds

[Google Cloud 官方文档（英文）](https://docs.cloud.google.com/gemini/platform/models/capabilities/transparent-images) · [Google 官方发布](https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/)
