{
  "title": "API 自称兼容 OpenAI，怎么验收流式输出和工具调用？",
  "date": "2026-12-09T00:00:00+08:00",
  "lastmod": "2026-12-10T00:00:00+08:00",
  "description": "用 ModelProbe 和三条可复现的请求查协议、流式输出和工具调用。不要用行为指纹给底层模型下结论。",
  "translationKey": "modelprobe-api-acceptance",
  "source_kind": "practice",
  "topics": [
    "api",
    "open",
    "practice"
  ],
  "featured": false,
  "author": "xfans.me",
  "facts": [
    {
      "label": "能做什么",
      "value": "检验一个接口是否满足应用需要。"
    },
    {
      "label": "怎么试",
      "value": "对自己有权使用的测试接口跑三条验证。"
    },
    {
      "label": "适合谁",
      "value": "接入模型网关、准备迁移 SDK 的开发者。"
    },
    {
      "label": "限制",
      "value": "行为不能证明服务背后的精确模型。"
    }
  ],
  "sources": [
    {
      "name": "作者开源发布 / author post",
      "url": "https://linux.do/t/topic/3326932",
      "kind": "原文"
    },
    {
      "name": "ModelProbe 源码 / source code",
      "url": "https://github.com/james-6-23/ModelProbe",
      "kind": "原文"
    },
    {
      "name": "OpenAI API reference",
      "url": "https://developers.openai.com/api/reference/overview",
      "kind": "原文"
    }
  ]
}

一个接口能返回「你好」，不代表你的聊天客户端、流式 UI 和工具链都能用。12 月 9 日，ModelProbe 作者在 LINUX DO [分享了这个跨平台接口测试工具](https://linux.do/t/topic/3326932)。它可以帮你做第一轮检查；真正的验收标准最好来自你的应用，而不是它给模型打的标签。

## 用三个小请求验收

| 测试 | 输入 | 通过标准 |
| --- | --- | --- |
| 普通对话 | 请只输出 `hello-test` | 按应用选择的 API 协议发请求，HTTP 成功，SDK 能读到完整文本 |
| 流式对话 | 用短句依次列出三个水果 | 应用能边读边展示，末尾能识别结束信号，不只是最终一次性收到文本 |
| 工具调用 | 声明一个只返回示例城市天气的假工具，让模型请求查询北京 | SDK 读得到工具名称和结构化参数，验证参数后返回模拟结果，模型能继续回答 |

在 [ModelProbe 源码和发行页](https://github.com/james-6-23/ModelProbe)查看支持的协议和安装方式。优先用你自己的测试环境、容许少量消耗的测试 Key；不要把 Key、真实用户提示词和认证头写进截图或公开日志。工具调用先用无副作用的模拟函数，不接真实付款或写入接口。

## 怎么看结果？

记录 API 类型、模型 ID、是否流式、首个文本片段的时间、完成时间、工具参数是否通过校验。比较两个节点时用相同提示词和设置，跑几轮再看差异，不拿一次峰值排名。最后用你生产使用的 SDK 复测一次：测试工具能跑通，不代表应用的消息解析也能跑通。

行为相似不能证明后端用了同一个模型。**这套方法验收的是接口行为，不是给供应商做模型鉴定。** 以上是验证方案，本站未对任何供应商做独立结论。
