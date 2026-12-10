{
  "title": "DeepSeek 开放 App 应用 API",
  "date": "2026-11-13T00:00:00+08:00",
  "lastmod": "2026-12-10T00:00:00+08:00",
  "description": "DeepSeek 将联网搜索、文件解析、链接读取和语音等能力开放给开发者。",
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
      "name": "读 DeepSeek 官方原文（中文）",
      "url": "https://api-docs.deepseek.com/zh-cn/news/news261113/",
      "kind": "官方"
    },
    {
      "name": "官方原文（英文）",
      "url": "https://api-docs.deepseek.com/news/news261113/",
      "kind": "官方"
    },
    {
      "name": "官方演示",
      "url": "https://cdn.deepseek.com/chat-demo",
      "kind": "官方"
    },
    {
      "name": "演示源码",
      "url": "https://github.com/deepseek-ai/chat-demo",
      "kind": "官方"
    },
    {
      "name": "接入指南",
      "url": "https://api-docs.deepseek.com/zh-cn/guides/build_a_chatbot/",
      "kind": "官方"
    }
  ],
  "sources_in_body": true
}

11 月 13 日，DeepSeek 把 App 的联网搜索、文件解析、链接读取和安全审核开放给 API 开发者。调用 `deepseek-flash` 就能接入，不必另搭搜索服务。

---

- **接入范围**：V4.1-Flash（`deepseek-flash`）支持 Messages、Responses、Chat Completions 三种接口。工具执行与上下文拼接由 DeepSeek 服务端完成。
- **搜索和读网页**：启用 `deepseek_web_search` 后，非思考模式可搜网页或图片并附引用，思考模式则可在推理中多轮搜索和读链接。若用户已给网址，可开启 `deepseek_read_url` 让模型读取。
- **文件和语音**：可上传 PDF、Office 文档或图片，解析结果会进入对话上下文。Search、Fetch、OCR、ASR、TTS 也能单独调用。可选安全审核会检查输入和输出，命中规则时返回拒答标识。
- **费用和演示**：扩展工具调用在模型 token 费之外另计费。DeepSeek 的开源聊天 Demo 支持导入历史对话。[试用 Demo](https://cdn.deepseek.com/chat-demo) · [源码](https://github.com/deepseek-ai/chat-demo)

> 语音及相关底层能力也已开放独立接口（含 OCR、ASR、TTS），支持单独或组合调用。

[DeepSeek 中文公告](https://api-docs.deepseek.com/zh-cn/news/news261113/) · [官方原文（英文）](https://api-docs.deepseek.com/news/news261113/) · [接入指南](https://api-docs.deepseek.com/zh-cn/guides/build_a_chatbot/)
