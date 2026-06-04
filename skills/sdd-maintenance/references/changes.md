# 中等及以上改造（变更包路径）

**前置：** 已读 [scope.md](scope.md) 并确认 **不满足** 小范围全部 6 条，或边界模糊已默认归入本类。

**必须先建变更包，再写代码。** 禁止跳过 proposal/tasks 直接改代码。

## 变更包结构

```
docs/atlas/changes/{change-id}/
├── proposal.md
├── tasks.md
└── design.md   # 可选
```

模板见 `sdd-init` 的 `templates/changes/`。

## 创建

1. 在 `changes/README.md` 的 Active changes 登记链接。
2. `proposal.md`：意图、范围、out of scope、影响区域。
3. `tasks.md`：可勾选、可验收的任务项。

## 实施

- 严格按 `tasks.md` 实现。
- 范围变化时更新 `proposal.md`，禁止 silent scope creep。
- 改代码前读 [before-change.md](before-change.md)；改完后读 [after-change.md](after-change.md)。
- 涉及 domain 首次建档 → [domain.md](domain.md)；公共组件 → [components.md](components.md)；原型 → [prototype.md](prototype.md)。

## Archive（实现完成并合并后）

1. 更新或新建 `domains/{domain}/{page}.md`（描述**当前**全态）
2. 在 `domains/{domain}/changelog/` 新建记录（摘要 + 指向 proposal）
3. 若有长期决策 → `domains/{domain}/decisions/`
4. 从 `changes/README.md` 移除 Active 条目
5. 将变更目录移入 `changes/archive/` 或删除
6. 按 [after-change.md](after-change.md) § 索引链接 完成登记与孤立文档自检

**分工：** changelog 记「为何改、改了什么」；页面文档只描述当前系统状态。

## 与小范围的区别

| | 小范围 | 本路径 |
|--|--------|--------|
| 变更包 | 禁止 | 必须先建 |
| 写代码时机 | 判定后即可 | proposal + tasks 之后 |
| changelog | 禁止 | archive 时必须 |
| 页面文档 | 增量更新章节 | 完成后反映全态 |
