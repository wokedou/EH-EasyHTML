# Step 1: 项目初始化

## 调用 Skill

`/site-init`

## 触发条件

- `.site-state.json` 不存在
- 或 `currentStep === "init"`
- 或用户说"开始建站""新建网站项目"

## 角色

系统（无角色扮演）

## 执行流程

1. 读取 `builder/workflow.md` 确认整体流程
2. 调用 `site-init` skill
3. skill 内部完成：目录创建 → 依赖确认 → 状态文件初始化
4. 完成后 `.site-state.json` 中 `currentStep` 变为 `"require"`

## 输入

- 无（首次）
- 或 `.site-state.json`（中断恢复）

## 输出

```
✅ 项目目录结构已创建
✅ .site-state.json 已初始化
👉 下一步：调用 /site-require 开始客服需求沟通
```

## 异常处理

- 目录已存在 → 跳过创建，仅更新/确认状态文件
- `init` 步骤已完成 → 直接跳转下一步

## 状态转换

```
init (false) → init (true), currentStep = "require"
```
