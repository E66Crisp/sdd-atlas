# 小范围改造（默认路径）

**前置：** 已读 [scope.md](scope.md) 并确认满足小范围 **全部 6 条**。不满足则转 [changes.md](changes.md)。

**禁止：** `changes/` 变更包、changelog、decisions（除非用户明确要求 ADR）。

## 典型需求

- 「`pages/xxx/yyy.vue` 的 `/api/foo` 加个 `gradeId` 参数」
- 「改完顺便按 SDD 同步文档」

用户未提「SDD」时，若已 @ 本 Skill 或说「同步文档」，仍执行文档同步。

## 流程

1. **定位页面**：从用户给出的 `pages/` 路径找源码；无 SDD 页面文档则以源码为准。
2. **推断 domain**：按 `pages/` 路径、`pages.json`、业务含义映射。不确定时在页面或 domain `index.md` 用一句话说明归属；路径完全无法归类时才问用户。
3. **改代码**：按需求实现。
4. **同步文档**（按存在性增量创建）：

| 情况 | 动作 |
|------|------|
| domain 目录不存在 | 创建 `domains/{domain}/index.md`，更新 `domains/index.md`。详见 [domain.md](domain.md) |
| 页面文档不存在 | 创建 `domains/{domain}/{page}.md`，至少写 **Source files**；有语义/策略变化才写 **Data notes** |
| 页面文档已存在 | 纯接口参数字段改动 **不必** 改 SDD；有语义/策略变化才更新 **Data notes** |
| 公共请求工具行为变化 | 更新 `architecture/request.md` |
| 公共组件行为变化 | 见 [components.md](components.md) |

5. **不建 changelog**：接口参数、字段、小逻辑调整默认不写 changelog。
6. **更新索引**：在 `domains/{domain}/index.md` 的 Pages 登记；该页首次纳入 SDD 时，视情况在 `docs/atlas/index.md`「当前已整理的范围」补一行。

## 首次建档

- **必须写**：Source files
- **按需写**：Data notes（仅有业务语义或非 obvious 策略时）
- **可后补**：Jump behavior、Prototype、Maintenance rules
- **禁止**：为小参数改动写 changelog、decisions 或变更包

## 实施中升格

若实施过程中触发 [scope.md](scope.md) 任一条「中等及以上」条件，**立即停止 small-change 路径**：补建变更包，已写文档按 changes archive 规则收尾。
