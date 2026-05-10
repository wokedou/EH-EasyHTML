# CLI — 命令行工具

纯 Node.js CLI 命令行工具，零第三方依赖，可完全独立运行。

## 命令速查

| 命令 | 别名 | 功能 |
|------|------|------|
| `init` | `i`, `setup` | 初始化项目目录 + 状态文件 |
| `page` | `p`, `new` | 创建标准 HTML 页面模板 |
| `comp` | `c`, `component` | 生成公共 CSS/JS 组件文件 |
| `lint` | `l`, `checkstyle` | HTML/CSS/JS 代码规范检查 |
| `dev` | `d`, `serve`, `server` | 启动本地 HTTP 预览服务器 |
| `build` | `b`, `pack`, `dist` | 资源压缩打包到 `dist/` |
| `check` | `chk`, `verify`, `validate` | 校验项目目录结构完整性 |

用法：`node cli.js <command> [options]` 或 `npm run <command>`

> `npm run` 传参需要加 `--` 分隔：`npm run page -- --name about`

---

## init — 项目初始化

创建标准目录结构（6 个文件夹）并生成 `.site-state.json`。

```bash
npm run init
npm run init -- --name my-website
```

## page — 新建页面

在 `layout/` 创建标准 HTML 页面模板，内置 CSS 变量系统、响应式断点和语义化骨架。

```bash
npm run page                          # → layout/index.html
npm run page -- --name about          # → layout/about.html
npm run page -- --name contact --type form
```

## comp — 生成组件

在 `components/` 生成标准化 CSS/JS 组件文件。

```bash
npm run comp                          # 生成全部 8 个组件
npm run comp -- --pick base,hero      # 只生成指定组件
npm run comp -- --list                # 列出可用组件
```

| 组件 | 说明 |
|------|------|
| `base.css` | 全局 CSS 变量、Reset 重置、响应式断点 |
| `header.css` | 导航栏（sticky + 毛玻璃 + 移动端菜单） |
| `hero.css` | Hero 区（渐变背景 + CTA 按钮） |
| `cards.css` | 卡片网格（自适应列 + hover 上浮） |
| `footer.css` | 页脚（多列网格 + 深色背景） |
| `form.css` | 表单（输入框 + 验证态） |
| `utils.css` | 工具类（间距/Flex/响应式显隐） |
| `main.js` | 基础交互（导航滚动、移动端菜单、平滑滚动） |

## lint — 代码检查

对 HTML/CSS/JS 执行静态检查。

```bash
npm run lint                          # 检查 layout/
npm run lint -- --dir output          # 检查指定目录
npm run lint -- --file layout/index.html
```

**HTML 检查项**：缺失 DOCTYPE、lang 属性、viewport meta、charset、img 缺 alt、标签未闭合
**CSS 检查项**：重复属性、数值缺单位、`!important` 滥用
**JS 检查项**：`console.log` 残留、`var` 使用、`==` 而非 `===`、`debugger` 残留

## dev — 本地预览

启动零配置本地 HTTP 静态服务器。

```bash
npm run dev                           # localhost:3000，服务 layout/
npm run dev -- --port 8080            # 指定端口
npm run dev -- --dir output           # 指定目录
npm run dev -- --open                 # 自动打开浏览器
```

服务器特性：纯 Node.js `http` 模块、MIME 类型映射、路径遍历保护、目录列表、404 页面、终端访问日志。

## build — 项目打包

将源目录文件复制到 `dist/`，压缩 HTML/CSS/JS。

```bash
npm run build                         # output/ → dist/
npm run build -- --dir layout         # 指定源目录
npm run build -- --no-minify          # 仅复制不压缩
```

压缩策略：HTML（去注释、压缩空白）、CSS（去注释、压缩空格）、JS（去注释、压缩空白）、图片/字体等直接复制。

## check — 结构校验

检查项目目录完整性、关键文件存在性、Skill 文件状态、工作流进度。

```bash
npm run check                         # 校验项目结构
npm run check -- --fix                # 自动修复缺失目录
```

校验维度：12 个必要目录、7 个关键文件、7 个 Skill 文件、工作流进度可视化。

---

## 常见异常

| 现象 | 原因 | 解决 |
|------|------|------|
| `port 3000 already in use` | 端口占用 | `npm run dev -- --port 3001` |
| `源目录不存在` | build 找不到输出目录 | 先 `page` 生成 HTML，或 `--dir layout` |
| `文件不存在` | lint/check 路径不对 | 检查路径拼写 |
| `项目已初始化过` | 重复 init | 状态文件重置，目录不丢失 |
| `未知命令` | 命令名不存在 | `node cli.js --help` |
