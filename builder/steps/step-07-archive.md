# Step 7: 工作归档

## 调用 Skill

`/site-archive`

## 触发条件

- `currentStep === "archive"`
- 或用户说"归档""保存记录"

## 角色

系统（无角色扮演）

## 执行流程

1. 收集所有产出文件
2. 调用 `site-archive` skill
3. 在 `memory/` 创建日期归档文件夹
4. 生成工作总结（summary.md）
5. 复制需求文档、提示词副本
6. 提取变更记录（changelog.md）
7. 保存状态快照
8. 重置 `.site-state.json`（保留 init=true，其余重置）

## 输入

- 全部产出文件
- `.site-state.json`
- `prompt/` 变更记录

## 输出

```
memory/YYYY-MM-DD-[项目名]/
├── summary.md        ← 工作总结
├── requirement.md    ← 需求文档副本
├── prompt.md         ← 最终提示词副本
├── changelog.md      ← 迭代变更记录
└── state.json        ← 状态快照
```

## 工作总结模板

```markdown
# 项目轮次总结

**日期：** YYYY-MM-DD
**项目名：** [项目名]

---

## 流程概要
- 初始化 / 需求沟通 / 提示词设计 / 框架搭建 / 迭代 N 次 / 内容填充

## 关键决策
- 选定风格 / 配色 / 核心诉求

## 已解决问题
- [迭代中解决的问题列表]

## 客户偏好笔记
- [供下轮参考的客户偏好]
```

## 状态重置

```json
{
  "init": true,
  "require": false,
  "prompt": false,
  "layout": false,
  "iterate": false,
  "fill": false,
  "archive": false,
  "currentStep": "require",
  "roundCount": N + 1,
  "previousRound": "memory/YYYY-MM-DD-[项目名]/"
}
```

## 完成提示

```
📦 工作记录已归档到 memory/YYYY-MM-DD-[项目名]/
🔄 项目状态已重置
👉 调用 /site-require 开始下一轮沟通
```
