# Skills — AI 技能工具箱

Skills 是 EH-EasyHtml 的 **AI 辅助模块**，每个 Skill 对应工作流中的一个步骤，由 Claude Code 调用执行。

## 技能列表

| Skill | 步骤 | 角色 | 做什么 |
|-------|------|------|--------|
| `site-init` | Step 1 | 系统 | 创建项目目录结构 + `.site-state.json` 状态文件 |
| `site-require` | Step 2 | 客服 | 与用户沟通，收集内容/风格/功能需求，产出需求文档 |
| `site-prompt` | Step 3 | PM | 提炼需求，设计 HTML 生成提示词方案 |
| `site-layout` | Step 4 | 工程师 | 按提示词搭建 HTML 框架（仅占位内容） |
| `site-iterate` | Step 5 | PM+工程师 | 收集反馈，迭代修改 HTML 至用户满意 |
| `site-fill` | Step 6 | 美术工程师 | 将 `content/` 中素材填入框架，输出最终网站到 `output/` |
| `site-archive` | Step 7 | 系统 | 生成工作总结，归档到 `memory/`，重置项目状态 |

## 触发方式

在 Claude Code 对话中使用自然语言即可触发对应 Skill：

| 说… | 进入 |
|------|------|
| "开始建站" / "新建网站" | Step 1 — site-init |
| "沟通需求" / "我要做网站" | Step 2 — site-require |
| "设计提示词" | Step 3 — site-prompt |
| "生成排版" | Step 4 — site-layout |
| "修改排版" | Step 5 — site-iterate |
| "填充内容" | Step 6 — site-fill |
| "归档" | Step 7 — site-archive |

## 门禁机制

每个步骤完成后设有强制确认点，未通过前**禁止进入下一步**：

```
Step 2 → 🚪 用户确认需求文档
Step 3 → 🚪 用户选择提示词版本
Step 4 → 🚪 用户浏览器预览 HTML
Step 5 → 🚪 每次迭代用户确认"满意"或"继续改"
Step 6 → 🚪 用户验收最终网站
Step 7 → 🚪 用户选择是否开始下一轮
```

## 中断恢复

根据 `.site-state.json` 中的 `currentStep`，下次对话自动从中断处继续。

## 约束规范

所有 Skill 必须遵守 [`builder/spec/constraints.md`](../builder/spec/constraints.md) 中定义的 7 大章约束。
