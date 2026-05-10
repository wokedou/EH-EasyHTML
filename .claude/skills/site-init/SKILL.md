---
name: site-init
description: "项目初始化。首次使用时引导用户完成依赖安装、环境配置、文件夹创建。触发词：初始化网站项目、site init、开始建站、新建网站项目、setup website。"
user-invocable: true
---

# 项目初始化

首次建站时执行，完成环境准备和目录初始化。

---

## Step 1: 检查环境

检查用户当前工作目录下是否已有以下目录结构：

```
content/       ← 客户提供的内容素材
reference/     ← 参考风格图 + 需求文档
prompt/        ← 项目经理产出的提示词
layout/        ← 工程师产出的 HTML 框架
output/        ← 最终交付的网站
memory/        ← 工作记录归档
```

如不存在则创建。

---

## Step 2: 依赖检查

提示用户确认以下条件满足：
- 浏览器可正常预览本地 HTML 文件
- 如需使用特定字体，确认网络可访问 Google Fonts CDN
- 如需处理图片，确认有基本的图片查看/编辑能力

本项目**不依赖** Node.js、npm、Python 等任何运行时。纯静态 HTML 开发。

---

## Step 3: 初始化状态文件

在项目根目录创建 `.site-state.json`：

```json
{
  "version": "1.0",
  "created": "YYYY-MM-DD",
  "currentStep": "init",
  "steps": {
    "init": false,
    "require": false,
    "prompt": false,
    "layout": false,
    "iterate": false,
    "fill": false,
    "archive": false
  },
  "projectName": "",
  "promptFile": "",
  "layoutVersion": 0
}
```

该文件用于追踪项目进度，后续每次步骤完成时更新。

---

## Step 4: 输出

```
✅ 项目初始化完成

📁 目录结构已创建：
   content/     ← 请将内容素材（文案、图片）放在这里
   reference/   ← 请将参考风格图放在这里
   prompt/      ← 提示词将在这里生成
   layout/      ← HTML 框架将在这里生成
   output/      ← 最终网站将输出到这里
   memory/      ← 工作记录归档

📋 下一步：调用 /site-require 进入客服需求沟通阶段
```
