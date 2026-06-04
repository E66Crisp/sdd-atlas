---
name: sdd-maintenance
description: 维护项目的软件设计文档（SDD）工作流。用于修改已有 SDD 覆盖的代码、更新 docs/atlas、同步实现变更到 SDD、创建或扩展业务 domain、管理 changes 变更包、处理原型驱动改造，或当用户提到 SDD、设计文档、架构文档、changelog、decisions、文档同步时使用。
disable-model-invocation: true
---

# SDD 维护

## 目的

保持代码实现和 `docs/atlas` 一致。改代码前先读相关 SDD；改完后同步受影响的 SDD 文件。

新项目或尚无 `docs/atlas/` 时，先使用 `sdd-init`，不要在本 Skill 中从零 invent 目录结构。

## 第一步：判定改造规模（必做）

**任何任务开始前，必须先读 [references/scope.md](references/scope.md) 并选定路径。** 不得跳过判定直接改代码。

| 规模 | 路径 | 是否建 `changes/` 变更包 |
|------|------|---------------------------|
| **小范围** | [small-change.md](references/small-change.md) | **禁止** |
| **中等及以上** | [changes.md](references/changes.md) | **必须先建** |

边界不清时，**默认按中等及以上处理**（先建变更包再实施），不要擅自走小范围路径。

## 通用流程

1. [before-change.md](references/before-change.md) — 开始前 + 改代码前阅读 SDD
2. 按规模执行 **小范围** 或 **变更包** 路径（见上表）
3. [after-change.md](references/after-change.md) — 改代码后同步文档 + 校验

## 按需阅读

| 场景 | Reference |
|------|-----------|
| 判定小范围 vs 中等及以上 | [scope.md](references/scope.md) |
| 小范围明确改动（默认） | [small-change.md](references/small-change.md) |
| 中等及以上 / 变更包 | [changes.md](references/changes.md) |
| 首次涉及某业务域 | [domain.md](references/domain.md) |
| 改公共组件 | [components.md](references/components.md) |
| 是否建 changelog / rules | [doc-decisions.md](references/doc-decisions.md) |
| SDD 目录职责 | [doc-decisions.md](references/doc-decisions.md) § 结构规则 |
| 按 HTML 原型实现 | [prototype.md](references/prototype.md) |

## 与 sdd-init 的分工

| 场景 | Skill |
|------|-------|
| 新项目 / 首次 scaffold | `sdd-init` |
| 改代码、扩 domain、archive 变更 | `sdd-maintenance`（本 Skill） |
| 对齐 / 审计文档结构 | `sdd-validate` |
