---
name: sdd-init
description: 在新项目或尚无 docs/atlas 的仓库中初始化 SDD 文档骨架。用于 SDD 初始化、搭建设计文档结构、引入 SDD、生成 docs/atlas 目录，或当用户提到新项目 SDD scaffold 时使用。
disable-model-invocation: true
---

# SDD 初始化

## 目的

在新项目或尚未建立 SDD 的仓库中，生成 **仅包含骨架** 的 `docs/atlas/` 结构。具体业务领域（domain）内容不在初始化阶段创建，留待后续迭代中按需补充。

初始化完成后，日常维护使用 `sdd-maintenance` Skill；结构对齐审计使用 `sdd-validate` Skill。

## 触发条件

- 用户要求初始化 SDD、搭建设计文档、引入 SDD 工作流
- 项目中不存在 `docs/atlas/index.md`
- 用户明确要求重新 scaffold（先确认是否会覆盖已有 domain 文档）

## 初始化边界

### 必须创建

```
docs/atlas/
├── config.yaml
├── index.md
├── architecture/
│   ├── tech-stack.md
│   └── directory-map.md
├── rules/
│   └── index.md
├── components/
│   └── index.md
├── domains/
│   └── index.md
└── changes/
    └── README.md
```

同时确保本仓库 Skills 已安装到当前项目：

```bash
npx skills add E66Crisp/sdd-atlas -y
```

需包含 `sdd-init`、`sdd-maintenance`；建议一并安装 `sdd-validate`。具体安装路径由 skills CLI 与所用 Agent 决定（常见为 `.agents/skills/`）。

### 禁止在初始化阶段创建

- `domains/{domain}/` 下的任何具体领域目录
- 页面文档、`changelog/`、`decisions/`、原型 HTML
- 根据猜测预写的业务规则（如 `ui-spacing.md`），除非 codebase 中已有明确约定且用户要求写入
- 空的占位 domain 子目录（如 `domains/course/`）

**「完整 SDD 结构」= 上述骨架 + `domains/index.md` 中的 Planned 列表，不等于所有 domain 文档已就绪。**

## 初始化流程

### 1. 检查现状

- 若 `docs/atlas/index.md` 已存在，询问用户是跳过、补全缺失文件，还是仅在缺失时增量创建
- 不要覆盖已有 domain 页面文档、changelog、decisions、原型

### 2. 探测 codebase

按项目类型读取关键文件，填充 architecture 与 config：


| 信息       | 常见来源                                        |
| -------- | ------------------------------------------- |
| 运行时 / 框架 | `package.json`、`manifest.json`、`pages.json` |
| 构建与平台    | `package.json` scripts、`uni-app` 配置         |
| 页面路由     | `pages.json`                                |
| 目录约定     | 仓库根目录、`pages/`、`components/`、`src/` 等       |
| 请求工具     | `static/utils/`、`utils/`、`api/` 等           |


无法从代码推断的内容，在文档中用 `TODO:` 标注，不要编造。

### 3. 推断 Planned domains

从 `pages.json` 路由、tabBar、目录命名推断可能的业务域，写入 `domains/index.md` 的 **Planned domains** 区。

规则：

- 只写领域名称与简短说明，不创建 domain 子目录
- 已有 SDD 文档的域写入 **Current domains**
- 不确定的域宁可放进 Planned，也不要预建文档

Domain 命名建议：小写英文目录名，如 `course`、`order`、`user`。

### 4. 生成文件

以本 Skill 目录下 [templates/](templates/) 为结构参考，结合探测结果写入 `docs/atlas/`。

生成 `config.yaml` 时写入项目类型、平台、目录约定、以及已从代码确认的规则；项目特有规则不要写进 Skill 正文。

### 5. 校验

- 骨架目录齐全，且无多余 domain 子目录
- `index.md` 链接均可解析
- `config.yaml` 与 `architecture/` 内容一致
- `domains/index.md` 仅含 Current（如有）与 Planned，无空壳 domain 文件夹
- 读回所有新建文件，检查 Markdown 格式

## 与 sdd-maintenance 的分工


| 阶段                | Skill                              |
| ----------------- | ---------------------------------- |
| 新项目 / 首次 scaffold | `sdd-init`                         |
| 改代码前后同步文档         | `sdd-maintenance`                  |
| 首次涉及某业务域          | `sdd-maintenance` → 「按需创建 domain」  |
| 大改版 planning      | `sdd-maintenance` → 「变更包 workflow」 |


## 示例指令

用户可以说：

- 「用 SDD 初始化这个项目」
- 「帮我搭建 docs/atlas 文档结构」
- 「在新仓库引入 SDD，只生成骨架」

Agent 应执行本 Skill 全流程，并在完成后简要列出已创建文件与 Planned domains。