# Rules index

本目录记录跨页面、长期有效的工程与 UI 约定。单页面特例写在对应领域页面文档中。

## Current rules

初始化阶段通常为空。首次形成可复用约定时再新增文件，并在下方登记。

<!-- 示例：
- [UI 间距与换算](ui-spacing.md)
-->

## When to add a rule

满足以下条件时再新建 `rules/{name}.md`：

- 至少两个页面或组件会遵循同一约定
- 约定预期长期有效，而非单次改版的临时方案
- 内容不适合放在单个 domain 的页面文档中

## When not to add a rule

- 仅影响一个页面的布局或样式
- 仅对应当前原型的一版视觉稿
- 可以从 codebase 直接读出的实现细节
