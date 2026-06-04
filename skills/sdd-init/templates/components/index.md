# Shared components

本目录记录 `components/`（或 `config.yaml` 中配置的 shared 目录）下跨页面复用的应用组件。页面内私有组件记录在对应业务领域文档中。

## Component catalog

初始化阶段为空。首次新增或改造公共组件时，在此登记名称、用途和当前使用场景。

## Ownership rules

- 跨页面复用、与具体业务页面弱绑定的组件放在 `components/`（或项目配置的 shared 目录）
- 只服务单个页面或单个业务区域的组件放在对应页面目录下
- 偏展示型卡片和小型 UI building blocks 优先放在 `widgets/`（若项目有此目录）

具体路径以 `docs/atlas/config.yaml` 为准。