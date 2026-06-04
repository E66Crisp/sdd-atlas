# SDD scaffold 模板

初始化 `docs/sdd/` 时，以本目录下文件为结构和措辞参考。Agent 应结合 codebase 探测结果填充内容，不要原样复制占位符。

## 文件映射

| 模板 | 目标路径 |
|------|----------|
| `config.yaml` | `docs/sdd/config.yaml` |
| `index.md` | `docs/sdd/index.md` |
| `architecture/tech-stack.md` | `docs/sdd/architecture/tech-stack.md` |
| `architecture/directory-map.md` | `docs/sdd/architecture/directory-map.md` |
| `rules/index.md` | `docs/sdd/rules/index.md` |
| `components/index.md` | `docs/sdd/components/index.md` |
| `domains/index.md` | `docs/sdd/domains/index.md` |
| `changes/README.md` | `docs/sdd/changes/README.md` |

## 不在 init 模板中

以下文件由 `sdd-maintenance` 在首次涉及对应业务时创建，模板见 `domain/` 与 `changes/` 子目录：

- `domains/{domain}/index.md` → [domain/index.md](domain/index.md)
- `domains/{domain}/{page}.md` → [domain/page.md](domain/page.md)（首次小改动建档时参考）
- `changes/{change-id}/proposal.md` → [changes/proposal.md](changes/proposal.md)
- `changes/{change-id}/tasks.md` → [changes/tasks.md](changes/tasks.md)
