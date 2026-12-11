{
  "title": "GitHub Copilot previews programmatic tool calling",
  "date": "2026-12-11T19:00:00+08:00",
  "description": "Copilot can use restricted JavaScript to chain existing tool calls and return a compact result. The public preview is off by default.",
  "translationKey": "github-copilot-programmatic-tool-calling",
  "source_kind": "official",
  "topics": [
    "coding"
  ],
  "featured": false,
  "author": "xfans.me",
  "sources_in_body": true,
  "cover_image": "news-assets/dec11/copilot-tool-chain.svg",
  "cover_alt": "Copilot combines multiple tool calls into one final result",
  "cover_caption": "Graphic by xfans.me",
  "sources": [
    {
      "name": "GitHub Changelog (December 10)",
      "url": "https://blog.github.com/changelog/2026-12-10-programmatic-tool-calling-in-github-copilot/",
      "kind": "Source"
    }
  ],
  "card_summary": "Copilot can use restricted JavaScript to chain existing tool calls and return a compact result. The public preview is off by default."
}

GitHub has opened a public preview of programmatic tool calling in Copilot. Rather than sending every intermediate result back to the model, Copilot can run a short JavaScript program through `run_program` to chain dependent calls, loop over items, and filter output.

---

For example, a script could use existing tools to inspect a batch of Hugo articles and return only the ones missing a cover field. The restricted runtime has no direct filesystem, network, or shell access outside the existing Copilot tools. Permission prompts, hooks, and sandbox policies still apply. GitHub did not publish measured savings.

The preview is off by default. In CLI 1.0.123 or later, run `/settings programmaticToolCalling on` and restart. The desktop app (1.7.0+) exposes the switch under Experimental. VS Code (1.150.0+) uses `chat.copilot.programmaticToolCalling.enabled`, and SDK 2.0.11+ uses `tools.programmaticToolCalling.enabled`. Business and Enterprise access follows organization policy.

> chain dependent calls, loop over items, filter large outputs, and return only the final result.

[GitHub Changelog (December 10)](https://blog.github.com/changelog/2026-12-10-programmatic-tool-calling-in-github-copilot/)
