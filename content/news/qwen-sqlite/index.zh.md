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
      "name": "Simon Willison · YouTube",
      "url": "https://www.youtube.com/watch?v=_cUd4W6HMXI",
      "kind": "原视频"
    },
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
  ],
  "youtube_id": "_cUd4W6HMXI"
}

## 先看演示

下面是 Simon Willison 的原始视频。它演示的是**实际操作**：在 Datasette 里加载本地 Qwen、用自然语言查询 SQLite 数据，然后把结果做成一个小仪表板。它不是模型发布宣传片，也不是本站实测。

## 在自己的 Mac 上跑起来

适用环境：**Apple Silicon Mac**。准备好 [uv](https://docs.astral.sh/uv/getting-started/installation/)；首次运行需要联网安装插件并下载模型。用作者的公开示例数据，不要把生产数据库拿来试。

1. 建一个临时目录，下载作者演示用的 SQLite 文件并启动 Datasette：

```sh
mkdir -p qwen-datasette-demo && cd qwen-datasette-demo
curl -fL https://datasette.io/content.db -o content.db
uvx --with datasette-apps \
  --with datasette-llama-server-mac \
  --with datasette-agent \
  datasette content.db --root --internal internal.db
```

2. 打开终端打印的本地地址。进入 Datasette 的模型管理页，安装 [Qwen3.5-4B 的 GGUF 版本](https://huggingface.co/unsloth/Qwen3.5-4B-GGUF)，确认它在模型列表中可用，并打开 **Available to Datasette Agent**。
3. 打开 Datasette Agent，选刚加载的本地模型，先问：**「列出这个数据库中的表名，并用一句话说明每张表的数据是什么。」** 成功后再选一张确实有日期列的表，问：**「按月统计记录数，给出你用的 SQL，再画成柱状图。」** 将 SQL 在 Datasette 里单独运行，核对月份范围和计数是否一致。

`--root` 用于本机试验，不要把这个服务开放到公网。模型、插件和示例库都准备好后，作者的这套本地流程可以离线运行。非 Apple Silicon 环境应先看[插件的安装说明](https://github.com/datasette/datasette-llama-server)，不要照抄上述 Mac 启动命令。

## 什么时候值得换大模型？

作者演示里的两份模型文件约为 **2.7 GB** 和 **58.8 GB**。这是下载文件大小，不是运行内存要求。先让 4B 做表结构识别和简单汇总。如果它在多表关联或筛选条件上反复出错，再用同一批问题比较 Qwen4 的正确率、响应时间和内存。原视频没有比较两个模型的准确率，这里也没有把示例步骤写成本地复测结果。
