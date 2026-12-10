{
  "title": "Google releases Nano Banana 3 with native transparent PNG output",
  "date": "2026-12-08T00:00:00+08:00",
  "lastmod": "2026-12-10T00:00:00+08:00",
  "description": "The new image model can generate RGBA stickers, icons, and foreground layers.",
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
      "name": "Google’s announcement",
      "url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/",
      "kind": "Official"
    },
    {
      "name": "Official video",
      "url": "https://www.youtube.com/watch?v=Yi4oCQBBYg4",
      "kind": "Official"
    },
    {
      "name": "Transparency documentation",
      "url": "https://docs.cloud.google.com/gemini/platform/models/capabilities/transparent-images",
      "kind": "Official"
    }
  ],
  "sources_in_body": true
}

On December 8, Google announced Nano Banana 3. Its image API can return PNGs with a real alpha channel, useful for stickers, icons, and game assets that need to be placed over other artwork.

---

- **Transparent images:** The Gemini platform returns four-channel RGBA PNG cutouts, whether you generate an asset from text or extract a subject from an existing image. Request transparent background and PNG output when you need an alpha channel; JPEG cannot carry it.
- **Layers and editing:** The model can separate a composite into a background and aligned transparent foreground layers. It can also edit a masked region. Google’s model documentation lists output up to 8K and editable layered SVGs.
- **Availability:** Google is rolling the model out across products including the Gemini app. Developers can use it on the Gemini platform and the paid Gemini API tier. Feature availability varies by entry point. [Google’s official video](https://www.youtube.com/watch?v=Yi4oCQBBYg4)

> 4-channel RGBA PNG cutouts with transparent backgrounds

[Google Cloud documentation](https://docs.cloud.google.com/gemini/platform/models/capabilities/transparent-images) · [Google’s announcement](https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/)
