{
  "title": "GitHub Copilot 审查 PR，可以只发高严重度评论",
  "date": "2026-12-10T06:36:10+08:00",
  "description": "仓库管理员可为 Copilot 代码审查选择评论严重度，默认仍显示全部。",
  "translationKey": "github-copilot-review-severity-filters",
  "source_kind": "official",
  "topics": [
    "coding"
  ],
  "featured": false,
  "author": "xfans.me",
  "sources_in_body": true,
  "cover_image": "news-assets/dec10/copilot-review-severity.svg",
  "cover_alt": "示意图：Copilot 代码审查提供全部、中和高、仅高三个档。",
  "cover_caption": "xfans.me 制图",
  "sources": [
    {
      "name": "GitHub 更新日志",
      "url": "https://blog.github.com/changelog/2026-12-09-filter-comments-by-severity-in-copilot-code-review-ga/",
      "kind": "出处"
    }
  ],
  "card_summary": "仓库管理员可让 Copilot 显示全部、只显示中高严重度，或只显示高严重度评论。设置不会改变合并规则，适合减少 PR 里的低优先级噪音。"
}

GitHub Copilot 的 PR 代码审查正式增加严重度筛选。如果低优先级建议太多，仓库管理员可以让 Copilot 只发中、高严重度，或者只发高严重度评论。

---

入口在仓库的 **Settings → Copilot → Code review**。有三个档位：默认是**全部评论**；选择**中和高**会跳过低严重度；选择**仅高**，Copilot 只会发布高严重度评论。这个设置只控制 Copilot 往 PR 里发哪些评论，不是新的合并规则。

功能已在 github.com 上对具备 Copilot 代码审查能力的仓库正式提供。日常 PR 的小问题如果太多，我会先试「中和高」，而不是一上来只保留最高档。

> Show high only: Copilot posts only high-severity comments.

[GitHub 更新日志](https://blog.github.com/changelog/2026-12-09-filter-comments-by-severity-in-copilot-code-review-ga/)
