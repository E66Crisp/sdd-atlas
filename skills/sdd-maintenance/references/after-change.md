# 改代码后

只更新本次改动影响的 SDD 文档：

| 文档类型 | 更新内容 |
|----------|----------|
| 页面 / 领域文档 | 职责、跳转、原型；Data notes 仅语义/策略（接口明细见源码） |
| `domains/{domain}/changelog/` | 页面级迭代历史（**仅中等及以上 archive 时**，见 [scope.md](scope.md)） |
| `domains/{domain}/decisions/` | 长期有效的设计或产品决策 |
| `components/` | 跨页面组件职责、场景、归属 |
| `architecture/` | 跨业务、长期稳定事实（技术栈、目录结构） |
| `rules/` | 多页面共用的可复用约定 |

**原则：** 不因任何代码改动就新建文档；接口参数字段以源码为准，页面文档不重复。优先更新已有文件；仅当新增页面、领域、决策、变更记录或规则需独立承载时才新建。

## 校验

### 内容与格式

- 读回变更的 SDD 文件，检查链接、范围、一致性。
- Markdown：一个 H1、ATX 标题、短横线列表、围栏代码块带语言标识。
- 条件允许时对改动过的代码和文档跑 lint / 诊断。

### 索引链接（必做，禁止孤立文档）

SDD 是**从 `docs/atlas/index.md` 逐级链出**的导航网。本次**新建或 archive 产出**的任何文档，都必须能在索引链上追溯到入口；漏登记视为未完成。

**登记对照表：**

| 新建 / 产出 | 必须登记到 |
|-------------|------------|
| `domains/{domain}/index.md` | `domains/index.md` → **Current domains**；从 **Planned** 移除或标注已启动 |
| `domains/{domain}/{page}.md` | `domains/{domain}/index.md` → **Pages** |
| `domains/{domain}/changelog/*.md` | `domains/{domain}/index.md` → **Changelog**（新建 changelog 目录时补本节） |
| `domains/{domain}/decisions/*.md` | `domains/{domain}/index.md` → **Decisions** |
| 原型 HTML（`domains/{domain}/{page}/`） | `domains/{domain}/index.md` → **Prototypes**，并在对应 `{page}.md` 说明映射 |
| `rules/{name}.md` | `rules/index.md` |
| 公共组件条目 | `components/index.md` |
| `architecture/*.md`（新建时） | `docs/atlas/index.md` → **References**，必要时 `architecture/` 内互链 |
| 变更包 `changes/{change-id}/` | `changes/README.md` → **Active changes**（链到 `proposal.md`） |
| 页面 / 领域**首次**纳入 SDD | 视情况在 `docs/atlas/index.md` →「当前已整理的范围」补一行 |

**Archive 后额外检查（中等及以上）：**

- Active changes 中已移除该项；`changes/{change-id}/` 已移入 `archive/` 或删除
- changelog 已链回本次 proposal（或摘要中写明 change-id）
- 相关 `{page}.md` 已更新为当前全态

**收尾自检（逐项确认）：**

```
- [ ] 本次新建的每个 SDD 文件，均在上表「必须登记到」处有可点击链接
- [ ] 从 docs/atlas/index.md 出发，能沿链接走到本次改动的页面/domain/changelog
- [ ] 不存在「磁盘上有 md/html，但任一 index 均未引用」的文件
- [ ] 双向链接合理：页面文档 Source files 指向源码；index 指向页面文档
```

若发现漏链，**先补 index 链接再继续**，不要留下孤立文档。
