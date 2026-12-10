{
  "title": "GitHub Copilot code review can now post only high-severity comments",
  "date": "2026-12-10T06:36:10+08:00",
  "description": "Repository admins can filter Copilot’s PR feedback by severity. The default is unchanged.",
  "translationKey": "github-copilot-review-severity-filters",
  "source_kind": "official",
  "topics": [
    "coding"
  ],
  "featured": false,
  "author": "xfans.me",
  "sources_in_body": true,
  "cover_image": "news-assets/dec10/copilot-review-severity.svg",
  "cover_alt": "Diagram showing the three review comment settings: all, medium and high, and high only.",
  "cover_caption": "Graphic by xfans.me",
  "sources": [
    {
      "name": "GitHub Changelog",
      "url": "https://blog.github.com/changelog/2026-12-09-filter-comments-by-severity-in-copilot-code-review-ga/",
      "kind": "Source"
    }
  ],
  "card_summary": "Repository admins can keep all Copilot review comments, show medium and high, or post only high-severity findings. The setting reduces PR noise without changing merge rules."
}

GitHub Copilot code review now lets repository administrators filter what it posts on pull requests. Teams can suppress lower-severity suggestions without turning off Copilot review.

---

Go to **Settings → Copilot → Code review** in the repository. **Show all** remains the default. **Medium and high** skips low-severity suggestions, while **High only** suppresses both low and medium findings. This controls which Copilot comments are posted, not whether a pull request can be merged.

The setting is generally available on github.com for repositories with Copilot code review. For a noisy PR feed, I’d try medium and high first.

> Show high only: Copilot posts only high-severity comments.

[GitHub Changelog](https://blog.github.com/changelog/2026-12-09-filter-comments-by-severity-in-copilot-code-review-ga/)
