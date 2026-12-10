{
  "title": "Codex 周额度重置：去哪里看到账、什么时候要手动领取？",
  "date": "2026-12-03T00:00:00+08:00",
  "lastmod": "2026-12-10T00:00:00+08:00",
  "description": "区分每周自动刷新、额外自动重置和可领取的备用重置。社区存档的时间不等于个人到账时间。",
  "translationKey": "codex-weekly-limit-reset",
  "source_kind": "practice",
  "topics": [
    "coding"
  ],
  "featured": false,
  "author": "xfans.me",
  "facts": [
    {
      "label": "能做什么",
      "value": "看懂 Usage 页面里的额度和重置时间。"
    },
    {
      "label": "怎么试",
      "value": "打开 Codex 桌面端 Settings → Usage & billing。"
    },
    {
      "label": "适合谁",
      "value": "关注 Codex 周用量的开发者。"
    },
    {
      "label": "限制",
      "value": "12 月 3 日这次的套餐和额度范围未核实。"
    }
  ],
  "sources": [
    {
      "name": "OpenAI 官方重置说明",
      "url": "https://help.openai.com/en/articles/20001498-how-resets-work-in-codex",
      "kind": "原文"
    },
    {
      "name": "12 月 3 日社区存档 / community archive",
      "url": "https://nextreset.org/codex-reset-history/",
      "kind": "原文"
    },
    {
      "name": "Tibo X 原帖地址 / referenced post",
      "url": "https://x.com/thsottiaux/status/2128395632465576043",
      "kind": "原文"
    }
  ]
}

[NextReset 社区存档](https://nextreset.org/codex-reset-history/)将北京时间 12 月 3 日 15:47 记录为 Tibo 确认一次公开重置完成的时间。本文未能直接核实 [X 原帖](https://x.com/thsottiaux/status/2128395632465576043)，存档也没有给出确切套餐和覆盖额度。**别把这条消息当成你自己的周额度已到账。**

## 看你的账号，不看社区倒计时

打开 Codex 桌面端的 **Settings → Usage & billing**，确认账号和工作区，再分别看每项额度及其下一次刷新时间。5 小时额度和周额度的刷新不是同一个时钟。

- **常规刷新**按账号显示的周期发生，不用领取。
- **额外自动重置**只应用于该次覆盖的账号和额度，不需要手动使用；不会把上限永久调高。
- **备用重置（banked reset）**是先放到账户里，符合条件时可以用。看 `Available` 里的范围和过期时间，收到不等于已经刷新。

根据[官方说明](https://help.openai.com/en/articles/20001498-how-resets-work-in-codex)，自动重置不一定出现在备用重置历史里，下一次刷新日期也可能因此改变。若用量没有变化，先核对登录账号，不要为了测试就消耗一张备用重置，也不要假定别人到账就等于你的套餐也适用。
