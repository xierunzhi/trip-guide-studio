(function () {
  'use strict';

  const RESEARCH_DATE = '2026-07-14';
  const LATEST_RESEARCH_DATE = '2026-07-23';
  const ITINERARY_UPDATED_AT = '2026-07-23';
  const point = (id, name, lat, lng, kind, time, desc, detail = '', extra = {}) => ({ id, name, lat, lng, kind, time, desc, detail, ...extra });
  const mealIds = city => [`${city}-1`, `${city}-2`, `${city}-3`, `${city}-4`];

  const MEALS = {
    'lanzhou-1': {
      id:'lanzhou-1', name:'阿西娅·西北妈妈拿手菜·清真（兰州中心店）', city:'兰州', mealType:'晚餐', area:'七里河 · 兰州中心',
      lat:36.068702, lng:103.771583, price:'人均约 ¥84', dishes:'爆炒羊羔肉、手抓羊肉、特色烤包、自制酸奶',
      verdict:'商场停车相对省心，适合长途抵达后的第一顿完整正餐。', caveat:'晚高峰先取号；预计排队超过20分钟就换同商场轻食或再回首。',
      tags:['清真','自驾友好','正餐'], dianpingUrl:'http://m.dianping.com/shop/1700314653?msource=applemaps', xhsKeyword:'兰州 阿西娅 兰州中心店', researchedAt:RESEARCH_DATE, confidence:'strong'
    },
    'lanzhou-2': {
      id:'lanzhou-2', name:'清真·春台手抓（总店）', city:'兰州', mealType:'午餐 / 晚餐', area:'小西湖片区',
      lat:36.063056, lng:103.791245, price:'人均约 ¥81', dishes:'手抓羊肉、羊脖、烤包子、沙葱炒蛋',
      verdict:'兰州手抓代表候选，建议早到并控制点肉份量。', caveat:'羊脖可能较早售完，周边停车紧张；同名总店门牌资料有差异。地图为片区近似点，导航请按完整店名搜索。',
      tags:['清真','手抓','条件推荐'], dianpingUrl:'http://m.dianping.com/shop/111949233?msource=applemaps', xhsUrl:'https://www.xiaohongshu.com/search_result/6a2cab77000000003502d64f', xhsKeyword:'兰州 春台手抓 总店', locationPrecision:'area', researchedAt:RESEARCH_DATE, confidence:'medium'
    },
    'lanzhou-3': {
      id:'lanzhou-3', name:'马子禄牛肉面（大众巷店）', city:'兰州', mealType:'早餐 / 早午餐', area:'张掖路 · 大众巷',
      lat:36.060970, lng:103.819407, price:'人均约 ¥18–30', dishes:'牛肉面、加肉、小菜、茶叶蛋',
      verdict:'翻台快、负担轻，适合出发前快速补给。', caveat:'大众巷不宜临停，建议停外围商业停车场后步行。',
      tags:['早餐','老字号','快速补给'], xhsKeyword:'兰州 马子禄牛肉面 大众巷店', researchedAt:RESEARCH_DATE, confidence:'strong'
    },
    'lanzhou-4': {
      id:'lanzhou-4', name:'再回首（西关木塔巷店）', city:'兰州', mealType:'轻食 / 补给', area:'西关 · 木塔巷',
      lat:36.061150, lng:103.818470, price:'人均约 ¥22–23', dishes:'高担凉皮、酿皮、肉馅饼、灰豆子、甜醅',
      verdict:'连续吃牛羊肉后的清爽备选，出餐通常较快。', caveat:'巷道较窄，停外围后步行；不嗜辣要主动说少放辣椒。',
      tags:['轻食','少肉','快速补给'], dianpingUrl:'https://www.dianping.com/shop/HaoRiDthjOgS2pan', xhsKeyword:'兰州 再回首 木塔巷', researchedAt:RESEARCH_DATE, confidence:'strong'
    },

    'xining-1': {
      id:'xining-1', name:'清真·益鑫羊肉手抓馆（花园北街店）', city:'西宁', mealType:'午餐 / 晚餐', area:'白玉巷5号',
      lat:36.619979, lng:101.792835, price:'人均约 ¥79–84', dishes:'黄焖手抓、炸土豆块、旗花面片、酸奶',
      verdict:'第一次到西宁的代表性正餐首选，菜品搭配较完整。', caveat:'旺季可能长队，建议错峰；等位超过20分钟就换沙力海，收费停车位也可能紧张。',
      tags:['清真','代表店','正餐'], dianpingUrl:'https://www.dianping.com/shop/G1Q5qZVXcO22QUfE', xhsUrl:'https://www.xiaohongshu.com/search_result/6a28be6e0000000035020055', xhsKeyword:'西宁 益鑫羊肉手抓馆 花园北街店', researchedAt:RESEARCH_DATE, confidence:'strong'
    },
    'xining-2': {
      id:'xining-2', name:'沙力海（北大街店）', city:'西宁', mealType:'午餐 / 晚餐', area:'北大街4号',
      lat:36.626613, lng:101.786173, price:'人均约 ¥102', dishes:'手抓羊肉、烤羊排、香烤土豆、青稞饼、清炒黄菇',
      verdict:'菜单覆盖面广，可作为益鑫排队时的完整正餐备选。', caveat:'本店高峰也可能等位，先看叫号情况；北大街建议使用收费停车场。',
      tags:['清真','菜单丰富','备选'], dianpingUrl:'https://www.dianping.com/shop/1944955', xhsKeyword:'西宁 沙力海 北大街店', researchedAt:RESEARCH_DATE, confidence:'strong'
    },
    'xining-3': {
      id:'xining-3', name:'马一刀烤肉美食城', city:'西宁', mealType:'晚餐', area:'兴海路5号',
      lat:36.630001, lng:101.775257, price:'人均约 ¥67–74', dishes:'烤羊排、羊肉串、烤饼、手抓饭、酸奶',
      verdict:'西宁落脚日在兴海路附近用餐不用绕城，适合想吃烧烤时选择。', caveat:'建议17点左右入店；排队超过20分钟改拜酿皮加酸奶，街边车位较少。',
      tags:['烧烤','晚餐','少绕路'], dianpingUrl:'https://www.dianping.com/shop/19457485', xhsUrl:'https://www.xiaohongshu.com/search_result/6a1f673b0000000036019fa6', xhsKeyword:'西宁 马一刀烤肉美食城 兴海路', researchedAt:RESEARCH_DATE, confidence:'strong'
    },
    'xining-4': {
      id:'xining-4', name:'拜酿皮（兴海路老店）', city:'西宁', mealType:'轻午餐', area:'兴海路片区',
      lat:36.631416, lng:101.772228, price:'人均约 ¥15–25', dishes:'黑白酿皮、酸奶、甜醅、油香',
      verdict:'少肉轻食选项，适合西宁落脚或返程前一餐较油腻时。', caveat:'酱料仍可能偏辣，要说明少辣；地图为片区近似点，导航请按完整店名搜索。',
      tags:['轻食','少肉','老字号'], xhsKeyword:'西宁 拜酿皮 兴海路老店', locationPrecision:'area', researchedAt:RESEARCH_DATE, confidence:'medium'
    },

    'tianshui-1': {
      id:'tianshui-1', name:'胖子鱼·天水麻辣鱼火锅（总店）', city:'天水', mealType:'晚餐', area:'麦积区商埠路',
      lat:34.563654, lng:105.902631, price:'人均约 ¥70', dishes:'麻辣鱼或酸菜鱼、手工魔芋、粉带、洋芋丸子',
      verdict:'靠近天水站与返程主路，可选酸菜锅照顾不吃辣的人。', caveat:'8人可分两桌或点两种锅底；地图为片区近似点，导航请按完整店名搜索。',
      tags:['天水特色','可选不辣','返程顺路'], dianpingUrl:'https://www.dianping.com/shop/l2pZrgITYCMe57yI', xhsUrl:'https://www.xiaohongshu.com/search_result/6a37b48a0000000022018252', xhsKeyword:'天水 胖子鱼 麻辣鱼火锅 总店', locationPrecision:'area', researchedAt:RESEARCH_DATE, confidence:'medium'
    },
    'tianshui-2': {
      id:'tianshui-2', name:'伊鼎楼手抓王清真店', city:'天水', mealType:'午餐 / 晚餐', area:'秦州区新华路西口',
      lat:34.584816, lng:105.725275, price:'人均约 ¥91', dishes:'手抓羊肉、羊排、三炮台、天水清真菜',
      verdict:'不想吃麻辣时的完整清真正餐，适合同行口味分歧。', caveat:'入口位置与营业状态需临行复核；地图为片区近似点，导航请按完整店名搜索。',
      tags:['清真','不辣备选','正餐'], xhsKeyword:'天水 伊鼎楼手抓王 清真店', locationPrecision:'area', researchedAt:RESEARCH_DATE, confidence:'medium'
    },
    'tianshui-3': {
      id:'tianshui-3', name:'常记呱呱（育生巷店）', city:'天水', mealType:'早餐 / 轻食', area:'秦州区育生巷',
      lat:34.578779, lng:105.712766, price:'人均约 ¥9–20', dishes:'呱呱与燃燃两掺、凉皮、猪油盒、杏仁茶',
      verdict:'本地早餐和轻食候选，赶路前可快速解决。', caveat:'真正清淡要点少辣或不要辣，巷道狭窄；地图为片区近似点，导航请按完整店名搜索。',
      tags:['早餐','轻食','本地小吃'], dianpingUrl:'https://www.dianping.com/shop/2648353', xhsKeyword:'天水 常记呱呱 育生巷店', locationPrecision:'area', researchedAt:RESEARCH_DATE, confidence:'medium'
    },
    'tianshui-4': {
      id:'tianshui-4', name:'老家八大碗（滨河广场店）', city:'天水', mealType:'午餐 / 晚餐', area:'麦积区埠南路',
      lat:34.553076, lng:105.891602, price:'人均约 ¥64', dishes:'天水八大碗、杂烩、酸辣里脊、浆水面',
      verdict:'不吃麻辣烫时的稳妥家常正餐，靠近麦积与返程主路。', caveat:'营业和停车情况需临行确认；地图为片区近似点，导航请按完整店名搜索。',
      tags:['家常菜','不绕城','正餐'], xhsKeyword:'天水 老家八大碗 滨河广场店', locationPrecision:'area', researchedAt:RESEARCH_DATE, confidence:'medium'
    },

    'chaka-1': {
      id:'chaka-1', name:'西遇舌尖牦牛土火锅美食城（高峰大厦店）', city:'茶卡', mealType:'晚餐', area:'巴音路 · 高峰大厦',
      lat:36.7920, lng:99.0780, price:'人均约 ¥65–80', dishes:'牦牛土火锅、炕锅羊肉、大盘鸡、藜麦粥',
      verdict:'到茶卡后的主力正餐，同行人多时更适合分食。', caveat:'偏远城镇餐饮信号有限，营业与排队需当日复核；地图为片区近似点，导航请按完整店名搜索。',
      tags:['牦牛火锅','正餐','多人分食'], xhsKeyword:'茶卡 西遇舌尖牦牛土火锅 高峰大厦店', locationPrecision:'area', researchedAt:RESEARCH_DATE, confidence:'medium'
    },
    'chaka-2': {
      id:'chaka-2', name:'陈记川菜馆·炕锅牛排·土火锅（茶卡店）', city:'茶卡', mealType:'晚餐', area:'交通街 · 茶卡镇中心片区',
      lat:36.7908, lng:99.0795, price:'人均约 ¥56', dishes:'回锅肉、水煮肉片、香辣羊排、酸辣土豆丝',
      verdict:'想换川味时选择，可要求少辣并搭配素菜。', caveat:'菜品整体可能偏辣，先确认口味；地图为片区近似点，导航请按完整店名搜索。',
      tags:['川菜','可调辣度','备选'], xhsKeyword:'茶卡 陈记川菜馆 炕锅牛排 土火锅', locationPrecision:'area', researchedAt:RESEARCH_DATE, confidence:'medium'
    },
    'chaka-3': {
      id:'chaka-3', name:'占富牛肉面炕锅土火锅（茶卡店）', city:'茶卡', mealType:'早餐 / 简餐', area:'茶卡镇中心片区',
      lat:36.7931, lng:99.0768, price:'人均约 ¥41', dishes:'牛肉面、炒面片、炸酱面',
      verdict:'以面食为主的轻量补给，适合早出发或不想吃火锅时。', caveat:'公开评价样本较少，优先点面食；地图为片区近似点，导航请按完整店名搜索。',
      tags:['早餐','面食','简餐'], xhsKeyword:'茶卡 占富牛肉面 炕锅土火锅', locationPrecision:'area', researchedAt:RESEARCH_DATE, confidence:'weak'
    },
    'chaka-4': {
      id:'chaka-4', name:'青盐餐厅', city:'茶卡', mealType:'景区午餐 / 顺路补给', area:'茶卡盐湖老礼堂商业区',
      lat:36.7040, lng:99.0820, price:'以现场为准', dishes:'炒菜、快餐、团餐',
      verdict:'景区内不绕路的兜底，不值得专程前往。', caveat:'仅作临时补给，营业与菜单以景区现场为准；地图为片区近似点，导航请按完整店名搜索。',
      tags:['景区内','顺路补给','兜底'], xhsKeyword:'茶卡盐湖 青盐餐厅', locationPrecision:'area', researchedAt:RESEARCH_DATE, confidence:'medium'
    },

    'delingha-1': {
      id:'delingha-1', name:'潇玉牦牛退骨肉', city:'德令哈', mealType:'晚餐', area:'汽车站片区',
      lat:37.3690, lng:97.3600, price:'人均约 ¥59', dishes:'牦牛退骨肉、大骨汤、饼、凉黄瓜、酸奶',
      verdict:'退骨肉配汤和凉菜，适合长途抵达后补充体力。', caveat:'营业与停车需当日复核；地图为片区近似点，导航请按完整店名搜索。',
      tags:['牦牛肉','汤食','正餐'], xhsUrl:'https://www.xiaohongshu.com/search_result/6a085c2b0000000035028cc4', xhsKeyword:'德令哈 潇玉牦牛退骨肉', locationPrecision:'area', researchedAt:RESEARCH_DATE, confidence:'medium'
    },
    'delingha-2': {
      id:'delingha-2', name:'老严烤羊肉（第一分店）', city:'德令哈', mealType:'晚餐', area:'柴达西路',
      lat:37.3702, lng:97.3585, price:'人均约 ¥72', dishes:'炕羊排、烤羊肉、油麦菜',
      verdict:'想吃烤肉时的市区候选，建议搭配蔬菜并控制份量。', caveat:'反馈中有偏油易腻信号；地图为片区近似点，导航请按完整店名搜索。',
      tags:['烤肉','搭配蔬菜','条件推荐'], xhsKeyword:'德令哈 老严烤羊肉 第一分店', locationPrecision:'area', researchedAt:RESEARCH_DATE, confidence:'medium'
    },
    'delingha-3': {
      id:'delingha-3', name:'舌尖上的面片', city:'德令哈', mealType:'午餐 / 简餐', area:'德令哈市区',
      lat:37.3678, lng:97.3614, price:'人均约 ¥20–40', dishes:'精品炒面片、盖碗茶',
      verdict:'预算低、份量好控制的面食简餐。', caveat:'同名门店需仔细核对，营业状态当日确认；地图为片区近似点，导航请按完整店名搜索。',
      tags:['面食','简餐','少负担'], xhsKeyword:'德令哈 舌尖上的面片', locationPrecision:'area', researchedAt:RESEARCH_DATE, confidence:'weak'
    },
    'delingha-4': {
      id:'delingha-4', name:'宗卡藏餐厅', city:'德令哈', mealType:'晚餐', area:'巴音河文化步行街',
      lat:37.3710, lng:97.3620, price:'人均约 ¥50–80', dishes:'肉饭、糌粑、藏式家常菜',
      verdict:'想体验藏式口味时的备选，不作为赶路日首选。', caveat:'糌粑口味可能偏甜；地图为片区近似点，导航请按完整店名搜索。',
      tags:['藏餐','体验型','备选'], xhsUrl:'https://www.xiaohongshu.com/search_result/6a4a0044000000000803e7f0', xhsKeyword:'德令哈 宗卡藏餐厅', locationPrecision:'area', researchedAt:RESEARCH_DATE, confidence:'medium'
    },

    'dachaidan-1': {
      id:'dachaidan-1', name:'西北鲜羊馆', city:'大柴旦', mealType:'晚餐 / 简餐', area:'大柴旦镇区',
      lat:37.8520, lng:95.3640, price:'人均约 ¥60–100', dishes:'全羊火锅、羊汤、蘸料',
      verdict:'8人适合按两车分桌共享全羊火锅，也可询问羊汤配饼。', caveat:'先确认锅型、桌容量和最小份量；地图为片区近似点，导航请按完整店名搜索。',
      tags:['羊汤','可作简餐','正餐'], xhsUrl:'https://www.xiaohongshu.com/search_result/69d3b19c000000001d018add', xhsKeyword:'大柴旦 西北鲜羊馆', locationPrecision:'area', researchedAt:RESEARCH_DATE, confidence:'medium'
    },
    'dachaidan-2': {
      id:'dachaidan-2', name:'顶顶牛', city:'大柴旦', mealType:'晚餐', area:'大柴旦镇区',
      lat:37.8530, lng:95.3651, price:'人均约 ¥60–100', dishes:'干锅牦牛肉、豆芽',
      verdict:'牦牛肉重口正餐，8人可分桌点微辣并增加蔬菜。', caveat:'先确认两桌能否同时出餐与最小份量；地图为片区近似点，导航请按完整店名搜索。',
      tags:['牦牛肉','可微辣','条件推荐'], xhsUrl:'https://www.xiaohongshu.com/search_result/69d3b19c000000001d018add', xhsKeyword:'大柴旦 顶顶牛', locationPrecision:'area', researchedAt:RESEARCH_DATE, confidence:'medium'
    },
    'dachaidan-3': {
      id:'dachaidan-3', name:'克里木炕锅店', city:'大柴旦', mealType:'晚餐', area:'创新街 · 大柴旦镇中心片区',
      lat:37.8510, lng:95.3630, price:'人均约 ¥43', dishes:'牛羊肉炕锅、土豆片',
      verdict:'价格相对可控，8人建议分两桌、少量多次加菜。', caveat:'先确认当日肉价、桌容量与最小份量；地图为片区近似点，导航请按完整店名搜索。',
      tags:['炕锅','预算友好','小份优先'], xhsKeyword:'大柴旦 克里木炕锅店', locationPrecision:'area', researchedAt:RESEARCH_DATE, confidence:'medium'
    },
    'dachaidan-4': {
      id:'dachaidan-4', name:'来生缘餐饮土火锅·炕锅店', city:'大柴旦', mealType:'晚餐', area:'大柴旦镇区',
      lat:37.8540, lng:95.3622, price:'人均约 ¥39', dishes:'土火锅、炕锅',
      verdict:'预算友好的备用正餐，先看现场客流再决定。', caveat:'公开样本较少，营业状态与份量需当日复核；地图为片区近似点，导航请按完整店名搜索。',
      tags:['预算友好','备选','样本较少'], xhsKeyword:'大柴旦 来生缘餐饮 土火锅 炕锅店', locationPrecision:'area', researchedAt:RESEARCH_DATE, confidence:'weak'
    },

    'gangcha-1': {
      id:'gangcha-1', name:'蕃域餐吧', city:'刚察', mealType:'晚餐', area:'蕃域藏城片区',
      lat:37.3270, lng:100.1380, price:'人均约 ¥80–120', dishes:'牦牛汤锅、野生黄菇',
      verdict:'刚察落脚的完整藏式正餐，适合多人共享汤锅。', caveat:'司机不饮酒，旺季可先电话确认；地图为片区近似点，导航请按完整店名搜索。',
      tags:['藏餐','牦牛汤锅','正餐'], xhsUrl:'https://www.xiaohongshu.com/search_result/687ce5fd000000002001a283', xhsKeyword:'刚察 蕃域餐吧', locationPrecision:'area', researchedAt:RESEARCH_DATE, confidence:'medium'
    },
    'gangcha-2': {
      id:'gangcha-2', name:'格桑藏餐吧', city:'刚察', mealType:'晚餐', area:'刚察县城',
      lat:37.3280, lng:100.1392, price:'人均约 ¥50–90', dishes:'肉米饭、阿卡包子、油麦菜',
      verdict:'藏式家常菜备选，可用油麦菜平衡肉食。', caveat:'近期样本中菜花炒肉反馈一般；地图为片区近似点，导航请按完整店名搜索。',
      tags:['藏餐','家常菜','备选'], xhsUrl:'https://www.xiaohongshu.com/search_result/6880ad470000000022033c7e', xhsKeyword:'刚察 格桑藏餐吧', locationPrecision:'area', researchedAt:RESEARCH_DATE, confidence:'medium'
    },
    'gangcha-3': {
      id:'gangcha-3', name:'鸿福面食馆', city:'刚察', mealType:'午餐 / 简餐', area:'泉吉乡',
      lat:37.3260, lng:100.1365, price:'人均约 ¥20–40', dishes:'拌面、面片、牛肉包子',
      verdict:'面食简餐，适合青海湖沿线顺路快速补给。', caveat:'先确认是否偏离当天主路；地图为片区近似点，导航请按完整店名搜索。',
      tags:['面食','简餐','顺路补给'], xhsUrl:'https://www.xiaohongshu.com/search_result/68bd56a1000000001c005a58', xhsKeyword:'刚察 泉吉乡 鸿福面食馆', locationPrecision:'area', researchedAt:RESEARCH_DATE, confidence:'weak'
    },
    'gangcha-4': {
      id:'gangcha-4', name:'黑毡房牦牛酸奶店', city:'刚察', mealType:'顺路补给', area:'泉吉乡',
      lat:37.3255, lng:100.1390, price:'人均约 ¥10–30', dishes:'牦牛酸奶、牦牛奶',
      verdict:'沿途乳制品补给，不能替代完整正餐。', caveat:'乳糖不耐者谨慎；地图为片区近似点，导航请按完整店名搜索。',
      tags:['酸奶','顺路补给','非正餐'], xhsUrl:'https://www.xiaohongshu.com/search_result/68bd56a1000000001c005a58', xhsKeyword:'刚察 泉吉乡 黑毡房牦牛酸奶店', locationPrecision:'area', researchedAt:RESEARCH_DATE, confidence:'weak'
    },

    'qilian-1': {
      id:'qilian-1', name:'裕润烤肉店', city:'祁连', mealType:'晚餐', area:'祁连县城',
      lat:38.1770, lng:100.2470, price:'人均约 ¥60–100', dishes:'炕锅羊排、手抓羊肉',
      verdict:'祁连落脚后的肉食正餐候选。', caveat:'近期样本不推荐麦仁粥；地图为片区近似点，导航请按完整店名搜索。',
      tags:['烤肉','手抓','正餐'], xhsUrl:'https://www.xiaohongshu.com/search_result/69f3634e0000000023004db1', xhsKeyword:'祁连 裕润烤肉店', locationPrecision:'area', researchedAt:RESEARCH_DATE, confidence:'medium'
    },
    'qilian-2': {
      id:'qilian-2', name:'小王烤肉城·老字号', city:'祁连', mealType:'晚餐', area:'人民路 · 镇政府斜对面',
      lat:38.1780, lng:100.2482, price:'人均约 ¥55–61', dishes:'炕锅羊排、烤肉',
      verdict:'老字号肉食候选，先看现场排队再决定。', caveat:'县城门店位置需按完整名导航；地图为片区近似点，导航请按完整店名搜索。',
      tags:['老字号','烤肉','备选'], xhsUrl:'https://www.xiaohongshu.com/search_result/687c9031000000000b01e263', xhsKeyword:'祁连 小王烤肉城 老字号', locationPrecision:'area', researchedAt:RESEARCH_DATE, confidence:'medium'
    },
    'qilian-3': {
      id:'qilian-3', name:'味间聚', city:'祁连', mealType:'午餐 / 简餐', area:'祁连县城',
      lat:38.1760, lng:100.2458, price:'人均约 ¥20–45', dishes:'油泼面、鸡肉卷',
      verdict:'肉食间隙的面食简餐，份量较容易控制。', caveat:'不要误进名称相近的“味间缘”；地图为片区近似点，导航请按完整店名搜索。',
      tags:['面食','简餐','少负担'], xhsUrl:'https://www.xiaohongshu.com/search_result/689572f80000000023029084', xhsKeyword:'祁连 味间聚', locationPrecision:'area', researchedAt:RESEARCH_DATE, confidence:'medium'
    },
    'qilian-4': {
      id:'qilian-4', name:'聚丰早餐', city:'祁连', mealType:'早餐', area:'祁连县城',
      lat:38.1752, lng:100.2488, price:'人均约 ¥15–30', dishes:'土豆泥包子、咸奶茶',
      verdict:'出发前的本地早餐，适合快速补给。', caveat:'咸奶茶口味较重；地图为片区近似点，导航请按完整店名搜索。',
      tags:['早餐','快速补给','本地口味'], xhsKeyword:'祁连 聚丰早餐 土豆泥包子', locationPrecision:'area', researchedAt:RESEARCH_DATE, confidence:'weak'
    },

    'dunhuang-1': {
      id:'dunhuang-1', name:'夏家合汁', city:'敦煌', mealType:'早餐', area:'沙州天润花园商业楼',
      lat:40.137965, lng:94.660067, price:'人均约 ¥20–30', dishes:'羊肉合汁、发面饼',
      verdict:'敦煌本地早餐，早上去莫高窟前可快速吃完。', caveat:'汤底可能较浓，可点粉汤并要求少油少盐。',
      tags:['早餐','本地小吃','可少油盐'], dianpingUrl:'https://www.dianping.com/shop/10335116', xhsUrl:'https://www.xiaohongshu.com/search_result/6a2510100000000035038da9', xhsKeyword:'敦煌 夏家合汁', researchedAt:RESEARCH_DATE, confidence:'strong'
    },
    'dunhuang-2': {
      id:'dunhuang-2', name:'达记酱驴肉黄面', city:'敦煌', mealType:'午餐', area:'文庙巷 / 西大桥片区',
      lat:40.1387253, lng:94.6611211, price:'人均约 ¥68', dishes:'酱驴肉、驴肉黄面',
      verdict:'敦煌代表性组合，8人可分桌共享并控制驴肉份量。', caveat:'公开地址存在差异，驴肉也可能较早售罄；地图为片区近似点，导航请按完整店名搜索。',
      tags:['驴肉黄面','代表菜','条件推荐'], dianpingUrl:'https://www.dianping.com/shop/563784', xhsKeyword:'敦煌 达记酱驴肉黄面', locationPrecision:'area', researchedAt:RESEARCH_DATE, confidence:'medium'
    },
    'dunhuang-3': {
      id:'dunhuang-3', name:'国辉胡羊焖饼（市场巷店）', city:'敦煌', mealType:'晚餐', area:'市场巷',
      lat:40.139239, lng:94.661597, price:'人均约 ¥60', dishes:'胡羊焖饼、脆皮茄子、沙葱炒蛋',
      verdict:'主食与羊肉合一，适合同行人共享。', caveat:'热门时段仍可能排队超过20分钟，超时就换夏家合汁或附近简餐。',
      tags:['胡羊焖饼','正餐','热门'], dianpingUrl:'https://www.dianping.com/shop/32317050', xhsUrl:'https://www.xiaohongshu.com/search_result/6688f926000000001c02635c', xhsKeyword:'敦煌 国辉胡羊焖饼 市场巷店', researchedAt:RESEARCH_DATE, confidence:'strong'
    },
    'dunhuang-4': {
      id:'dunhuang-4', name:'靖远尕六美味羊羔肉', city:'敦煌', mealType:'晚餐', area:'北台巷 · 沙州乐园东门',
      lat:40.143835, lng:94.663206, price:'人均约 ¥80–100', dishes:'白条羊羔肉、凉拌沙葱',
      verdict:'想吃羊羔肉时的条件推荐，适合提前查看排号。', caveat:'可能需要提前较久取号；预计等待超过20分钟不建议坚持。',
      tags:['羊羔肉','条件推荐','错峰'], dianpingUrl:'https://m.dianping.com/shop/G3CtCvAlrFTPlsPy', xhsUrl:'https://www.xiaohongshu.com/search_result/6a2510100000000035038da9', xhsKeyword:'敦煌 靖远尕六美味羊羔肉', researchedAt:RESEARCH_DATE, confidence:'strong'
    },

    'jiayuguan-1': {
      id:'jiayuguan-1', name:'大漠馕坑肉（广汇花园店）', city:'嘉峪关', mealType:'晚餐', area:'体育大道 · 广汇花园北门',
      lat:39.7778, lng:98.2885, price:'人均约 ¥72', dishes:'馕坑肉、抓饭、椒麻鸡、菠菜面筋、酸奶',
      verdict:'菜品覆盖肉食、主食和凉菜，适合作为抵达后的完整晚餐。', caveat:'先确认等位情况；地图为片区近似点，导航请按完整店名搜索。',
      tags:['馕坑肉','正餐','菜品丰富'], dianpingUrl:'https://www.dianping.com/shop/17288851', xhsUrl:'https://www.xiaohongshu.com/search_result/681c559800000000120005b4', xhsKeyword:'嘉峪关 大漠馕坑肉 广汇花园店', locationPrecision:'area', researchedAt:RESEARCH_DATE, confidence:'medium'
    },
    'jiayuguan-2': {
      id:'jiayuguan-2', name:'老贺家陕北抿节面馆', city:'嘉峪关', mealType:'午餐 / 简餐', area:'五一南路 · 国家电网对面',
      lat:39.774136, lng:98.291510, price:'人均约 ¥20–35', dishes:'杂粮抿节、小菜',
      verdict:'清淡可控的杂粮面食，适合连续肉食后的调整餐。', caveat:'需要更清淡时主动要求少油少盐。',
      tags:['杂粮面食','简餐','可少油盐'], xhsUrl:'https://www.xiaohongshu.com/search_result/687c3c9c000000000d018c7a', xhsKeyword:'嘉峪关 老贺家陕北抿节面馆', researchedAt:RESEARCH_DATE, confidence:'strong'
    },
    'jiayuguan-3': {
      id:'jiayuguan-3', name:'AAA烧烤（总店）', city:'嘉峪关', mealType:'晚餐', area:'大唐美食街',
      lat:39.778990, lng:98.299884, price:'人均约 ¥60–90', dishes:'烤骨髓、烤肚、烤肝、羊肉串',
      verdict:'内脏与烧烤特色强，适合明确喜欢这类口味的人。', caveat:'价格为公开样本估算，热门时段可能排队，超过20分钟就换。',
      tags:['烧烤','重口味','条件推荐'], xhsUrl:'https://www.xiaohongshu.com/search_result/681c559800000000120005b4', xhsKeyword:'嘉峪关 AAA烧烤 总店', researchedAt:RESEARCH_DATE, confidence:'medium'
    },
    'jiayuguan-4': {
      id:'jiayuguan-4', name:'城边边烧烤（雄关店）', city:'嘉峪关', mealType:'晚餐', area:'雄关片区',
      lat:39.7805, lng:98.2940, price:'人均约 ¥60–90', dishes:'烤羊腿、羊肝串、酸奶',
      verdict:'露天烧烤氛围候选，天气舒服时再考虑。', caveat:'傍晚露天位可能坐满；地图为片区近似点，导航请按完整店名搜索。',
      tags:['烧烤','露天','备选'], xhsUrl:'https://www.xiaohongshu.com/search_result/687c3c9c000000000d018c7a', xhsKeyword:'嘉峪关 城边边烧烤 雄关店', locationPrecision:'area', researchedAt:RESEARCH_DATE, confidence:'medium'
    },

    'zhangye-1': {
      id:'zhangye-1', name:'和顺源·臊面包子（新区店）', city:'张掖', mealType:'早餐', area:'青松嘉苑A区东门附近',
      lat:38.934364, lng:100.421797, price:'人均约 ¥13–20', dishes:'臊面、素包',
      verdict:'价格低、出发快，素包可作为相对清淡的早餐。', caveat:'新区店不能直接套用西关店点评，营业与菜单需临行复核。',
      tags:['早餐','素包','快速补给'], xhsUrl:'https://www.xiaohongshu.com/search_result/6a12d3df0000000037034395', xhsKeyword:'张掖 和顺源 臊面包子 新区店', researchedAt:RESEARCH_DATE, confidence:'strong'
    },
    'zhangye-2': {
      id:'zhangye-2', name:'焦大头牛肉小饭（南关店）', city:'张掖', mealType:'早餐 / 午餐', area:'南环路片区',
      lat:38.9228, lng:100.4510, price:'人均约 ¥15–25', dishes:'牛肉小饭',
      verdict:'本地特色碳水简餐，适合丹霞出发前补给。', caveat:'当前价格为保守估算；地图为片区近似点，导航请按完整店名搜索。',
      tags:['牛肉小饭','简餐','本地特色'], dianpingUrl:'https://www.dianping.com/shop/8019434', xhsUrl:'https://www.xiaohongshu.com/search_result/693a89c4000000001e02b8c3', xhsKeyword:'张掖 焦大头牛肉小饭 南关店', locationPrecision:'area', researchedAt:RESEARCH_DATE, confidence:'medium'
    },
    'zhangye-3': {
      id:'zhangye-3', name:'孙记炒炮（新区店）', city:'张掖', mealType:'午餐 / 晚餐', area:'滨河新区 · 金房裕园',
      lat:38.937385, lng:100.425776, price:'人均约 ¥33', dishes:'炒炮',
      verdict:'张掖代表性面食，适合想吃本地特色但不想大鱼大肉时。', caveat:'有旧评等待约40分钟，建议电话预点；超过20分钟就换和顺源。',
      tags:['炒炮','面食','可预点'], xhsUrl:'https://www.xiaohongshu.com/search_result/6a12d3df0000000037034395', xhsKeyword:'张掖 孙记炒炮 新区店', researchedAt:RESEARCH_DATE, confidence:'strong'
    },
    'zhangye-4': {
      id:'zhangye-4', name:'老周炒拨拉（甘州总店 / 明清街店）', city:'张掖', mealType:'晚餐', area:'明清街东侧',
      lat:38.937571, lng:100.452225, price:'人均约 ¥40–60', dishes:'炒拨拉、炒饼、羊肚',
      verdict:'地方特色强，适合能接受内脏和重口味的同行者。', caveat:'热门时段建议错峰，等待超过20分钟就换焦大头或孙记。',
      tags:['炒拨拉','重口味','错峰'], dianpingUrl:'https://www.dianping.com/shop/6446713', xhsUrl:'https://www.xiaohongshu.com/search_result/693a89c4000000001e02b8c3', xhsKeyword:'张掖 老周炒拨拉 甘州总店 明清街店', researchedAt:RESEARCH_DATE, confidence:'strong'
    },

    'wuwei-1': {
      id:'wuwei-1', name:'老孙三套车·甘肃名小吃金奖', city:'武威', mealType:'早餐 / 早午餐', area:'北关市场',
      lat:37.9405, lng:102.6405, price:'人均约 ¥25–35', dishes:'行面、卤肉、茯茶',
      verdict:'武威代表性早餐组合，适合次日出发前快速体验；8人先点小份，吃够即可。', caveat:'热门时段可能拥挤，现场揽客较多；地图为北关市场片区点，请按完整店名搜索并核对营业。',
      tags:['三套车','早餐','本地特色'], researchUrl:'https://www.trip.com/restaurant/china/wuwei/detail/city-16182834/', researchLabel:'携程资料', xhsKeyword:'武威 老孙三套车 北关市场', locationPrecision:'area', researchedAt:'2026-07-23', confidence:'medium'
    },
    'wuwei-2': {
      id:'wuwei-2', name:'凉州一绝丁锅子', city:'武威', mealType:'午餐 / 晚餐', area:'西关中路片区',
      lat:37.9285, lng:102.6205, price:'人均约 ¥70', dishes:'丁锅子、凉州菜锅子、时蔬',
      verdict:'适合8人分享的武威地方锅子，抵达武威当晚可以作为完整正餐候选。', caveat:'先电话或平台确认具体门店、桌位和停车；若排队超过20分钟就换食为天家味鲜。',
      tags:['凉州菜','多人分享','正餐'], researchUrl:'https://gs.ctrip.com/html5/you/foods/fooddetail/290/7734037.html', researchLabel:'携程资料', xhsKeyword:'武威 凉州一绝丁锅子 西关中路', locationPrecision:'area', researchedAt:'2026-07-23', confidence:'medium'
    },
    'wuwei-3': {
      id:'wuwei-3', name:'羊了个羊炒羊肉片·菜锅子·手抓羊肉（财富店）', city:'武威', mealType:'晚餐', area:'海藏路 · 天一财富',
      lat:37.9475, lng:102.6345, price:'人均约 ¥51', dishes:'爆炒羊肉片、凉州菜锅子、手抓羊排',
      verdict:'肉食和地方锅子兼顾，适合头道槽返城后多人分食。', caveat:'连续多日牛羊肉后注意控制份量、加点蔬菜；地图为片区点，导航请按完整店名搜索。',
      tags:['羊肉','凉州菜','多人分享'], researchUrl:'https://you.ctrip.com/food/wuwei290/148882149.html', researchLabel:'携程资料', xhsKeyword:'武威 羊了个羊 财富店', locationPrecision:'area', researchedAt:'2026-07-23', confidence:'medium'
    },
    'wuwei-4': {
      id:'wuwei-4', name:'食为天家味鲜（南关店）', city:'武威', mealType:'午餐 / 晚餐', area:'南关中路159号片区',
      lat:37.9155, lng:102.6375, price:'人均约 ¥49', dishes:'家常菜、小炒、蔬菜、汤',
      verdict:'牛羊肉吃多后的清淡备选，可主动要求少油少盐并多点蔬菜。', caveat:'公开评价样本偏旧，营业、无烟环境和停车要临行复核；地图为片区点。',
      tags:['家常菜','清淡备选','少油盐'], researchUrl:'https://gs.ctrip.com/html5/you/foods/fooddetail/290/7732327.html', researchLabel:'携程资料', xhsKeyword:'武威 食为天家味鲜 南关店', locationPrecision:'area', researchedAt:'2026-07-23', confidence:'weak'
    }
  };

  const CHECKLIST = [
    { title:'证件与预约', items:[
      {id:'doc-id',text:'身份证、驾驶证、行驶证、保险与道路救援电话'},
      {id:'doc-booking',text:'酒店订单与关键门票截图，两部手机各保存一份'},
      {id:'doc-offline',text:'下载高德陕西、甘肃、青海离线地图和离线路线'},
      {id:'doc-cash',text:'少量现金与银行卡，偏远点不要只依赖手机支付'}
    ]},
    { title:'车辆与应急', items:[
      {id:'car-check',text:'保养、胎压、备胎/补胎液、玻璃水、刹车和雨刷检查'},
      {id:'car-tools',text:'充气泵、搭电宝、拖车绳、反光背心、三角牌和灭火器'},
      {id:'car-food',text:'整箱水、路餐/自热食品、保温毯与垃圾袋'},
      {id:'car-toilet',text:'纸巾、湿巾、免洗手液与便携应急厕所袋'},
      {id:'car-fuel',text:'进入海西或山路前加满油，半箱附近开始找下一站'},
      {id:'car-ev',text:'混动车：确认插混/油混类型、燃油标号、补能方式、随车充电设备与道路救援范围'}
    ]},
    { title:'高原与常用药', items:[
      {id:'med-personal',text:'个人处方药与过敏信息；按医生建议准备，不临时乱吃'},
      {id:'med-basic',text:'创可贴、消毒用品、体温计及个人可用的止痛/感冒/肠胃药'},
      {id:'med-monitor',text:'可选指夹血氧仪；读数只作参考，明显不适优先停止升高并就医'},
      {id:'med-rule',text:'到达高原前两晚不饮酒、不剧烈运动、不熬夜，避免长时间高温洗浴'},
      {id:'med-emergency',text:'同行人知道最近医院和保险救援方式；氧气不能替代下降海拔与就医'}
    ]},
    { title:'穿着、防晒与防沙', items:[
      {id:'wear-layers',text:'短袖、长袖、抓绒/轻薄羽绒与冲锋衣，按洋葱式分层'},
      {id:'wear-rain',text:'带帽雨衣和防滑舒适鞋；大风环境不用伞'},
      {id:'wear-sun',text:'SPF50+ 防晒、润唇膏、保湿霜、太阳镜和有固定绳的遮阳帽'},
      {id:'wear-dust',text:'口罩、防沙鞋套、手机/相机密封袋与镜头清洁工具'},
      {id:'wear-small',text:'快干毛巾、干发帽或干洗喷雾；不把“不洗头”当高反预防'}
    ]},
    { title:'8人2车与租车返程', items:[
      {id:'group-cars',text:'提前固定分车与行李方案，每车4人，贵重物品和应急物资不要集中在一辆车'},
      {id:'group-order',text:'按¥250/车/天核对两辆混动车的基础租金，并把保险、增驾、服务费及可能的异地费单独列出'},
      {id:'group-drivers',text:'每车至少登记主、副两名司机，核对增驾费用、驾龄门槛与保险覆盖'},
      {id:'group-comms',text:'建立两车对讲/群聊规则，每段路线约定服务区集合点，前车不临时变道等后车'},
      {id:'group-video',text:'提车与还车时两车分别录制连续验车视频，覆盖轮胎、玻璃、油量/电量和仪表告警'},
      {id:'group-hybrid',text:'书面确认混动类型、燃油标号、补能要求、事故处理和异地道路救援'},
      {id:'group-return',text:'书面确认当前路线的两车取还门店、营业时间、油电标准和还车后的车站接驳'},
      {id:'group-rail',text:'锁定8张同一车次、尽量相邻席位的铁路票，并把订单与车站信息共享给全员'},
      {id:'group-buffer',text:'还车完成时间到列车发车至少预留3小时；两车分批验车也不能压缩该缓冲'}
    ]},
    { title:'电子与出发前48小时', items:[
      {id:'elec-power',text:'2万毫安充电宝、车充、备用线、相机电池和存储卡'},
      {id:'elec-weather',text:'查看大风、降雨、沙尘与昼夜温差，给盐湖和丹霞保留跳过权'},
      {id:'last-road',text:'复核高速、国道、施工和临时管制信息'},
      {id:'last-tickets',text:'逐项确认预约、开放时间与景交运营状态'},
      {id:'last-share',text:'把每日路线、酒店和紧急联系人共享给同行人或家人'}
    ]}
  ];

  const SCENIC_NOTES = {
    'xhs-qinghai-lake-current': {
      id:'xhs-qinghai-lake-current', title:'7.2实拍｜美到失语的青海湖', author:'紫茵Ziyin',
      url:'https://www.xiaohongshu.com/search_result/6a4689830000000022015e53',
      showcase:'看晴天下湖水由浅青到湛蓝，以及蓝天白云、旷野与牛羊的尺度感。晴天最佳样本，不代表阴雨天。', publishedAt:'2026-07-02', researchedAt:RESEARCH_DATE
    },
    'xhs-chaka-current': {
      id:'xhs-chaka-current', title:'茶卡盐湖晴天真的封神了', author:'南方牛马北上吃草',
      url:'https://www.xiaohongshu.com/search_result/6a38036a00000000110066c1',
      showcase:'看放晴后的镜面盐湖、小火车和湖心拍摄氛围；效果对低风和光线高度敏感。', publishedAt:'2026-06-21', researchedAt:RESEARCH_DATE
    },
    'xhs-qilian-current': {
      id:'xhs-qilian-current', title:'青海｜卓尔山、祁连大草原', author:'see',
      url:'https://www.xiaohongshu.com/search_result/6a54a331000000001101c409',
      showcase:'同日感受卓尔山全景与祁连草原的7月状态；正文较短，主要用于看景观画面。', publishedAt:'2026-07-13', researchedAt:RESEARCH_DATE
    },
    'xhs-zhangye-current': {
      id:'xhs-zhangye-current', title:'青甘环线D7｜七彩丹霞无滤镜直出', author:'谁把月亮藏起来了🌙',
      url:'https://www.xiaohongshu.com/search_result/6a53b0720000000008002fd6',
      showcase:'看傍晚最后阳光如何增强彩色岩层对比；日落与末班景交时间必须按当天官方信息重查。', publishedAt:'2026-07-12', researchedAt:RESEARCH_DATE
    },
    'xhs-menyuan-current': {
      id:'xhs-menyuan-current', title:'7.15门源油菜花｜圆山与免费环线', author:'ccchenruz',
      url:'https://www.xiaohongshu.com/search_result/6a57448e0000000011004132',
      showcase:'看圆山观花台制高点、花海公路和雪山背景的7月15日状态；7月24日已进入官方预测尾花期，须在7月23日复核。', publishedAt:'2026-07-15', researchedAt:'2026-07-16'
    },
    'xhs-menyuan-sbend': {
      id:'xhs-menyuan-sbend', title:'7.15门源实况｜花海芬芳浴', author:'KHUAHUA_',
      url:'https://www.xiaohongshu.com/search_result/6a56f18e0000000011010a2e',
      showcase:'用于直观看青石嘴附近花海芬芳浴一带的近期花况；免费路段只在正规停车位停靠，不能占道或驶入农田。', publishedAt:'2026-07-15', researchedAt:'2026-07-16'
    },
    'xhs-gangshika-current': {
      id:'xhs-gangshika-current', title:'7.3在岗什卡雪山接住了极致幸运', author:'王米妮',
      url:'https://www.xiaohongshu.com/search_result/6a475f980000000021015b74',
      showcase:'看连心湖、雪山与青绿草甸同框；开放高度动态，徒步不属于本路线默认安排。', publishedAt:'2026-07-03', researchedAt:RESEARCH_DATE
    },
    'xhs-riyue-road': {
      id:'xhs-riyue-road', title:'青甘大环线，记得留点时间给日月山', author:'两颗小青菜',
      url:'https://www.xiaohongshu.com/search_result/6a48f4b3000000001603ef61',
      showcase:'看经幡、远处雪山、山口牛羊等典型高原画面；个人高反体验不作为健康结论。', publishedAt:'2026-07-04', researchedAt:RESEARCH_DATE
    },
    'xhs-heimahe': {
      id:'xhs-heimahe', title:'乌云撕开一道天光，落进青海湖', author:'Acim',
      url:'https://www.xiaohongshu.com/search_result/6a3db0f8000000000f031e0f',
      showcase:'看乌云间天光落在黑马河湖面的日出氛围；这是单日偶遇，不承诺复刻。', publishedAt:'2026-06-26', researchedAt:RESEARCH_DATE
    },
    'xhs-xiannv-wetland': {
      id:'xhs-xiannv-wetland', title:'青海湖｜仙女湾', author:'阿呆的同僚',
      url:'https://www.xiaohongshu.com/search_result/6a36001c000000000f017028',
      showcase:'看刚察南侧更接近湖岸的仙女湾，并与G315远观湖面的体验作对照。', publishedAt:'2026-06-20', researchedAt:RESEARCH_DATE
    },
    'xhs-biandukou': {
      id:'xhs-biandukou', title:'河西二郡＋祁连秘境自驾游D8', author:'even_guo',
      url:'https://www.xiaohongshu.com/search_result/6a5586f700000000080328d1',
      showcase:'看扁都口油菜花、公路与祁连山背景；只借鉴风景，不复制路边掉头、临停或进入田地的行为。', publishedAt:'2026-07-14', researchedAt:RESEARCH_DATE
    }
  };

  const SOURCES = {
    xhsRanking:{title:'Bonnie耿耿｜青甘景点从夯到拉',url:'https://www.xiaohongshu.com/search_result/6a3abc0e0000000006030dbd',note:'用于景点取舍；视频型内容只采用可核对信息，不擅自补写完整排名。'},
    xhsNav:{title:'北溟鱼｜各景点导航定位',url:'https://www.xiaohongshu.com/discovery/item/6a50fea3000000001700ab1e',note:'用于校正茶卡、鸣沙山、七彩丹霞等具体入口和停车场导航词。'},
    xhsBooking:{title:'豆沙馅茄盒｜不提前预约会踩坑',url:'https://www.xiaohongshu.com/discovery/item/6a4f6e41000000001702ef4b',note:'用于确定莫高窟优先级和盐湖、丹霞天气弹性。'},
    xhsAvoid:{title:'自由小何｜青甘7日避坑',url:'https://www.xiaohongshu.com/discovery/item/6a50add7000000001702ed24',note:'采纳小交通、防风固定、防晒补涂和偏远路段补给提醒。'},
    xhsPain:{title:'小白852｜7.13受罪复盘',url:'https://www.xiaohongshu.com/discovery/item/6a4db7940000000022015850',note:'采纳正规入口、离线地图与官方项目；不采用牧民野路。'},
    xhsPlanner:{title:'小懒猪｜J人青甘攻略',url:'https://www.xiaohongshu.com/discovery/item/6a50b3440000000011013810',note:'用于交叉检查每日结构；图片型内容只采用可辨识部分。'},
    xhsReserve:{title:'可可的旅行日记｜预约与随车物资',url:'https://www.xiaohongshu.com/discovery/item/6a2544450000000006034652',note:'采纳雨衣、车载水、毯子、自热食品和景交预算提醒。'},
    xhsSmall:{title:'浮出水面｜西安出发电车小环线',url:'https://www.xiaohongshu.com/discovery/item/6873c1120000000012021527',note:'用于参考多人车辆补能与分段信号；当前确定方案为西安高铁往返兰州、兰州取还两辆混动车。'},
    xhsReroute:{title:'70后大叔的闲笔｜2026震后改线',url:'https://www.xiaohongshu.com/discovery/item/6a334140000000000f015571',note:'触发对大柴旦震后状态的官方复核。'},
    xhsToilet:{title:'我草莓招了｜青甘环线水厕评',url:'https://www.xiaohongshu.com/discovery/item/6a4f2e9f000000002003ac9b',note:'用于设置服务区、茶卡离园前和“见厕就用”提醒。'},
    xhsAltitude:{title:'热干面｜“西北不能洗头”经历',url:'https://www.xiaohongshu.com/discovery/item/6a325bcd0000000006035ba3',note:'只采纳初到高原少折腾，不把洗头与高反建立医学因果。'},
    xhsScenicTransit:{title:'闪闪带你逛青甘｜青甘景区小交通取舍',url:'https://www.xiaohongshu.com/explore/6a56f5f8000000000f006b10',note:'视频及“问一问”二次摘要用于比较可选与必要小交通；当前路线只采纳二郎剑、茶卡、七彩丹霞三条，价格、产品和运营以官方当天信息为准。'},
    xhsPackingReal:{title:'我是胖丁｜7.7–7.12普通人青甘穿搭实拍',url:'https://www.xiaohongshu.com/explore/6a560bf2000000000f0151a2',note:'近期实走青海湖—张掖—祁连—门源，支持轻量分层与反复使用防风/防晒层，不据此要求所有人带厚羽绒。'},
    xhsPackingLight:{title:'Vv微儿｜青甘行李哪些不要带',url:'https://www.xiaohongshu.com/explore/6a40d86f000000001603d890',note:'18kg行李复盘显示大量物品未使用；采纳防晒、润唇和护手等高频项，氧气与药品只视为个人经历。'},
    xhsPackingCar:{title:'今天到哪儿｜青甘自驾物资篇',url:'https://www.xiaohongshu.com/explore/688468fe0000000017036091',note:'采纳水、防晒和车载物资信号；其4罐氧只开1罐也支持不批量囤货，所谓“预防性喝感冒药”不采纳。'},
    xhsPackingChecklist:{title:'QiQ｜7月中旬青甘出行清单',url:'https://www.xiaohongshu.com/explore/6a4477c9000000001700b0d4',note:'采纳证件、充电设备、薄长袖和防风外壳；正文含产品植入，保健品内容已剔除。'},
    xhsPackingRecent:{title:'Miraitowa｜7.16青甘穿衣实况',url:'https://www.xiaohongshu.com/explore/6a58a2ae000000000e0343cc',note:'用于交叉核对近期风晒、长裤与防风层需求；含领队广告且表述较绝对，不采用“晚上必穿羽绒”等结论。'},
    xhsPackingFull:{title:'林深，鹿喲嗚｜青甘自用攻略·行李篇',url:'https://www.xiaohongshu.com/explore/6a0e830a000000003502e9b4',note:'采纳轻便背包、物理防晒、干湿纸巾、垃圾袋和小零食；药物、可乐与氧气组合不作为医学建议。'},
    dachaidanReopen:{title:'大柴旦核心景区恢复开放',url:'https://www.chinanews.com.cn/sh/2026/06-28/10648703.shtml',note:'海西州文旅部门通告转引：核心景区已于2026年6月27日起恢复开放。'},
    amapDriving:{title:'高德 JS API 2.0｜驾车途经点规划',url:'https://lbs.amap.com/demo/javascript-api-v2/example/driving-route/waypoint',note:'页面实际道路规划的技术依据；餐厅坐标不会作为途经点。'},
    chinaRailway:{title:'中国国家铁路集团｜西宁至西安动车开行信息',url:'http://wap.china-railway.com.cn/xwzx/zhxw/202401/t20240115_132746.html',note:'用于确认两地存在直达动车产品；具体车次、票价与余票仍以12306下单页为准。'},
    rail12306:{title:'铁路12306｜铁路车票',url:'https://www.12306.cn/index/',note:'各路线的实际车次、8人同班余票、票价与改签规则均以12306订单为准。'},
    railLanzhou:{title:'铁路12306｜西安北—兰州西往返',url:'https://www.12306.cn/index/',note:'本次去程计划7月18日09:31西安北发、12:39到兰州西；返程计划7月26日20:00兰州西发，车次编号与抵达时间以出票为准。'},
    railOxygen:{title:'国家铁路局、公安部｜铁路禁限物品目录',url:'https://app.www.gov.cn/govdata/gov/202206/01/485611/article.html',note:'压缩氧气属于禁止随身携带的压缩气体，供病人吸氧的袋装医用氧气除外；因此小氧气罐不得带上往返高铁。'},
    cdcAltitude:{title:'CDC Yellow Book｜高海拔旅行与高原病',url:'https://www.cdc.gov/yellow-book/hcp/environmental-hazards-risks/high-altitude-travel-and-altitude-illness.html',note:'便携小氧气罐含氧量太少，只能短暂缓解；症状加重时不能继续上升，下降海拔与及时就医优先。血氧仪读数需结合海拔、趋势和症状。'},
    qinghaiOxygen2026:{title:'文化和旅游部｜青海2026高原旅游补氧服务',url:'https://mct.gov.cn/wlbphone/wlbydd/xxfb/qglb/qg/202605/t20260512_965793.html',note:'青海A级景区、核心酒店和交通枢纽已投放便携充氧服务；具体网点和运营状态到场复核，不必从西安携带压缩氧气上高铁。'},
    openMeteo:{title:'Open‑Meteo｜天气预报 API',url:'https://open-meteo.com/en/docs',note:'天气页按每日景点坐标读取未来最多16天的多模型预报，显示温度、体感、降水、风和UV；获取时间不等同于模式发布时间，越远期不确定性越高。'},
    rentalOfficial:{title:'神州租车官方帮助｜费用说明',url:'https://p.zuche.com/help/details/expense-pattern-rz',note:'仅作费用项目核对入口；最终以实际供应商订单为准，须书面确认两辆混动车、增驾、保险、救援、门店和异地费。'},
    shaanxiService:{title:'陕西省交通运输厅｜高速服务区充电与服务信息',url:'https://jtyst.shaanxi.gov.cn/sfzx/sy/tzgg/202404/t20240428_2636019.html',note:'用于西安—甘肃界沿线服务区复核；两车以服务区为集合点，不把休息点设成强制途经点。'},
    g30Service:{title:'甘肃省高速公路运营服务中心｜G30服务区清单',url:'https://www.gsgaosu.cn/hdapp/bas/col_detail.php?id=85580',note:'用于核对百花、甘谷、定西等G30休息点；出入口、开放状态与施工仍以出发当日官方路况和高德路线为准。'},
    qinghaiService:{title:'青海省交通运输厅｜乐都、日月山等服务区信息',url:'https://jtyst.qinghai.gov.cn/jtyst/2025-12/01/article_2025120113140836823.html',note:'用于兰州—西宁、青海湖东段的服务区名称复核；实际方向和开放状态临行确认。'},
    qinghaiWestService:{title:'青海省交通运输厅｜茶卡、乌兰、鱼卡服务区',url:'https://jtyst.qinghai.gov.cn/jtyst/2024-09/23/article_2024092311295452526.html',note:'用于海西西段服务区名称复核；偏远段遇可靠卫生间和补给可提前休息。'},
    qinghaiHaixiService:{title:'青海省交通运输厅｜饮马峡等服务区',url:'https://jtyst.qinghai.gov.cn/jtyst/2022-09/09/article_2022121718351111977.html',note:'用于德令哈—大柴旦段休息点名称复核；营业状态仍以当日高德和12328为准。'},
    qinghaiRoad:{title:'青海省交通运输厅｜7月15日G0611等道路动态',url:'https://jtyst.qinghai.gov.cn/jtyst/2026-07/15/article_2026071508193051246.html',note:'用于临行复核G0611扁门段、景阳岭隧道施工及青海境内临时交通状态。'}
    ,qinghaiLakeOfficial:{title:'青海省政府｜青海湖生态与景观',url:'http://www.qinghai.gov.cn/zwgk/system/2023/07/28/030022011.shtml',note:'用于核对青海湖的湖泊—草地—河流—鱼鸟生态特征；实际入口与开放以景区当日公告为准。'}
    ,qinghaiLakeTransport2026:{title:'共和县政府｜2026二郎剑车船项目运行',url:'https://www.gonghe.gov.cn/xwdt/tzgg/content_1013653405',note:'用于确认2026年景区存在车船项目；通告未给出统一¥120价格，因此具体产品、线路和价格须现场核对。'}
    ,chakaOfficial:{title:'茶卡盐湖官网｜景区简介',url:'https://www.chakasl.com/normal_detailjing/2120.html',note:'用于核对盐湖、盐花、窄轨小火车和官方票务入口；镜面效果仍取决于天气与水面。'}
    ,chakaTransportOfficial:{title:'茶卡盐湖｜小火车单程票价',url:'https://www.qhnews.com/index/system/2024/04/29/030202114.shtml',note:'公告列明小火车¥50/人/单程；2026年实际运营与票价仍以景区官方平台当天信息为准。'}
    ,danxiaTransportOfficial:{title:'张掖市政府｜七彩丹霞观光车价格',url:'https://www.zhangye.gov.cn/zyszfxxgk/zfwj_5652/zcjd_8944/sjzcjd_8947/202301/t20230118_972711.html',note:'观光车线路约29公里、价格调整为¥38/人；站点开放和北门乘车顺序以当天景区安排为准。'}
    ,gangchaOfficial:{title:'青海省政府｜刚察仙女湾湿地',url:'http://www.qinghai.gov.cn/zwgk/system/2022/06/15/010411508.shtml',note:'用于区分仙女湾的湖滨湿地景观与青海湖南岸开阔湖面。'}
    ,menyuanOfficial:{title:'青海省政府｜2026门源油菜花期预报',url:'http://www.qinghai.gov.cn/zwgk/system/2026/06/22/030102253.shtml',note:'青石嘴官方最佳观赏期预测至7月19日前后；7月24日按尾花期处理，并在7月23日复核实况。'}
    ,menyuanRoad:{title:'青海省交通运输厅｜老G227达坂山段封闭',url:'https://jtyst.qinghai.gov.cn/jtyst/2026-05/04/article_2026050408560926205.html',note:'老G227达坂山相关路段封闭，张掖—门源—西宁按高德实时路线走当前开放的新G0611，不把达坂山观景台列为目的地。'}
    ,pingshanhuOfficial:{title:'张掖市政府｜平山湖大峡谷',url:'https://www.zhangye.gov.cn/chzy/zyly/ajjq/202303/t20230318_1007461_ghb.html',note:'用于核对景区地貌与位置；7月24日开放、线路、景交和最晚离园时间仍以景区当天公告为准。'}
    ,toudaocaoWuwei:{title:'武威头道槽大漠旅游景区｜公开位置与运营信息',url:'https://hk.trip.com/travel-guide/attraction/wuwei/toudaocao-desert-tourist-area-142973967/',note:'用于核对“头道槽”正式名称、长城镇方向和咨询电话。公开页面营业状态存在差异，必须在7月24日晚电话确认后再出发。'}
    ,wuweiFood:{title:'中国甘肃网｜武威北关市场三套车',url:'https://gansu.gscn.com.cn/system/2024/08/01/013179112.shtml',note:'用于核对武威三套车的地方饮食组合；具体门店营业、排队和价格以到店为准。'}
    ,gansuRoadworks:{title:'甘肃高速｜2026年7月G30施工与交通动态',url:'https://www.gsgaosu.cn/col_lkbl/202607/4A4A882DF8A03920415F943A34CB3068.htm',note:'用于7月26日武威—兰州出发前复核G30施工、管制与绕行提示；若高德预计超过5小时，立即提前出发。'}
    ,gansuRoadLive:{title:'甘肃高速｜实时路况信息',url:'https://www.gsgaosu.cn/hdapp/bas/col.php?sn=lkxx',note:'7月26日06:30与高德同时复核；也可拨打12328确认实时道路状态。'}
  };

  const grandDays = [
    {id:'d1',label:'D1',title:'西安 → 兰州',subtitle:'两车编队按约1.5–2小时进入一次服务区。',route:'西安市区 → 连霍高速/G30 → 兰州市区',drive:'约630公里 · 含4次休息约9–10小时',routeStops:[
      point('g1-xian','西安市区',34.3416,108.9398,'start','07:30','两车满油出发，每车主、副司机均已登记。'),
      point('g1-meixian','眉县服务区',34.27642,107.82838,'stop','09:15','两车集合、如厕、活动10–15分钟。','服务区出入口与开放状态临行用高德和官方路况复核。',{locationPrecision:'area',driveVia:false}),
      point('g1-baihua','百花服务区',34.31608,106.34890,'stop','11:00','司机轮换、补水并复核两车油量。','服务区出入口与开放状态临行用高德和官方路况复核。',{locationPrecision:'area',driveVia:false}),
      point('g1-gangu','甘谷服务区',34.75324,105.24867,'stop','13:00','午餐、如厕，至少休息20分钟。','服务区出入口与开放状态临行用高德和官方路况复核。',{locationPrecision:'area',driveVia:false}),
      point('g1-dingxi','定西服务区',35.65312,104.60145,'stop','15:15','最后一次司机轮换、加油和活动。','服务区出入口与开放状态临行用高德和官方路况复核。',{locationPrecision:'area',driveVia:false}),
      point('g1-lanzhou','兰州市区',36.0611,103.8343,'hotel','17:30–18:00','入住有两车停车位、靠近高速出入口的酒店。')
    ],mealRefs:mealIds('lanzhou'),reminders:[{title:'两车不追赶',copy:'服务区是集合点而非强制途经点；错过出口就去下一站，禁止倒车或路肩等待。'}],alternatives:['若出发较晚，在天水或定西临时落脚，不夜赶兰州。']},
    {id:'d2',label:'D2',title:'兰州 → 西宁',subtitle:'轻松进入高原，中段固定休息一次。',route:'兰州市区 → 京藏高速/G6 → 西宁市区',drive:'约220公里 · 含休息约3.5–4小时',routeStops:[
      point('g2-lanzhou','兰州市区',36.0611,103.8343,'start','10:00','睡够再出发。'),
      point('g2-ledu','乐都服务区',36.47948,102.36822,'stop','12:00','两车集合、补水、如厕，观察身体状态。','服务区位置按片区标示，临行复核当日路线出入口。',{locationPrecision:'area',driveVia:false}),
      point('g2-xining','西宁市区',36.6171,101.7782,'hotel','13:30–14:00','连续住两晚，补齐水、防晒、雨衣和路餐。')
    ],mealRefs:mealIds('xining'),reminders:[{title:'第一晚高原规则',copy:'清淡饮食、不饮酒、不剧烈运动，尽量早睡。'}],alternatives:[]},
    {id:'d3',label:'D3',title:'西宁适应日',subtitle:'让身体先跟上，不用景点填满一天。',route:'西宁市区住宿片区 → 室内慢行 → 车辆复检 → 西宁市区住宿片区',drive:'市内约40公里 · 低强度',routeStops:[
      point('g3-hotel','西宁市区住宿片区',36.6171,101.7782,'start','09:30','睡到自然醒，先确认身体状态。','地图仅标示城区落脚范围。',{locationPrecision:'area',navigable:false}),
      point('g3-museum','青海藏文化博物院',36.6815,101.7638,'spot','10:30','室内慢逛2–3小时；明显不适就返回住宿地。','是否参观以当日开放和预约为准。'),
      point('g3-car','西宁车辆补给点',36.6120,101.7850,'supply','16:30','检查胎压、备胎、救援工具并下载离线地图。'),
      point('g3-return','西宁市区住宿片区',36.6171,101.7782,'hotel','18:00','早休息，为青海湖段保留体力。','地图仅标示城区落脚范围。',{locationPrecision:'area',navigable:false})
    ],mealRefs:mealIds('xining'),reminders:[{title:'高原不是打卡项目',copy:'症状明显或持续加重时停止升高海拔并及时就医。'}],alternatives:['完全休息，不进任何景点。']},
    {id:'d4',label:'D4',title:'西宁 → 青海湖 → 茶卡',subtitle:'只走正规观景区，把盐湖留给明早天气。',route:'西宁 → 日月山 → 青海湖 → 黑马河 → 茶卡镇',drive:'约300公里 · 5–6小时',routeStops:[
      point('g4-xining','西宁市区',36.6171,101.7782,'start','08:00','加满油并带足水和路餐。'),
      point('g4-riyue','日月山服务区',36.4410,101.0870,'stop','09:30','固定如厕和短休点，风大时减少停留。'),
      point('g4-lake','青海湖正规观景区',36.5900,100.4980,'spot','11:30','只进正规开放区域或道路观景台。','不付费走私设野路，不驶入草场。'),
      point('g4-heimahe','黑马河镇',36.7260,99.7800,'supply','14:30','午餐、加油、如厕；不适时直接住下。'),
      point('g4-chaka','茶卡镇',36.7910,99.0780,'hotel','18:00','住镇上并确认停车，盐湖按次日天气决定。')
    ],mealRefs:mealIds('chaka'),reminders:[{title:'不追牧民小道',copy:'多篇笔记评价冲突，本路线按生态与安全优先，只使用正规入口。'}],alternatives:['身体不适时留宿黑马河，取消茶卡。']},
    {id:'d5',label:'D5',title:'茶卡盐湖 → 德令哈',subtitle:'短驾驶日，用小交通换体力。',route:'茶卡镇 → 天空之镜广场停车场 → 德令哈',drive:'约200公里 · 3小时',routeStops:[
      point('g5-chaka','茶卡镇',36.7910,99.0780,'start','07:45','先看天气和风力再决定进景区。'),
      point('g5-salt','茶卡盐湖·天空之镜',36.7040,99.0820,'spot','08:15','导航“天空之镜广场停车场”，体力一般建议坐小火车。','盐湖内步行距离长；帽子和眼镜要固定。',{reserve:'https://www.chakasl.com/'}),
      point('g5-ulan','乌兰服务区',36.9300,98.4800,'stop','13:30','离园后补水、如厕、司机轮换。'),
      point('g5-delingha','德令哈市区',37.3760,97.3700,'hotel','16:30','加满油并早休息。')
    ],mealRefs:mealIds('delingha'),reminders:[{title:'天气覆盖计划',copy:'阴雨或大风时直接跳过茶卡，把上午变成休息。'}],alternatives:['跳过盐湖，直接到德令哈午休。']},
    {id:'d6',label:'D6',title:'德令哈 → 大柴旦',subtitle:'海西路段先确认酒店，再决定是否进翡翠湖。',route:'德令哈 → G3011 → 大柴旦镇 → 翡翠湖',drive:'约330公里 · 4–5小时',routeStops:[
      point('g6-delingha','德令哈市区',37.3760,97.3700,'start','08:30','加满油，带足水和路餐。'),
      point('g6-yinmaxia','饮马峡服务区',37.6100,96.4700,'stop','10:45','两车集合、如厕、活动并复核油量。','服务区名称有青海交通部门信号；地图位置按走廊片区标示，开放状态和出入口临行复核。',{locationPrecision:'area',driveVia:false}),
      point('g6-town','大柴旦镇',37.8520,95.3650,'hotel','13:30','先确认酒店和加油，再看天气。'),
      point('g6-lake','大柴旦翡翠湖',37.8400,95.1500,'spot','16:00','若茶卡体验好或天阴，可直接取消。','震后已恢复开放，仍需临行48小时复核。'),
      point('g6-return','大柴旦镇',37.8520,95.3650,'hotel','19:00','不夜驾、不临时追加无人区支线。')
    ],mealRefs:mealIds('dachaidan'),reminders:[{title:'震后动态复核',copy:'恢复开放不代表任何天气都适合进入；遇降雨、余震信息或临时管制立即取消。'}],alternatives:['只在大柴旦休息，不进翡翠湖。']},
    {id:'d7',label:'D7',title:'大柴旦 → 敦煌',subtitle:'走主路，不把黑独山塞进舒缓版。',route:'大柴旦 → 柳格高速/G3011 → 敦煌市区',drive:'约360公里 · 5小时',routeStops:[
      point('g7-dachaidan','大柴旦镇',37.8520,95.3650,'start','08:30','加满油后走主路，不追U型公路机位。'),
      point('g7-yuka','鱼卡服务区',38.5400,94.9300,'stop','10:15','偏远段提前如厕、活动并检查两车状态。','服务区位置按沿线片区标示，开放状态和出入口临行复核。',{locationPrecision:'area',driveVia:false}),
      point('g7-akesai','阿克塞县城正规停车/加油点',39.6330,94.3400,'stop','12:30','午餐、加油、如厕并完成司机轮换。','县城补给点按片区标示，出发当天由领队在高德选择正规场所。',{locationPrecision:'area',driveVia:false}),
      point('g7-dunhuang','敦煌市区',40.1420,94.6620,'hotel','15:30','连续住两晚，确认莫高窟时段和鸣沙山东门交通。')
    ],mealRefs:mealIds('dunhuang'),reminders:[{title:'黑独山为 +1 天选项',copy:'一定要去需单独增加一天，只导航正规观景台并准备离线地图。'}],alternatives:['增加第15天，经冷湖正规观景台后再去敦煌。']},
    {id:'d8',label:'D8',title:'莫高窟 + 鸣沙山',subtitle:'本程唯一双景点日，中间必须返回住宿地休息。',route:'敦煌市区住宿片区 → 莫高窟数字展示中心 → 午休 → 鸣沙山东门',drive:'市内约70公里 · 预约驱动',routeStops:[
      point('g8-hotel','敦煌市区住宿片区',40.1420,94.6620,'start','07:30','按A类票时段提前出发。','地图仅标示城区落脚范围。',{locationPrecision:'area',navigable:false}),
      point('g8-mogao','莫高窟数字展示中心',40.0350,94.8090,'spot','按预约','先到数字中心，不直接开车去窟区。','确定日期后最先锁定正常参观票。',{reserve:'https://www.mgk.org.cn/'}),
      point('g8-rest','敦煌市区住宿片区',40.1420,94.6620,'hotel','14:30','至少休息2小时，避开最热时段。','地图仅标示城区落脚范围。',{locationPrecision:'area',navigable:false}),
      point('g8-mingsha','鸣沙山东门游客中心',40.0880,94.6820,'spot','18:00','导航东门，手机和相机装防沙袋。','只在官方售票点购买骑乘项目并先确认总价。')
    ],mealRefs:mealIds('dunhuang'),reminders:[{title:'体力拥有否决权',copy:'若莫高窟后明显疲劳，取消鸣沙山或另加一天。'}],alternatives:['把鸣沙山拆到新增第15天。']},
    {id:'d9',label:'D9',title:'敦煌 → 嘉峪关',subtitle:'睡够再走，不把关城硬塞进傍晚。',route:'敦煌 → 连霍高速/G30 → 嘉峪关市区',drive:'约370公里 · 4–5小时',routeStops:[
      point('g9-dunhuang','敦煌市区',40.1420,94.6620,'start','09:30','睡够再出发。'),
      point('g9-guazhou','瓜州服务区',40.5300,95.7780,'stop','11:30','补水、如厕、司机轮换。','服务区位置按走廊片区标示，临行用高德复核当日方向与出入口。',{locationPrecision:'area',driveVia:false}),
      point('g9-yumen','玉门服务区',40.2850,97.0500,'stop','13:30','两车再次集合、活动10–15分钟。','服务区位置按走廊片区标示，临行用高德复核当日方向与出入口。',{locationPrecision:'area',driveVia:false}),
      point('g9-jiayu','嘉峪关市区',39.7720,98.2900,'hotel','15:00','住一晚，下午自由休息。')
    ],mealRefs:mealIds('jiayuguan'),reminders:[],alternatives:['体力好可去市区轻松散步，不进关城。']},
    {id:'d10',label:'D10',title:'嘉峪关 → 张掖丹霞',subtitle:'上午完整看关城，傍晚把光线留给丹霞。',route:'嘉峪关市区 → 关城 → 张掖七彩丹霞北门',drive:'约230公里 · 3小时',routeStops:[
      point('g10-hotel','嘉峪关市区',39.7720,98.2900,'start','08:00','退房后前往关城。'),
      point('g10-pass','嘉峪关关城',39.8010,98.2170,'spot','08:30','上午完整参观，不做高速路边打卡。'),
      point('g10-gaotai','高台服务区',39.3000,99.2800,'stop','13:30','午餐、如厕、活动并轮换司机。','服务区位置按走廊片区标示，临行用高德复核当日方向与出入口。',{locationPrecision:'area',driveVia:false}),
      point('g10-danxia','张掖七彩丹霞北门',38.9850,100.0640,'spot','16:30','导航北门，天气允许看4号观景台日落。'),
      point('g10-hotel2','丹霞镇',38.9760,100.0710,'hotel','20:00','住景区附近，不夜间开回市区。')
    ],mealRefs:mealIds('zhangye'),reminders:[{title:'天气决定丹霞层次',copy:'雨后转晴或斜射光更好；下雨且能见度差就休息。'}],alternatives:['天气差时第二天早晨补看。']},
    {id:'d11',label:'D11',title:'张掖 → 祁连县',subtitle:'景色留在路上，不驶入草场。',route:'丹霞镇 → 张掖 → 扁都口/G227 → 祁连草原 → 祁连县',drive:'约210公里 · 4小时',routeStops:[
      point('g11-danxia','丹霞镇',38.9760,100.0710,'start','09:30','若昨晚天气差，可早晨补看。'),
      point('g11-minle','民乐县城正规停车/加油点',38.4500,100.8200,'stop','11:30','补水、加油、如厕并确认两车状态。','县城补给点按片区标示，出发当天在高德选择正规场所。',{locationPrecision:'area',driveVia:false}),
      point('g11-biandu','扁都口正规停车区',38.0300,100.9300,'spot','13:00','只在正规停车区短停，花期以当年天气为准。'),
      point('g11-ebao','峨堡镇正规停车/补给点',37.9500,100.9000,'stop','15:00','午餐、如厕并复核最后一段山路。','镇域位置为近似点，临行按高德选择可安全停车处。',{locationPrecision:'area',driveVia:false}),
      point('g11-qilian','祁连县',38.1780,100.2470,'hotel','18:00','最后一个高海拔住宿点，早睡。')
    ],mealRefs:mealIds('qilian'),reminders:[{title:'山路优先',copy:'雨雾天气降低速度，不为花海或雪峰临时停车。'}],alternatives:['非花期直接通过扁都口。']},
    {id:'d12',label:'D12',title:'祁连 → 门源 → 西宁',subtitle:'约每2小时在镇区或正规停车点集合，回西宁准备还车返程。',route:'祁连县 → 峨堡 → 门源/岗什卡 → 大通 → 西宁',drive:'约290公里 · 含休息约6–7小时',routeStops:[
      point('g12-qilian','祁连县',38.1780,100.2470,'start','08:30','山路日，雨雾时降低速度。'),
      point('g12-ebao','峨堡镇正规停车/补给点',37.9500,100.9000,'stop','10:15','两车集合、活动并检查天气。','镇域位置为近似点，临行按高德选择可安全停车处。',{locationPrecision:'area',driveVia:false}),
      point('g12-huahai','花海服务区 / 门源县城备选',37.3760,101.6200,'stop','12:15','午餐、如厕、司机轮换；服务区未开放时改到门源县城。','服务区营业状态临行复核；地图标记为片区级。',{locationPrecision:'area',driveVia:false}),
      point('g12-gangshika','岗什卡雪峰观景区',37.6800,101.4100,'spot','14:00','天气好、体力足才停。'),
      point('g12-datong','大通县城正规停车/加油点',36.9300,101.6800,'stop','16:00','两车集合、活动并完成进城前最后一次司机轮换。','县城补给点按片区标示，出发当天在高德选择正规场所。',{locationPrecision:'area',driveVia:false}),
      point('g12-xining','西宁市区',36.6171,101.7782,'hotel','18:00','整理车辆与行李。')
    ],mealRefs:mealIds('xining'),reminders:[],alternatives:['阴雨或不适时跳过岗什卡。']},
    {id:'d13',label:'D13',title:'西宁机动 / 车辆整理日',subtitle:'不再向东自驾，用一天消化天气、疲劳和两车还车准备。',route:'西宁市区住宿片区 → 市内补给/清洁 → 西宁市区住宿片区',drive:'市内约30公里 · 低强度',routeMode:'local',routeStops:[
      point('g13-hotel','西宁市区住宿片区',36.6171,101.7782,'start','09:30','睡够后核对两辆车的订单、异地门店和次日列车。','地图仅标示城区落脚范围。',{locationPrecision:'area',navigable:false}),
      point('g13-car','西宁车辆整理点',36.6120,101.7850,'supply','14:00','清空行李、补足约定油量/电量，两车分别预拍车况。','具体清洁与补能点按住宿片区和还车门店位置选择。',{locationPrecision:'area'}),
      point('g13-return','西宁市区住宿片区',36.6171,101.7782,'hotel','17:00','分装铁路随身行李，8人再次核对车票与证件。','地图仅标示城区落脚范围。',{locationPrecision:'area',navigable:false})
    ],mealRefs:mealIds('xining'),reminders:[{title:'异地还车须书面确认',copy:'门店、营业时间、两车异地费、油电标准和违章押金都以订单或客服书面记录为准。'}],alternatives:['若前段因天气延误，今天只用于补回西宁，不再增加景点。']},
    {id:'d14',label:'D14',title:'西宁还车 → 动车回西安',subtitle:'两车异地归还后，从西宁站乘同班列车回西安北。',route:'西宁市区住宿片区 → 待确认还车门店 → 西宁站 → 西安北站',drive:'还车与接驳 + 动车约4小时；发车前预留2.5–3小时',routeMode:'rail',routeStops:[
      point('g14-hotel','西宁市区住宿片区',36.6171,101.7782,'start','08:00','退房后两车分别核对行李，按订单要求补足油量/电量。','地图仅标示城区落脚范围。',{locationPrecision:'area',navigable:false}),
      point('g14-rental','待确认异地还车门店',36.6171,101.7782,'stop','按订单','两车分别验车、录像、签署交接并留存费用凭证。','门店坐标、营业时间与异地费必须在下单后替换。',{locationPrecision:'area',navigable:false,driveVia:false}),
      point('g14-xining-station','西宁站',36.6206,101.8145,'rail','发车前60–90分钟','8人集合、安检并确认全部行李已从两车取出。'),
      point('g14-xianbei','西安北站',34.3764,108.9410,'end','约4小时后','抵达西安，行程闭环。')
    ],mealRefs:mealIds('xining'),reminders:[{title:'不要用列车时间倒逼验车',copy:'从计划完成还车到发车至少留2.5–3小时；若两车验车并行失败，缓冲仍不可压缩。'}],alternatives:['若异地还车或8张同班票无法确认，改为西宁多住一晚并顺延铁路返程。']}
  ];

  const smallDays = [
    {id:'d1',label:'D1',date:'7月18日 · 周六',dateShort:'7/18',title:'西安 → 兰州取车 → 西宁',subtitle:'09:31高铁出发，13:00取两辆混动车；午餐休整后15:00–16:00再进入高原。',route:'西安北站 → 兰州西站 → 兰州取车/午餐 → G6 → 西宁市城西区住宿片区',drive:'高铁3小时08分 + 自驾约220公里、含休息约3.5–4.5小时',routeMode:'mixed',driveStopIds:['s1-rental','s1-hotel'],railStopIds:['s1-xianbei','s1-lanzhou-west'],transferStopIds:['s1-lanzhou-west','s1-rental'],routeStops:[
      point('s1-xianbei','西安北站',34.3764,108.9410,'rail','09:31','8人提前集合，确认全部行李、证件和两车订单联系人。'),
      point('s1-lanzhou-west','兰州西站',36.0679,103.7510,'rail','12:39','抵达后立即联系租车门店；到13:00预约时间只有21分钟。'),
      point('s1-rental','兰州取还车门店（订单地址待补）',36.0679,103.7510,'transport','13:00','两辆混动车分别验车录像，核对轮胎、油电、救援、增驾和7月26日18:00还车截止。','当前坐标仅代表兰州西站片区；收到订单门店地址后必须替换。',{locationPrecision:'area',navigable:false}),
      point('s1-lunch','兰州西站 / 门店附近午餐与出发准备',36.0687,103.7716,'supply','13:30–15:30','吃饭、补水、下载离线地图并完成两车对讲测试；不为名店绕城。','根据真实门店位置就近选择餐厅和加油点。',{locationPrecision:'area',driveVia:false}),
      point('s1-ledu','乐都 / 当日顺向开放服务区',36.47948,102.36822,'stop','17:30–18:00','约驾驶2小时后两车集合、如厕、活动并观察全员状态。','服务区方向、开放和施工状态出发当天用高德复核。',{locationPrecision:'area',driveVia:false}),
      point('s1-hotel','西宁市城西区住宿片区',36.6171,101.7782,'hotel','19:30–20:30','入住后清淡晚餐、少走动、早休息；第一晚不饮酒、不剧烈运动。','地图只标示城西区落脚范围；请按预算、停车条件和取消政策自行选择住宿。',{city:'西宁',locationPrecision:'area',navigable:false})
    ],mealRefs:['lanzhou-1','lanzhou-2','lanzhou-4','xining-2','xining-4'],reminders:[{title:'先联系门店确认21分钟衔接',copy:'列车12:39抵达、预约13:00取车；提前告知车次并确认门店接驳、迟到宽限和两车并行验车。'},{title:'第一晚只负责安全落地',copy:'任何人明显不适都优先休息或就医，不把晚到西宁变成夜游。'}],alternatives:['若列车明显晚点或取车延误，先联系门店保留订单；最晚不安全时在兰州住一晚并压缩后续景点，不夜赶西宁。']},
    {id:'d2',label:'D2',date:'7月19日 · 周日',dateShort:'7/19',title:'西宁 → 日月山 → 青海湖 → 茶卡',subtitle:'用山口、湖岸和黑马河把驾驶拆开，每1.5–2小时落地活动。',route:'西宁市城西区住宿片区 → 日月山 → 青海湖二郎剑 → 黑马河 → 茶卡镇',drive:'约300公里 · 含游览约8–9小时',routeStops:[
      point('s2-xining','西宁市城西区住宿片区',36.6171,101.7782,'start','08:00','从住宿区域集合，两车加满油，确认当天住宿与天气。','地图只标示城西区落脚范围；实际出发点以自行预订的住宿为准。',{city:'西宁',locationPrecision:'area',navigable:false}),
      point('s2-riyue','日月山正规观景区',36.4410,101.0870,'spot','09:30','短停看山口与高原地貌，不在第一段高海拔点快走。','开放与停车以当天高德和现场为准。',{scenic:{title:'进入高原的第一道地貌转场',summary:'山口、草坡、经幡和盘山公路同时出现，视野从城市河谷突然变得辽阔。',features:['山口草坡','经幡','高原公路'],priority:'沿途短停',stay:'30–45分钟',best:'能见度好时',condition:'大风、低温或有人不适就压缩停留。',noteRefs:['xhs-riyue-road']}}),
      point('s2-lake','青海湖二郎剑景区（正规入口）',36.5900,100.4980,'spot','11:30','从正规入口看开阔湖面，不走私设野路、不驶入草场；二郎剑小交通默认预算¥0。','不预购笔记所称¥120观光车；该口径可能对应不同全程车辆或组合产品，有体力需求者现场核对官方产品、线路和价格后单独购买。',{scenic:{title:'蓝色湖面与草原形成大尺度地平线',summary:'青海湖真正震撼的是尺度：湖水延伸到天边，草原、云层和远山构成层层横向景观。',features:['高原蓝湖','草原前景','远山云层'],priority:'核心必看',stay:'2–3小时',best:'晴间多云、侧光',condition:'只用正规入口；阴天也能看尺度，不必为“野生机位”冒险；可选观光车不统一购买。',noteRefs:['xhs-qinghai-lake-current']}}),
      point('s2-heimahe','黑马河镇',36.7260,99.7800,'supply','15:00','午餐、加油、如厕和司机轮换；不为日落拖到夜驾。','镇域位置按片区标示。',{locationPrecision:'area',driveVia:true,scenic:{title:'更接近旅行公路片的湖岸氛围',summary:'黑马河不是大型景区，优势是开阔湖岸、低角度湖面与公路旅行感，适合补给时顺便感受。',features:['湖岸公路','低角度湖面','日落氛围'],priority:'补给顺看',stay:'30–60分钟',best:'傍晚侧光',condition:'当天时间不足就只补给，不等待日落。',noteRefs:['xhs-heimahe']}}),
      point('s2-chaka','茶卡镇',36.7910,99.0780,'hotel','18:00','入住并确认次日盐湖风力与开放状态。')
    ],mealRefs:mealIds('chaka'),reminders:[{title:'今天只保留一个长游览点',copy:'青海湖是主角，日月山和黑马河都按顺路短停处理。'},{title:'二郎剑小交通默认不买',copy:'8人不统一打包笔记所称¥120产品；只有体力需要者现场核对后单独决定。'}],alternatives:['若有人不适，在黑马河住下并压缩后续景点，不用住宿订单倒逼夜驾。']},
    {id:'d3',label:'D3',date:'7月20日 · 周一',dateShort:'7/20',title:'茶卡盐湖 → 天峻 → 刚察',subtitle:'先看盐湖天气，再沿更荒凉的高原走廊前往刚察。',route:'茶卡镇 → 茶卡盐湖 → 天峻 → 青海湖西北岸 → 刚察',drive:'约280–360公里 · 以当日高德为准 · 含游览约8–9小时',routeStops:[
      point('s3-chaka','茶卡镇',36.7910,99.0780,'start','07:45','先看风力、云量和景区公告，再决定是否入园。'),
      point('s3-salt','茶卡盐湖·天空之镜',36.7040,99.0820,'spot','08:15','晴天、低风且决定入园时，小火车只买单程（参考¥50/人、8人¥400），坐进去后步行返回。','不提前购买往返票；阴雨或大风时不坐。票价、运营和下车点当天复核，盐水中不要久站。',{reserve:'https://www.chakasl.com/',scenic:{title:'盐层、浅水与天空共同形成镜面',summary:'除“天空之镜”倒影外，还能看到白色盐壳、盐花、盐雕以及伸向湖区的窄轨铁路。',features:['盐湖倒影','白色盐壳','窄轨小火车'],priority:'核心必看',stay:'3–4小时',best:'低风、晴间多云',condition:'风大、阴雨或水位不合适时镜面会明显变弱，不坐小火车并允许直接跳过。',noteRefs:['xhs-chaka-current']}}),
      point('s3-tianjun','天峻县城',37.3000,99.0200,'stop','13:30','午餐、加油、如厕和司机轮换。','偏远段见到可靠服务点可提前休息。',{locationPrecision:'area',driveVia:true,scenic:{title:'景观价值主要在路上，不在县城打卡',summary:'开阔山谷、高寒草甸、铁路和远山形成更荒凉的高原走廊，适合作为车窗风景与补给段。',features:['高寒草甸','荒野山谷','铁路公路'],priority:'沿途观察',stay:'补给为主',best:'能见度好时',condition:'只在正规停车区停，两车不为公路机位临停。',noteRefs:[],noteSearch:'天峻 青海湖西岸 公路 实况 当月'}}),
      point('s3-lake-rest','青海湖西北沿线正规停车点',37.2300,99.6000,'stop','15:45','两车在当天高德确认的正规加油站或公共停车区活动15分钟。','地图点仅表示计划休息片区。',{locationPrecision:'area',navigable:false,driveVia:false}),
      point('s3-gangcha','刚察县',37.3260,100.1380,'hotel','17:30–18:30','入住后不再追加湖边支线。')
    ],mealRefs:mealIds('gangcha'),reminders:[{title:'天气覆盖门票',copy:'茶卡天气差就直接前往天峻，把体力与时间余量留给后面更值得的景观。'},{title:'小火车只买单程',copy:'晴天参考¥50/人、8人¥400；不建议预购往返，体力不同可以分组决定。'}],alternatives:['盐湖跳过后可早到刚察休息，不额外塞点。']},
    {id:'d4',label:'D4',date:'7月21日 · 周二',dateShort:'7/21',title:'刚察仙女湾 → 祁连',subtitle:'先看湖滨湿地，再从青海湖生态景观切换到祁连草原与山地。',route:'刚察 → 仙女湾 → 哈尔盖 → 祁连县',drive:'约220–260公里 · 含游览约6–7小时',routeStops:[
      point('s4-gangcha','刚察县',37.3260,100.1380,'start','08:30','加满油并确认仙女湾与山路状态。'),
      point('s4-xiannv','刚察仙女湾景区',37.196912,100.116657,'spot','09:00','走湿地栈道，看浅滩、水道与鸟类；与青海湖南岸不是同一种景观。','季节与开放情况临行复核。',{scenic:{title:'青海湖的湿地生态版本',summary:'水道、浅滩、高寒草甸和水生植物交错，视线更贴近湿地生态，而不是南岸那种一望无际的蓝色湖面。',features:['湖滨湿地','浅滩水道','候鸟生态'],priority:'强备选',stay:'1.5–2小时',best:'水草与候鸟活跃季',condition:'大风、降雨或开放受限时跳过，避免拖慢山路日。',noteRefs:['xhs-xiannv-wetland']}}),
      point('s4-hargai','哈尔盖—祁连草原沿线',37.6000,100.4200,'stop','12:30','午餐、如厕并按正规停车区短停看草原。','镇域位置为近似点。',{locationPrecision:'area',driveVia:true,scenic:{title:'从湖区逐渐进入雪山草原走廊',summary:'起伏草甸、牛羊、河谷与远处山脊构成连续公路风景，体验重点是移动中的尺度变化。',features:['起伏草甸','牛羊牧场','雪山河谷'],priority:'沿途精华',stay:'择2–3处短停',best:'雨后或云层有层次',condition:'不驶入草场，不在弯道、坡顶和路肩停车。',noteRefs:['xhs-qilian-current']}}),
      point('s4-qilian','祁连县',38.1780,100.2470,'hotel','16:30–17:30','入住后休息，为次日上午卓尔山留体力。')
    ],mealRefs:mealIds('qilian'),reminders:[{title:'草原不用逐点收集',copy:'只选2–3个正规停车点；相似机位反复停车会把轻松日变成赶场。'}],alternatives:['仙女湾关闭或疲劳时直接去祁连；次日再根据祁连天气决定卓尔山停留。']},
    {id:'d5',label:'D5',date:'7月22日 · 周三',dateShort:'7/22',title:'卓尔山 → 峨堡 → 扁都口 → 张掖',subtitle:'上午看祁连代表景观，午后穿过草原和山口进入河西走廊。',route:'祁连县 → 卓尔山 → 峨堡 → 扁都口 → 民乐 → 张掖市甘州区住宿片区',drive:'约250–290公里 · 含游览约8–10小时',routeStops:[
      point('s5-qilian','祁连县',38.1780,100.2470,'start','07:45','早出发，先把最好光线留给卓尔山。'),
      point('s5-zhuoer','卓尔山风景区',38.196920,100.278427,'spot','08:00','从正规入口进景区，上午完整游览后再上路。','坐标靠近景区入口片区，临行按官方停车场导航。',{locationPrecision:'area',scenic:{title:'丹霞、田野、森林与雪山同框',summary:'红色丹霞坡体、绿色草原农田、深色林带、祁连县城和远处雪峰在高处同时展开，是祁连最有代表性的全景。',features:['红色丹霞','绿色田野','雪山县城全景'],priority:'核心必看',stay:'2.5–3小时',best:'上午或傍晚侧光',condition:'云雾遮山时不要再叠加阿咪东索，二者只选一个。',noteRefs:['xhs-qilian-current']}}),
      point('s5-ebao','峨堡镇正规补给点',37.9500,100.9000,'stop','12:30','午餐、加油、如厕并复核G227。','镇域位置为近似点。',{locationPrecision:'area',driveVia:true,scenic:{title:'雪山脚下的开阔牧场',summary:'地形比卓尔山更平、更宽，牛羊、牧场、公路和远山共同形成典型祁连草原画面。',features:['开阔牧场','牛羊公路','远山山脊'],priority:'顺路短停',stay:'20–30分钟',best:'晴朗通透时',condition:'只在正规停车区合影，不进入牧场。',noteRefs:['xhs-qilian-current']}}),
      point('s5-biandu','扁都口正规停车区',38.0300,100.9300,'spot','14:30','从山地草原进入河西农田的过渡点，花期外短停即可。',{scenic:{title:'祁连山口与河西田野的转换带',summary:'峡谷山口、山坡、青稞田和季节性油菜花叠在一起，景观价值随花期与天气波动很大。',features:['山口峡谷','田野层次','季节花带'],priority:'季节短停',stay:'30–60分钟',best:'夏季花期、侧光',condition:'非花期或能见度差时直接通过。',noteRefs:['xhs-biandukou']}}),
      point('s5-minle','民乐县城正规停车/加油点',38.4500,100.8200,'stop','16:15','两车集合、活动并完成最后一次司机轮换。','县城补给点按片区标示。',{locationPrecision:'area',driveVia:false}),
      point('s5-zhangye','张掖市甘州区住宿片区',38.9259,100.4498,'hotel','18:30–19:30','到住宿区域后连续住两晚，今晚只吃饭休息。','地图只标示甘州区落脚范围；请按预算、停车条件和取消政策自行选择住宿。',{city:'张掖',locationPrecision:'area',navigable:false})
    ],mealRefs:mealIds('zhangye'),reminders:[{title:'这是固定主线中较长的一天',copy:'卓尔山结束后不再追加阿咪东索；任何一车疲劳就减少扁都口停留。'}],alternatives:['天气不佳时直接缩短或放弃卓尔山，经峨堡前往张掖，不把风险后移。']},
    {id:'d6',label:'D6',date:'7月23日 · 周四',dateShort:'7/23',title:'张掖休整 + 七彩丹霞',subtitle:'上午恢复体力，下午再根据天气决定是否等待斜射光。',route:'张掖市甘州区住宿片区 → 七彩丹霞北门 → 张掖市甘州区住宿片区',drive:'市郊约90公里 · 低强度',routeStops:[
      point('s6-hotel','张掖市甘州区住宿片区',38.9259,100.4498,'start','10:00','睡够、洗衣、补给并检查两辆车。','地图只标示甘州区落脚范围；实际出发点以自行预订的住宿为准。',{city:'张掖',locationPrecision:'area',navigable:false}),
      point('s6-danxia','张掖七彩丹霞北门',38.972010,100.062804,'spot','15:30','乘景交在观景台间移动；参考¥38/人、8人¥304，按必要项准备，优先不跳过2号和4号观景台。','入园时段、北门开放、站点编号、乘车顺序和返程景交以当天安排为准；天气和体力允许再等待日落前侧光。',{scenic:{title:'像大地调色盘一样的层状丘陵',summary:'红、橙、黄、灰色岩层形成密集波纹，在干旱丘陵上连续展开；它与卓尔山的“红山配绿草”观感明显不同。',features:['彩色岩层','波浪丘陵','干旱丹霞'],priority:'核心必看',stay:'3.5–4.5小时',best:'雨后转晴、日落前侧光',condition:'沙尘、持续降雨或疲劳时直接缩短或取消，不为日落压缩返城安全余量；2号、4号优先，但不死记固定顺序。',noteRefs:['xhs-zhangye-current']}}),
      point('s6-return','张掖市甘州区住宿片区',38.9259,100.4498,'hotel','20:00–21:00','不追加夜间驾驶，返回同一住宿区域继续住张掖。','地图只标示甘州区落脚范围；实际落脚点以自行预订的住宿为准。',{city:'张掖',locationPrecision:'area',navigable:false})
    ],mealRefs:mealIds('zhangye'),reminders:[{title:'休整本身就是计划',copy:'上午不要再塞马蹄寺等远郊点；丹霞天气差时可以完整休息。'},{title:'景交按必要项准备',copy:'8人参考¥304；重点看2号、4号观景台，但服从北门当天开放线路和调度。'}],alternatives:['住丹霞镇减少离园后的夜间路程；若天气差则直接取消，不挤占次日平山湖。']},
    {id:'d7',label:'D7',date:'7月24日 · 周五',dateShort:'7/24',title:'平山湖大峡谷 → 武威',subtitle:'上午轻量游峡谷，中午硬离园；每车保留一名体力完整的返程司机。',route:'张掖市甘州区住宿片区 → 平山湖大峡谷 → 张掖/山丹方向 → 永昌方向休息点 → 武威市区住宿片区',drive:'全日约350–390公里 · 景区后纯驾驶约4–4.5小时 · 17:30–18:30抵达',routeStops:[
      point('s7-zhangye','张掖市甘州区住宿片区',38.9259,100.4498,'start','06:40','退房、装车并带足水；两车确认返程司机后尽早出发。','地图只标示甘州区落脚范围；实际出发点以自行预订的住宿为准。',{city:'张掖',locationPrecision:'area',navigable:false}),
      point('s7-pingshanhu','平山湖大峡谷',39.165658,100.830488,'spot','07:45–11:00','只走基础或轻量线路，优先观景台与峡谷地貌；高温时不挑战深谷、长梯和额外项目。','坐标靠近高德景区点；开放、景交和实际入口以当天现场为准。11:00开始回到游客中心，12:00–12:30发车，14:00为绝对最迟离开线。',{city:'张掖',locationPrecision:'area',scenic:{title:'红色砂岩峡谷与柱状峰林',summary:'红褐色砂岩被风水侵蚀成狭窄沟谷、陡壁、石柱与峰丛，近距离的峡谷纵深感与七彩丹霞的远观彩色丘陵明显不同。',features:['红色峡谷','石柱峰林','狭窄沟谷'],priority:'核心必看',stay:'约3小时轻量版',best:'上午、气温尚低时',condition:'高温、强风或有人腿脚不适就只走观景台；每车至少留一名返程司机不下深谷。',noteRefs:[],noteSearch:'平山湖大峡谷 出片 实况 当月 轻量路线'}}),
      point('s7-shandan-rest','张掖—山丹方向正规服务区 / 停车区',38.7800,101.1200,'stop','13:30左右','景区出发约1–1.5小时后，两车集合、如厕、补水并确认司机状态。','不强制固定某个服务区；以当天高德顺向开放点为准。',{locationPrecision:'area',navigable:false,driveVia:false}),
      point('s7-yongchang-rest','永昌方向正规服务区 / 停车区',38.2500,101.9700,'stop','15:30左右','再次活动15–20分钟并轮换司机；任何一车困倦都提前就近休息。','地图仅表示计划休息片区。',{locationPrecision:'area',navigable:false,driveVia:false}),
      point('s7-wuwei','武威市区住宿片区',37.928881,102.635989,'hotel','17:30–18:30','连续住7月24、25日两晚；今晚只吃饭、洗漱和恢复。','地图仅显示武威市区落脚范围，不提供具体商家或精确导航。',{city:'武威',locationPrecision:'area',navigable:false})
    ],mealRefs:mealIds('wuwei'),reminders:[{title:'12:30目标离园，14:00绝对红线',copy:'若11:00仍在深谷、气温过高或队伍分散，立即结束游览；晚于14:00离开就不要硬赶武威。'},{title:'每车留一名“没下深谷”的司机',copy:'返程约4小时以上，司机不参加高强度爬梯；其他人上车后先补水、降温。'}],alternatives:['若14:00仍未离开、司机疲劳或有人中暑征象，当晚改住张掖或山丹，不用住宿订单倒逼夜驾。']},
    {id:'d8',label:'D8',date:'7月25日 · 周六',dateShort:'7/25',title:'头道槽大漠 → 武威休整',subtitle:'上午看沙漠、体验项目按状态自选；中午回武威，下午完整恢复并整理还车行李。',route:'武威市区住宿片区 → 头道槽大漠旅游景区 → 武威市区住宿片区',drive:'往返约55–70公里 · 含游览约5小时 · 下午低强度',driveLegs:[['s8-wuwei-start','s8-toudaocao'],['s8-toudaocao','s8-wuwei-return']],routeStops:[
      point('s8-wuwei-start','武威市区住宿片区',37.928881,102.635989,'start','07:30','出发前带足饮水、电解质、防晒和包脚鞋；两车都不要驶入沙地。','地图仅显示武威市区落脚范围，不提供具体商家或精确导航。',{city:'武威',locationPrecision:'area',navigable:false}),
      point('s8-toudaocao','头道槽大漠旅游景区',37.8900,102.9500,'spot','08:15–11:30','看腾格里边缘沙丘与大漠地貌；越野、滑沙、骑乘等项目只在确认价格、保险、头盔和安全带后自选。','地图为片区近似点。公开页面营业状态可能冲突，务必通过景区官方公开渠道复核开放、最晚入场、停车和价格。',{city:'武威',locationPrecision:'area',scenic:{title:'从绿洲城市进入腾格里沙漠边缘',summary:'连续沙丘、风纹和开阔天际线形成与青海湖、草原、丹霞完全不同的干旱地貌；重点是大尺度沙海，不是把项目全部玩一遍。',features:['连绵沙丘','风蚀纹理','大漠天际线'],priority:'当天主景观',stay:'约3小时',best:'上午、风小且气温较低时',condition:'未确认营业、强风扬沙、高温或运营安全信息不清时取消；租赁车辆只停正规停车场。',noteRefs:[],noteSearch:'头道槽大漠 武威 实况 沙漠 出片 当月'}}),
      point('s8-wuwei-return','武威市区住宿片区',37.928881,102.635989,'hotel','12:30–13:00','午餐后休息、整理8人铁路行李并检查两辆车；今晚继续住在同一住宿地。','地图仅显示武威市区落脚范围，不提供具体商家或精确导航。',{city:'武威',locationPrecision:'area',navigable:false})
    ],mealRefs:mealIds('wuwei'),reminders:[{title:'先确认营业，再离开住宿地',copy:'公开页面对营业状态表述不一致；电话确认开放、最晚入场、停车和各项目单价后再出发。'},{title:'租来的混动车不进沙地',copy:'车辆只停正规停车场；如参加越野项目，只乘景区或正规运营方车辆，并逐项确认安全条件。'},{title:'每人至少1.5–2升水',copy:'另带电解质、防晒、墨镜、口罩/面罩和包脚鞋；强风扬沙或高温就缩短停留。'}],alternatives:['景区未营业、强风扬沙或全员疲劳时，取消沙漠项目，在武威市区休整并提前完成还车前准备。']},
    {id:'d9',label:'D9',date:'7月26日 · 周日',dateShort:'7/26',title:'武威 → 兰州还车 → 20:00高铁回西安',subtitle:'07:00离开武威，按两次休息和G30施工预留；目标16:00前完成两车还车。',route:'武威市区住宿片区 → G30 → 安门方向休息 → 永登方向休息 → 兰州取还车门店 → 兰州西站 → 西安北站',drive:'自驾约270–300公里、计划5–5.5小时 + 还车接驳 + 20:00高铁',routeMode:'mixed',driveStopIds:['s9-wuwei','s9-rental'],railStopIds:['s9-lanzhou-west','s9-xianbei'],transferStopIds:['s9-rental','s9-lanzhou-west'],routeStops:[
      point('s9-wuwei','武威市区住宿片区',37.928881,102.635989,'start','07:00','06:30查看高德与甘肃高速实时路况，退房后清点8人行李并出发；最晚不超过08:00。','地图仅显示武威市区落脚范围，不提供具体商家或精确导航。',{city:'武威',locationPrecision:'area',navigable:false}),
      point('s9-anmen','安门方向顺向服务区 / 正规停车区',37.126386,102.952186,'stop','08:20左右','两车集合、如厕、活动15–20分钟；按实时路线选择顺向开放点。','地图为计划休息片区，不强制加入道路途经点。',{locationPrecision:'area',navigable:false,driveVia:false}),
      point('s9-yongdeng','永登方向顺向服务区 / 正规停车区',36.758159,103.249623,'stop','10:00左右','若前一段接近2小时或任一司机困倦，再休息15分钟并轮换。','地图为计划休息片区；若已经充分休息且距离兰州很近，可按实际状态调整。',{locationPrecision:'area',navigable:false,driveVia:false}),
      point('s9-lanzhou','兰州取还门店附近午餐 / 补能',36.0687,103.7716,'supply','11:30–14:00','简单午餐，按订单补足油电、清洁车内、重新分装铁路行李并拍摄两车车况。','根据真实门店地址选择顺路补给点，不为市中心名店绕路。',{locationPrecision:'area',driveVia:false}),
      point('s9-rental','兰州取还车门店（订单地址待补）',36.0679,103.7510,'transport','14:30到店 · 15:30–16:00办完','两车分别验车、录像并保存交接与费用凭证；订单硬截止为18:00。','当前坐标仅代表兰州西站片区；请尽快补充订单门店真实地址。',{locationPrecision:'area',navigable:false}),
      point('s9-lanzhou-west','兰州西站',36.0679,103.7510,'rail','17:00前到站','8人集合、安检、晚餐并再次清点行李；禁止把压缩氧气罐带进车站。'),
      point('s9-xianbei','西安北站',34.3764,108.9410,'end','20:00发车 · 以出票为准','乘已选20:00车次返西安，车次编号和实际抵达时间以12306订单为准。')
    ],mealRefs:mealIds('lanzhou'),reminders:[{title:'06:30看路况，07:00发车',copy:'若高德当时预计武威到门店超过5小时，立即出发；G30施工、降雨或大风只允许提前，不允许压缩休息。'},{title:'16:00是目标，18:00只是硬截止',copy:'把2小时留给兰州市内交通、两车验车异常和8人转场；17:00前进入兰州西站。'},{title:'服务区按实时路线选择',copy:'安门、永登为节奏参考，不作为强制途经点；错过出口去下一处，禁止倒车或路肩集合。'}],alternatives:['若车辆出现异常，优先一车送人和行李去兰州西站，留已登记司机处理另一车；全员共享订单、门店和12328电话。']}
  ];

  const SMALL_WEATHER = Object.freeze({
    d1:{dateISO:'2026-07-18',weather:{name:'西宁市区',lat:36.6171,lng:101.7782,decision:'抵达后只判断是否需要雨衣和保暖层；第一晚不因天气转好追加夜游。'}},
    d2:{dateISO:'2026-07-19',weather:{name:'青海湖二郎剑',lat:36.5900,lng:100.4980,decision:'重点看降水、阵风和最低体感；大风降雨时缩短日月山与湖岸停留。'}},
    d3:{dateISO:'2026-07-20',weather:{name:'茶卡盐湖',lat:36.7040,lng:99.0820,decision:'低风、少雨才值得保留镜面与小火车；风雨明显就直接前往天峻和刚察。'}},
    d4:{dateISO:'2026-07-21',weather:{name:'祁连县',lat:38.1780,lng:100.2470,decision:'雨雾和低温决定是否压缩仙女湾、草原短停，并为次日卓尔山保留体力。'}},
    d5:{dateISO:'2026-07-22',weather:{name:'卓尔山',lat:38.196920,lng:100.278427,decision:'云雾遮山或持续降雨时不硬等全景，直接进入张掖，不把风险后移。'}},
    d6:{dateISO:'2026-07-23',weather:{name:'张掖七彩丹霞',lat:38.972010,lng:100.062804,decision:'降雨、沙尘和能见度优先；只有天气和体力都允许才等待日落侧光。'}},
    d7:{dateISO:'2026-07-24',weather:{name:'平山湖大峡谷',lat:39.165658,lng:100.830488,decision:'重点看高温、阵风、沙尘和降水；高温或强风就只走观景台，12:30目标离园。'}},
    d8:{dateISO:'2026-07-25',weather:{name:'头道槽大漠旅游景区',lat:37.8900,lng:102.9500,decision:'高温、强风和扬沙直接决定是否取消项目；未电话确认营业时不因天气好而盲目前往。'}},
    d9:{dateISO:'2026-07-26',weather:{name:'武威—兰州走廊',lat:37.126386,lng:102.952186,decision:'重点看降雨、阵风与G30施工；06:30复核，坏天气只允许提前离开武威。'}}
  });
  smallDays.forEach(day => Object.assign(day,SMALL_WEATHER[day.id] || {}));

  function budget(rows,total,totalNote,note,scope) { return {rows,total,totalNote,note,scope}; }

  const grandPlan = {
    id:'grand-loop-14',
    meta:{title:'14天 · 青甘大环线',shortTitle:'14天大环线',days:14,distance:'自驾约3,300–3,600 km + 铁路返程',intensity:'舒缓 / 8人2车',party:'8人 · 2辆混动',budget:'基础约¥60,000–98,000 + 异地费',startEnd:'西安取车 · 西宁还车 · 动车回西安',summary:'8人分乘两辆混动车（基础租金按¥250/车/天），每车至少登记主、副司机；完整保留西宁适应、海西、敦煌和河西，最后从西宁铁路返程。'},
    overview:{title:'把完整留给沿途，把余量留给身体。',lede:'14天把高原适应和河西长距离拆开，并用西宁异地还车加动车返程替代最后两天重复长驾。',sections:[
      {label:'WHY 14 DAYS',title:'8人2车仍要保留缓冲',copy:'第一次高原、两车协同与不赶路同时成立时，14天才能保留适应日、车辆整理日和铁路返程缓冲。'},
      {label:'WHAT WE CUT',title:'黑独山降为额外一天',copy:'主线从大柴旦直接去敦煌。黑独山经冷湖绕行，厕所与补给稀少，加入后会重新变成长途打卡版。'},
      {label:'PRIORITY',title:'先锁莫高窟，再确认住宿',copy:'莫高窟是全程最强预约锚点；茶卡、翡翠湖与丹霞都应给天气让路。'}
    ],notice:{title:'大柴旦震后状态',copy:'核心景区已于2026年6月27日起恢复开放，但仍需在出发前48小时核对道路、天气与临时管制。'}},
    days:grandDays,
    mapSegments:[
      [{lat:34.3416,lng:108.9398},{lat:36.0611,lng:103.8343},{lat:36.6171,lng:101.7782},{lat:36.7040,lng:99.0820},{lat:37.3760,lng:97.3700},{lat:37.8520,lng:95.3650},{lat:40.1420,lng:94.6620}],
      [{lat:40.1420,lng:94.6620},{lat:39.7720,lng:98.2900},{lat:38.9259,lng:100.4498},{lat:38.1780,lng:100.2470},{lat:36.6171,lng:101.7782}]
    ],
    railSegments:[[{lat:36.6206,lng:101.8145},{lat:34.3764,lng:108.9410}]],
    overviewMarkers:[
      {name:'西安',lat:34.3416,lng:108.9398},{name:'兰州',lat:36.0611,lng:103.8343},{name:'西宁',lat:36.6171,lng:101.7782},{name:'茶卡',lat:36.7040,lng:99.0820},{name:'德令哈',lat:37.3760,lng:97.3700},{name:'大柴旦',lat:37.8520,lng:95.3650},{name:'敦煌',lat:40.1420,lng:94.6620},{name:'嘉峪关',lat:39.7720,lng:98.2900},{name:'张掖',lat:38.9259,lng:100.4498},{name:'祁连',lat:38.1780,lng:100.2470}
    ],
    checklistAdditions:[{title:'大环线专属',items:[
      {id:'grand-dachaidan',text:'出发前48小时复核大柴旦景区、G3011与住宿状态'},
      {id:'grand-mogao',text:'优先锁定莫高窟正常参观票并围绕时段调整敦煌两天'},
      {id:'grand-dust',text:'敦煌前检查防沙袋、镜头清洁与鸣沙山东门导航词'}
    ]}],
    reservations:[
      {status:'下单前置',title:'两辆混动车异地还车订单',copy:'必须从下单时就确认西安取车、西宁还车；逐车核对基础租金、异地费、保险、增驾、押金、里程、救援和门店营业时间。',url:'https://www.zuche.com/'},
      {status:'返程前置',title:'8张西宁—西安北同班车票',copy:'以12306显示的实际车次、票价和余票为准；还车完成到发车至少留2.5–3小时。',url:'https://www.12306.cn/index/'},
      {status:'第一优先',title:'莫高窟正常参观票',copy:'确定日期后最先处理；以敦煌研究院官方系统的当期窗口为准。',url:'https://www.mgk.org.cn/'},
      {status:'临行确认',title:'鸣沙山月牙泉',copy:'确认东门开放、天气和官方项目价格，不购买私营野项目。'},
      {status:'天气联动',title:'茶卡盐湖与大柴旦翡翠湖',copy:'预约与小交通按当期公告；天气差可以跳过，不为门票破坏整条路线。',url:'https://www.chakasl.com/'},
      {status:'48小时前',title:'大柴旦与海西路况',copy:'核对G3011、天气、酒店与景区临时管制。'},
      {status:'离线备份',title:'七彩丹霞、嘉峪关与酒店',copy:'保存订单截图；丹霞导航北门，敦煌与大柴旦优先订可取消房。'}
    ],
    budget:budget([
      {name:'基础租车',amount:'¥7,000',basis:'14天 × 2辆 × ¥250/车/天；不含异地费与附加保障'},
      {name:'油费/能源',amount:'¥3,000–5,000',basis:'两辆混动合计，按实际道路、车型油耗与补能方式浮动'},
      {name:'高速/路桥',amount:'¥2,200–3,400',basis:'两车合计；西安—兰州、青海与河西走廊主路'},
      {name:'住宿',amount:'¥18,200–33,800',basis:'13晚 × 4间双床房 × ¥350–650；旺季偏远城市更高'},
      {name:'餐饮',amount:'¥14,560–24,640',basis:'8人 × 14天 × ¥130–220/人/天，含路餐与饮水'},
      {name:'门票/景交',amount:'¥8,000–12,800',basis:'8人合计；莫高窟、鸣沙山、茶卡、翡翠湖、关城、丹霞等'},
      {name:'铁路+接驳',amount:'¥1,920–2,600',basis:'8人西宁—西安北二等座与市内接驳，按12306临行复核'},
      {name:'停车/物资/机动',amount:'¥5,500–9,000',basis:'两车停车、防晒防沙、临时加住、轮胎与道路应急'},
      {name:'异地还车/附加保障',amount:'待订单报价',basis:'两车逐单确认；不计入下方基础合计'}
    ],'¥60,000–98,000 + 异地费','约¥7,500–12,300/人 + 异地费分摊','14天13晚 · 8人 · 2辆混动 · 基础租金¥250/车/天','8人/2车合计'),
    sourceIds:['xhsRanking','xhsNav','xhsBooking','xhsAvoid','xhsPain','xhsPlanner','xhsReserve','xhsReroute','xhsToilet','xhsAltitude','dachaidanReopen','chinaRailway','rail12306','rentalOfficial','shaanxiService','g30Service','qinghaiService','qinghaiWestService','qinghaiHaixiService','qinghaiRoad']
  };

  const smallPlan = {
    id:'small-loop-9',
    meta:{title:'9天 · 青甘小环线（现场调整版）',shortTitle:'9天小环线',days:9,durationLabel:'7/18–7/26 · 后半程已锁定',distance:'自驾约2,000–2,300 km + 高铁往返',intensity:'现场调整 / 8人2车',party:'8人 · 2辆混动',budget:'基础约¥40,000–64,000',startEnd:'西安⇄兰州西高铁 · 兰州取还车',status:'现场执行版',updatedAt:ITINERARY_UPDATED_AT,summary:'8人分乘两辆混动车从兰州开环；已完成青海湖、茶卡、祁连与张掖段，7月24日平山湖后转住武威，25日头道槽往返武威，26日回兰州还车并乘20:00高铁返西安。'},
    overview:{title:'不再回西宁：从张掖转向武威，再沿G30回兰州。',lede:'这是截至7月23日的现场执行版。D7上午轻量游平山湖、傍晚住武威；D8头道槽往返且继续住武威；D9早发兰州还车。门源和西宁返程段已经取消。',sections:[
      {label:'FIXED TIMES',title:'三组时间不能被景点挤压',copy:'7月18日09:31西安北发、12:39到兰州西、13:00取车；7月26日18:00还车硬截止、20:00兰州西发车。计划目标是26日15:30–16:00完成还车。'},
      {label:'LIVE REROUTE',title:'D7–D9已经按现场决定重排',copy:'D7平山湖后去武威，D8头道槽往返武威，D9武威直回兰州；不再去门源，也不再为了回西宁绕行。'},
      {label:'SAME CITY RETURN',title:'兰州取车，兰州还车',copy:'两车基础租金按9个计费日 × ¥250/车/天估算为¥4,500；真实门店地址、保险、增驾、油电标准与订单总价仍以已订订单为准。'},
      {label:'DRIVING RULE',title:'每约2小时必须落地休息',copy:'服务区、县城补给点和正规停车区都是两车集合点；错过出口去下一站，不倒车、不在路肩等待。'}
    ],notice:{title:'两条硬线：D7最迟14:00离开平山湖，D9 07:00离开武威',copy:'前者保护傍晚抵达武威，后者保护16:00前还车与20:00高铁。天气、路况或身体状态恶化时，只减景点、不压缩休息和交通缓冲。'}},
    days:smallDays,
    mapSegments:[
      [{lat:36.0679,lng:103.7510},{lat:36.6171,lng:101.7782},{lat:36.5900,lng:100.4980},{lat:36.7040,lng:99.0820},{lat:37.3000,lng:99.0200},{lat:37.3260,lng:100.1380},{lat:38.1780,lng:100.2470}],
      [{lat:38.1780,lng:100.2470},{lat:38.9720,lng:100.0628},{lat:38.963782,lng:100.432714},{lat:39.165658,lng:100.830488},{lat:37.928881,lng:102.635989}],
      [{lat:37.928881,lng:102.635989},{lat:37.8900,lng:102.9500}],
      [{lat:37.8900,lng:102.9500},{lat:37.928881,lng:102.635989}],
      [{lat:37.928881,lng:102.635989},{lat:36.0679,lng:103.7510}]
    ],
    railSegments:[
      [{lat:34.3764,lng:108.9410},{lat:36.0679,lng:103.7510}],
      [{lat:36.0679,lng:103.7510},{lat:34.3764,lng:108.9410}]
    ],
    overviewMarkers:[
      {name:'西安北站',lat:34.3764,lng:108.9410},{name:'兰州西站 / 取还车',lat:36.0679,lng:103.7510},{name:'西宁',lat:36.6171,lng:101.7782},{name:'日月山',lat:36.4410,lng:101.0870},{name:'青海湖',lat:36.5900,lng:100.4980},{name:'茶卡',lat:36.7040,lng:99.0820},{name:'天峻',lat:37.3000,lng:99.0200},{name:'刚察',lat:37.3260,lng:100.1380},{name:'祁连',lat:38.1780,lng:100.2470},{name:'张掖',lat:38.9259,lng:100.4498},{name:'平山湖大峡谷',lat:39.165658,lng:100.830488},{name:'武威',lat:37.928881,lng:102.635989},{name:'头道槽',lat:37.8900,lng:102.9500}
    ],
    packingGuide:[
      {kicker:'BASE LAYERS',title:'余下行程｜高温、防晒与换洗优先',note:'7月24日至26日以平山湖、武威沙漠和G30返程为主。武威连住两晚，订房时优先确认洗衣、晾晒和两车停车。',items:[
        {name:'速干短袖',quantity:'每人 2–3件',note:'平山湖、武威白天和车内使用；强日晒时外加防晒长袖。'},
        {name:'薄长袖 / 防晒衣',quantity:'每人 2件',note:'峡谷和沙漠的主力防晒层；透气比厚重更重要。'},
        {name:'舒适长裤',quantity:'每人 2条',note:'一条快干或软壳；防晒、防风，也减少草地蚊虫困扰。'},
        {name:'内衣与袜子',quantity:'每人 5–7套',note:'优先快干可洗；茶卡随身包多放一双干袜。'}
      ]},
      {kicker:'WARM & SHELL',title:'保暖层｜一轻一壳',note:'近期7月实拍对“是否需要羽绒”意见不一，因此不统一买厚羽绒。怕冷者带轻薄羽绒，其余人用抓绒叠加防风外壳。',items:[
        {name:'轻薄抓绒',quantity:'每人 1件',note:'早晚、湖边和山口使用；比单件厚卫衣更容易调节。'},
        {name:'轻薄羽绒',quantity:'怕冷者 0–1件',note:'最低体感接近或低于8℃时备用，不建议统一购买厚款。'},
        {name:'防风防泼水外壳',quantity:'每人 1件',note:'湖区和盐湖大风时是关键层，帽子应能收紧。'},
        {name:'轻便雨衣',quantity:'每人 1件',note:'放随身包；高原大风环境不依赖雨伞。'}
      ]},
      {kicker:'SHOES & SUN',title:'峡谷与沙漠｜包脚、防沙、耐走',note:'平山湖台阶和头道槽沙地都不适合拖鞋。穿已经磨合的包脚鞋，另带口罩或面罩，沙进鞋后及时清理并换干袜。',items:[
        {name:'运动 / 徒步鞋',quantity:'每人 1双',note:'已磨合、防滑、包脚、耐脏；平山湖与头道槽都穿这一双。'},
        {name:'轻便备用鞋 / 可走路凉鞋',quantity:'每人 1双',note:'兼作酒店鞋；主鞋进水或损坏时仍能短距离步行，不必临时买新鞋。'},
        {name:'带绳遮阳帽',quantity:'每人 1顶',note:'帽绳应能固定，避免湖边和盐湖阵风吹走。'},
        {name:'UV墨镜＋口罩',quantity:'每人 1套',note:'同时应带润唇膏、保湿面霜/护手霜和适合本人肤质的防晒。'}
      ]}
    ],
    shoppingList:[
      {title:'7月23日晚张掖 / 24日晚武威｜余程补货',note:'优先补齐平山湖、头道槽和武威—兰州返程所需物资，两辆车平均分装。',items:[
        {id:'shop-water',name:'矿泉水',quantity:'至少2箱，每车1箱；头道槽每人另留1.5–2升',priority:'必买',note:'平山湖和沙漠段出发前确认个人随身水，车内避免长期暴晒。'},
        {id:'shop-electrolyte',name:'电解质饮料 / 冲剂',quantity:'至少16份，约每人2份',priority:'必买',note:'高温出汗后分次补充；不能替代正餐、休息和降温。'},
        {id:'shop-road-food',name:'路餐与小零食',quantity:'首批24份，约每人3份',priority:'必买',note:'能量棒、饼干、坚果等耐储存食品；少买易化、过咸和大量碳酸饮料。'},
        {id:'shop-tissue',name:'抽纸与便携纸巾',quantity:'抽纸4盒＋便携纸巾16包',priority:'必买',note:'每车2盒抽纸，便携包由全员分摊。'},
        {id:'shop-wipes',name:'湿巾与湿厕纸',quantity:'湿巾4大包＋湿厕纸8小包',priority:'必买',note:'每车各2大包；湿厕纸每人1小包。'},
        {id:'shop-bags',name:'垃圾袋 / 呕吐袋 / 密封袋',quantity:'垃圾袋2卷＋呕吐袋20个＋密封袋20个',priority:'必买',note:'每车平均分装；密封袋也可保护手机、相机和湿物。'},
        {id:'shop-raincoats',name:'轻便雨披',quantity:'10件（8人＋2件备用）',priority:'必买',note:'如果全员已自带耐用雨衣，可删除此项。'},
        {id:'shop-repellent',name:'成分明确的驱蚊剂',quantity:'2瓶，每车1瓶',priority:'建议',note:'武威绿洲和傍晚户外使用；敏感者自行选择适用品。'},
        {id:'shop-sunscreen',name:'团队身体防晒补充装',quantity:'2支大容量，每车1支',priority:'建议',note:'面部防晒优先每人自带适合肤质的产品。'}
      ]},
      {title:'出发前｜每车各放一套',note:'同类物资平均放在两辆车，避免一辆车走散后另一辆完全没有。',items:[
        {id:'shop-car-charge',name:'多口车充与备用线',quantity:'车充2个＋备用线4条',priority:'必备',note:'确认两种接口和两车电源口可用。'},
        {id:'shop-first-aid',name:'基础外伤包',quantity:'2套，每车1套',priority:'必备',note:'消毒用品、创可贴、无菌纱布、弹力绷带和一次性手套；处方药不共享。'},
        {id:'shop-oximeter',name:'指夹血氧仪',quantity:'可选2台，每车1台',priority:'可选',note:'静坐、手指回暖后连测2–3次；冷手、运动和指甲油会干扰。只看趋势、不设团队统一阈值；明显或加重的头痛、呕吐、步态/意识异常或静息气短，立即停止上升并求助。'},
        {id:'shop-thermometer',name:'体温计与保温毯',quantity:'体温计2支＋保温毯2条',priority:'建议',note:'每车各1；雨冷、等待救援和有人不适时备用。'},
        {id:'shop-offline-card',name:'离线地图与救援信息卡',quantity:'每车1份纸质/离线副本',priority:'必备',note:'写清租车救援、保险、同行联系人和沿途医院。'}
      ]},
      {title:'按需确认｜默认不统一采购',note:'这些物品具有明显个人差异；完成勾选代表团队已经作出决定，不一定代表已经购买。',items:[
        {id:'shop-oxygen-plan',name:'便携氧气罐方案',quantity:'不作为团队应急供氧装备，也不设固定采购量',priority:'先确认',note:'个人坚持购买时，只能下高铁后少量决定；小罐仅短暂缓解，不能替代停止上升、下降或就医。远离高温、火源和车内暴晒，返程前向商家或正规服务点询问处置，禁止带进车站。'},
        {id:'shop-oxygen-sites',name:'沿途补氧 / 充氧点',quantity:'每车保存1份定位，不预付',priority:'信息',note:'优先找景区、核心酒店或交通枢纽的正规服务点；临行确认营业与设备状态，绝不因已经付费而拖延下降海拔或就医。'},
        {id:'shop-eye-drops',name:'人工泪液',quantity:'眼干者个人自备，不共享',priority:'个人',note:'按本人既往使用经验或药师建议选择并按说明使用；隐形眼镜使用者另带框架眼镜，眼痛、畏光或视力变化及时就医。'},
        {id:'shop-bedding',name:'一次性床单被罩',quantity:'团队不统一购买',priority:'可不买',note:'8晚体积和垃圾量都很大；卫生敏感者等酒店确定后个人带轻量睡袋内胆。'},
        {id:'shop-personal-meds',name:'个人常备药 / 处方药',quantity:'各自按医生或既往明确方案准备',priority:'个人',note:'不把红景天、“高原安”、感冒药、葡萄糖或可乐列为统一高反预防方案。'}
      ]}
    ],
    checklistAdditions:[{title:'小环线专属',items:[
      {id:'small-rental',text:'保存兰州两车订单：7月18日13:00取车、7月26日18:00硬截止；补录真实门店地址、电话、保险、增驾和油电标准'},
      {id:'small-pickup',text:'提前联系门店确认12:39到兰州西、13:00取车的21分钟衔接、接驳方式和迟到宽限'},
      {id:'small-road',text:'7月26日06:30同时查看高德与甘肃高速实时路况；G30预计超过5小时就立即离开武威，并拨12328确认异常路段'},
      {id:'small-weather-pack',text:'打开“天气”页按最低体感、降水和阵风分装衣物：每人保暖层与防风外壳必须随身，不压在后备箱最底层'},
      {id:'small-oxygen-rail',text:'若在兰州/西宁购买压缩氧气，7月26日还车前妥善处理，禁止带上返程高铁'},
      {id:'small-qinghai-transit',text:'二郎剑小交通不统一预购；所谓¥120产品先核对官方线路和价格，只有体力需要者现场单独决定'},
      {id:'small-chaka',text:'茶卡天气好时小火车只买单程，参考¥50/人；阴雨大风不坐，不用已付费用倒逼全队进景区'},
      {id:'small-danxia',text:'七彩丹霞景交按¥38/人准备，保存北门导航与当日日落时间；重点2、4号观景台但服从当天线路'},
      {id:'small-pingshanhu',text:'7月24日06:40离开张掖，平山湖只走轻量线路；12:30目标离园、14:00绝对红线，每车保留一名体力完整的返程司机'},
      {id:'small-wuwei-hotel',text:'尽快订7月24、25日武威同一家酒店：4间双床房、两车停车、可取消，并把准确地点发来替换地图占位'},
      {id:'small-toudaocao',text:'7月24日晚致电头道槽确认25日营业、停车、首场/末场和各项目价格；租赁车辆不驶入沙地'},
      {id:'small-desert-pack',text:'头道槽每人准备1.5–2升水、电解质、防晒、墨镜、口罩/面罩和包脚鞋；强风扬沙或高温就取消项目'},
      {id:'small-rail',text:'确认去程7月18日09:31–12:39，以及返程7月26日20:00兰州西—西安北的8张同班车票'},
      {id:'small-return',text:'7月26日07:00离开武威，14:30到门店、15:30–16:00完成两车还车，17:00前到兰州西站；18:00只作为硬截止'}
    ]}],
    reservations:[
      {status:'已预订',title:'两辆混动车 · 兰州取还',copy:'7月18日13:00取车，7月26日18:00硬截止；基础租金按¥250/车/天。待补真实门店地址、订单总价、保险、增驾和油电规则。',url:'https://www.zuche.com/'},
      {status:'已确定',title:'7月18日西安北 → 兰州西',copy:'09:31发车、12:39抵达；提前联系门店确认13:00取车的紧凑衔接。',url:'https://www.12306.cn/index/'},
      {status:'已确定 · 核对出票',title:'7月26日20:00兰州西 → 西安北',copy:'确认8张同班车票、车次编号与座位；计划17:00前进入兰州西站。',url:'https://www.12306.cn/index/'},
      {status:'现场决定',title:'青海湖二郎剑观光车',copy:'默认不买笔记所称¥120产品；仅体力需要者核对官方产品、线路和价格后单独购买。'},
      {status:'天气联动',title:'茶卡盐湖',copy:'晴天小火车只买单程，参考¥50/人、8人¥400；阴雨大风不坐，票价与运营当天复核。',url:'https://www.chakasl.com/'},
      {status:'提前确认',title:'张掖七彩丹霞',copy:'导航北门；景交参考¥38/人、8人¥304，重点2、4号观景台但服从当天线路。日落只在天气和体力允许时保留。'},
      {status:'7月24日早',title:'平山湖大峡谷',copy:'确认开放、基础/轻量线路、景交与停车；上午约3小时，12:30目标离园，绝不晚于14:00。',url:'https://www.amap.com/place/B0FFFDRSFW'},
      {status:'立即订房',title:'武威7月24、25日连住两晚',copy:'按4间双床房、两车停车、可取消和26日早退房筛选。酒店确定后把名称/地址发来，统一替换D7–D9地图占位。'},
      {status:'7月24日晚电话确认',title:'头道槽大漠旅游景区',copy:'公开页面对营业状态表述不一；确认25日开放、停车、首末场、项目价格和安全装备后再出发。',url:'https://hk.trip.com/travel-guide/attraction/wuwei/toudaocao-desert-tourist-area-142973967/'},
      {status:'7月26日06:30',title:'武威—兰州G30路况',copy:'同时看高德、甘肃高速实时路况与施工；异常时拨12328，并只做提前出发调整。',url:'https://www.gsgaosu.cn/hdapp/bas/col.php?sn=lkxx'}
    ],
    budget:budget([
      {name:'基础租车',amount:'¥4,500',basis:'9个计费日 × 2辆 × ¥250/车/天；若订单按小时或套餐计价，以已订订单为准'},
      {name:'油费/能源',amount:'¥1,700–2,800',basis:'两辆混动、全程约2,000–2,300公里；含张掖—平山湖—武威—兰州现场改线'},
      {name:'高速/路桥',amount:'¥1,000–1,700',basis:'两车合计；含青海、张掖及武威—兰州G30实际收费与必要绕行'},
      {name:'住宿',amount:'¥11,200–19,200',basis:'8晚 × 4间双床房 × ¥350–600；7月24、25日武威同一酒店连住两晚'},
      {name:'餐饮',amount:'¥9,360–15,840',basis:'8人 × 9天 × ¥130–220/人/天，含路餐与饮水'},
      {name:'门票/景交',amount:'¥5,500–9,500',basis:'8人合计；含既有景点、平山湖门票/景交及头道槽可选项目；头道槽价格未确认，不按固定套餐预收'},
      {name:'往返高铁+接驳',amount:'¥3,600–5,000',basis:'8人西安北—兰州西往返与取还车后市内接驳，以12306订单为准'},
      {name:'停车/物资/机动',amount:'¥3,200–5,500',basis:'两车停车、高温防晒、防沙、电解质、路餐、应急与临时调整'},
      {name:'保险/增驾/订单附加',amount:'待订单报价',basis:'两车逐单确认；不计入下方基础合计'}
    ],'¥40,000–64,000 + 订单附加','约¥5,000–8,000/人 + 订单附加分摊','7/18–7/26 · 8人 · 2辆混动 · 兰州取还 · 20:00返程高铁','8人/2车合计'),
    sourceIds:['xhsSmall','xhsNav','xhsAvoid','xhsReserve','xhsToilet','xhsAltitude','xhsScenicTransit','xhsPackingReal','xhsPackingLight','xhsPackingCar','xhsPackingChecklist','xhsPackingRecent','xhsPackingFull','openMeteo','cdcAltitude','qinghaiOxygen2026','railOxygen','qinghaiLakeOfficial','qinghaiLakeTransport2026','chakaOfficial','chakaTransportOfficial','danxiaTransportOfficial','gangchaOfficial','pingshanhuOfficial','toudaocaoWuwei','wuweiFood','gansuRoadworks','gansuRoadLive','g30Service','railLanzhou','rail12306','rentalOfficial','qinghaiService','qinghaiWestService','qinghaiRoad']
  };

  window.TRIP_SHARED = Object.freeze({
    researchDate:LATEST_RESEARCH_DATE,
    itineraryUpdatedAt:ITINERARY_UPDATED_AT,
    meals:MEALS,
    scenicNotes:SCENIC_NOTES,
    checklist:CHECKLIST,
    sources:SOURCES,
    commonSourceIds:['amapDriving']
  });
  window.TRIP_PLANS = Object.freeze([smallPlan,grandPlan]);
}());
