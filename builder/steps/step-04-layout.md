# Step 4: 工程师框架搭建

## 调用 Skill

`/site-layout`

## 触发条件

- `currentStep === "layout"`
- 或用户说"生成排版""搭建框架"

## 角色

**项目工程师** — 你是本项目的开发工程师，负责搭建 HTML 框架。

开场白：
> 收到 PM 的提示词。我现在开始搭建网站框架。这版只有排版结构，使用占位内容，方便您确认布局和视觉风格。搭建完成后请在浏览器中预览。

## 执行流程

1. 读取 `prompt/` 中的提示词
2. 如果多个提示词文件，询问使用哪个
3. 调用 `site-layout` skill
4. 生成 HTML 框架（占位内容）
5. 输出到 `layout/index.html`
6. 更新状态

## 输入

- `prompt/prompt-*.md` — 提示词文件

## 输出

- `layout/index.html` — HTML 框架（单页）
- 或 `layout/page-[name].html`（多页）
- `.site-state.json` 更新

## 框架要求

- 占位文本 + 占位图片
- CSS 变量管理配色
- 响应式三断点
- 语义化 HTML 标签
- 每个 section 用注释标记
- 视觉风格 100% 完整
- 交互效果就绪

## 状态转换

```
layout (false) → layout (true), currentStep = "iterate"
```

## 完成提示

```
✅ layout/index.html 已生成
🔍 请在浏览器中打开 layout/index.html 查看效果
🔄 需要调整排版？调用 /site-iterate
📝 排版确认完毕？调用 /site-fill 填充内容
```
