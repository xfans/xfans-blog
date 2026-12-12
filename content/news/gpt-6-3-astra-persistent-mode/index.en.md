{
  "title": "GPT-6.3 Astra rolls out with Persistent mode for longer Codex tasks",
  "date": "2026-12-12T14:07:00+08:00",
  "description": "GPT-6.3 Astra is rolling out to eligible ChatGPT and Codex users and is listed in the API and on OpenRouter. The Responses API beta offers a 24-hour deadline for one task.",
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
  "cover_alt": "Persistent mode can retry and check work against one goal before the deadline",
  "cover_caption": "Graphic by xfans.me",
  "sources": [
    {
      "name": "OpenAI announcement",
      "url": "https://openai.com/index/introducing-gpt-6-3-astra/",
      "kind": "Source"
    },
    {
      "name": "Responses API guide",
      "url": "https://developers.openai.com/api/docs/guides/persistent-reasoning",
      "kind": "Source"
    },
    {
      "name": "Model and pricing",
      "url": "https://developers.openai.com/api/docs/models/gpt-6.3-astra",
      "kind": "Source"
    },
    {
      "name": "OpenRouter",
      "url": "https://openrouter.ai/openai/gpt-6.3-astra",
      "kind": "Source"
    }
  ],
  "card_summary": "GPT-6.3 Astra is rolling out to eligible ChatGPT and Codex users and is listed in the API and on OpenRouter. The Responses API beta offers a 24-hour deadline for one task."
}

OpenAI announced GPT-6.3 Astra on December 11 and began rolling it out in ChatGPT and Codex for users on eligible Plus, Pro, Business, Edu, and Enterprise plans. The API model ID is `gpt-6.3-astra`. OpenRouter also lists the model.

---

## More time for one task

OpenAI says Persistent mode can be enabled in Codex settings. A good candidate is a migration with concrete checks: port a set of Hugo templates, preserve the old article URLs, then rerun the build and verify routes after each failed attempt. That is an example workflow, not a test conducted by xfans.me.

The [Responses API beta](https://developers.openai.com/api/docs/guides/persistent-reasoning) accepts only `"24h"` for `reasoning.experimental.persistent.deadline`. Include the hosted `clock` tool and leave fixed reasoning effort unset. The deadline is for a single request and does not require the task to run for 24 hours. It does not create a recurring job. The guide shows a request running in background mode.

## Audio, video, and API pricing

The Responses API accepts audio input directly and inspects recordings with a video understanding tool. The [model page](https://developers.openai.com/api/docs/models/gpt-6.3-astra) lists audio as input-only. Standard short-context text pricing is **$8 input, $0.40 cached input, and $40 output** per million tokens. Above 272,000 input tokens, long-context rates apply to the whole request. OpenRouter listing the model does not establish support for OpenAI’s persistent reasoning parameters.

> Persistent mode gives Astra more time to work on a single request than it would typically spend, even at max effort.

[OpenAI announcement](https://openai.com/index/introducing-gpt-6-3-astra/) · [Responses API guide](https://developers.openai.com/api/docs/guides/persistent-reasoning) · [OpenRouter listing](https://openrouter.ai/openai/gpt-6.3-astra)
