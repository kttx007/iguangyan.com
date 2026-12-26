# GUANGYAN J14 产品原生交互组件（2D 遮挡 × 按需 3D × CSS/SVG 真机）

本目录是 `iguangyan.com` 官网 J14 产品页与技术/教学博客复用的**独立轻量交互组件**（零重型框架、零 `.mp4` 入库、零 `base64` 膨胀）。

## 1. 方法论与跨仓联动（`kttx007/skills-hub`）
- **上游技能与工程规范**：`kttx007/skills-hub` PR #9（分支 `exp/multimodal-content-architect`，固定 commit `580032f`）
  - 主技能：`skills/multimodal-content-architect/SKILL.md`
  - 2D / 3D / CSS 基建、物理逻辑与四层录屏门禁：`skills/multimodal-content-architect/references/product-native-interactive-experience.md`
  - 实战验证记录：`validation/multimodal-content-architect/2026-12-26-j14-interactive-fusion-v3.md`
- **品牌规范**：`GUANGYAN Brand Guidelines V3.0`（官方宽距 SVG Logo A/B、`0px` 建筑硬朗直角、`#2260AB` 单主按钮、`#FF840C <= 5%`、`EN / 中文` 完整切换）
- **手机单文件离线预览包（Google Drive 冷库，不入 Git）**：`j14_ultimate_fusion.html`（Drive File ID：`1XP0UWKYvErvfCVorGyD1hEW9QnemM46b`，内置双实拍视频与安卓 `content://` 安全惰性 3D 工厂 `window.__LOAD_J14_3D__`）

## 2. 组件文件清单与加载策略

| 文件 | 作用 | 体积 | 加载时机 |
| :--- | :--- | :--- | :--- |
| `j14-ultimate-fusion.html` | 共享状态机、1:1 冰蓝 7 段码 LCD、2D/3D/CSS 响应式骨架与居中弹窗 | ~102 KB | 首屏直出 |
| `room.webp` | 同机位预渲染 `4.8 × 3.6 × 2.7 m` 室内实景母图 | 143 KB | 首屏直出 |
| `floor-alpha.png` | 同机位家具遮挡亮度蒙版（地板高亮穿过椅腿/柜脚后方） | 8.8 KB | 首屏直出 |
| `face.webp` | 官方 J14 正面高清无白边母图（对齐 4 颗物理按键热区） | 47 KB | 首屏直出 |
| `projection.js` | 3D 世界坐标 → `920 × 565` SVG 视图齐次投影矩阵 | 489 B | 首屏直出 |
| `scene3d.js` | 轻量建筑剖面 3D 引擎（支持单指直拖旋转与 4 预设视角） | 12 KB | **真懒加载**（点击 `3D Cutaway` 才请求） |
| 双实拍视频（`J14-10s.mp4`、`j14-real-operation.mp4`） | 真机 APP 同步实操 + 木工商业片（部署时挂 CDN/视频目录） | 0 KB 首屏 | **真懒加载**（点击打开弹窗才请求） |

## 3. 已通过的四层实测验收摘要（V3）
- **L1 网络与静态**：本地 HTTP 实测首屏零 `scene3d.js` / 零 `.mp4` 请求；点击 3D 后成功按需加载；`0` 报错、`0` 破图、`0` 横向溢出、`0` 非规范圆角。
- **L2 全按键 E2E 物理断言**：后基准 `4.800 m` → 长按 `MODE` 切前基准精确扣减 `115 mm`（`4.685 m`）；`+/-` 累加 `4.800 + 3.000 = 7.800 m` → 长按切英尺全屏同步 **`25.591 ft`**；长按 `DIST` 连续 `MAX/MIN` 追踪；面积 `17.280 m²` / 体积 `46.656 m³`（3D 旋转后读数不变）；5 大横向正交三角（`1.650 / 2.700 / 0.850 / 4.580 / 2.700 m`）；长按 `CLR/OFF` 关机与唤醒；双视频弹窗 `readyState = 4`。
- **L3 & L4 录屏与 4 视口**：完成 34 秒全按键交互录屏逐帧复核，实渲通过 `1440 / 980 / 768 / 390`（含 `390px` 切 3D）。

## 4. 官网嵌入约定（下一步接入）
- **J14 产品页**：直接以独立组件区块或响应式 `iframe` 挂载本目录，视频路径配置至生产静态/CDN 地址。
- **J14 实操指南 / GEO 精度博客**：通过 URL/模式路由或同源状态机直接复用本组件，不重复复制 CSS/JS 逻辑。
