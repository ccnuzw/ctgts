# Changelog

所有重要变更都会记录在此文件中。开发期不改本文件，发版时统一整理，规则见 [CONTRIBUTING.md](CONTRIBUTING.md#版本日志changelog)。

## [Unreleased]

## [0.1.0] - 2026-12-29

### 新增

- 建立 CTGTS（粮食贸易供应链管理系统）独立项目基线：Go/Gin 后端、React/Vite 前端、PostgreSQL/Redis、内嵌迁移器与 Docker Compose 开发/部署链路。
- 提供用户名密码鉴权、`super_admin` / `admin` / `user` 实例级角色、账号管理、操作审计与模型供应商/模型管理等通用平台能力。
- 建立格式、lint、类型、测试、构建、迁移不可变守卫、UI 门禁、技能锁及 `VERSION` / `CHANGELOG` / `v*` 标签三方一致的工程契约。

### 说明

- 第一版部署边界为单企业单实例；具体粮食贸易业务模型与流程尚未定义，不预建采购、库存、物流、合同、结算等领域对象。
- 正式仓库身份约定为 `github.com/ccnuzw/ctgts`，默认分支为 `master`。