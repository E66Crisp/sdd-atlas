# Domains index

本文档是业务领域导航。主入口只指向这里，具体页面文档和页面级变更记录由对应领域在首次改造时按需创建。

## Current domains

初始化阶段通常为空。



## Planned domains

TODO: 从 pages.json、目录结构推断可能的业务域，只写名称与一句话说明，不创建子目录。

示例格式：

- **课程域** — `pages/project/` 及相关课程页面
- **订单域** — 待首次改造时补充

## Domain lifecycle

1. 领域首次被改造或需要文档化时，创建 `domains/{domain}/index.md`
2. 在 **Current domains** 增加链接，从 **Planned** 移除或标注已启动
3. 页面文档、changelog、decisions、原型仅在需要时创建，见 `sdd-maintenance` Skill