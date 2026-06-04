# 按需创建 domain

**不要在未涉及改造时预建 domain 文档。**

## 创建顺序

| 步骤 | 条件 | 创建 |
|------|------|------|
| 1 | 该域尚无目录 | `domains/{domain}/index.md`（参考 `sdd-init` Skill 的 `templates/domain/index.md`） |
| 2 | 首次文档化某页面 | `domains/{domain}/{page}.md` |
| 3 | 首次有结构性迭代记录 | `domains/{domain}/changelog/` 及首条记录（**仅中等及以上 archive**，见 [scope.md](scope.md)） |
| 4 | 首次有长期 ADR | `domains/{domain}/decisions/` 及首条记录 |
| 5 | 首次有产品原型 | `domains/{domain}/{page}/` 存放 HTML |

## 完成后

- 在 `domains/index.md` 的 **Current domains** 增加链接
- 从 **Planned domains** 移除或标注已启动

## 命名

- Domain 目录：小写英文（如 `course`、`order`）
- 页面文档：与页面职责对应（如 `project-page.md`）

## 与小范围建档

小范围首次涉及某域时，只执行步骤 1–2 的**最小粒度**（见 [small-change.md](small-change.md)），不执行步骤 3–5，除非后续升格为中等及以上改造。
