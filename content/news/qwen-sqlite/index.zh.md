{
  "title": "用 Qwen 离线分析 SQLite，值不值得换大模型？",
  "date": "2026-12-09T00:00:00+08:00",
  "description": "Simon Willison 用本地模型查询 SQLite、生成仪表板。模型下载后，整个流程可以离线运行。",
  "translationKey": "qwen-sqlite",
  "source_kind": "practice",
  "topics": [
    "models",
    "open",
    "practice"
  ],
  "featured": true,
  "author": "xfans.me",
  "facts": [
    {
      "label": "能做什么",
      "value": "用自然语言查 SQLite，并把结果做成仪表板。"
    },
    {
      "label": "怎么试",
      "value": "用 Datasette、llama.cpp 和一份脱敏数据库试跑。"
    },
    {
      "label": "适合谁",
      "value": "想分析本地数据、不愿上传数据库的开发者。"
    },
    {
      "label": "限制",
      "value": "案例是流程演示，不是模型准确率对比。"
    }
  ],
  "sources": [
    {
      "name": "Simon Willison",
      "url": "https://simonwillison.net/2026/Dec/9/running-local-llms/",
      "kind": "原文"
    },
    {
      "name": "Datasette plugin",
      "url": "https://github.com/datasette/datasette-llama-server",
      "kind": "原文"
    }
  ]
}

## 演示做了什么

Simon Willison 用 Datasette 和 llama.cpp，演示了用 Qwen3.5-4B 和 Qwen4-35B-A3B 探索本地数据库、回答问题和生成仪表板。只要模型事先下载，流程可以离线运行。

## 为什么先试小模型

演示所用的模型文件约为 2.7 GB 和 58.8 GB。这是文件大小，不是内存要求。先让小模型完成按月汇总、找异常、生成图表三个任务，手写 SQL 对照结果。如果它在跨表关联上经常出错，再用同一批问题比较大模型的准确率、耗时和内存。
