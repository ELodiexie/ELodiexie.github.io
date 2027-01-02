# 方案 01 · 开发与验证

[共同工作指令](AGENTS.md) · [网站约定](docs/PROJECT.md) · [内容规范](docs/CONTENT.md) · [协作流程](docs/COLLABORATION.md)

英文静态站使用 Astro、TypeScript 和 Markdown。浏览器直接读取预生成的 HTML。没有数据库、账号服务或外部字体请求。网站显示名暂用 Elodie Xie，可在 `src/lib/site.ts` 修改。

## 本地预览

使用当前项目的 Node.js 26 和 npm。首次安装或更换机器时执行 `npm ci`。

| 目的 | 命令 | 本地入口 |
| --- | --- | --- |
| 本地开发 | `npm run dev` | [首页](http://127.0.0.1:4321/) |
| 检查内容和类型 | `npm run check` | 终端 |
| 编译网站 | `npm run build` | `dist/` |
| 预览上一次编译结果 | `npm run preview` | [本地预览](http://127.0.0.1:4322/) |

开发版支持保存刷新。编译预览需要重新构建后刷新。Astro 在本机可能后台运行，可用 `npx astro dev stop` 和 `npx astro preview stop` 停止。

导航和目录顺序由 `src/lib/site.ts` 的 `sections` 控制。

## 代码入口

| 修改目标 | 入口 | 注意事项 |
| --- | --- | --- |
| 姓名、简介、栏目 | `src/lib/site.ts` | 新增栏目时同步名称、顺序及该目录的 `index.md` |
| 首页与公共导航 | `src/pages/index.astro`、`src/layouts/Site.astro` | 保留跳转到正文、键盘操作和手机菜单 |
| 栏目与详情路由 | `src/pages/[...path].astro`、`src/components/SectionPage.astro`、`src/components/WorkDetail.astro` | 由内容 ID 与作品 ID 生成静态路径，页面链接末尾保留斜杠 |
| 兴趣分类和作品图集 | `InterestDirectory.astro`、`InterestPage.astro`、`WorkIndex.astro`、`PhotoGrid.astro`、`JournalGallery.astro` | 位于 `src/components/`；使用 `kind: interest` 的 Markdown，作品状态、学年/月、照片及 CJ 月份数据来自内容字段 |
| 顶部子导航、侧栏与绘画浏览 | `src/layouts/Site.astro`、`public/scripts/work-index.js`、`public/scripts/journal-gallery.js` | 检查桌面下拉、窄屏菜单及侧栏、键盘、月份跳转、左右滑动、详情链接及大图关闭 |
| 内容字段 | `src/content.config.ts` | 修改字段时同步内容规范、渲染与校验 |
| 归档和引用 | `src/lib/archive.ts`、`src/components/List.astro` | 按日期倒序，过滤草稿，检查已发布的关联和结构化媒体路径 |
| 交互与媒体 | `src/components/Media.astro`、`src/lib/viewer.ts` | 读者点击才加载 3D 查看器和 YouTube 嵌入 |
| 视觉与响应式 | `src/styles/site.css` | 以 [方案 01](docs/PROJECT.md) 为基准 |
| 站点与构建 | `astro.config.mjs`、`package.json` | 静态构建输出到 `dist/`，依赖变更同步锁文件 |

## 改完如何验证

- **每次修改代码或站点内容**，运行下列命令。第一个检查类型，第二个生成静态网页。确认命令退出成功，阅读警告。

```sh
npm run check
npm run build
```

- **布局或导航**，分别用 1440px 和 390px 宽度查看首页、受影响栏目和详情。验证键盘焦点、菜单开关、Esc、返回链接和横向溢出。
- **内容**，确认新条目的日期、排序、角色以及双向关联。检查未发布条目没有出现在列表和静态路径中。Markdown 正文中的链接和图片需单独点开。
- **媒体**，用实际允许公开的素材验证。进入首页时不应下载模型或连接 YouTube。测试加载失败时，文字和备用链接仍可访问。
- **首次发布前**，用 4322 查看刚生成的版本。检查 `dist/` 中没有内部文档、私人材料和旧的版式切换入口。编译不会推送代码。远端和发布步骤见 [协作流程](docs/COLLABORATION.md)。

## GitHub Pages 自动部署

[pages.yml](.github/workflows/pages.yml) 仅在目标 GitHub 仓库的 main 分支运行，支持推送触发和手动重跑。构建任务用 Node.js 26 执行 `npm ci`、类型检查与编译，再逐一检查首页和六个栏目 HTML 是否存在。构建任务仅上传 `dist/`，部署任务使用 GitHub Pages 环境发布。增删或重命名栏目时同步调整工作流的路径检查。

首次设置及故障处理见 [协作流程](docs/COLLABORATION.md#首次发布方案-01)。GitHub 公开仓库中的文档和提交历史仍对外可见。

## 排障

- 页面打不开时，先确认当前终端位于正确的 Git 根目录。用 `lsof -nP -iTCP:4321 -sTCP:LISTEN` 或替换为 4322 查进程，再用 `lsof -a -p <PID> -d cwd` 核对服务目录。仓库曾移动或重新克隆时，旧进程可能仍指向原路径。
- 本地临时文件预览保存在 Git 忽略的 `private/`；TypeScript 检查排除此目录，以免把编译后打包脚本当成源代码检查。
- 预览内容过期时先区分开发服务和编译预览。4322 只展示最后一次构建，更新后重新编译并刷新。
- 文件只在某台电脑可见时，检查 Git 状态、是否已提交、是否已推送到 Gitea、对方是否已 Pull，以及是否被忽略。不要为同步资料而强制添加私有文件。
