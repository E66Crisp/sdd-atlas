---
name: sdd-validate
description: 校验 docs/atlas 与项目结构是否对齐，检查文档索引与 Markdown 引用是否可达。用于 SDD 校验、文档对齐、结构审计、检查孤立文档或断链，或当用户提到对齐文档、检查 SDD 结构、文档健康检查时使用。不校验页面业务内容与源码是否一致。
disable-model-invocation: true
---

# SDD 结构校验

## 目的

对照 **结构** 检查 `docs/atlas/` 是否完整、索引是否闭合、链接是否可达。**不**比对接口参数、业务逻辑或页面实现是否与文档一致。

若无 `docs/atlas/index.md`，提示先运行 `sdd-init`。

## 执行（优先跑脚本，省 token）

在**项目根目录**执行（任选其一）：

```bash
npm run validate
npx sdd-validate
node .agents/skills/sdd-validate/scripts/dist/check-sdd.js
node skills/sdd-validate/scripts/dist/check-sdd.js   # 本仓库开发时（需 npm run build）
```

可选参数：`--root <仓库根>` `--atlas <相对路径，默认 docs/atlas>`

脚本输出 pass / fail / warn 报告；**exit 1** 表示存在 fail。Agent **先读终端输出**，对 fail 项修复后**复验至 exit 0**；warn 说明即可，不臆造目录。**不要**手动逐文件重复脚本已覆盖的检查。

修复索引与链接 → [after-change.md](../sdd-maintenance/references/after-change.md)。结构缺失 → `sdd-init` 增量补全。

## 脚本检查项

骨架、index References、孤立文档、domains/changes/rules/components 索引、Markdown 相对链接、`config.yaml` directories（不存在 → warn）。

细则见 [references/checklist.md](references/checklist.md)（与脚本一致，供人工对照）。

## 与其他 Skill

| Skill | 用途 |
|-------|------|
| `sdd-init` | 首次搭建骨架 |
| `sdd-maintenance` | 改代码时同步文档 |
| `sdd-validate`（本 Skill） | 结构对齐审计 |
