---
name: xfans-ai-news-daily
description: 每天在云端核查 AI 发布、模型和 API 更新、Codex 额度重置及可信实战，整理为可直接读懂的中文资讯简报。用于 xfans.me 选题、每日简报和补查指定日期；不自动开 PR 或发布。
---

# xfans.me 每日 AI 资讯

## 核查窗口

用北京时间（Asia/Shanghai）。检查上次成功核查后发布或有实质更新的内容，首次检查最近 24 小时；如漏跑，可补查最近 72 小时，按原始发布日期标注。检查最近已发送的简报，以原文链接、模型与版本、发布事件或 X 帖子 ID 去重。多处转载算一条；旧文被重新讨论不算新发布。同一事件后续确有新变化（如从预告到上线），才单独写新事实。

## 资讯源

- **发布方**：[OpenAI](https://openai.com/news/)、[Anthropic](https://www.anthropic.com/news)、[Google DeepMind](https://deepmind.google/blog/)、[DeepSeek API 公告](https://api-docs.deepseek.com/zh-cn/news/news261113/)、[Qwen](https://qwen.ai/blog)、[MiniMax](https://www.minimax.io/blog)、Kimi、Z.ai 等官方博客、文档和产品更新页。
- **模型和开源**：[Hugging Face](https://huggingface.co/blog) 的官方模型卡、[ModelScope](https://modelscope.cn) 的发布方账号、[OpenRouter](https://openrouter.ai/blog/) 的公告与模型页，以及官方 GitHub Releases、README、更新日志，优先看 [小米研究](https://github.com/xiaomi-research)、[DeepSeek](https://github.com/deepseek-ai)、[Qwen](https://github.com/QwenLM)、[MiniMax](https://github.com/MiniMax-AI)。区分模型发布、权重开放、API 上线和第三方平台新增接入。
- **人物与实战**：[Tibo](https://x.com/thsottiaux)、[宝玉](https://x.com/dotey)、[Simon Willison](https://simonwillison.net/) 等相关人员的 X、博客、源码和演示。实际工作流、可复现经验、明确踩坑也算，不只收发布公告。区分作者实测、厂商数据和本站未测试。
- **找线索**：[LINUX DO 人工智能](https://linux.do/tag/444-tag/444)、微信公众号（官方账号、机器之心、量子位）、[AI 工具集](https://ai-bot.cn/daily-ai-news/) 可用于发现消息，不整篇转载或把论坛帖作为资讯主体。新模型、工具更新、定价与可用范围回到官方核实；官方公众号原文也可以作为一手来源。打不开只记录覆盖缺口，不推断没有消息。

## Codex 重置

查看 Tibo 原帖，必要时用 [NextReset 事件记录](https://nextreset.org/api/v1/events.json) 和 [Tibo Reset Monitor](https://www.aitopic.com/Tibo-Reset-Monitor.html) 交叉核对。原帖打不开时，需要两个可核查存档或一个可信存档加另一份独立来源共同确认帖子 ID、原文及时间，并注明用存档核对。按**发帖的北京时间日期**逐日独立写：某日预告只写当日知道的安排，下一天的确认单独写，绝不倒填旧稿。把「明天几点」换算成明确的日期、时间和时区，预告保留「预计」与「左右」；没说具体时刻的不编时间，也不把确认帖时刻当成每个账号的到账时间。直接贴经核实的简短 X 原文引文和原帖链接，不做机制科普，也不预测下一轮。

## 筛选和写作

1. 优先选有实质变化、对使用者有影响的 3–5 条，不凑数。每条写明事件日期、发布者、产品/版本和发生的变化。发布类写清能做什么、怎么获得及适用范围；实战类写清作者做了什么、用的环境、看到的结果和限制。价格、许可、硬件、测试条件等只在能核实时写。
2. 每条分成两段或两个区域，用空行或分隔线即可，不设「总结」「原文」小标题。前面用一两句讲清发生了什么；后面用自己的话补足关键事实，再用引用格式直接贴简短、可核对的原文文字，并附直接链接。正文应可独立读懂，不嵌入网页或 X 卡片，不全文复制未获授权的文章，不拿机器翻译冒充原句。无可核实引文时清楚写为转述。
3. 发给用户的正文以中文为主，可加简短英文标题方便后续编辑。用户另要求写入 xfans.me 时，再做中英两版，并通过仓库专用授权从云端提交 PR，仍不自动合并。此 Skill 默认只把简报发给用户，不改仓库、不发布。

覆盖不全时，只指出影响结果的缺口。没有符合标准的新内容，就不补旧闻、不发送空简报。
