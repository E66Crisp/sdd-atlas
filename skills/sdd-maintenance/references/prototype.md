# 原型驱动改造

## 规模判定（先读）

| 情况 | 路径 |
|------|------|
| 按原型改 **单个小组件 / 单区块**，且满足 [scope.md](scope.md) 小范围 6 条 | [small-change.md](small-change.md) |
| 按原型改 **整页 / 多区块 / 多页 / 交互流** | **中等及以上** → [changes.md](changes.md) |

**默认：** 用户说「按原型做」「按设计稿改页面」且未明确单点 → 按中等及以上处理。

## 实施要点

1. 阅读用户明确引用的原型片段。
2. 除非用户明确要求，否则不改变业务逻辑。
3. `config.yaml` 的 `documentation.prototype_conversion` 有值（如 `1px = 2rpx`）则按此换算；否则读 `docs/atlas/rules/` 中的换算规则。
4. 原型资源与映射说明保存在对应业务页面区域。
5. 中等及以上：先变更包 → 完成后更新页面 SDD + changelog（见 [changes.md](changes.md)）。
