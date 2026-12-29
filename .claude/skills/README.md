# CTGTS 技能库

本目录是 CTGTS 的项目方法库。技能提供可复用的流程和专业知识；仓库契约以根目录与各子目录 `AGENTS.md`、`docs/standards/`、现行代码和测试为准。技能与这些契约冲突时，按仓库契约执行。

## 项目级工作流

| 技能 | 用途 |
| --- | --- |
| [architecture-engineer](architecture-engineer/SKILL.md) | 先分析仓库现状、约束和依赖，再形成可实施的架构方案 |
| [design](design/SKILL.md) | 收敛产品目标、用户流程、信息架构与方案取舍 |
| [ui-design](ui-design/SKILL.md) | 按本项目 V1–V12 规则设计、实现并验收界面 |
| [ci-check](ci-check/SKILL.md) | 按本仓库检查链验证改动并修复失败 |
| [release](release/SKILL.md) | 按 CTGTS 的版本、变更记录和发布流程执行发版 |

## 通用方法

### 界面、视觉与设计系统

- [design-system](design-system/SKILL.md)：token、组件规格、排版尺度
- [ui-styling](ui-styling/SKILL.md)：shadcn/ui、Tailwind 与可访问交互组件
- [ui-ux-pro-max](ui-ux-pro-max/SKILL.md)：按产品上下文检索 UI/UX 参考数据
- [brand](brand/SKILL.md)：品牌语气、视觉身份与资产一致性
- [banner-design](banner-design/SKILL.md)：横幅、产品展示图和印刷物
- [slides](slides/SKILL.md)：基于设计 token 的演示稿
- [prototype](prototype/SKILL.md)：交互式界面方案比较
- [break-ui](break-ui/SKILL.md)：用极端数据检查界面边界
- [mobile-native](mobile-native/SKILL.md)：移动浏览器/PWA 的原生体验细节
- [pick-ui-library](pick-ui-library/SKILL.md)：按需求选择 UI 组件库
- [ask-sonner](ask-sonner/SKILL.md)：本项目 Sonner toast 的接入与排障

### 动效

- [animate](animate/SKILL.md)：设计 Web 动效与中断行为
- [animate-expo](animate-expo/SKILL.md)：设计 React Native / Expo 动效
- [animation-performance](animation-performance/SKILL.md)：诊断和优化动画帧性能
- [animation-vocabulary](animation-vocabulary/SKILL.md)：识别动效模式的准确术语
- [find-animation-opportunities](find-animation-opportunities/SKILL.md)：只读发现合适的动效机会
- [improve-animations](improve-animations/SKILL.md)：审计现有动效并输出改进计划
- [review-animations](review-animations/SKILL.md)：审查单个动效实现
- [apple-design](apple-design/SKILL.md)：手势、弹簧、空间一致性和 Apple 风格界面细节
- [emil-design-eng](emil-design-eng/SKILL.md)：界面 polish、组件细节与动效决策

### 其他技术栈

- [write-swift](write-swift/SKILL.md)：现代 Swift 与并发安全（仅在新增 Swift 端时使用）

## 维护规则

1. 先从 CTGTS 当前代码、测试和规范确认事实；技能中的框架或示例不代表本项目已经采用。
2. 涉及仓库命令、路径、token、错误码和验收方式时，以当前 CTGTS 契约为准，不保留其他项目专属路径或假设。
3. 领域业务尚未定义。不要从通用方法库推导出粮食业务流程、模型、接口或页面；这些内容须经本项目设计后再添加。
4. 只在任务适用时启用技能；当前没有对应技术栈或产品需求时，不把技能里的依赖、资产或实现引进项目。
5. 技能文件变更后运行 `node scripts/skills-lock.mjs --write`，检查时运行 `bash scripts/check.sh skills`。

技能锁记录项目技能文件的内容指纹，不记录来源或上游版本。第三方字体、图标、依赖和素材仍按各自许可证与 `THIRD_PARTY_NOTICES.md` 处理；本目录是 CTGTS 的维护入口，不改变这些权利义务。
