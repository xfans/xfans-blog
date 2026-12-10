{
  "title": "Add web search to a DeepSeek chat app and verify the citations",
  "date": "2026-11-13T00:00:00+08:00",
  "lastmod": "2026-12-10T00:00:00+08:00",
  "description": "Start with the official demo, then send one request with deepseek_web_search and verify the tool call and citations.",
  "translationKey": "deepseek-app-api-web-search",
  "source_kind": "official",
  "topics": [
    "api",
    "coding"
  ],
  "featured": false,
  "author": "xfans.me",
  "facts": [
    {
      "label": "What it does",
      "value": "Add provider-hosted web search to a chat app."
    },
    {
      "label": "How to try it",
      "value": "Use the official demo, then make one backend request."
    },
    {
      "label": "Who it is for",
      "value": "Developers building chat apps that need sourced answers."
    },
    {
      "label": "Limitations",
      "value": "Model and tool use can be billed separately; citations still need checking."
    }
  ],
  "sources": [
    {
      "name": "API 公告 / release",
      "url": "https://api-docs.deepseek.com/zh-cn/news/news261113/",
      "kind": "Source"
    },
    {
      "name": "构建 Chatbot / guide",
      "url": "https://api-docs.deepseek.com/zh-cn/guides/build_a_chatbot/",
      "kind": "Source"
    },
    {
      "name": "官方 Demo",
      "url": "https://cdn.deepseek.com/chat-demo",
      "kind": "Source"
    },
    {
      "name": "示例源码 / source code",
      "url": "https://github.com/deepseek-ai/chat-demo",
      "kind": "Source"
    }
  ]
}

DeepSeek’s November 13 app API makes it possible to add web search without building your own search backend. DeepSeek runs the declared search tool on its side. This walkthrough focuses on search and citations, not file input or speech.

## Start with the official demo

Open the [official demo](https://cdn.deepseek.com/chat-demo) and ask a question whose original source you already know. Try locating the November 13 release announcement. Open its citation and compare the date and domain. Do not expose an API key in a screen recording or front-end source.

## Send one backend request

Set `DEEPSEEK_API_KEY` in your own backend environment. This minimal request is adapted from the [official guide](https://api-docs.deepseek.com/zh-cn/guides/build_a_chatbot/). Calls may incur usage charges.

```bash
curl -N https://api.deepseek.com/chat/completions \
  -H "Authorization: Bearer $DEEPSEEK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"model":"deepseek-flash","stream":true,"thinking":{"type":"enabled"},
       "tools":[{"type":"deepseek_web_search"}],
       "messages":[{"role":"user","content":"Search DeepSeek official docs for the November 13 app API announcement. Cite the original URL."}]}'
```

## What to verify before shipping

- **Search actually ran:** Compare requests with and without the tool. Inspect the stream or tool usage metadata, not just the wording of the answer.
- **The citation is real:** Open it and check the date and relevant passage. Mark an uncited answer as unverified rather than inventing links.
- **Failure is visible:** If search is unavailable, tell the user and allow ordinary chat to continue. Track model usage and tool charges separately.

Keep the key on your backend. This is a reproduction guide; xfans.me has not run a billed request for the article.
