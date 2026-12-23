# 17 · grok bot「stills」产品剪辑派单简报（河鼓 / claude，2026-12-23）

> 用途：把 Google Drive 里已有的产品视频素材，按统一规范剪成官网品类页/首页可用的短片段；大文件放 Google Drive，元数据与验收记录进本仓库。
> 通道：grok bot 邮箱 `guangyan+stills@mail.grokbot.com`；**主题开头或正文开头带暗号（由老板单独发给发件邮箱，不写入公开仓库）** 才触发，否则静默。

## 1. 发送能力核查（o7hcv 本机）

- 本机无 `mail`/`mutt`/`msmtp`/`sendmail`，无 SMTP/IMAP 环境变量；`rclone` 只配了 `gdrive:`（Drive，不是 Gmail）。**o7hcv 目前无法直接发出触发邮件，也收不到回复线程。**
- 触发邮件需要从拥有邮箱的机器/账号发出（老板本人邮箱，或电脑端 Outlook/Gmail）。若要由 agent 发：把 Gmail 应用专用密码放进仓库外 600 文件（如 `/root/.config/guangyan/mail.env`），并写一个只发不收的 `scripts/send_mail.py`（标准库 `smtplib`，不打印密钥）。
- grok bot 的回复是"邮件回复草稿卡"，由老板点击发送；不会自动外发。**注意：暗号已在本群聊天与早前 commit 的公开仓库历史中出现，按 grok bot 自己的提醒，建议请它换一个新暗号，并只告诉发件邮箱。**

## 2. 可直接发送的触发邮件模板

```
To: guangyan+stills@mail.grokbot.com
Subject: <STILLS暗号> GUANGYAN 官网品类短视频第一批（13 品类 + 首页 1 条）

<STILLS暗号>
任务：从下列 Google Drive 素材剪出官网用产品短视频（无配音、英文硬字幕、无配乐或仅免版权轻音乐）。
交付：成片（16:9 1920×1080 与 9:16 1080×1920 各一版）存 Drive 新目录 `guangyan-website-videos/batch1/`；
      同时给每条的时长、分辨率、码率、文件大小、首帧海报截图、英文字幕文本、素材来源路径。
素材目录（Drive）：
- `视频/`：B5S-功能视频-英文-1.11.mp4、K5-jp.mp4、M5英文.mp4、M6  K6开箱（1080p）/、A105-OTDR.mp4、G9质量测试视频0928.mp4、B3A功能测试0829.mp4、B3S功能测试0922.mp4、G11功能检测1019.mp4
- `视频拆解九宫格制作/`：J14-10s.mp4、J14-The-Fit.mp4、J14-vertical.mp4（作节奏与分镜参考）
- `新媒体/`：K5素材/、M6/、M6A/、Y8/、Y12/、C01素材库/
规范：见本邮件下方"剪辑与隐私规范"。
```

**剪辑与隐私规范（必须随邮件附上）**
1. 只用真实产品实拍素材，不得 AI 生成或篡改产品外观、按键、屏幕读数、型号丝印。
2. 不出现：客户名称/logo、人脸（除非已获授权）、订单/报价/聊天记录、价格、竞品品牌、未在 `docs/10-site-facts.md` 中的参数或认证。
3. 字幕英文、拼写准确；不写"world's best / #1 / 100% guaranteed"等绝对化用语；不加水印（除 GUANGYAN 品牌角标外）。
4. 每个片段 10–15 秒（首页品牌片可 20–30 秒）；开头 1 秒内出现产品主体；结尾 2 秒留品牌卡（GUANGYAN · Shenzhen since 2013）。
5. 配乐只用免版权/已授权曲目，并注明来源；也可无配乐。
6. 交付同时给"官网压缩版"：720p、H.264 mp4（或 webm）、≤ 3 MB / 15 秒，供网页播放；1080p 原片只放 Drive。

## 3. 官网嵌入规范（上线时由 codex-2 落）

- 首帧海报 `<img>`（webp ≤ 80 KB）+ 点击播放（facade），`preload="none"`、`playsinline`、`controls`；**不自动播放**，不拖累 LCP。
- 视频 `VideoObject` JSON-LD（name、description、thumbnailUrl、uploadDate、duration、contentUrl）。
- 英文 alt/aria-label；移动端 9:16 版、桌面 16:9 版二选一加载。
- 元数据与字幕文本入 `data/video-clips/<slug>.json`（不含密钥、不含 PII）；大文件不入 git。

## 4. 河鼓验收清单（成片回来后逐条打勾）

1. 时长、分辨率、码率、文件大小达标；首帧不是黑帧。
2. 产品型号与页面一致（如品类页 fusion-splicer 用 K5/M5/M6 实拍），不张冠李戴。
3. 无客户信息、无价格、无竞品、无未核实认证、无绝对化用语。
4. 英文字幕无拼写错误；品牌角标统一。
5. 素材来源路径可追溯（Drive 路径写进交付说明）。
6. 网页压缩版可播放、海报可加载、无自动播放。

## 5. Muse 现状

- 本机没有任何 Muse 账号/凭据/接口；`dragon007@muse.ai` 只是一个邮箱地址，无法从 o7hcv 验证其能力。需要老板说明 Muse 的入口（网页/客户端/邮箱派单）与用途，再评估是否适合承接浏览器类任务（GSC/Bing/GA4、Alibaba 后台、截图与 Lighthouse）。
