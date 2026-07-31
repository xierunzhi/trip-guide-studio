# Trip Guide Studio

面向任意目的地的旅行攻略 Skill：生成路线、天气穿衣、Checklist、预约任务、小红书景色笔记、餐饮候选、预算和交互式地图。

## 在线 Demo

- [青甘公路旅行攻略](https://qinggan-share.pages.dev/)：多日自驾路线、沿途景观、准备事项与实时天气。
- [北京夏日城市短途](https://beijing-trip-share-6my.pages.dev/)：城市旅行场景下的行程、餐饮和游览信息组织。

两个 Demo 使用同一套 Skill 生成，展示它如何适配公路旅行和城市短途等不同场景。

## 相比基础版本新增了什么

Trip Guide Studio 在 [hiyeshu/trip-map-builder](https://github.com/hiyeshu/trip-map-builder) 的路线规划、旅行资料调研与交互式地图工作流基础上，进一步扩展为一套更完整的旅行决策工具：

1. **天气与穿衣建议**：按日期和目的地展示天气，并把温度、降水、风力和昼夜温差转化为可执行的穿衣与装备建议。
2. **Checklist 与采购清单**：按证件、衣物、健康防护、电子设备和自驾用品分类检查，勾选状态保存在本地。
3. **预约模块**：集中整理门票、交通、住宿和限流景点的预约节点，标明开放时间、提前量和临行复核事项。
4. **小红书资料与出片笔记**：保留攻略来源，并为重点景观补充风貌参考、机位、时段和拍摄提示，便于快速判断是否值得去。
5. **餐饮推荐**：按每天行程提供顺路餐厅和当地特色候选，记录人均、推荐菜、排队、停车、绕路和清淡备选。
6. **适配不同旅行类型**：支持多路线、多日程、预算和分层信息架构；可使用高德真实驾车路线，也可在未配置 Key 时回退到 Leaflet 地图。

## 安装与使用

发布到 GitHub 后，可用 Skills 安装器安装：

```bash
npx skills add <你的 GitHub 用户名>/trip-guide-studio
```

也可以把仓库复制到 Codex Skills 目录，然后使用：

```text
Use $trip-guide-studio to plan my trip.
```

生成网页工作副本：

```bash
python scripts/scaffold_site.py --output ./my-trip
```

主要编辑 `my-trip/plans.js`，完成后运行：

```bash
node scripts/validate_trip_data.mjs ./my-trip/plans.js
```

## 高德地图 Key 不包含在本项目中

本仓库和 ZIP **不包含作者的高德 Key、安全密钥或服务代理地址**。请不要把自己的 Key、`securityJsCode`、Cloudflare Secret 或 `.env` 文件提交到公开仓库。

### 不申请高德也可以使用

不配置高德时，页面会自动回退到 Leaflet 地图。路线、天气、Checklist、预约、景色笔记和餐食信息仍能使用，只是不能展示高德的真实驾车道路规划。

### 自行申请高德 Web JS API

1. 访问[高德开放平台控制台](https://console.amap.com/dev/key/app)，注册并完成适用的开发者认证。
2. 进入“应用管理”→“我的应用”→“创建新应用”。
3. 添加 Key，服务平台选择 **Web端（JS API）**，不要误选“Web服务”。
4. 保存获得的 **Key** 和 **安全密钥 `securityJsCode`**。
5. 复制示例配置：

   ```powershell
   Copy-Item my-trip/config.local.example.js my-trip/config.local.js
   ```

6. 仅在本地测试用的 `my-trip/config.local.js` 中填写：

   ```js
   window.TRIP_MAP_CONFIG = {
     amapKey: "你的 Web端（JS API）Key",
     amapSecurityJsCode: "你的安全密钥"
   };
   ```

`config.local.js` 已被 `.gitignore` 排除。提交前仍应执行 `git status`，确认它没有被追踪。

### 公开网站不要明文发布安全密钥

高德官方建议生产环境通过服务器代理保存安全密钥，并在页面中使用代理地址：

```js
window.TRIP_MAP_CONFIG = {
  amapKey: "你的 Web端（JS API）Key",
  amapServiceHost: "https://你的域名/_AMapService"
};
```

- `amapKey` 会被浏览器加载，不能被当成真正的服务器秘密。
- `securityJsCode` 应保存在服务器或托管平台 Secret 中，由代理转发，不要写入公开 JavaScript。
- 根据高德控制台提供的能力设置域名、配额和用量告警。
- 如果没有服务器代理，公开部署时宁可不启用高德，继续使用 Leaflet 备用地图。

参考高德官方文档：

- [创建 Web端（JS API）Key](https://lbs.amap.com/api/maps-javascript-api/prepare)
- [JS API 2.0 安全密钥使用](https://lbs.amap.com/api/javascript-api-v2/guide/abc/jscode)
- [基础服务计费与月配额](https://lbs.amap.com/pages/base_service_price)

## 关于免费额度

高德的配额和计费规则会调整。根据官方页面在 2026 年 7 月显示的信息：

- 未认证开发者的相关基础配额可能为 0。
- 个人认证开发者当前有一定月配额，例如 JS 地图初始化和基础路径规划配额。
- 超过月配额后可能消耗流量包或账户余额。
- 商业发布、较大流量或特殊能力可能需要额外许可。

因此本项目只说明“可以在当前个人月配额内免费使用”，不承诺 API 永久、无限或商业用途免费。启用前请在[高德计费页面](https://lbs.amap.com/pages/base_service_price)和自己的控制台重新确认。

## 隐私与公开发布

- 住宿默认只写城市或城区片区。
- 不提交个人电话、订单、证件、车牌、精确住所或私人行程。
- 不提交高德安全密钥、部署密码或社交平台 Cookie。
- 从私人项目发布时，使用干净的新仓库，避免旧 Git 历史泄露已删除信息。

## 鸣谢

感谢 [hiyeshu/trip-map-builder](https://github.com/hiyeshu/trip-map-builder) 提供的开源项目与工作流启发。Trip Guide Studio 可以视为它的扩展增强版：保留路线规划、旅行资料调研和交互式地图的核心思路，并新增天气穿衣、Checklist、预约管理、小红书景色与出片笔记、餐饮推荐等模块，使生成的攻略更适合在出发前准备和旅途中持续使用。
