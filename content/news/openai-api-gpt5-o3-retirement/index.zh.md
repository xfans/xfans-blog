{
  "title": "OpenAI API：初代 GPT-5 与 o3 六款模型停用",
  "date": "2026-12-11T19:15:00+08:00",
  "description": "12 月 11 日是 OpenAI 为初代 GPT-5 四款型号、o3 和 o3-pro 安排的 API 停用日。六个模型的官方详情页现已标记为 Shut down。",
  "translationKey": "openai-api-gpt5-o3-retirement",
  "source_kind": "official",
  "topics": [
    "models"
  ],
  "featured": false,
  "author": "xfans.me",
  "sources_in_body": true,
  "cover_image": "news-assets/dec11/openai-api-migration.svg",
  "cover_alt": "初代 GPT-5 和 o3 的 API 模型替代路径",
  "cover_caption": "xfans.me 制图",
  "sources": [
    {
      "name": "OpenAI API 停用表",
      "url": "https://developers.openai.com/api/docs/deprecations#upcoming-deprecations",
      "kind": "出处"
    }
  ],
  "card_summary": "12 月 11 日是 OpenAI 为初代 GPT-5 四款型号、o3 和 o3-pro 安排的 API 停用日。六个模型的官方详情页现已标记为 Shut down。"
}

OpenAI 将 12 月 11 日列为初代 GPT-5 与 o3 部分模型的 API 停用日。这份安排在 6 月 11 日已公告。截至北京时间 12 月 11 日晚间核查，六个模型的官方详情页均标为 `Shut down`，虽然汇总表仍显示 `Deprecated`。官方未公布确切切换时刻。

---

受影响的模型 ID 是 `gpt-5`、`gpt-5-mini`、`gpt-5-nano`、`gpt-5-pro`、`o3`、`o3-pro`，以及表中逐一列出的日期快照。若项目把模型写死在配置里，先搜索这些精确 ID，再用替代模型跑一条代表性的请求，检查输出格式和工具调用。这里说的是 OpenAI API，不据此推断 ChatGPT、Codex 或第三方平台的变更。

官方建议 `gpt-5` / `o3` 换 `gpt-6.2-sol`，`gpt-5-mini` 换 `gpt-6.1-terra`，`gpt-5-nano` 换 `gpt-6-luna`。两款 Pro 模型原本就只能通过 Responses API 使用。沿用该接口，换成 `gpt-6.2-sol`，并根据[推理模式文档](https://developers.openai.com/api/docs/guides/reasoning#reasoning-mode) 设置 `reasoning.mode: pro`。

> `gpt-6.2-sol` (`reasoning.mode: pro`) in the Responses API

[OpenAI API 停用表](https://developers.openai.com/api/docs/deprecations#upcoming-deprecations) · [GPT-5 模型页](https://developers.openai.com/api/docs/models/gpt-5) · [o3 模型页](https://developers.openai.com/api/docs/models/o3)
