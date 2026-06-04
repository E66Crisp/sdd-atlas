# SDD Skills

面向 **Agent Skills 生态**（Cursor、Claude Code、Codex 等）的 **SDD（Software Design Document）** 工作流，遵循 [Agent Skills](https://agentskills.io/) 格式。通过 [skills CLI](https://github.com/vercel-labs/skills) 安装到各 Agent 对应目录。

| Skill | 用途 |
|-------|------|
| `sdd-init` | 在新项目或尚无 `docs/atlas/` 的仓库中生成 SDD 文档骨架 |
| `sdd-maintenance` | 改代码前后同步 `docs/atlas/` 设计文档 |
| `sdd-validate` | 校验 SDD 结构与链接是否对齐（不校验业务内容） |

## 安装

```bash
npx skills add E66Crisp/sdd-atlas
```

```bash
# 非交互式
npx skills add E66Crisp/sdd-atlas -y

# 全局安装
npx skills add E66Crisp/sdd-atlas -g -y

# 只安装其中一个
npx skills add E66Crisp/sdd-atlas --skill sdd-init -y

# 列出可用 skills
npx skills add E66Crisp/sdd-atlas --list

# 本地路径
npx skills add ./ -y
```

安装后 skills 位于 Agent 对应目录（如 `.agents/skills/`），由 skills CLI 自动处理。

## 结构校验

```bash
npm run validate
# 或
npx sdd-validate
# 或（安装后常见路径）
node .agents/skills/sdd-validate/scripts/dist/check-sdd.js
```

修改 `check-sdd.ts` 后执行 `npm run build` 重新编译。

## 更新与卸载

```bash
npx skills update sdd-init sdd-maintenance sdd-validate
npx skills remove sdd-init sdd-maintenance sdd-validate -y
```

## 使用

在 Agent 对话中 invoke 对应 Skill（如 `/sdd-init`），或自然语言描述任务。

## 工作流

```
新项目 / 无 docs/atlas
        │
        ▼
   sdd-init ──► docs/atlas/ 骨架 + Planned domains
        │
        ▼
  日常改代码 ◄── sdd-maintenance
        │
        ├── 小改动：按需同步文档
        ├── 首次涉及某域：按需创建 domain
        └── 中等以上改造：changes/ 变更包 → archive
        │
        ▼
  不定期 / 对齐前 ── sdd-validate（结构 + 链接）
```

## 目录结构

```
skills/
├── sdd-init/
│   ├── SKILL.md
│   └── templates/
├── sdd-maintenance/
│   ├── SKILL.md
│   └── references/
└── sdd-validate/
    ├── SKILL.md
    ├── references/
    └── scripts/
        ├── check-sdd.ts
        └── dist/
            └── check-sdd.js
```

## License

MIT
