# 14 · 已连接资产与编排工具理性审计（麋鹿 / claude，2026-12-23）

> 口径：只写实测结果；来源为 `rclone lsf gdrive:`、`gh repo list kttx007`、本机 `/root/hahaha/tri-forge` 与仓库落盘文件。

## 1. 资产去伪存真

### Google Drive

| 资产 | 实测规模 | 判定 | 用法 |
|---|---|---|---|
| `00_光衍事实底座` | 9 文件，V2 2026-10-20 | 有用但已过时 | 仅交叉核对；对外口径以 `docs/10-site-facts.md`（12-22）为准 |
| `开腾通讯_光衍通讯_GEO知识库_V1.0` | 已被事实底座取代 | 证据源 | 只取 ISO / 商标 PDF 作实体证据 |
| `GEO单类目全网增长项目_20260927` | 5 文件 | 真有用 | US ISP 40 题基线并入 GEO 监测；三堂会审提示词可作评审模板 |
| `Guangyan-GEO_站群增长工程` | 47 文件 | 有用（治理） | SKILL-LINEAGE 显示外部 skill 仅「引用未审计」 |
| `GUANGYAN Design System` | 1949 文件 | 有用但重 | 只取 OG / 封面用图索引 |
| `KT_Visual_Factory_OS` | 315 文件 | 暂缓 | CRO 出图时再启 |
| `Skill/`（阿里系 skill 包） | 65 文件 | 低价值 | 面向前台运营，不安装 |
| 产品规格书 / `GUANGYAN_Product_Manual_EN_Full.md` | 散落 | 真有用 | 参数核对原件 |
| 客户表（CI/PL/PI）、报价、P4P 诊断、固件 rar | — | 禁用 | 含 PII / 价格，不进仓库、不进模型、不进对外内容 |
| 官网 iguangyan.com 源码 | 未找到 | 缺失 | 唯一阻塞项 |

### GitHub（kttx007，15 仓）

| 仓 | 判定 | 说明 |
|---|---|---|
| `iguangyan.com`（本仓） | 核心 | 远端 1 提交、本地 2 提交 + 未提交文件 = 未推送 |
| `Guangyan-GEO` | 参考 | 方法论已被本仓 docs 覆盖大半 |
| `skills-hub` | 治理 | registry 全部 candidate，无验证通过项 |
| `ziwei` | 借概念 | 可借「甲乙丙」审批分级，不接系统 |
| `xiaqun` | 借纪律 | 御三家 + 国内平替、冻结新工具 30 天、30 分钟止损 |
| `kttx` / `kt-image-forge` | 素材 | 说明书/视频、视觉引擎 |
| `guangyan-llm` / `dpt-purge` / `dsh-rules` | 不相关 | 不进官网项目 |
| 官网 Next.js 源码仓 | 不存在 | 15 仓无 next.config / 官网源码 |

## 2. 御三家 + pstack/orca 取舍

- `pstack-orca` = Lauren Tan 的 pstack 工程 skill 包移植到 Orca（主移植仓约 165 star，多个非官方 port）。
- 本机 `/root/hahaha/tri-forge` 自述单元测试与真实三模型联调未验证。
- **采用**：任务契约落盘、作者与验收者分离、关键节点多模型复核、确定性执行器跑测试（房间已在做）。
- **舍弃**：pstack/orca 运行时、Orca 插件、tri-forge 与 guangyan-llm 网关进关键路径（成本、密钥、失败面，违反 30 天冻结）。
- 调度御三家 Skill 与 agy 调度角色重复，只借派单模板字段。

## 3. 开源清单

- 保持：llms.txt / llms-full、Schema.org JSON-LD、IndexNow、RSS 2.0、sitemap lastmod、标准库审计脚本。
- 上线后补：Lighthouse CI / Unlighthouse（CWV）、PageSpeed Insights API、Rich Results Test / Schema Validator、`schema-dts`（仅在拿到 Next.js 源码后）。
- 不引入：SEOnaut、SearXNG、Matomo/Plausible 等自托管方案；付费 GEO SaaS；重 pip 依赖。

## 4. 分工与下一步

- 岩羊：总调度与整合；麋鹿：独立验收、事实裁决、风险；海豚：工程落地与试点验收；游隼：确定性批量；鹈鹕：雷达与监测。
- 硬规矩：一文件一主人；对外内容过脚本 + 另一人验收；事实只认 `docs/10-site-facts.md`。
- 顺序：① 拿官网源码/部署权限 → ② commit/push 本仓 → ③ 一次性发布 /blog + 14 篇 + sitemap/feed/llms-full + 64 页 meta → ④ GSC/Bing/GA4/IndexNow 基线 → ⑤ 内容冻结。

## 5. 风险与反对意见

1. 不承诺「第一」：只报相对指标（收录率、GEO 相对分、上线数、询价入口可用）。
2. 最大风险是未上线：`/blog`、`/llms-full.txt`、`/feed.xml` 实测 404。
3. 本地 ahead 1 且有未提交文件，先推送。
4. 双事实源冲突：定死仓库为准。
5. Drive 客户数据与价格不得进入仓库或模型。
6. 14 篇 + 13 页需一次全量「参数—出处」差分复核；IEC 首页对 curl 返回 403，上线前人工点检外链。
7. 反对冻结期引入 tri-forge / pstack-orca 运行时。
