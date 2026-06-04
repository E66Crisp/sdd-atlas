# 文档决策：changelog、rules、结构规则

## 何时新建 changelog

**小范围改造默认禁止 changelog**（见 [scope.md](scope.md)）。

**中等及以上** archive 变更包时 **必须** 写 changelog。

单独判断是否写 changelog（非小范围场景）：

- 页面或区域结构发生变化
- 交互模型发生变化
- 数据来源、请求策略或临时兼容方案发生变化
- 新原型驱动的一组相关改造
- 为未来接口或业务能力预留替换点

**不写 changelog：** 颜色、间距、字号等极局部修正 → 更新页面文档或不更新；若形成可复用规则 → 见下文 rules。

## 何时新建 rules

新建 `docs/atlas/rules/{name}.md` 并在 `rules/index.md` 登记，当且仅当：

- 至少两个页面或组件遵循同一约定
- 约定长期有效
- 不适合写在单个 domain 页面文档中

项目特有规则（如原型换算）写在 `rules/` 或 `config.yaml`，不要写进 Skill 正文。

## SDD 结构规则

- `docs/atlas/index.md`：稳定入口，保持精简
- `docs/atlas/config.yaml`：项目级配置，Skill 优先读它
- `docs/atlas/domains/index.md`：导航到业务领域
- 领域文档：页面级行为和数据流
- `docs/atlas/components/index.md`：公共组件目录、职责、归属
- changelog / decisions：放在对应 **业务领域内**，不在全局 architecture 下
- 进行中改造：`docs/atlas/changes/`；完成后 archive 到领域文档
- 产品原型：对应业务页面目录下
- 页面文档描述 **当前** 系统；旧细节进 changelog，不在页面文档堆积
- `architecture/`：不含页面特定运行时、数据流或迭代记录
