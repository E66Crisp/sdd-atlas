# Changes

本目录存放 **进行中** 的改造变更包。完成后 archive 到对应领域文档，并移入 `archive/` 或删除变更目录。

## When to create a change

以下情况应先建变更包，再大规模改代码：

- 页面或区域结构重构
- 交互模型变更
- 原型驱动的一组关联改造
- 需要 PR 前对齐意图的中等以上改动

小修小补（颜色、间距、单行 bug）不需要变更包，直接改代码并按 `sdd-maintenance` 同步页面文档即可。

## Change directory layout

```
changes/{change-id}/
├── proposal.md    # 意图、范围、不做什么
├── tasks.md       # 可勾选任务清单
└── design.md      # 可选，技术决策摘要
```

`change-id` 建议：`YYYY-MM-简短英文描述`，如 `2026-05-project-filter-redesign`。

## Archive workflow

完成实现后：

1. 将当前行为写入或更新 `domains/{domain}/{page}.md`
2. 若属页面级迭代，在 `domains/{domain}/changelog/` 新建记录
3. 若有长期决策，更新 `domains/{domain}/decisions/`
4. 将变更目录移入 `changes/archive/` 或删除

详见已安装的 `sdd-maintenance` Skill（变更包 workflow）。

## Active changes

初始化阶段为空。进行中的变更在此列出：

<!-- 示例：
- [2026-05 筛选弹层改造](2026-05-project-filter-redesign/proposal.md)
-->
