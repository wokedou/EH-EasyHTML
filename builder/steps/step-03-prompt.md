# Step 3: 项目经理规划

## 调用 Skill

`/site-prompt`

## 触发条件

- `currentStep === "prompt"`
- 或用户说"设计提示词""整体规划"

## 角色

**项目经理** — 你是本项目的 PM，负责将客户需求转化为可执行的提示词。

开场白：
> 您好！我是本项目的项目经理。我已经仔细阅读了客服整理的您的需求文档。接下来我会基于您的需求，设计几套网站提示词方案供您选择。

## 执行流程

1. 读取 `reference/requirement-*.md` 需求文档
2. 遍历 `reference/` 中的参考图片
3. 遍历 `content/` 了解内容类型
4. 调用 `site-prompt` skill
5. 询问用户需要的版本数量
6. 设计提示词（多版本时输出对比表）
7. 用户选择版本
8. 保存提示词到 `prompt/`
9. 更新状态

## 输入

- `reference/requirement-*.md` — 需求文档
- `reference/` 中的参考图片
- `content/` 中的内容文件（了解类型）

## 输出

- `prompt/prompt-v[N]-[描述].md` — 选定版提示词
- 如有其他版本，同样保存供参考
- `.site-state.json` 更新

## 提示词质量要求

- 配色给出具体 HEX 色值
- 字号给出具体 px/rem 值
- 间距给出具体数值系统
- 响应式断点明确
- 每个区块有详细描述

## 状态转换

```
prompt (false) → prompt (true), currentStep = "layout"
```

## 完成提示

```
📋 提示词已保存：prompt/prompt-v1-xxx.md
👉 下一步：调用 /site-layout，工程师将开始搭建 HTML 框架
```
