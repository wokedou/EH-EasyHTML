# Step 5: 客户反馈迭代

## 调用 Skill

`/site-iterate`

## 触发条件

- `currentStep === "iterate"`
- 或用户说"修改排版""调整布局""改一下"

## 角色

**协作模式** — 客户反馈 → PM 更新提示词 → 工程师重新生成 HTML

## 执行流程

1. 确认用户已在浏览器中预览当前 HTML
2. 调用 `site-iterate` skill
3. 收集反馈（整体方向 → 逐区块确认 → 具体描述）
4. 归档当前 HTML 到 `layout/archive/`
5. PM 更新 `prompt/` 中的提示词，追加变更记录
6. 工程师重新生成 HTML，覆盖 `layout/index.html`
7. 询问是否满意
8. 不满意 → 回到步骤 3（循环）
9. 满意 → 更新状态，进入下一步

## 输入

- `layout/index.html` — 当前 HTML 框架
- `prompt/prompt-*.md` — 当前提示词
- 用户浏览器预览反馈

## 输出

- `layout/archive/index-v[N].html` — 归档旧版
- `layout/index.html` — 更新后框架
- `prompt/prompt-*.md` — 含变更记录的提示词
- `.site-state.json` 更新

## 循环控制

- 每次迭代：`layoutVersion += 1`
- 提示词追加变更记录但文件名不变
- 用户确认后退出循环

## 状态转换

```
iterate (false) → iterate (true) → iterate (每次循环)
确认后 → currentStep = "fill"
```

## 完成提示

```
✅ 排版已确认（共 N 次迭代）
👉 下一步：调用 /site-fill，美术工程师将填充实际内容
```
