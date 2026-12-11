{
  "title": "GitHub Copilot 开放程序化工具调用预览",
  "date": "2026-12-11T19:00:00+08:00",
  "description": "Copilot 可以用一段受限的 JavaScript 串联已有工具、批量处理结果，再把精简后的结果交回模型。功能默认关闭。",
  "translationKey": "github-copilot-programmatic-tool-calling",
  "source_kind": "official",
  "topics": [
    "coding"
  ],
  "featured": false,
  "author": "xfans.me",
  "sources_in_body": true,
  "cover_image": "news-assets/dec11/copilot-tool-chain.svg",
  "cover_alt": "Copilot 将多次工具调用压成一份结果",
  "cover_caption": "xfans.me 制图",
  "sources": [
    {
      "name": "GitHub 官方更新日志（12 月 10 日）",
      "url": "https://blog.github.com/changelog/2026-12-10-programmatic-tool-calling-in-github-copilot/",
      "kind": "出处"
    }
  ],
  "card_summary": "Copilot 可以用一段受限的 JavaScript 串联已有工具、批量处理结果，再把精简后的结果交回模型。功能默认关闭。"
}

GitHub 把程序化工具调用开放为公开预览。此前模型可能需要逐次读取工具的返回结果；现在 Copilot 可以通过 `run_program` 执行一段短 JavaScript，串联有依赖的调用、循环处理列表，并只返回最终结果。

---

比如检查一批 Hugo 文章是否缺少封面字段，可以先用已有工具读文件，再只返回缺封面的清单。脚本在 Copilot 的受限本地环境里运行，不能绕过现有工具直接访问文件系统、网络或 Shell；每次调用仍受原有权限提示、钩子及沙箱约束。GitHub 没有给出时间或用量的实测节省数据。

预览默认关闭。CLI 1.0.123 起可运行 `/settings programmaticToolCalling on` 后重启；桌面版 1.7.0 起可在 Experimental 设置启用；VS Code 1.150.0 起支持 `chat.copilot.programmaticToolCalling.enabled`；SDK 2.0.11 起可设置 `tools.programmaticToolCalling.enabled`。Business 和 Enterprise 仍遵循组织策略。

> chain dependent calls, loop over items, filter large outputs, and return only the final result.

[GitHub 官方更新日志（12 月 10 日）](https://blog.github.com/changelog/2026-12-10-programmatic-tool-calling-in-github-copilot/)
