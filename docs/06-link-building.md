# 06 · 外链与品牌引用建设

> 原则：只做**真实、可验证、上下文相关**的链接与品牌提及；不买链接、不群发垃圾评论、不做 PBN。

## 1. 当前状态

- 全站外链总量（指向站外）：321 条（多为导航/社交/平台链接，需逐项核对是否有效与相关）
- 反向链接（指向 iguangyan.com）：**待接入 Ahrefs / Semrush / GSC Links 报告采集基线**，不估算。
- 第三方实体一致性（NAP）：待在目录与社媒统一。

## 2. 目标渠道与优先级

数据文件：`data/link-prospects.csv`（每周推进 3 个目标，记录联系日期、状态、落地 URL）。

### P0 — 实体与目录（建立信任与实体一致性）
| 渠道 | 动作 | 链接目标 |
|---|---|---|
| Google Business Profile | 完善公司资料（若适用） | `/` |
| Bing Places | 同步 NAP | `/` |
| LinkedIn Company Page | 完整简介 + 官网链接 + 定期发帖 | `/`, `/blog` |
| Crunchbase / Wikidata | 建立/校验实体条目 | `/about` |
| Alibaba / Made-in-China / Global Sources | 店铺资料链回官网 | `/` 或对应品类页 |
| Europages / Kompass / ThomasNet | 制造商目录收录 | `/about` |

**NAP 口径**：`Shenzhen Kaiteng Communication Co., Ltd.` / `Shenzhen, China` / `+86-18922841050` / `liaoanping8@gmail.com` / `https://www.iguangyan.com`。只在真实使用的渠道填写。

### P1 — 行业与内容合作
| 渠道 | 动作 | 价值 |
|---|---|---|
| YouTube 频道 | 产品演示/熔接教程/OPM 操作视频，描述链到产品页 | 高（视频+外链+AI 引用） |
| 光纤/通信行业媒体投稿 | 技术文章（署名 + 官网作者链接） | 高相关度 |
| 专业社区（Reddit r/FiberOptics、StackExchange、行业论坛） | **以专家身份回答问题**，仅在确实相关时提及产品 | 品牌提及 + 引流（勿硬广） |
| 经销商/代理商官网 | 合作伙伴页面互链（标注商业关系） | 高转化 |
| 展会/协会名录 | 参展商页面 | 权威背书 |

### P2 — 数字公关与资源页
- 发布原创数据/指南（如「FTTH 工具选型清单」），争取行业博客引用
- HARO / Connectively / Featured 专家问答
- 学术论文/标准文档引用（仅当确有技术贡献）

## 3. 外链质量标准

| 维度 | 接受 | 拒绝 |
|---|---|---|
| 相关性 | 光纤、通信、FTTH、测试测量、B2B 制造 | 无关博彩/成人/泛目录 |
| 来源 | 真实编辑/真实用户生成内容 | 购买链接、PBN、自动群发 |
| 锚文本 | 品牌/URL/自然描述混合 | 100% 精确匹配商业词 |
| 链接属性 | 自然 dofollow 或明确标注 sponsored/ugc | 隐藏链接 |
| 可验证 | 可在 GSC Links / Ahrefs 查到 | 仅卖家截图 |

## 4. 每周执行 SOP（30 分钟）

1. 打开 `data/link-prospects.csv`，筛 `status=to_contact`。
2. 挑 3 个目标：确认站点真实、有编辑联系方式或可自助提交。
3. 提交资料/合作邮件（模板见下），在 CSV 记录日期与状态。
4. 2 周后跟进一次；上线后核对链接是否实际存在且指向正确 URL。
5. 每月底统计：新增 referring domains、失链、锚文本分布，写入月报。

## 5. 外联邮件模板（目录/媒体）

```text
Subject: Manufacturer profile update — GUANGYAN / Shenzhen Kaiteng Communication

Hello [Name],

We are Shenzhen Kaiteng Communication Co., Ltd. (brand GUANGYAN), a fiber optic
equipment manufacturer in Shenzhen since 2013 (ISO9001/CE/FCC/RoHS). Our official
site is https://www.iguangyan.com, covering fusion splicers, OTDR, optical power
meters, VFL and FTTH tools.

Could you update / add our company listing with the details below?
- Company: Shenzhen Kaiteng Communication Co., Ltd.
- Brand: GUANGYAN
- Website: https://www.iguangyan.com
- Products: https://www.iguangyan.com/products
- Contact: liaoanping8@gmail.com

Happy to provide certificates or product specs if needed.

Best regards,
[Name]
```

## 6. 与 GEO 的协同

第三方目录、社媒和行业媒体对品牌名称与事实的一致提及，是 AI 引擎判断「实体可信」的重要信号。外链建设同步完成：
- 统一 `GUANGYAN` + `Shenzhen Kaiteng Communication` + `since 2013` 表述
- 建立 `Organization.sameAs` 清单（仅列真实存在的账号）
- 让第三方页面链接到具体产品/指南页，而非全部指向首页
