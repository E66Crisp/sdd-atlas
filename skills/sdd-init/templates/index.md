# Atlas index

本文档是项目的 Atlas 入口，只维护长期稳定的导航信息。具体业务流程、页面状态和原型映射放到对应业务文档中，避免主文件膨胀。

## Project summary

TODO: 根据 `config.yaml` 的 context 写一两段项目摘要。

当前已整理的范围：

- TODO: 列出已有 SDD 文档的页面或域；初始化阶段可写「尚无，见 Planned domains」

## References

- [项目配置](config.yaml)
- [技术栈](architecture/tech-stack.md)
- [目录结构](architecture/directory-map.md)
- [公共组件](components/index.md)
- [业务领域](domains/index.md)
- [工程与 UI 规则](rules/index.md)
- [进行中的变更](changes/README.md)

## Maintenance principles

- 当前文档描述当前系统，不复制旧版本正文
- 页面级历史变化进入对应业务领域的 `changelog/`
- 页面级决策进入对应业务领域的 `decisions/`
- 产品原型直接放在对应业务页面目录
- 只有跨业务稳定事实进入 `architecture/`
- 大改版先在 `changes/` 建变更包，完成后 archive 到领域文档

## Skills

通过 [skills CLI](https://github.com/vercel-labs/skills) 安装：`npx skills add E66Crisp/sdd-atlas`

- `sdd-init` — 初始化骨架
- `sdd-maintenance` — 日常维护与文档同步
- `sdd-validate` — 结构校验与对齐
