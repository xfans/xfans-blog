# xfans.me

Hugo 模板使用此仓库原构建可用的 **Hugo 0.128.0**。在生产部署配置未核实前，不应直接升级到 0.146 或使用仓库里旧的 `public/` 产物。

```sh
hugo server
hugo --panicOnWarning --destination /tmp/xfans-site-build
```

- `content/news/<slug>/index.zh.md` 与 `index.en.md` 是同一条资讯的两个版本。共用 `translationKey`；写清原始来源。首页只汇总当前语言的资讯，旧笔记保留原详情 URL，不在首页或导航露出。
- 资讯统一用「总结 + 原文」：正文开头用「总结」/“Summary”交代发生了什么、关键日期和适用范围，必要时补充限制。将第一手公告、演示、模型卡或源码放进 front matter 的 `sources`，页面会集中展示在文末。社区讨论可用来找线索；没有第一手证据时标明来源与不确定性，不整篇转载、也不把厂商结果写成本站实测。
- 旧 `content/post/`、固定 `url`、原有静态资源和视频短代码保留。新主题不依赖改写旧文章的 URL。原统计与广告脚本保留在生产构建中。
- `layouts/404.html` 是找不到页面时的页面内容；部署端应实际返回 HTTP 404。
- 站点配置合并至 `hugo.toml`。有意沿用旧构建的路径大小写行为，避免原有小写文章地址变动。
- 本改动不更新已提交的 `public/`、不改变部署配置。正式部署时需从 Hugo 源码构建。自动采集不在此改动中。
