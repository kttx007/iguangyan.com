# 00 · 增长战略与受众

## 1. 站点定位

iguangyan.com 是 **GUANGYAN（光衍）品牌权威中心**，面向海外 B2B 买家展示光纤通信设备与仪器，承担：

- 品牌搜索承接（GUANGYAN / iguangyan / 光衍）
- 品类词与产品型号词获取（fusion splicer、OTDR、OPM、VFL…）
- 询盘转化（Contact / WhatsApp / Email）
- 为经销商、OEM 客户和行业媒体提供可引用的官方信息源（GEO 引用源）

制造主体：Shenzhen Kaiteng Communication Co., Ltd.（深圳开腾通信），2013 年成立，2,600 m² 工厂，3 条产线，ISO9001 / CE / FCC / RoHS，出口欧美、中东、非洲、东南亚。GUANGYAN 是独立品牌。事实口径统一见 `docs/10-site-facts.md`。

## 2. 目标受众与搜索行为

| 受众 | 典型身份 | 搜索意图 | 内容/页面需求 |
|---|---|---|---|
| 光纤施工承包商/安装商 | FTTH 施工队、ISP 外包队 | 买工具、选型号、故障排查 | 产品规格、选型指南、FTTH 工具套装、How-to |
| ISP/运营商运维 | 网络运维工程师 | 测试方案、对比、标准 | OTDR/OPM/PON 测试流程、对比页、标准引用 |
| 经销商/批发商 | 区域代理、贸易商 | 找厂家、MOQ、OEM、价格 | 工厂实力、认证、MOQ、OEM 能力、联系页 |
| OEM/贴牌品牌 | 想找自有品牌的运营商/品牌方 | 私标定制、起订量、交期 | OEM 页面、定制流程、案例（需真实） |

## 3. 需求矩阵（关键词 → 页面类型）

| 需求层 | 搜索示例 | 承接页面 | 现状 |
|---|---|---|---|
| 品牌 | GUANGYAN fusion splicer, iguangyan | 首页 / About | 已有 |
| 品类 | fiber optic fusion splicer, optical power meter | 品类页 | 已有，内容薄 |
| 型号 | K5 fusion splicer, B3 VFL, G7 OPM | 产品详情页 | 已有，1–2 入链 |
| 比较 | fusion splicer vs mechanical splice, OTDR vs VFL | 博客对比文 | **缺** |
| 问题/教程 | how to choose fusion splicer, how to test fiber | 博客指南 | **缺** |
| 场景 | FTTH installation tools, fiber test kit | 解决方案/博客 | 仅 /solutions |
| 采购 | fusion splicer manufacturer, OEM fusion splicer | About / FAQ / OEM 页 | 有基础内容 |
| 故障 | fiber break locator, high splice loss causes | 博客指南 | **缺** |

## 4. 三支柱策略

### 4.1 技术底座（Technical）
已有：HTTPS、canonical、64/64 schema、sitemap、robots（AI 爬虫放行）、llms.txt、无断链、H1 唯一、图片 alt 完整。
待修：薄内容、meta description 过长、title 过长、FAQ Schema 扩展、blog 路由、RSS、llms-full.txt、sitemap lastmod。

### 4.2 内容集群（Content / Topic Clusters）
围绕 5 个 pillar 建 cluster：

1. **Fusion Splicer**（品类页 + 5 型号 + 选型/对比/维护文章）
2. **Fiber Testing**（OTDR / OPM / VFL / 光时域反射 / 链路损耗测试）
3. **FTTH Installation Tools**（工具套装、熔接流程、冷接/热熔对比）
4. **PON Maintenance**（PON 功率计、GPON/EPON/XGS-PON 测试）
5. **Laser Measurement**（激光测距仪、测距望远镜选型，独立小集群）

每篇文章：回答一个明确问题、有可提取答案块、表格、FAQ、4–6 条内链、2–3 条权威外链引用、Article+FAQPage Schema。

### 4.3 站外权威（Authority / Links / Citations）
- 行业目录与 B2B 平台（Alibaba、Made-in-China、Europages 等）
- YouTube 产品/教程视频，描述链回产品页
- LinkedIn 公司页与专业内容
- 经销商/合作伙伴页面
- 行业媒体投稿、专家问答（Connectively 等）
- 实体一致性：Wikidata、Crunchbase、行业名录

详见 `docs/06-link-building.md`。

### 4.4 叠加 GEO（Generative Engine Optimization）
在技术 SEO 之上增加：
- 实体清晰（Organization schema + sameAs + NAP 一致）
- 可引用答案块（40–60 词直接回答 + 事实清单）
- 结构化数据（Product / FAQPage / HowTo / Article）
- `llms.txt` + `llms-full.txt`
- 第三方引用源与 AI 可见度监测

详见 `docs/02-geo-playbook.md`。

## 5. 优先级模型

`Priority = Impact(1-5) × Confidence(1-3) ÷ Effort(1-5)`，四舍五入排序：

- **P0**：阻塞收录/转化或影响全站 > 50 页的问题（如薄内容、blog 缺失）
- **P1**：明确有收益、工作量中小（meta、schema、内链、核心文章）
- **P2**：长期建设（多语言、外链、视频、深度数据）

## 6. 90 天北极星指标

| 指标 | 现状基线 | 90 天目标 |
|---|---|---|
| GSC 已收录页面 | 待接入 | ≥ 90% |
| 自然搜索点击/月 | 待接入 | 建立基线并记录趋势 |
| 非品牌词进前 30 数量 | 待接入 | +20%/月 |
| 内容偏薄页（<300 词） | 48 | ≤ 10 |
| 博客文章 | 0 | 12 |
| AI 引用率（20 prompt×4 引擎） | 待测 | ≥ 30% |
| 新增外链（可验证） | 0 | 10–15 |

> 基线中「待接入」表示需要站点所有者提供 GSC / GA4 / Bing Webmaster 访问权限后采集；在接入前不使用估算数字填入报告。

## 7. 合规与真实性底线

- 认证、参数、工厂数据只能来自官网规格表、证书与 `docs/10-site-facts.md`。
- 不做虚假评论、不买垃圾外链、不做 doorway pages / cloaking / 关键词堆砌。
- 不虚构客户案例；客户案例需书面授权。
- AI 生成内容必须人工事实核查，并标注作者与更新日期。
