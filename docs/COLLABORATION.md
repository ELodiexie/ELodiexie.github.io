# Wei 与 Elodie 的协作流程

[共同工作指令](../AGENTS.md) · [开发验证](../DEVELOPMENT.md) · [当前交接](HANDOFF.md)

## 分工和本机配置

两人以 Gitea 的 `main` 为共同开发分支。Wei 负责技术协作，Elodie 决定哪些提交同步到公开 GitHub 仓库。两台电脑都叫 `origin`，实际推送目标不同。远端配置只保存在各自的本地 Git 配置中，重新克隆后应重新检查。

| 电脑 | Fetch / Pull | Push origin |
| --- | --- | --- |
| Wei | Gitea | 仅 Gitea |
| Elodie | Gitea | GitHub 和 Gitea，两次独立写入 |

在当前仓库本地核对。地址可能包含凭据，不要把完整输出提交进仓库。

```sh
git status -sb
git branch -vv
git remote get-url --all origin
git remote get-url --push --all origin
```

确认当前分支为 `main`，跟踪 `origin/main`。若推送目标与任务不符，先停在本地。Elodie 的双推送配置下，即使只点一次 Push，也可能公开代码。不要在 GitHub 网页上单独修改共同维护的文件。

## 开始和交接

1. 开始前阅读 [交接记录](HANDOFF.md)。两人同时工作时优先分开修改文件，例如 Wei 维护组件，Elodie 新增独立的 Markdown 条目。修改同一文件前先约定顺序。
2. 工作区干净时，在 GitHub Desktop 点 Fetch origin，如有更新再点 Pull origin。终端可用 `git pull --ff-only origin main`。已有本地修改时先看差异，不自动覆盖或丢弃。
3. 本地预览、核实资料、检查构建。GitHub Desktop 只勾选与本次任务相关的文件。检查新增文件和提交历史，排除私密资料、系统文件、缓存与编译产物。
4. 按用户要求在本地提交。Wei 的 Push 只更新 Gitea。Elodie 点击 Push 前须确认包含 Wei 提交在内的整段历史都能公开。
5. 交接时说明目标分支、提交短哈希、验证情况和待办。只有对方把提交 Pull 到本地后，对方的 Codex 才能读到新的代码和工作指令。

## Elodie 临时补推

当 Wei 已推送，Elodie 只做了 Pull，Desktop 可能显示 Fetch。它比较的是本地与 Gitea 跟踪分支，无法据此确认 GitHub 已同步。Fetch 本身不会把新文件合入工作目录。

**如果已经 Pull，当前本地 main 正是要公开的版本，且已确认双推送地址，只运行这一条。**

```sh
git push origin main
```

无须制造空提交或修改测试文件。此操作会推送本地 `main` 能到达的提交，不会推送未提交的修改。不要使用强制推送。如果暂时不想公开，停在 Pull 后，记得下一次双推送也会带上之前的提交。

## 核对结果与处理失败

Elodie 可用以下只读命令比较三个提交号。最后一条只查询 GitHub 分支，不会把 GitHub 的提交合入本地。

```sh
git rev-parse refs/heads/main
git ls-remote origin refs/heads/main
git ls-remote https://github.com/ELodiexie/ELodiexie.github.io.git refs/heads/main
```

| 现象 | 处理 |
| --- | --- |
| 三个提交号相同 | 两端源码已同步。独立核对 Pages 部署和网页。 |
| 只有一端成功 | 记录成功端和失败信息。修复认证或网络问题后，若两端都能快进，再执行普通补推。 |
| 出现 non-fast-forward 或两人都改了同一文件 | 保留本地修改，先核对双方历史。Gitea 分叉时协调合并并重新验证。GitHub 独有提交由 Elodie 核对并决定如何保留。不要覆盖。 |
| 发现隐私文件进入历史 | 暂停公开推送，通知资料所有人。仅删除当前文件或追加忽略规则不能清除旧提交。 |
| GitHub 已更新，网页未变 | 核对发布源、Actions 运行记录及部署提交号。不要靠重复推送或空提交修复缺失的部署配置。 |

## 首次发布方案 01

1. Wei 在 GitHub Desktop 确认本次提交包含 `.github/workflows/pages.yml`、`src/`、两个 package 文件、Astro 和 TypeScript 配置、忽略规则与协作文档。排除本机的 `.DS_Store` 改动。提交后推送至 Gitea 的 main。
2. Elodie 在 GitHub 仓库的 [Settings → Pages](https://github.com/ELodiexie/ELodiexie.github.io/settings/pages) 将 Build and deployment → Source 设为 **GitHub Actions**。仓库已有工作流，无须再点模板创建新文件。确认仓库允许运行 GitHub Actions。
3. 如果使用细粒度个人访问令牌推送新增或修改的工作流，请在 [令牌设置](https://github.com/settings/personal-access-tokens) 为该仓库授权 **Contents** 和 **Workflows** 两项 Read and write。只授予该仓库。不要在项目文件或工作流中保存令牌。工作流使用 GitHub 自动提供的凭据。
4. Elodie 在干净的 main 上先 Fetch 再 Pull，检查拿到 Wei 的最新提交和工作流，确认整段历史允许公开后执行普通补推。终端可按顺序执行以下命令。如果拉取失败或版本不符，先停下检查。

```sh
git pull --ff-only origin main
git log -1 --oneline
git push origin main
```

5. 在 [部署记录](https://github.com/ELodiexie/ELodiexie.github.io/actions/workflows/pages.yml) 核对目标提交的 build 与 deploy 均成功。打开 [首页](https://elodiexie.github.io/) 和 [Projects](https://elodiexie.github.io/projects/) 并刷新，核对桌面双栏和移动端导航。只有检查通过后才把交接状态改为已上线。

后续每次 GitHub 的 main 有新提交都会触发 [工作流](../.github/workflows/pages.yml)。如果先推送后才切换 Pages 发布源，可在部署记录中选择 Run workflow，选择 main 重跑。若推送时提示拒绝创建或更新 workflow，检查实际使用的 GitHub 凭据及其 Workflows 权限，修复后重新执行普通推送。

参考 [GitHub Pages 发布源](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)、[工作流文件权限](https://docs.github.com/en/rest/repos/contents#create-or-update-file-contents) 和 [Astro 发布指南](https://docs.astro.build/en/guides/deploy/github/)。
