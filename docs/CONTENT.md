# 内容录入与素材规范

[网站约定](PROJECT.md) · [开发验证](../DEVELOPMENT.md) · [当前交接](HANDOFF.md)

## 先确认事实和公开范围

Elodie 负责最终表达和事实确认。Codex 可以整理结构、校对英文和检查链接。保留学生自己的判断，尤其是失败、犹豫和改变方法的原因。证据不足时列出待确认项，不能自动补齐结论或写成第一人称经历。

| 内容 | 最少准备 | 公开前核对 |
| --- | --- | --- |
| 项目 | 真实标题、日期、问题、本人职责、过程和结果 | 团队分工、成果证据、源代码或报告的授权 |
| 手记 | 日期、当时的观察、下一步 | 保留当时视角，排除可定位个人行程的信息 |
| 荣誉或活动 | 机构、时间、本人角色、实际结果 | 正式名称、奖项级别、是否团队取得 |
| 兴趣 | 本人描述、持续投入的具体例子 | 图片作者、同学肖像与许可 |
| CV | 已核对的经历和日期 | 删除家庭地址、私人号码、证件号和文档隐含信息 |

## 文件和字段

- 个人简介在 `src/lib/site.ts` 的 `profile`。可选属性 `portrait` 接收以 / 开头的公开照片路径。
- 每个栏目的 `src/content/<栏目>/index.md` 设置标题、摘要和正文。`cv/index.md` 可以直接写网页履历，或设置 `pdf` 提供公开版 PDF。
- Interests 的长期兴趣分类使用 `src/content/interests/<英文短名>.md`，字段及作品图集见下方。不为分类或尚无准确日期的作品编造日期。
- 新增作品用 `src/content/projects/<英文短名>.md`。新增日志用 `src/content/journal/<英文短名>.md`。其余栏目沿用相同格式。保持文件名稳定，使用小写字母、数字和短横线。
- 以下是空白模板。先把日期替换为真实日期，再保存文件。只有设置 `draft: false` 的条目才会生成页面。未确认的个人资料、证书原件、学校地址、精确行程及联系方式请保留在仓库之外。草稿不会生成页面，但推到公开仓库的源文件和 public 下的所有文件均可被访问。

```yaml
---
kind: entry
title: "填写标题"
summary: "用一句话交代问题或结果"
date: YYYY-MM-DD
draft: true
---
```

正文建议写清问题、个人分工、试过的方法、结果证据、局限与下一步。团队项目要区分个人贡献和集体成果。手记可短至一段，保留当时的判断与后续修正。日期用于倒序和按年归档。

| 可选字段 | 真实素材与显示方式 |
| --- | --- |
| role | 具体个人职责 |
| featured | 从 1 开始的整数，首页取最多三个精选项目 |
| related | 形如 `[projects/project-slug]` 的引用列表，自动双向关联已发布条目 |
| cover | 包含 src 与 alt 的对象，用于列表和详情页 |
| pdf | PDF 报告或公开版 CV 的网址路径 |
| source | 以 https 开头的外部来源或代码链接 |
| model | 独立 GLB 文件的路径 |
| youtube | 视频 ID 共 11 个字符，点击后才连接 YouTube 增强隐私播放器，附外链 |
| video、captions | 本地 MP4 或 WebM 与可选英文 WebVTT 字幕路径 |

本地媒体放在 `public/`，字段从根路径填写，例如 `/models/<文件名>.glb`。请用英文、数字、连字符和下划线命名，扩展名用小写。构建会检查已发布记录的媒体是否存在。Markdown 正文也可以插入图片和链接。

## 兴趣分类与作品集

Interests 的五个分类拥有独立的固定路径，按 `order` 排序。分类记录不需要 `date`；普通带日期的兴趣条目仍可使用 `kind: entry`。分类文件的正文可作为介绍、阅读记录或运动经历；没有真实资料时保留空正文。示例：

```yaml
---
kind: interest
order: 1
title: Ceramics
summary: A short description of the collection.
works:
  - id: work-slug
    title: Work title
    period: Grade 10 · 2025–26
    status: completed
    description: A factual description of the piece.
    photos:
      - src: /images/interests/ceramics/work-slug.jpg
        alt: Describe the photograph.
        caption: Finished piece.
---
```

`cover` 可选，使用与 `photos` 相同的 `src`、`alt` 和可选 `caption` 字段，显示在分类目录。`works` 可省略；有作品时，每个 `id` 在分类内唯一，`period` 按填写顺序分组（例如真实学年、月份），`status` 为 `completed` 或 `in-progress`。预计完成月份须明确标注为预计，不当作已完成日期。`description` 和 `photos` 均可省略；暂无照片的真实作品仅显示标题、状态与已确认的简述，不使用占位图。第一张图作为主图，其余照片通过 More photos 展开。点击照片可在原页弹出大图，通过 Close、Esc 或点击遮罩关闭；无 JavaScript 时仍可打开原图。只录入本人作品及允许公开的过程图，去除定位和原始拍摄元数据；不搬运 Pinterest 等参考图，不使用包含未经许可同学肖像或私人信息的照片。分类页和 `public/` 素材均会进入静态构建，本地预览通过后须由 Elodie 确认公开范围再提交。

### 作品详情页与绘画项目

每个 `works[].id` 自动生成独立详情页 `/interests/<分类>/<作品-id>/`，与分类页的作品锚点并存。标题和 View work / View project 链接进入详情页，详情页复用原描述、照片及导航。后续可以选填 `works[].detail`（以空行分隔段落的纯文字长介绍），不必另外创建 Markdown 文件。稳定的作品 ID 不随英文标题变化。

分类可选 `layout: projects`（默认 `gallery`）。绘画以项目为作品条目，按实际时间顺序展示。需要按月份整理一系列插画时，可在项目下使用 `albums`：

```yaml
  - id: cj-example
    title: Communication Journal
    period: 2025–26
    status: completed
    albums:
      - id: cj-2025-08
        title: August 2025
        description: A short factual description of this month's studies.
        artworks:
          - id: cj-2025-08-01
            title: Character study
            photos:
              - src: /images/interests/drawing-and-painting/example.webp
                alt: Describe the illustration.
                caption: Character study.
```

每个月份和每幅插画的 ID 都需在同一分类内唯一；每幅插画至少一张图，其他角度/局部放在同一 `photos` 数组中，第一张为主图。项目、月份与插画顺序由数组顺序决定；月份和作品照片全部经过路径检查。只有允许公开的画作部分才可录入；不得为了补充照片把私人课堂记录一起公开。滑动图集不依赖外部组件，图片仍可独立打开。

## 模型与视频

从 Blender 导出包含材质和贴图的单个标准 GLB，保留原始 .blend 在私有工作区。现有 Three.js 查看器支持按需加载、轨道观察、缩放和重置，保留下载入口。尚未做特定模型的关节控制或坐标换算。接入时需明确节点名、旋转轴、零位、长度单位、坐标系定义和关节范围。计算量确有瓶颈时再评估 Rust 与 WebAssembly。

长视频优先选择允许嵌入的 YouTube 视频，附简明文字和本地封面。持有不公开链接的人可以转发，公开网站上的链接不能用于保密。短片可本地托管，避免把原始视频放进 Git 历史。相关说明见 [YouTube 嵌入](https://support.google.com/youtube/answer/171780)、[视频可见性](https://support.google.com/youtube/answer/157177) 和 [Pages 容量](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits)。

## 项目与手记的关联

在本地将项目设为可生成页面的状态，再把下面的字段加入对应手记的 YAML。两者可以一起提交。将示意值替换为真实文件名，不加扩展名。例如项目文件路径为 `src/content/projects/project-slug.md` 时使用以下写法。

```yaml
related: [projects/project-slug]
```

只需在一侧引用，两个详情页都会显示关联条目。已发布的条目不能引用草稿。后续更新已有项目时，另写带日期的手记即可保留过程。

## 本地预览与公开检查

1. 草稿仍需满足字段校验。需要在浏览器预览时，可在本地临时设为 `draft: false`，未确认发布前恢复草稿状态。栏目 `index.md` 的正文一直可见。
2. 用 `npm run check` 和 `npm run build` 检查字段和引用。打开栏目页和详情页，核对标题、日期、手机排版、关联链接、封面说明和媒体。
3. 检查图片定位信息、PDF 元数据、视频背景和文件名。未公开原件放在仓库外或本地 `private/`。即使正文仍是草稿，放进 `public/` 的文件也会复制到 `dist/`。
4. 只有材料允许公开时才提交到共享历史。不要把原始申请资料、临时采访笔记或登录凭据写入 Markdown 或交接文档。
