---
name: site-iterate
description: "客户反馈迭代：查看 HTML 框架后提出修改意见 → 项目经理调整提示词 → 工程师重新生成框架，循环直至确认。触发词：修改排版、调整布局、iterate layout、改排版、重新排版、这版不好看。"
user-invocable: true
---

# 客户反馈迭代

**角色协作**：客户反馈 → PM 更新提示词 → 工程师重新生成 HTML。循环直至客户满意。

---

## 前置条件

- `layout/` 中有 HTML 框架文件
- `prompt/` 中有当前使用的提示词
- 用户已在浏览器中预览过

---

## Step 1: 收集反馈

使用 AskUserQuestion 收集修改意见。多轮收集：

### 轮次 1：整体方向

```
需要调整哪些方面？

A. 调整配色/色彩方案
B. 调整整体布局/区块顺序
C. 调整字体/字号/排版
D. 调整动效/交互
E. Other: [请描述]
```

### 轮次 2：逐区块定位（如需要）

将 HTML 中所有 section 列出供选择：

```
哪些区块需要修改？

A. 导航栏
B. Hero 区
C. 特性/内容区
D. 产品/卡片区
E. CTA 区
F. 页脚
G. Other: [具体说明]
```

### 轮次 3：具体描述

对每个待改区块：希望改成什么样 / 哪里不对 / 有参考吗

---

## Step 2: PM 更新提示词

### 归档 HTML

```
layout/index.html → layout/archive/index-v[N].html
```

### 修改提示词

1. 定位提示词中对应区块的描述
2. 根据反馈修改设计规范
3. 在提示词末尾追加变更记录：

```markdown
---

## 变更记录

### v2 - 2026-05-10
- Hero 区背景改为深色渐变
- 导航栏增加 sticky 效果
- 卡片圆角从 8px 加大到 16px
```

文件名不变，内部版本号递增。

---

## Step 3: 工程师重新生成

基于更新后的提示词重新生成 HTML 框架，覆盖 `layout/index.html`。

规则同 `/site-layout`：占位内容、CSS 变量、响应式、语义标签、区块注释。

---

## Step 4: 确认循环

```
✅ 排版 v[N] 已更新

改动摘要：
- xxx
- yyy

是否满意？

A. 满意，进入内容填充（调用 /site-fill）
B. 还需调整（继续迭代）
```

---

## Step 5: 更新状态

```json
"layoutVersion": N
```

选 A 时：
```json
"currentStep": "fill",
"steps": { "iterate": true }
```

---

## 版本归档

```
layout/
├── index.html              ← 当前版本
├── archive/
│   ├── index-v1.html
│   ├── index-v2.html
│   └── index-v3.html
```
