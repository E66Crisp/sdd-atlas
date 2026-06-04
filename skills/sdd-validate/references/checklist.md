# 结构校验清单

与 `scripts/dist/check-sdd.js` 一致（源码 `scripts/check-sdd.ts`）。**优先运行脚本**，本文件供对照，不必由 Agent 手工逐项扫描。

```bash
npm run validate
# 或 node .agents/skills/sdd-validate/scripts/dist/check-sdd.js
```

## 检查项

| # | 项 | fail / warn |
|---|-----|-------------|
| 1 | 骨架文件齐全 | fail |
| 2 | `index.md` → References 可达 | fail |
| 3 | 无孤立文档（`changes/archive/` 除外） | fail |
| 4 | domains Current 链接、domain index 各节链接 | fail；未登记的 domain 目录 → warn |
| 5 | changes Active → proposal/tasks 存在 | fail |
| 6 | rules/index、components/index 链接 | fail |
| 7 | 全部 Markdown 相对链接 | fail |
| 8 | `config.yaml` directories 路径 | warn |

**不检查：** 源码 pages 是否都有页面文档；Data notes / 业务 / 接口与实现是否一致。

## 报告

脚本 stdout 即为报告（pass / fail / warn）。fail 修复后重新运行脚本复验。
