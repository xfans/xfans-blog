{
  "title": "Field notes: Simon Willison uses Astra to write GraphQL queries for SQLite",
  "date": "2026-12-12T14:06:00+08:00",
  "description": "The datasette-graphql 3.2a0 prerelease adds optional GraphQL tools for Datasette Agent. Simon Willison demonstrates Astra helping compose queries against SQLite data.",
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
  "cover_alt": "Datasette Agent inspects the GraphQL schema for SQLite and tests a query",
  "cover_caption": "Graphic by xfans.me",
  "sources": [
    {
      "name": "Simon Willison’s demo notes",
      "url": "https://simonwillison.net/2026/Dec/11/adding-graphql-support-to-datasette/",
      "kind": "Source"
    },
    {
      "name": "Demo video",
      "url": "https://www.youtube.com/watch?v=3t8vW4eu6eM",
      "kind": "Source"
    },
    {
      "name": "3.2a0 release notes",
      "url": "https://github.com/simonw/datasette-graphql/releases/tag/3.2a0",
      "kind": "Source"
    },
    {
      "name": "Implementation PR",
      "url": "https://github.com/simonw/datasette-graphql/pull/110",
      "kind": "Source"
    }
  ],
  "card_summary": "The datasette-graphql 3.2a0 prerelease adds optional GraphQL tools for Datasette Agent. Simon Willison demonstrates Astra helping compose queries against SQLite data."
}

In Datasette Advent Day 11, Simon Willison demonstrates GPT-6.3 Astra helping compose GraphQL queries against data stored in SQLite. One example shows how Astra works around a problem with the structure of his pelican sightings data.

[Watch the author’s demo on YouTube](https://www.youtube.com/watch?v=3t8vW4eu6eM)

---

## What the prerelease adds

The `datasette-graphql` plugin already provides a GraphQL endpoint for SQLite. The **3.2a0 prerelease** adds tools that register only when Datasette Agent is installed alongside the plugin. According to the [implementation PR](https://github.com/simonw/datasette-graphql/pull/110), the agent can inspect a database or table’s GraphQL schema, run queries, and put a query in the GraphiQL panel for review. Keeping the query visible lets you compare its actual output with what the agent says it returned.

> If you install datasette-graphql alongside Datasette Agent, the agent gains tools to help compose and test GraphQL queries.

The [repository’s usage section](https://github.com/simonw/datasette-graphql#usage) links to a browser demo and sample queries if you want to see how SQLite tables map to GraphQL. That tests the endpoint, not the agent integration. The pelican example is Willison’s demonstration; xfans.me has not reproduced it.

[Author’s demo notes](https://simonwillison.net/2026/Dec/11/adding-graphql-support-to-datasette/) · [3.2a0 release notes](https://github.com/simonw/datasette-graphql/releases/tag/3.2a0) · [Implementation PR](https://github.com/simonw/datasette-graphql/pull/110)
