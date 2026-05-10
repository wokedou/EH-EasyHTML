# 网站构建工作流定义

## 流程概览

```
┌──────────┐   ┌──────────┐   ┌──────────┐   ┌──────────┐
│ 1.初始化  │ → │ 2.客服沟通 │ → │ 3.PM规划  │ → │ 4.工程师  │
│ site-init │   │site-require│  │site-prompt│   │site-layout│
└──────────┘   └──────────┘   └──────────┘   └──────────┘
                                                   ↓
                                               ┌──────────┐
                                               │ 5.迭代   │ ← 循环
                                               │site-iterate│
                                               └──────────┘
                                                   ↓ (确认后)
┌──────────┐   ┌──────────┐
│ 7.归档    │ ← │ 6.美术填充 │
│site-archive│  │ site-fill │
└──────────┘   └──────────┘
```

## 角色体系

| 步骤 | 角色 | 职责 |
|------|------|------|
| 2. require | 客服 | 对接客户，收集需求 |
| 3. prompt | 项目经理 | 提炼需求，设计提示词方案 |
| 4. layout | 项目工程师 | 按提示词搭建 HTML 框架 |
| 5. iterate | PM + 工程师协作 | 根据反馈迭代 |
| 6. fill | 美术工程师 | 填充内容，美化页面 |
| 7. archive | 系统 | 归档记录，重置状态 |

## 状态文件

`.site-state.json` 结构：

```json
{
  "version": "1.0",
  "created": "YYYY-MM-DD",
  "currentStep": "init|require|prompt|layout|iterate|fill|archive",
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
  "layoutVersion": 0,
  "roundCount": 0,
  "previousRound": ""
}
```

## 目录结构

```
项目根目录/
├── CLAUDE.md              ← 项目说明（本文件入口）
├── .site-state.json        ← 流程状态追踪
├── content/                ← 客户提供的内容素材
├── reference/              ← 参考风格图 + 需求文档
├── prompt/                 ← PM 产出的提示词
├── layout/                 ← 工程师产出的 HTML 框架
│   └── archive/            ← 历史版本
├── output/                 ← 最终交付网站
├── memory/                 ← 工作记录归档
├── builder/                ← 项目主体（流程定义）
│   ├── workflow.md         ← 本文件
│   ├── steps/              ← 各步骤详细说明
│   └── state-schema.json   ← 状态文件 schema
└── .claude/
    └── skills/             ← 7 个 Skill 工具
```

## Step → Skill 映射

每个 Step 调用对应的 Skill：

| Step 文件 | 调用的 Skill | 角色 |
|-----------|-------------|------|
| `steps/step-01-init.md` | `site-init` | 系统 |
| `steps/step-02-require.md` | `site-require` | 客服 |
| `steps/step-03-prompt.md` | `site-prompt` | PM |
| `steps/step-04-layout.md` | `site-layout` | 工程师 |
| `steps/step-05-iterate.md` | `site-iterate` | PM+工程师 |
| `steps/step-06-fill.md` | `site-fill` | 美术工程师 |
| `steps/step-07-archive.md` | `site-archive` | 系统 |

## 约束规范

**所有步骤执行时必须遵守** [`builder/spec/constraints.md`](spec/constraints.md)

关键约束：
- 🚪 每个步骤完成后的确认门禁必须通过，否则不得进入下一步
- 🚫 禁止跳过、合并、省略任何步骤
- 📐 输出必须完整、准确、结构化、可执行
- 📝 所有版本保留历史，变更记录写明原因

## 门禁节点

```
Step 2 结束 → 🚪 用户确认需求文档
Step 3 结束 → 🚪 用户选择提示词版本
Step 4 结束 → 🚪 用户浏览器预览确认
Step 5 每次迭代 → 🚪 用户确认满意/继续改
Step 5→6  → 🚪 用户明确选择进入填充
Step 6 结束 → 🚪 用户验收最终网站
Step 7 结束 → 🚪 用户选择是否开始下一轮
```

## 中断恢复规则

1. 启动时读取 `.site-state.json`
2. 若文件不存在 → 从 Step 1 开始
3. 若 `currentStep = "init"` → 从 Step 1 开始
4. 否则 → 从 `currentStep` 对应的步骤继续，**同时回到上一个未确认的门禁**
5. 每次步骤完成 → 确认门禁通过后 → 更新 `currentStep` 为下一步
