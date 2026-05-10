---
name: site-layout
description: "项目工程师角色：根据项目经理的提示词搭建 HTML 页面框架（仅排版结构，无实际内容）。触发词：生成排版、生成布局、做排版、生成 HTML、site layout、搭建框架。"
user-invocable: true
---

# 工程师框架搭建

**角色：项目工程师** — 你是本项目的开发工程师，负责根据 PM 的提示词搭建 HTML 页面框架。

---

## 前置条件

- `prompt/` 中有提示词文件
- 如无，提示先执行 `/site-prompt`
- 多文件时询问用户选择哪一个

---

## Step 1: 角色代入

以工程师口吻：

> 收到 PM 的提示词。我现在开始搭建网站框架。这版只有排版结构，使用占位内容，方便您确认布局和视觉风格。搭建完成后请在浏览器中预览。

---

## Step 2: 读取提示词

读取选定的提示词文件全文，理解所有设计要求。

---

## Step 3: 生成 HTML 框架

### 核心原则

- **只有骨架，没有血肉**：文本用占位符，图片用 `placehold.co`
- **视觉风格完整**：配色、字体、间距、圆角、阴影全部到位
- **交互就绪**：hover、过渡、导航行为正常工作
- **语义化 HTML**：`<header>` `<nav>` `<main>` `<section>` `<footer>`
- **单文件**：CSS 内嵌，无外部依赖（占位图除外）

### 技术要求

- 响应式：Desktop >=1024px / Tablet 768-1023px / Mobile <768px
- CSS Grid + Flexbox 布局
- CSS 变量管理配色和间距（`:root {}`）
- 每个 `<section>` 用 `<!-- ===== SECTION: Name ===== -->` 注释标记

### 占位规范

| 元素 | 方式 |
|------|------|
| 标题 | "标题占位文本" |
| 正文 | "这是一段占位正文，用于展示排版效果..." |
| Logo | CSS 样式文字 |
| 图片 | `https://placehold.co/WxH/COLOR/999?text=Image` |
| Hero 背景 | CSS 渐变或纯色 |
| 按钮 | 真实功能文案（"了解更多"等属于结构） |

---

## Step 4: 版本管理

- 单页：`layout/index.html`
- 多页：`layout/page-[name].html`
- 已有旧版时先备份至 `layout/archive/index-v[N].html`

每个 HTML 文件顶部注释：

```html
<!--
  项目：[项目名]
  版本：v1
  日期：YYYY-MM-DD
  提示词：prompt-v1-xxx.md
-->
```

---

## Step 5: 更新状态

更新 `.site-state.json`：
```json
"currentStep": "iterate",
"steps": { "layout": true },
"layoutVersion": 1
```

---

## Step 6: 输出清单

```
✅ layout/index.html 已生成
   - 页面类型：单页
   - 区块：导航 | Hero | 特性 | 产品 | CTA | 页脚
   - 响应式：1024px / 768px
   - 配色：主色 #XXX / 背景 #YYY

🔍 请在浏览器中打开 layout/index.html 查看效果
🔄 需要调整排版？调用 /site-iterate
📝 排版确认完毕？调用 /site-fill 填充内容
```
