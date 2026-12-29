# 第三方组件与素材

本项目原创代码以根目录 [LICENSE](LICENSE) 的 Apache License 2.0 发布。
下列内容来自第三方，**不适用本项目许可证**，按其各自的许可证分发。

| 位置 | 内容 | 许可证 / 来源 |
|---|---|---|
| `.claude/skills/**` | CTGTS 维护的方法与工具集合，其中包含外部来源或改编内容；当前仓库无法从 Git 历史重建每个技能的完整上游链路，因此不得将整个目录宣称为 CTGTS 原创 | 有独立许可证或来源文件的内容按其文件执行；未附可验证许可证/来源的内容不得据本文件推定额外授权 |
| `.claude/skills/ui-styling/LICENSE.txt` | ui-styling 技能 | Apache License 2.0 |
| `.claude/skills/ui-ux-pro-max/data/phosphor-icons-upstream.json` | Phosphor Icons 元数据 | MIT（`@phosphor-icons/core`） |
| `.claude/skills/ui-ux-pro-max/data/google-font-licenses.json` | Google Fonts 许可信息 | 各字体原许可证（多为 SIL OFL 1.1） |
| `backend/internal/agent/llm/facts_catalog.json` | 模型元数据目录，由 `scripts/model-facts.mjs` 从 models.dev 裁剪 | MIT（models.dev），快照 2026-12-09 |
| `backend/go.mod`、`web/package.json` 及锁文件 | Go 模块与 npm 依赖 | 各模块 / 包自带许可证 |

分发本仓库或镜像时，请保留上述许可证与版权声明。新增第三方代码或素材时，在同一 PR 里更新本文件。

> 说明：旧说明曾用无法验证的笼统迁移来源描述整个技能目录，并引用已失效的来源清单。当前仓库没有足够证据恢复逐文件上游映射，因此这里只声明可验证事实；后续若找到某个技能的原始仓库、作者和许可证，应逐项补充，而不是恢复笼统来源。
