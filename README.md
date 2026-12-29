# CTGTS

**中文名称：粮食贸易供应链管理系统**

> 通用业务系统工程底座。
> 当前状态：**通用基础框架、用户与权限、审计、模型供应商管理、部署和检查链已就绪；具体业务模块尚未定义。**

CTGTS（粮食贸易供应链管理系统）是一个全新项目，当前只提供可复用的应用底座与通用能力；具体粮食贸易业务流程、领域模型和业务界面尚未开始设计。

保留能力包括分层骨架、鉴权与角色、账号管理、审计、模型供应商管理、迁移器、设计系统、部署和检查链。

## 现在有什么

| 部分 | 内容 |
| --- | --- |
| 后端 | Go + Gin 分层骨架；GORM + PostgreSQL + Redis；自研 HS256 JWT + bcrypt；角色（超管/管理员/用户）、令牌吊销、登录限流；可选模型供应商与模型目录管理；`/health` 存活、`/ready` 真探活 |
| 前端 | React 19 + Vite + Tailwind 4 + shadcn/ui + Motion；三层 token、清透胶囊外壳、登录/注册/个人页、用户管理、审计、模型供应商与模型管理 |
| 数据 | 自研迁移器（内嵌 SQL、advisory lock、checksum 防改） |
| 部署 | Docker Compose（pg/redis/backend/web）+ 部署/升级/备份/回退脚本 |
| 规范 | [docs/standards](docs/standards/README.md)：七篇，规则编号 A / E / R / U / T / G / V |
| 检查链 | [scripts/check.sh](scripts/check.sh) + git hook + GitHub Actions + 技能锁 |
| 发版契约 | `VERSION` + `CHANGELOG.md` + `v*` tag 三者一致，CI 校验 |

## 命名约定

| 位置 | 值 |
| --- | --- |
| 产品名 | `CTGTS` |
| 仓库 / 二进制 / 数据库 | `ctgts` |
| Web 包名 | `@ctgts/web` |
| Go module | `github.com/ccnuzw/ctgts`（import 与 ldflags 注入都用此全路径） |
| Docker 镜像 | `ctgts-backend`、`ctgts-web` |

正式仓库身份约定为 [github.com/ccnuzw/ctgts](https://github.com/ccnuzw/ctgts)，默认分支为 `master`。Go module、CI 增量基线和发布镜像命名均以此为准。

## 环境要求

| 项 | 版本 | 说明 |
| --- | --- | --- |
| Go | 1.26+ | 模块声明 `go 1.26` |
| Bun | 1.4+ | 前端包管理与测试运行器 |
| Node | 22+ | 仅部分工具链需要；`bun` 为主 |
| Docker | 29+ | 起 PostgreSQL / Redis；生产编排也用 Docker Compose |

## 快速开始

```bash
bash scripts/dev.sh   # Docker 只跑 PostgreSQL/Redis；前端 :5173、后端 :8080
```

打开 **http://127.0.0.1:5173**。Ctrl-C 只停前后端，数据库容器保留；开发完要更新本地
Docker 全栈时跑 `bash scripts/dev.sh docker`。需要手动分步启动见 [docs/development.md](docs/development.md)。

本地登录需要数据库；未配置 `database.dsn` 时鉴权路由不注册，`/health` 仍可用。

## 提交前

```bash
bash scripts/check.sh          # 按改动自动选端；迁移冒烟默认跳过
DB_SMOKE=1 bash scripts/check.sh backend   # 有可连的库时补跑迁移 up x2 + status
bash scripts/check.sh --fix    # 先自动格式化再检查
bash scripts/install-hooks.sh  # 装一次 git hook
```

界面改动另跑 `node scripts/ui-check.mjs`（CI 的 `ui` job 会跑同一脚本）。

## 文档

| 内容 | 文档 |
| --- | --- |
| 给编码助手的入口与优先级 | [AGENTS.md](AGENTS.md) |
| 环境、目录、常见任务 | [docs/development.md](docs/development.md) |
| 部署、升级、备份与回退 | [docs/deployment.md](docs/deployment.md) |
| 代码规范 | [docs/standards/](docs/standards/README.md) |
| 贡献、提交信息、PR、发版 | [CONTRIBUTING.md](CONTRIBUTING.md) |
| 通用能力设计记录 | [docs/design/](docs/design/README.md) |

## 项目基线

- CTGTS 是独立项目；本仓库内的通用规范、设计记录与代码共同构成本项目基线。
- 正式仓库身份为 `github.com/ccnuzw/ctgts`，默认分支为 `master`；当前工作目录是否已经执行 Git 初始化不改变这项项目身份约定。
- `.claude/skills/**` 是项目维护入口，不因此改变其中第三方内容的原始权利；来源与许可证以 `THIRD_PARTY_NOTICES.md` 及各文件自带声明为准。

## 许可

本项目原创代码以 [Apache License 2.0](LICENSE) 发布，版权声明见 [NOTICE](NOTICE)。
第三方技能、字体、图标与依赖不适用该许可证，见 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)。