{
  "title": "Simon Willison 实战：让 Astra 帮 SQLite 写 GraphQL 查询",
  "date": "2026-12-12T14:06:00+08:00",
  "description": "datasette-graphql 3.2a0 预发行版为 Datasette Agent 加入可选的 GraphQL 工具。Simon Willison 演示了如何让 Astra 查看数据结构、编写查询并验证结果。",
  "translationKey": "datasette-agent-graphql-astra-demo",
  "source_kind": "practice",
  "topics": [
    "coding",
    "open",
    "practice"
  ],
  "featured": true,
  "author": "xfans.me",
  "sources_in_body": true,
  "cover_image": "news-assets/dec12/datasette-graphql.svg",
  "cover_alt": "Datasette Agent 查看 SQLite 的 GraphQL schema，再写查询并验证",
  "cover_caption": "xfans.me 制图",
  "sources": [
    {
      "name": "Simon Willison 演示说明",
      "url": "https://simonwillison.net/2026/Dec/11/adding-graphql-support-to-datasette/",
      "kind": "出处"
    },
    {
      "name": "演示视频",
      "url": "https://www.youtube.com/watch?v=3t8vW4eu6eM",
      "kind": "出处"
    },
    {
      "name": "3.2a0 发布说明",
      "url": "https://github.com/simonw/datasette-graphql/releases/tag/3.2a0",
      "kind": "出处"
    },
    {
      "name": "实现 PR",
      "url": "https://github.com/simonw/datasette-graphql/pull/110",
      "kind": "出处"
    }
  ],
  "card_summary": "datasette-graphql 3.2a0 预发行版为 Datasette Agent 加入可选的 GraphQL 工具。Simon Willison 演示了如何让 Astra 查看数据结构、编写查询并验证结果。"
}

Simon Willison 在 Datasette Advent 第 11 天展示了如何让 GPT-6.3 Astra 帮忙写 GraphQL 查询，数据仍存放在 SQLite。他还演示了 Astra 如何绕过鹈鹕观测数据的结构问题，继续完成查询。

[观看作者演示（YouTube）](https://www.youtube.com/watch?v=3t8vW4eu6eM)

---

## 新增的是查询助手

`datasette-graphql` 原本就能把 SQLite 数据库暴露为 GraphQL 接口。新发布的 **3.2a0 预发行版**在同时安装 Datasette Agent 时才注册额外工具。根据[实现 PR](https://github.com/simonw/datasette-graphql/pull/110)，Agent 可以查看数据库或单张表的 GraphQL schema、执行查询，并将查询放进 GraphiQL 面板供人检查。这样能看到生成的查询，也能用真实返回结果核对它，而不是只看模型写得像不像。

> If you install datasette-graphql alongside Datasette Agent, the agent gains tools to help compose and test GraphQL queries.

仓库的[使用说明](https://github.com/simonw/datasette-graphql#usage)还提供浏览器样例和查询示例。想先看 SQLite 表如何映射成 GraphQL，可以从样例入手；它用于试接口，不能当成 Astra 或 Agent 集成的实测结果。文中的鹈鹕案例来自作者演示，本站未复跑。

[作者演示说明](https://simonwillison.net/2026/Dec/11/adding-graphql-support-to-datasette/) · [3.2a0 发布说明](https://github.com/simonw/datasette-graphql/releases/tag/3.2a0) · [实现 PR](https://github.com/simonw/datasette-graphql/pull/110)
