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
  ]
}

## Summary

Google released Nano Banana 3 on December 8. On the Gemini platform, developers can request a PNG with an alpha channel for assets such as stickers, icons, and game props. The model can also separate a composite image into a background and aligned transparent foreground layers.

Google Cloud’s [developer example](https://cloud.google.com/blog/topics/developers-practitioners/devs-guide-to-nano-banana-3) shows how to request transparency. To check an output, inspect the alpha channel or place the asset against both light and dark backgrounds. API access requirements depend on which Google product you use.

## Original excerpt

> 4-channel RGBA PNG cutouts with transparent backgrounds

[Google Cloud documentation](https://docs.cloud.google.com/gemini/platform/models/capabilities/transparent-images)
