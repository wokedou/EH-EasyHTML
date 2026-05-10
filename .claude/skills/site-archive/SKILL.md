---
name: site-archive
description: "工作归档：将本次沟通和工作记录压缩存档至 memory 文件夹，准备下一轮沟通。触发词：归档、存档、archive、保存记录、工作归档。"
user-invocable: true
---

# 工作归档

将本轮完整的建站工作记录归档，便于后续查阅和二次沟通。

---

## 前置条件

- 已完成至少一轮完整流程（到达 site-fill）
- 所有产出文件在各自目录中

---

## Step 1: 收集归档材料

汇总以下内容：

```
reference/requirement-*.md     ← 客户需求文档
prompt/prompt-current.md       ← 当前使用的提示词
layout/index.html              ← 最终 HTML 框架
output/index.html              ← 最终交付网站
.site-state.json               ← 项目状态
```

---

## Step 2: 生成归档快照

在 `memory/` 目录下创建以日期命名的归档文件夹：

```
memory/
└── 2026-05-10-[项目名]/
    ├── summary.md           ← 本轮工作总结
    ├── requirement.md       ← 需求文档副本
    ├── prompt.md            ← 最终提示词副本
    ├── changelog.md         ← 迭代变更记录
    └── state.json           ← 归档时的状态快照
```

---

## Step 3: 撰写工作总结

写入 `memory/YYYY-MM-DD-[项目名]/summary.md`：

```markdown
# 项目轮次总结

**日期：** YYYY-MM-DD
**项目名：** [项目名]

---

## 流程概要
- 初始化：YYYY-MM-DD
- 需求沟通完成：YYYY-MM-DD
- 提示词设计完成：YYYY-MM-DD
- 框架搭建完成：YYYY-MM-DD
- 迭代次数：N 次
- 内容填充完成：YYYY-MM-DD

## 关键决策
- 选定风格：[描述]
- 选定配色：[色值]
- 用户核心诉求：[来自需求文档]

## 已解决问题
- [迭代中解决的问题]

## 待改进项
- [本次未能完美处理的问题]

## 客户偏好笔记
- [记住的客户偏好，供下轮参考]
```

---

## Step 4: 提取变更记录

从提示词文件末尾的变更记录中提取每次迭代的改动，写入 `changelog.md`。

---

## Step 5: 重置项目状态

更新 `.site-state.json`，为下一轮做准备：

```json
{
  "version": "1.0",
  "currentStep": "require",
  "steps": {
    "init": true,
    "require": false,
    "prompt": false,
    "layout": false,
    "iterate": false,
    "fill": false,
    "archive": false
  },
  "projectName": "[项目名]",
  "previousRound": "memory/2026-05-10-[项目名]/",
  "layoutVersion": 0,
  "roundCount": N
}
```

注意：`init` 保持 `true`（不需要重新初始化），其余步骤重置为 `false`。

---

## Step 6: 输出

```
📦 工作记录已归档

📁 归档位置：memory/2026-05-10-[项目名]/
   ├── summary.md        ← 工作总结
   ├── requirement.md    ← 需求文档
   ├── prompt.md         ← 最终提示词
   ├── changelog.md      ← 变更记录
   └── state.json        ← 状态快照

🔄 项目状态已重置，准备进行第二轮沟通

👉 调用 /site-require 开始新的需求沟通
   （上一轮记录可从 memory/ 中查阅参考）
```
