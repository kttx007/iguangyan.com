# 10 · 站点事实库（实体一致性唯一来源）

> 用途：写文章、改 meta、做 Schema、提交目录、外联、AI 引用核查时，**所有公司/产品事实以本文件为准**。
> 来源：首页、`/llms.txt`、`/sitemap.xml`、`/faq`、产品规格页（抓取于 2026-12-22）；规范 URL：`https://www.iguangyan.com`。
> 规则：本文件之外的参数、认证、客户案例、价格、交期一律标为「待核实」，不得写入对外内容。

## 1. 实体身份

| 字段 | 标准写法 |
|---|---|
| 品牌名 | `GUANGYAN` |
| 制造主体 | `Shenzhen Kaiteng Communication Co., Ltd.` |
| 成立年份 | `2013` |
| 所在地 | `Shenzhen, China` |
| 品牌标语 | `Made for light.` / `创享通讯，为光衍生。`（Brand V3.0 正式口径；停用旧版 `Deriving For Fiber`） |
| 官网 | `https://www.iguangyan.com` |
| 邮箱 | `liaoanping8@gmail.com` |
| WhatsApp | `+86-18922841050` |
| 响应承诺 | `Response within 24 hours`（站点 /llms.txt 口径） |

**边界**：Kaiteng（开腾）是制造主体，GUANGYAN（光衍）是独立下游品牌；不要把两者当作可互换的消费品牌，不要自行设计 Kaiteng 商标。

## 2. 工厂与资质（站点已公开口径）

- 工厂面积：`2,600 m²`；产线：`3 production lines`
- 定位：`Manufacturer (not trading company)`，`Factory-direct`
- 认证：`ISO9001, CE, FCC, RoHS, LVD, EMC, BIS, MSDS, UN38.3`（站点列出，具体型号适用范围需按证书核实）
- 出口区域：`Americas, Europe, Africa, Middle East, Southeast Asia`
- OEM：`Low-MOQ OEM (from 10 units)`；可定制 `custom logo, boot screen, housing color`
- 零售 MOQ：`1 piece`；OEM MOQ：`10 pieces`
- 付款：`T/T, Alibaba Trade Assurance, PayPal`
- 保修：`3 years` + `remote technical support`

> 若某型号未标注具体认证或参数，不得把公司级认证推断为该型号已通过。

## 3. 品类与产品清单（13 品类 / 46 型号，含 J14 旗舰上新）

| 品类 | 品类页 | 站点摘要 | 型号数 |
|---|---|---|---|
| Fiber Optic Fusion Splicers | `/products/fusion-splicer` | 6-motor core-alignment, 6–8s splicing, integrated OPM+VFL | 5 |
| Visual Fault Locators (VFL) | `/products/vfl` | red/green laser fault locators for fiber break & bend detection | 8 |
| Optical Power Meters (OPM) | `/products/opm` | 850–1625nm, ±5% accuracy | 8 |
| All-in-One Fiber Multimeters | `/products/multimeter` | OPM + VFL + network test in one handheld | 5 |
| PON Optical Power Meters | `/products/pon-opm` | pass-through PON power meters for GPON/EPON/XGS-PON | 2 |
| Stabilized Light Sources | `/products/light-source` | 1310/1550nm stabilized sources for insertion-loss testing | 4 |
| Fiber Optic Cleavers | `/products/cleaver` | tungsten-steel, ≤0.5° cutting angle | 2 |
| OTDR | `/products/otdr` | fiber length, faults & event location | 1 |
| Optical Fiber Identifiers | `/products/fiber-identifier` | live-fiber identification with direction & frequency detection | 1 |
| Fiber Optic Transceivers | `/products/transceiver` | RJ45 copper ↔ SC fiber, up to 1000Mbps | 1 |
| Network Testers | `/products/network-tester` | cable tracing, wire-map & PoE live testing | 2 |
| Laser Range Finders | `/products/laser-rangefinder` | handheld ±2mm laser distance meters (incl. J14 60–120m flagship) | 5 |
| Rangefinder Telescopes | `/products/rangefinder-telescope` | 6X HD rangefinder monoculars, IP65, up to 2000m | 2 |

### 型号 slug 清单（URL 命名口径）

- **fusion-splicer**：`k5-fiber-optic-fusion-splicer`, `m5-fiber-optic-fusion-splicer`, `k3s-fiber-optic-fusion-splicer`, `k6-k6a-fiber-optic-fusion-splicer`, `m6-m6a-fiber-optic-fusion-splicer`
- **vfl**：`b1`, `b2`, `b3`, `b3a`, `b3s`, `b4`, `b5`, `b5s`（各 `-visual-fault-locator`）
- **opm**：`g1`, `g2`, `g5`, `g7`, `g9`, `g10`, `g11`, `g12`（各 `-optical-power-meter`）
- **multimeter**：`y1`, `y3`, `y8`, `y9`, `y12`（各 `-all-in-one-fiber-multimeter`）
- **pon-opm**：`p1`, `p2`（各 `-pon-optical-power-meter`）
- **light-source**：`w1s`, `w1`, `w2`, `w2s`（各 `-stabilized-light-source`）
- **cleaver**：`q1`, `q1s`（各 `-fiber-optic-cleaver`）
- **otdr**：`otdr-ot`
- **fiber-identifier**：`optical-fiber-identifier-s2`
- **transceiver**：`fiber-optic-transceiver-sfq`
- **network-tester**：`x1`, `x2`（各 `-network-tester`）
- **laser-rangefinder**：`j1`, `j12`, `j1s`, `j13`（各 `-laser-range-finder`），以及旗舰新品 `j14-laser-rangefinder`（`/products/laser-rangefinder/j14-laser-rangefinder`）
- **rangefinder-telescope**：`c01`, `c02`（各 `-rangefinder-telescope`）

具体型号参数以对应产品页规格表为准；撰写内容时逐页核对，不跨型号套用。

## 4. 解决方案与站点导航

- `/solutions`：FTTH access networks、backbone & long-haul splicing、field testing & maintenance、OEM / private-label projects
- 主要静态页：`/`（首页）、`/products`、`/solutions`、`/faq`、`/about`、`/contact`
- AI 入口：`/llms.txt`（200），`/llms-full.txt`（待上线）
- 内容入口：`/blog`（待上线）

## 5. 易错点与禁用表述

- ❌ 不写「GUANGYAN 是 Kaiteng 的消费品牌」或互换两名称
- ❌ 不写未证实的客户名单、案例、销量、行业排名、奖项
- ❌ 不写未核实的具体价格、库存、交期（如需报价引导到 `/contact`）
- ❌ 不给未公开的型号套用公司级认证或「±0.01dB」等臆测精度
- ❌ 不把测距仪/测距望远镜与光纤测试产品混为一个产品族宣传
- ✅ 写「Since 2013」「Shenzhen-based manufacturer」「Factory-direct」「Low-MOQ OEM (from 10 units)」等站点已公开事实

## 6. 事实变更流程

产品/公司信息变更时：
1. 更新本文件对应字段 + 记录来源（证书/官网页面/书面确认）与日期；
2. 同步更新相关产品页、`llms.txt`、`llms-full.txt`、Schema；
3. 在 `CHANGELOG.md` 写一条站点发布日志。
