{
  "title": "DeepSeek opens its app features to API developers",
  "date": "2026-11-13T00:00:00+08:00",
  "lastmod": "2026-12-10T00:00:00+08:00",
  "description": "DeepSeek has opened up search, file parsing, URL reading, and speech features for developers.",
  "translationKey": "deepseek-app-api-web-search",
  "source_kind": "official",
  "topics": [
    "api",
    "coding"
  ],
  "featured": false,
  "author": "xfans.me",
  "sources": [
    {
      "name": "Read the official announcement in English",
      "url": "https://api-docs.deepseek.com/news/news261113/",
      "kind": "Official"
    },
    {
      "name": "Chinese original",
      "url": "https://api-docs.deepseek.com/zh-cn/news/news261113/",
      "kind": "Official"
    },
    {
      "name": "Official demo",
      "url": "https://cdn.deepseek.com/chat-demo",
      "kind": "Official"
    },
    {
      "name": "Demo source code",
      "url": "https://github.com/deepseek-ai/chat-demo",
      "kind": "Official"
    },
    {
      "name": "Integration guide",
      "url": "https://api-docs.deepseek.com/guides/build_a_chatbot/",
      "kind": "Official"
    }
  ],
  "sources_in_body": true
}

On November 13, DeepSeek opened its app’s web search, file parsing, link reading, and safety checks to API developers. These tools are available through `deepseek-flash`.

---

- **Supported interfaces:** V4.1-Flash (`deepseek-flash`) works with Messages, Responses, and Chat Completions. DeepSeek runs the tools and assembles the context on its servers.
- **Search and URL reading:** `deepseek_web_search` can return cited web or image results in non-thinking mode. In thinking mode the model can search and read pages across multiple reasoning steps. `deepseek_read_url` lets it open a link the user supplied.
- **Files and speech:** Upload PDFs, Office documents, or images to add parsed content to the conversation. Search, Fetch, OCR, ASR, and TTS are also available as standalone tools. Optional safety checks can flag inputs or outputs and return a refusal.
- **Billing and demo:** Tool calls are billed in addition to model tokens. DeepSeek’s open-source chat demo can import conversation history. [Try the demo](https://cdn.deepseek.com/chat-demo) · [Source code](https://github.com/deepseek-ai/chat-demo)

> The capabilities behind the DeepSeek App are now available through the DeepSeek API.

[DeepSeek’s announcement](https://api-docs.deepseek.com/news/news261113/) · [Chinese original](https://api-docs.deepseek.com/zh-cn/news/news261113/) · [Integration guide](https://api-docs.deepseek.com/guides/build_a_chatbot/)
