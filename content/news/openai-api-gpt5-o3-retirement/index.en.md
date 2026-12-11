{
  "title": "OpenAI marks six original GPT-5 and o3 API models as shut down",
  "date": "2026-12-11T19:15:00+08:00",
  "description": "December 11 is the scheduled OpenAI API shutdown date for four original GPT-5 models, o3, and o3-pro. All six official model pages now show Shut down.",
  "translationKey": "openai-api-gpt5-o3-retirement",
  "source_kind": "official",
  "topics": [
    "models"
  ],
  "featured": false,
  "author": "xfans.me",
  "sources_in_body": true,
  "cover_image": "news-assets/dec11/openai-api-migration.svg",
  "cover_alt": "Recommended API replacements for the original GPT-5 and o3 models",
  "cover_caption": "Graphic by xfans.me",
  "sources": [
    {
      "name": "OpenAI API deprecation table",
      "url": "https://developers.openai.com/api/docs/deprecations#upcoming-deprecations",
      "kind": "Source"
    }
  ],
  "card_summary": "December 11 is the scheduled OpenAI API shutdown date for four original GPT-5 models, o3, and o3-pro. All six official model pages now show Shut down."
}

OpenAI’s API deprecation table lists December 11 as the scheduled shutdown date for six model IDs. The notice was published June 11. At our December 11 evening check (Beijing time), all six individual model pages showed `Shut down`, although the consolidated table still showed `Deprecated`. OpenAI did not give an exact cutoff time.

---

The affected IDs are `gpt-5`, `gpt-5-mini`, `gpt-5-nano`, `gpt-5-pro`, `o3`, and `o3-pro`, plus the dated snapshots named in the table. If one is hard-coded in your configuration, test a representative request on the recommended replacement before deploying, especially if you rely on structured output or tool calls. This notice applies to the OpenAI API; it does not establish a change in the ChatGPT or Codex model picker or on third-party platforms.

OpenAI recommends `gpt-6.2-sol` for `gpt-5` and `o3`, `gpt-6.1-terra` for `gpt-5-mini`, and `gpt-6-luna` for `gpt-5-nano`. The two Pro IDs already required the Responses API. Keep that endpoint, switch to `gpt-6.2-sol`, and set `reasoning.mode: pro` as described in the [reasoning guide](https://developers.openai.com/api/docs/guides/reasoning#reasoning-mode).

> `gpt-6.2-sol` (`reasoning.mode: pro`) in the Responses API

[OpenAI API deprecation table](https://developers.openai.com/api/docs/deprecations#upcoming-deprecations) · [GPT-5 model page](https://developers.openai.com/api/docs/models/gpt-5) · [o3 model page](https://developers.openai.com/api/docs/models/o3)
