# 公共组件变更

修改 `components/`（或 `config.yaml` 中 `directories.shared_components`）下的跨页面公共组件时：

1. 阅读 `docs/atlas/components/index.md`，确认职责与归属是否已有记录。
2. 新增公共组件：在组件目录补充名称、用途、当前使用场景。
3. 修改职责、props/events、默认视觉或加载/交互语义 → 更新 `docs/atlas/components/index.md`。
4. 若影响某业务页面行为 → 同步更新对应领域页面文档；页面级交互或结构明显变化时 → 领域 changelog（**中等及以上**，见 [scope.md](scope.md)）。
5. 单页面私有组件不写入公共组件目录；记在对应领域文档。

## 规模判定提示

- 仅改组件内部实现、对外接口不变、不影响调用页行为 → 可能仍为小范围。
- 改 props/events/默认行为且影响 **≥2 个页面** → **中等及以上**，走 [changes.md](changes.md)。
