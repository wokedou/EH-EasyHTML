<div align="center">
  <h1>EH-EasyHtml</h1>
  <p><strong>原生 HTML 标准化网站工作流 | 自研 Node.js CLI 命令行工具</strong></p>

  <p>
    <img src="https://img.shields.io/badge/version-1.0.0-blue" alt="version">
    <img src="https://img.shields.io/badge/node-%3E%3D18.0.0-brightgreen" alt="node">
    <img src="https://img.shields.io/badge/license-MIT-green" alt="license">
    <img src="https://img.shields.io/badge/platform-Windows%20%7C%20macOS%20%7C%20Linux-lightgrey" alt="platform">
  </p>
</div>

---

## 项目简介

EH-EasyHtml 是一套**原生 HTML 标准化网站开发工作流**，搭载自研 **Node.js CLI 命令行工具**。纯 HTML/CSS/JS 构建，零框架依赖，仅需 Node.js ≥18。

适用场景：企业官网快速搭建、AI 辅助建站、静态网站教学、二次开发基座。

---

## 项目架构

```
EH-EasyHtml/
├── cli.js              ← CLI 命令总入口
├── lib/                ← CLI 底层模块（7 个命令）    → 📖 [lib/README.md](lib/README.md)
├── builder/            ← 工作流定义（流程调度器）    → 📖 [builder/README.md](builder/README.md)
├── .claude/skills/     ← 7 个 AI Skill 工具          → 📖 [.claude/skills/README.md](.claude/skills/README.md)
├── CLAUDE.md           ← AI 工作流入门
├── package.json        ← Node.js 项目配置
│
├── content/            ← 客户素材
├── reference/          ← 参考图 + 需求文档
├── prompt/             ← PM 提示词产出
├── layout/             ← HTML 框架
│   └── archive/        ← 历史版本
├── output/             ← 最终交付网站
└── memory/             ← 工作记录归档
```

> **三层独立：** `cli.js` + `lib/` 是纯命令行工具，可独立使用。`builder/` + `.claude/skills/` 是 AI 辅助模块。两者共享目录结构，互不依赖。

---

## 文档索引

| 想了解… | 看这里 |
|---------|--------|
| **CLI 命令行工具** — 7 条命令的完整用法 | [lib/README.md](lib/README.md) |
| **工作流 & Builder** — 7 步流程、角色体系、状态管理 | [builder/README.md](builder/README.md) |
| **AI Skills 技能** — 7 个 Skill 说明与触发方式 | [.claude/skills/README.md](.claude/skills/README.md) |

---

## 快速开始

```bash
# 1. 克隆仓库
git clone https://github.com/your-username/eh-easyhtml.git
cd eh-easyhtml

# 2. 确认 Node.js 版本（≥18）
node --version

# 3. 初始化并启动
npm run init
npm run page
npm run dev -- --open
```

不需要 `npm install`，所有 CLI 命令基于 Node.js 内置模块。

---

## CLI 命令速查

```bash
npm run init       # 初始化项目
npm run page       # 新建 HTML 页面
npm run comp       # 生成 CSS/JS 组件
npm run lint       # 代码规范检查
npm run dev        # 本地预览服务器
npm run build      # 资源压缩打包
npm run check      # 目录结构校验
```

详细用法见 [lib/README.md](lib/README.md)。

---

## 配合 AI 使用

在 Claude Code 对话中说出触发词即可启动 AI 辅助建站流程：

```
"开始建站"     → Step 1 初始化
"沟通需求"     → Step 2 客服收集需求
"设计提示词"   → Step 3 PM 设计提示词
"生成排版"     → Step 4 工程师搭建框架
"修改排版"     → Step 5 迭代修改
"填充内容"     → Step 6 美术填充
"归档"         → Step 7 工作归档
```

详见 [.claude/skills/README.md](.claude/skills/README.md) 和 [builder/README.md](builder/README.md)。

---

## 部署

项目生成的 `output/` 或 `dist/` 目录是纯静态文件，可直接部署到任何静态托管平台：

- **GitHub Pages** — `git subtree push --prefix dist origin gh-pages`
- **Vercel / Netlify** — Output Directory: `dist`
- **Nginx** — `root /var/www/dist;`

---

## 拓展

新增 CLI 命令：在 `lib/commands/` 创建模块 → 在 `cli.js` 的 `COMMANDS` 中注册。详见 [lib/README.md](lib/README.md)。

---

## 开源协议

MIT License — 允许自由使用、修改、商业使用。详见 [LICENSE](LICENSE) 文件。

---

## 写在最后

这是新人小白的第一个开源项目，还有很多不完善的地方，请多多包涵 🙏

如果你在使用过程中遇到任何问题，或有改进建议，欢迎通过以下方式联系我：

📧 **1824328784@qq.com**

每一个反馈都是对我最大的帮助，谢谢！
