# WHITE

Rinai 的个人博客，线上地址 <https://blog.g-rinai.cn/>。基于 [Astro](https://astro.build)，最初从 [Fuwari](https://github.com/saicaca/fuwari) 模板改来。

## 内容

| 目录 | 内容 |
|:--|:--|
| `src/content/posts/` | 文章，frontmatter 见 `src/content/config.ts` |
| `src/content/notes/` | 日记（按年份分目录） |
| `src/content/spec/` | 关于页、友链页正文 |
| `src/_data/` | 友链、歌单数据 |
| `src/config.ts` | 站点配置 |

## 命令

| 命令 | 作用 |
|:--|:--|
| `pnpm install` | 安装依赖 |
| `pnpm dev` | 本地开发，`localhost:4321` |
| `pnpm build` | 构建到 `dist/`，并生成 Pagefind 搜索索引 |
| `pnpm preview` | 本地预览构建结果 |
| `pnpm check` | `astro check` 类型检查 |
| `pnpm lint` | Biome 检查并修复 |
| `pnpm new-post <filename>` | 新建文章 |

## 部署

推到 `main` 后由 `.github/workflows/deploy.yml` 构建并发布到 GitHub Pages，自定义域名 `blog.g-rinai.cn`。

## License

代码 MIT；文章内容 CC BY-NC-SA 4.0。
