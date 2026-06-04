# 改代码前

## 开始前

1. 阅读 `docs/atlas/config.yaml` 了解项目类型、目录约定和文档规则。
2. 若 `docs/atlas/index.md` 不存在，停止并提示用户运行 `sdd-init`。

## 判定规模

读 [scope.md](scope.md)，选定小范围或变更包路径。**未完成判定不得改代码。**

## 阅读 SDD

1. 影响范围不明时，从 `docs/atlas/index.md` 开始。
2. 经 `docs/atlas/domains/index.md` 定位业务领域。
3. **中等及以上**：阅读 `docs/atlas/changes/` 下当前变更包的 `proposal.md` 与 `tasks.md`（应先存在）。
4. 阅读拥有该代码的页面或领域文档。
5. UI 间距、布局、可复用约定 → 读 `docs/atlas/rules/`。
6. 原型驱动 → 读对应业务页面目录下的原型文件。
7. SDD 提供归属与约束；实现细节以当前源码为准。
