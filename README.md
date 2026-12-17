# Alex 的知识库 · 站点源码

主站（私密，2026-12-17 起）：https://alex-kb.pages.dev/ （Cloudflare Pages，HTTP Basic 认证，MkDocs Material）
旧公开站：https://zhuoyue2019.github.io/ （GitHub Pages，仍在线，去留待定）

- 私密站的密码门是 `docs/_worker.js` + `docs/_routes.json`，账号密码只存在 Cloudflare Pages 环境变量 `BASIC_USER` / `BASIC_PASS` 中，**不得写进仓库、README、提交信息或聊天记录**。未配置时站点返回 503。
- 两个站点都从本仓库 `main` 构建：push 一次，两边各自重新发布。

## 权威源与发布规则

1. **唯一权威源 = 本仓库 `main` 分支。** 页面源码在 `docs/`，导航在 `mkdocs.yml`。
2. **任何本地副本（Mira 本地 `E:\_site_work\site`、Muse VM 内的 `workspace/alex-kb` 等）改之前先 `git pull`，改完 `commit + push` 到 `main`。** 落后于 `main` 的副本不得直接 push，否则会覆盖别处已发布的修改。commit message 写清改了哪几项。
3. **发布由 GitHub Actions 自动完成**（`.github/workflows/deploy.yml`，2026-12-17 起）：`main` 上 `docs/**`、`mkdocs.yml` 或 workflow 有变更即触发 `mkdocs build --strict`，产物以 Pages artifact 发布。
   - **不要再手动 `mkdocs gh-deploy`，也不要往 `gh-pages` 分支推构建产物。** Pages 源已切到 GitHub Actions，`gh-pages` 分支不再被读取，只作历史备份（回滚点 tag `backup-gh-pages-20261217`）。
   - 历史记录：2026-12-17 之前用 `gh-pages` 分支发布时，产物必须在分支根路径，带 `site/` 前缀不会被 serve（2026-10-23 实测）。该规则现已不适用。
4. `--strict` 下任何警告（断链、导航里找不到的页面）都会让构建失败、不发布。本地可先 `python -m mkdocs build --strict` 自检。

## 自动生成的页面段落

- `docs/index.md` 中 `<!-- AUTO:HOME START -->` 与 `<!-- AUTO:HOME END -->` 之间的内容、以及 `docs/tracking/status.md` 整页，由本地知识库脚本 `scripts/export_site_status.py` 生成，**请勿手改**。

## 新增内容

- 图片、附件等文件一律放进 `docs/` 再 push，不要只放到发布产物里。
- ELI5 卡片样式见 `docs/stylesheets/eli5.css`（按页作用域）。
