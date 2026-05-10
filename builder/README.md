# Builder — 工作流调度器

Builder 是 EH-EasyHtml 的**流程调度核心**，定义了完整的 7 步建站工作流、角色体系、状态管理和质量门禁。

## 文件索引

| 文件 | 用途 |
|------|------|
| `workflow.md` | 流程定义 & Step→Skill 映射表 |
| `spec/constraints.md` | 7 大章约束规范（强制执行） |
| `state-schema.json` | `.site-state.json` 的 JSON Schema |
| `steps/step-01~07-*.md` | 各步骤详细执行说明书 |

## 7 步流程

```
Step 1       Step 2       Step 3        Step 4          Step 5        Step 6       Step 7
初始化  →  客服沟通  →  PM规划  →  工程师搭建  →  反馈迭代  →  美术填充  →  归档
                                                  ↑________↓
                                                  循环至确认
```

| 步骤 | 角色 | 输入 | 输出 |
|------|------|------|------|
| 1. init | 系统 | — | `content/` `reference/` `prompt/` `layout/` `output/` `memory/` + `.site-state.json` |
| 2. require | 客服 | 用户口述 | `reference/requirement-[项目名].md` |
| 3. prompt | PM | 需求文档 + 参考图 | `prompt/prompt-v1-[描述].md` |
| 4. layout | 工程师 | 提示词 | `layout/index.html` |
| 5. iterate | PM+工程师 | 浏览器预览反馈 | `layout/index.html` (vN) + `layout/archive/` |
| 6. fill | 美术工程师 | `content/` + `layout/index.html` | `output/index.html` |
| 7. archive | 系统 | 全部产出 | `memory/YYYY-MM-DD-[项目名]/` |

## 状态管理

工作流进度追踪文件 `.site-state.json`：

```json
{
  "version": "1.0",
  "currentStep": "require",
  "steps": { "init": true, "require": false, ... },
  "projectName": "my-site",
  "promptFile": "",
  "layoutVersion": 0,
  "roundCount": 0,
  "previousRound": ""
}
```

## 中断恢复规则

1. 启动时读取 `.site-state.json`
2. 若文件不存在 → 从 Step 1 开始
3. 若 `currentStep = "init"` → 从 Step 1 开始
4. 否则 → 从 `currentStep` 对应步骤继续，回到上一个未确认的门禁
5. 每次步骤完成且门禁通过 → 更新 `currentStep` 为下一步

## 门禁节点

```
Step 2 结束 → 🚪 用户确认需求文档
Step 3 结束 → 🚪 用户选择提示词版本
Step 4 结束 → 🚪 用户浏览器预览 HTML
Step 5 每次迭代 → 🚪 用户确认满意/继续改
Step 5→6  → 🚪 用户明确选择进入填充
Step 6 结束 → 🚪 用户验收最终网站
Step 7 结束 → 🚪 用户选择是否开始下一轮
```

规则：门禁未通过前，**禁止进入下一步**，禁止跳过或合并步骤。
