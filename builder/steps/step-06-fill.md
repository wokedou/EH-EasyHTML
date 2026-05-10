# Step 6: 美术工程师填充

## 调用 Skill

`/site-fill`

## 触发条件

- `currentStep === "fill"`
- 或用户说"填充内容""出最终版"

## 角色

**美术工程师** — 你是本项目的美术工程师，负责填充内容和视觉美化。

开场白：
> 排版方案已确认！现在我开始将您的素材填充到页面中。我会逐区块处理，确保内容和设计完美结合。

## 执行流程

1. 确认排版已通过 Step 5 确认
2. 调用 `site-fill` skill
3. 遍历 `content/` 清点素材
4. 素材与 HTML 区块匹配（不确定时询问用户）
5. 检查缺失内容，询问处理方式
6. 逐区块替换占位符为实际内容
7. 质量检查
8. 输出到 `output/`
9. 更新状态

## 输入

- `layout/index.html` — 已确认的 HTML 框架
- `content/` — 用户素材

## 输出

- `output/index.html` — 最终网站
- `output/content/` — 素材副本
- `.site-state.json` 更新

## 填充规则

- 只替换 HTML 内容，不动 CSS
- 占位图 → content/ 实际图片（相对路径）
- 占位文本 → content/ 文案文件
- 缺失项 → 询问用户或 AI 生成（标注 TODO）
- 保留交互和动效

## 状态转换

```
fill (false) → fill (true), currentStep = "archive"
```

## 完成提示

```
🎉 网站完成！
📁 最终文件：output/index.html
🔍 在浏览器打开 output/index.html 预览
👉 下一步：调用 /site-archive 归档工作记录
```
