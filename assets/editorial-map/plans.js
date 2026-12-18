// 仅演示字段结构，两个示意点不可用于导航。新行程请完整改写这两个对象。
window.TRIP_SHARED = {
  researchDate: '待核实', itineraryUpdatedAt: '待填写',
  meals: {}, scenicNotes: {},
  checklist: [{title:'出发前', items:[{id:'tickets', text:'确认去程和返程时间'}]}],
  sources: {traveler:{title:'行程约束', note:'以出行人提供的时间和预算为准，具体信息待补充。'}}
};

window.TRIP_PLANS = [{
  id: 'sample-walk',
  meta: {
    title:'示例 · 城市散步', shortTitle:'城市散步', status:'结构示例',
    days:1, summary:'这是一份演示，地点与时间仅用于预览。请让助手根据你的旅行需求生成新攻略。',
    party:'人数待定', intensity:'轻松', budget:'待估算', distance:'待核实', startEnd:'示意起点 → 示意终点'
  },
  overview: {
    title:'一天只逛一个片区', lede:'留出休息和返程余量。',
    sections:[{label:'取舍', title:'先安排必去的地点', copy:'根据天气和体力决定是否增加散步时间。'}]
  },
  days:[{
    id:'d1', label:'D1', title:'步行体验', subtitle:'日期待定',
    route:'示意起点 → 示意终点', routeMode:'local', drive:'步行时间待核实',
    routeStops:[
      {id:'d1-a', name:'示意起点', lat:31.23, lng:121.47, kind:'start', time:'上午', desc:'实际位置待确认', navigable:false},
      {id:'d1-b', name:'示意终点', lat:31.24, lng:121.48, kind:'end', time:'下午', desc:'预留返程时间', navigable:false}
    ],
    mealRefs:[], mealNote:'确定片区后核实附近营业的餐厅和饮食限制。',
    reminders:[{title:'出发前', copy:'核对天气，再决定穿衣和雨具。'}],
    alternatives:['下雨时缩短户外步行。']
  }],
  packingGuide:[{title:'随身物品', items:[{name:'饮用水', quantity:'按需', note:'根据天气和沿途补给点调整。'}]}],
  shoppingList:[{title:'出发前核对', items:[{id:'water', name:'饮用水', quantity:'按需', note:'已备齐可直接勾选。'}]}],
  reservations:[{status:'待核实', title:'预约要求', copy:'选定景点后通过官方渠道复核。'}],
  budget:{scope:'人均', rows:[{name:'交通', amount:'待估算', basis:'待确认出发地及交通方式'}],
          total:'待估算', totalNote:'未计入未确定的项目', note:'演示数据。'},
  sourceIds:['traveler']
}];
