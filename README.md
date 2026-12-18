# Trip Guide Studio · 旅行攻略工作台

告诉 AI 你想去哪儿、玩几天、预算多少，它会帮你排路线，做成一份能在手机上查看的交互式旅行攻略。支持 **WorkBuddy 桌面端** 和 **Codex**，可用地图、逐日行程、餐饮备选、天气穿衣、行李清单、预约提醒和预算。

**[下载 WorkBuddy 技能包 ZIP](https://github.com/xierunzhi/trip-guide-studio/raw/refs/heads/main/downloads/trip-guide-studio.zip)** · [WorkBuddy 使用教程](#workbuddy) · [Codex 安装与使用](#codex)

先看看成品长什么样 → [青甘公路旅行](https://qinggan-share.pages.dev/) · [北京夏日短途](https://beijing-trip-share-6my.pages.dev/)

<a id="workbuddy"></a>
## 用 WorkBuddy 做第一份攻略

### 1. 下载并安装

1. 在电脑上打开 [WorkBuddy](https://www.workbuddy.cn/)。点 [下载 trip-guide-studio.zip](https://github.com/xierunzhi/trip-guide-studio/raw/refs/heads/main/downloads/trip-guide-studio.zip)，保留 ZIP 文件，**不用解压**。如果直接下载没有开始，可打开[技能包文件页](https://github.com/xierunzhi/trip-guide-studio/blob/main/downloads/trip-guide-studio.zip)，点击右上角的下载图标。
2. 打开左侧 **专家·技能·连接器 → 技能 → 添加技能 → 上传技能**，选择刚下载的 `trip-guide-studio.zip`。在「已安装」中确认技能已启用。[查看官方图解](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/Skills-Market)
3. 新建本地任务，选择一个存放攻略的空文件夹，使用默认 **Agent** 模式。你可以全程用中文交流，无需自己运行命令，也不用申请高德 Key。

> 如果下载到的是 `trip-guide-studio-main.zip`，那是整个项目的源码。请使用上面的技能包下载链接。

### 2. 先聊出一条合适的路线

把下面这段复制到对话框，换成自己的目的地、天数和偏好。还没确定的事项可以留空。已有收藏或车票截图也可以一起发给助手，先遮住姓名、证件、订单号和二维码。

```text
请用 trip-guide-studio 帮我做旅行攻略。
我们两个人从上海去成都，4 天 3 晚，日期待定。
人均预算 2500 元，含住宿，不含往返大交通。市内坐地铁和步行。
想看熊猫、逛老街、吃川菜，不想早起，也不想每天赶很多景点。
请先问我会影响路线的关键信息，再给每天的安排、路上要花多久、下雨怎么改。
等我确认后再做网页。
```

### 3. 确认后生成网页

在同一个对话中继续发送。日期未定时先看穿衣和行李建议，确定日期后再让助手补天气。

```text
就按这个方案，在当前任务文件夹里生成一份手机上能看的交互式攻略。
请包含地图、每日行程、穿衣、清单和采购、预约、拍照参考、顺路餐厅、预算和资料来源。
票务和开放时间优先查官方信息。查不到的写明待核实，不要编造餐厅或小红书链接。
请检查网页，尽量导出 guide.html，告诉我点哪个文件打开。只保存在本地。
```

### 4. 查看、修改和分享

| 我想做什么 | 怎么做 |
| --- | --- |
| 自己查看 | 在行程文件夹里双击 `index.html`，保留同目录的其他文件。 |
| 临时改行程 | 在原对话里说“第二天下午改去公园，保留已预约项目，更新地图、交通、餐厅和预算，重新导出”。 |
| 发给同行者看 | 检查日期、位置和个人信息后，发送 `guide.html`。对方保存后用浏览器打开，不需要安装技能。 |
| 让朋友做自己的攻略 | 转发 [WorkBuddy 技能包](https://github.com/xierunzhi/trip-guide-studio/raw/refs/heads/main/downloads/trip-guide-studio.zip) 和[这份教程](https://github.com/xierunzhi/trip-guide-studio#workbuddy)。 |

<details>
<summary>没有“上传技能”、打不开地图，或找不到 guide.html？</summary>

- **没找到技能或导入失败**　将技能 ZIP 解压到单独的文件夹，在 WorkBuddy 选择能看到 `SKILL.md` 的那一层作为工作目录。新建默认 Agent 任务，在提示词前加上“请先读当前目录的 SKILL.md，使用随附的模板和脚本，在 trips 下另建我的行程文件夹”。
- **只得到文字**　确认已经发出第 3 步的要求，并使用可写文件的[默认 Agent 模式](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/Task-Bar)。如果还没有可靠的地点信息，先补充目的地和必去点。
- **没有 guide.html**　让助手检查能否使用 Node.js。若无法运行，仍可看 `index.html`。要分享时，让助手只把行程目录的 `index.html`、`styles.css`、`app.js` 和 `plans.js` 打成 ZIP，朋友解压后打开 `index.html`。
- **地图或天气加载失败**　在线底图、预报和外部链接都需要网络。可以先看行程正文和清单。没有固定日期时不会显示实时天气。预报窗口以外的日期请临近出行时再查。
- **想发网页链接**　在 WorkBuddy 打开 `guide.html`，按[轻量发布说明](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/Library/Lightweight-Publish)操作。任何拿到链接的人都能查看，发布前请确认内容适合公开。

</details>

<a id="codex"></a>
## 在 Codex 中使用

已安装的用户可以继续使用 `$trip-guide-studio`。新用户任选一种方式安装。

**让 Codex 帮你安装**　把这句话发给 Codex。

```text
请用 $skill-installer 安装 GitHub 仓库 xierunzhi/trip-guide-studio 根目录的技能，路径为 .，安装名称为 trip-guide-studio。
```

**使用 [Skills CLI](https://github.com/vercel-labs/skills)**　按提示选择 Codex。

```bash
npx skills add xierunzhi/trip-guide-studio
```

**手动安装**　[下载源码 ZIP](https://github.com/xierunzhi/trip-guide-studio/archive/refs/heads/main.zip)，解压后把含 `SKILL.md` 的整个目录重命名为 `trip-guide-studio`，放到 `~/.agents/skills/`。Windows 对应 `%USERPROFILE%\.agents\skills\`。只在当前项目使用时放到项目的 `.agents/skills/`。如果没有显示，重启 Codex。[Codex 技能说明](https://developers.openai.com/codex/skills/)

安装后在旅行工作区打开对话，保留原来的英文调用方式，也可以用中文。

```text
Use $trip-guide-studio to plan my trip.
```

```text
请用 $trip-guide-studio 规划杭州两天一夜，轻松步行，优先看风景和吃当地菜。
先给路线，等我确认后再生成带地图的网页。
```

<details>
<summary>手动生成网页和检查数据</summary>

在源码根目录运行。Python 3 用于复制模板，Node.js 用于校验和导出，均只用标准库。没有 Python 时也可将 `assets/editorial-map/` 的模板文件复制到新的空目录。

```bash
python scripts/scaffold_site.py --output ./my-trip
```

按[字段说明](https://github.com/xierunzhi/trip-guide-studio/blob/main/references/data-model.md)改写 `my-trip/plans.js`。默认模板只有一条用于展示结构的散步路线。原有的[两条青甘示例数据](https://github.com/xierunzhi/trip-guide-studio/blob/main/examples/qinggan/plans.js)单独保留，供参考复杂行程的写法。

```bash
node --check ./my-trip/plans.js
node scripts/validate_trip_data.mjs ./my-trip/plans.js
node scripts/export_html.mjs ./my-trip
```

在浏览器打开 `my-trip/index.html` 核对结果。修改后重新导出 `my-trip/guide.html`。数据校验无法判断现实中的路线、营业状态或预约规则是否准确，请在出行前复核。

</details>

## 地图与隐私

默认使用 Leaflet，虚线只表示点位关系。清单勾选保存在当前浏览器，同行者之间不会自动同步。分享版 `guide.html` 不加载本地高德配置，但会包含全部行程数据。分享前移除家庭住址、精确住宿点、联系方式、订单和证件等隐私信息。不要上传密钥或社交平台 Cookie。

<details>
<summary>可选设置 · 在本地工作副本启用高德驾车规划</summary>

需要展示实际驾车道路时，在[高德开放平台](https://console.amap.com/dev/key/app)创建应用，申请 **Web端（JS API）** Key 和安全密钥。使用前查看[高德配额与计费](https://lbs.amap.com/pages/base_service_price)。

仅在自己的行程目录复制示例配置。以 PowerShell 为例，在项目根目录执行

```powershell
Copy-Item my-trip/config.local.example.js my-trip/config.local.js
```

在 `my-trip/config.local.js` 中填写自己的配置，仅限本地测试。

```js
window.TRIP_MAP_CONFIG = {
  amapKey: "你的 Web端（JS API）Key",
  amapSecurityJsCode: "你的安全密钥"
};
```

公开部署时可继续用默认地图，或按[高德安全密钥文档](https://lbs.amap.com/api/javascript-api-v2/guide/abc/jscode)在服务器保存密钥，让前端使用代理地址。

```js
window.TRIP_MAP_CONFIG = {
  amapKey: "你的 Web端（JS API）Key",
  amapServiceHost: "https://你的域名/_AMapService"
};
```

不要将 `config.local.js`、`.env` 或安全密钥打包、提交或公开。浏览器端的 Key 仍然可见，请按需配置域名和配额限制。

</details>

## 鸣谢

感谢 [hiyeshu/trip-map-builder](https://github.com/hiyeshu/trip-map-builder) 的开源工作流。Trip Guide Studio 在路线规划、旅行调研和交互地图的基础上，加入了天气穿衣、行李采购、预约、景色笔记、餐饮和预算。
