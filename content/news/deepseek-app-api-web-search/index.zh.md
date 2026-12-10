{
  "title": "用 DeepSeek API 给聊天框加联网搜索：从示例到可检查的引用",
  "date": "2026-11-13T00:00:00+08:00",
  "lastmod": "2026-12-10T00:00:00+08:00",
  "description": "先看官方 Demo，再发一条带 deepseek_web_search 的请求，检查工具调用和原文链接。",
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
      "label": "能做什么",
      "value": "用官方 API 接通服务端搜索。"
    },
    {
      "label": "怎么试",
      "value": "先看官方 Demo，再用服务端密钥发送最小请求。"
    },
    {
      "label": "适合谁",
      "value": "需要联网引用的聊天应用开发者。"
    },
    {
      "label": "限制",
      "value": "模型和工具各自计费；引用需要核实。"
    }
  ],
  "sources": [
    {
      "name": "API 公告 / release",
      "url": "https://api-docs.deepseek.com/zh-cn/news/news261113/",
      "kind": "原文"
    },
    {
      "name": "构建 Chatbot / guide",
      "url": "https://api-docs.deepseek.com/zh-cn/guides/build_a_chatbot/",
      "kind": "原文"
    },
    {
      "name": "官方 Demo",
      "url": "https://cdn.deepseek.com/chat-demo",
      "kind": "原文"
    },
    {
      "name": "示例源码 / source code",
      "url": "https://github.com/deepseek-ai/chat-demo",
      "kind": "原文"
    }
  ]
}

如果你想把 DeepSeek App 的联网搜索做进自己的聊天框，11 月 13 日开放的应用 API 是一条更短的路：模型需要搜索时，DeepSeek 在服务端调用工具，你不用先接一套搜索接口。这篇只跑通搜索与引用，不把文件、语音和 OCR 塞进同一个例子。

## 先看效果，再接接口

打开[官方 Demo](https://cdn.deepseek.com/chat-demo)，用一个你知道准确答案和出处的问题试一次。比如让它找 11 月 13 日的官方公告，点击引用，核对日期和域名。如果界面要求 API Key，使用自己账户的 Key，不要在公开演示录屏或前端源码里展示它。

## 从服务端发一条请求

先在你控制的后端环境里设置 `DEEPSEEK_API_KEY`。下面是按[官方 Chat Completions 指南](https://api-docs.deepseek.com/zh-cn/guides/build_a_chatbot/)改写的最小示例，调用可能产生用量费用。

```bash
curl -N https://api.deepseek.com/chat/completions \
  -H "Authorization: Bearer $DEEPSEEK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"model":"deepseek-flash","stream":true,"thinking":{"type":"enabled"},
       "tools":[{"type":"deepseek_web_search"}],
       "messages":[{"role":"user","content":"Search DeepSeek official docs for the November 13 app API announcement. Cite the original URL."}]}'
```

## 接到界面时，分三件事验收

- **有没有真的搜：** 对照开启和关闭工具的两次请求，检查流中的工具事件或响应中的工具使用信息。不能只看回答是否写得像查过资料。
- **引的是不是原文：** 打开结果里的链接，核对文档的发布日期和相关段落。把无有效出处的答案显示为未核实，不要生成假链接。
- **失败时怎么显示：** 遇到工具不可用或没有结果，界面明确说「这次没搜到」，保留普通聊天能力。记录工具调用费用和模型费用，不把两者混成一个数字。

Key 放后端，浏览器只向你自己的服务发请求。这里只提供复现步骤，不声称本站已跑过付费接口。
