{
  "title": "GPT-6.3 Astra 开始推送，Codex 可用持续模式跑长任务",
  "date": "2026-12-12T14:07:00+08:00",
  "description": "GPT-6.3 Astra 开始向符合条件的 ChatGPT 和 Codex 用户推送，也已进入 API 和 OpenRouter。Responses API 的持续推理测试版可为单次任务设 24 小时截止时间。",
  "translationKey": "gpt-6-3-astra-persistent-mode",
  "source_kind": "official",
  "topics": [
    "models",
    "api",
    "coding"
  ],
  "featured": true,
  "author": "xfans.me",
  "sources_in_body": true,
  "cover_image": "news-assets/dec12/astra-persistent.svg",
  "cover_alt": "持续模式围绕同一目标循环尝试、检查、调整，直到完成或到达截止时间",
  "cover_caption": "xfans.me 制图",
  "sources": [
    {
      "name": "OpenAI 官方公告",
      "url": "https://openai.com/index/introducing-gpt-6-3-astra/",
      "kind": "出处"
    },
    {
      "name": "Responses API 文档",
      "url": "https://developers.openai.com/api/docs/guides/persistent-reasoning",
      "kind": "出处"
    },
    {
      "name": "模型与定价",
      "url": "https://developers.openai.com/api/docs/models/gpt-6.3-astra",
      "kind": "出处"
    },
    {
      "name": "OpenRouter",
      "url": "https://openrouter.ai/openai/gpt-6.3-astra",
      "kind": "出处"
    }
  ],
  "card_summary": "GPT-6.3 Astra 开始向符合条件的 ChatGPT 和 Codex 用户推送，也已进入 API 和 OpenRouter。Responses API 的持续推理测试版可为单次任务设 24 小时截止时间。"
}

OpenAI 在 12 月 11 日公布 GPT-6.3 Astra，并开始向Plus、Pro、Business、Edu 和 Enterprise 用户的 ChatGPT 和 Codex推送。开发者可以在 OpenAI API 使用 `gpt-6.3-astra`，OpenRouter 也已列出该模型。

---

## 给同一件事更长的工作时间

OpenAI 在 Codex 设置中提供 Persistent mode。适合的任务有明确的验收标准，比如迁移一套 Hugo 模板，同时保留旧文章 URL，再运行构建和路由检查。模型可以在第一次检查失败后调整方案再试。这里的 Hugo 迁移只是应用示例，不是本站实测。

[Responses API 测试版](https://developers.openai.com/api/docs/guides/persistent-reasoning)目前只接受 `reasoning.experimental.persistent.deadline: "24h"`，需要加上托管的 `clock` 工具，不能同时设置固定推理强度。24 小时是该 API 的任务截止时间，不是固定运行时长，也不是让它每天自动执行一次。文档还给出了后台运行的请求示例。

## 音视频和 API 价格

Responses API 可以直接接收音频输入；录制视频通过视频理解工具处理。[官方模型页](https://developers.openai.com/api/docs/models/gpt-6.3-astra)标明音频只支持输入。标准短上下文每百万文本 token 的输入、缓存输入、输出价格分别是 **8、0.40、40 美元**；超过 272,000 输入 token 后，按长上下文费率对整次请求计费。OpenRouter 已上架，但不能从上架推断其支持 OpenAI 的持续推理参数。

> Persistent mode gives Astra more time to work on a single request than it would typically spend, even at max effort.

[OpenAI 官方公告](https://openai.com/index/introducing-gpt-6-3-astra/) · [Responses API 文档](https://developers.openai.com/api/docs/guides/persistent-reasoning) · [OpenRouter 模型页](https://openrouter.ai/openai/gpt-6.3-astra)
