# EH-EasyHtml — HTML 网站自动构建系统

## 概述

本系统通过 7 步角色化流程，将客户需求转化为完整的静态网站。

- **Skills** = 工具箱（位于 `.claude/skills/`）
- **Builder** = 流程调度器（位于 `builder/`）
- **State** = 项目状态追踪（`.site-state.json`）

## 工作流

```
Step 1: site-init      → 初始化项目结构
Step 2: site-require   → 👤 客服沟通需求
Step 3: site-prompt    → 👤 项目经理设计提示词
Step 4: site-layout    → 👤 工程师搭建 HTML 框架
Step 5: site-iterate   → 🔄 客户反馈 + 迭代修改
Step 6: site-fill      → 👤 美术工程师填充内容
Step 7: site-archive   → 📦 工作归档
```

## 启动

用户说出以下触发词即进入对应步骤：
- "开始建站" / "新建网站" → Step 1（site-init）
- "沟通需求" / "我要做网站" → Step 2（site-require）
- "设计提示词" → Step 3（site-prompt）
- "生成排版" → Step 4（site-layout）
- "修改排版" → Step 5（site-iterate）
- "填充内容" → Step 6（site-fill）
- "归档" → Step 7（site-archive）

## 状态管理

每次步骤完成时更新 `.site-state.json`。每次启动时先读取该文件，跳过已完成的步骤。

## 中断恢复

用户可在任意步骤中断。下次对话时根据 `.site-state.json` 的 `currentStep` 从中断处继续。

## 约束规范

**所有步骤和 Skill 必须遵守** `builder/spec/constraints.md`。核心规则：

- 🚪 **确认门禁**：用户确认后才能进入下一步，禁止跳过或合并步骤
- 📐 **质量标准**：输出完整、准确、结构化、可执行、可追溯
- 🔄 **版本管理**：每次迭代保留历史，变更记录写明原因
- 🔒 **安全隐私**：不访问项目外文件，不泄露敏感信息
- 📦 **归档**：每轮结束生成摘要存入 memory，清理后等待用户确认下一轮

## 文件索引

| 文件 | 用途 |
|------|------|
| `CLAUDE.md` | 入口说明 |
| `builder/workflow.md` | 流程定义 & Step→Skill 映射 |
| `builder/spec/constraints.md` | **约束规范（强制执行）** |
| `builder/state-schema.json` | 状态文件格式 |
| `builder/steps/step-*.md` | 各步骤详细说明 |
| `.claude/skills/site-*/SKILL.md` | 7 个 Skill 工具定义 |
