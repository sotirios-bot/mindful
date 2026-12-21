// Parents' Information page in Simplified Chinese: same structure as parent-info.ts.
// NEW translation awaiting native-speaker review (see CHANGES.md).
// Camp names follow camps.zh.ts (河流营, 高山营, 猎鹰营, 成长营 Resilient Child Camp).
import { BOOKING_URL, pages, site } from '../../data/site';
import { parentInfo, type ParentInfoContent } from './parent-info';

const galleryAltsZh = [
  '营员们和辅导员在彩色圆点上玩游戏',
  '营员们展示一起搭建的房屋模型',
  '两个戴泳镜的女孩在泳池里开怀大笑',
  '一群穿着营服的营员在草地上',
  '一位小营员在玩袋鼠跳比赛',
  '营员们和甜甜圈造型的吉祥物挥手',
  '营员们在活动室里竖起大拇指',
  '营员们在德威国际学校的草地上与蜘蛛侠吉祥物合影',
  '两个女孩在室内开心地笑',
  '营员们专心上课',
  '营员们在花园里玩水',
  '营员们一起烤松饼',
  '营员们在户外打水仗',
  '一位营员在玩扔球击罐游戏',
  '营员们拿着彩球排练表演',
  '戴着兔耳朵的营员们在派对上跳舞',
  '一大群营员在会所前欢呼',
  '营员们在豪华露营帐篷旁烧烤',
  '两个女孩在烹饪课上擀面团',
  '穿着服装的营员们，其中一位戴着彩虹假发',
  '营员们在户外烧烤桌旁',
  '两位营员坐在花园里的编织吊篮中',
  '嘉年华日的一大群营员',
  '一位营员坐在草地上的戏水池里',
  '全体营员的大合照',
];

export const parentInfoZh: ParentInfoContent = {
  meta: {
    title: '家长须知：营地费用、接送、午餐与常见问题 | TMC',
    description:
      '家长需要了解的一切：营地费用 $750 起、MaxiCab 定点接驳和上门接送、每日午餐和特殊饮食选择、报名帮助及常见问题。',
  },
  crumbs: [
    { name: '首页', path: '/' },
    { name: '家长须知', path: pages.parentInfo },
  ],
  ogImageAlt: '一位戴着宇航员头盔的营员坐在辅导员肩上',
  hero: {
    imageAlt: '一位戴着宇航员头盔的营员骑在辅导员的肩膀上',
    title: '家长须知',
    lead: ['我们对您的承诺——', '“热爱快乐，用心关怀。因为每一次连接，都在塑造童年。”'],
    primary: { label: '立即报名', href: BOOKING_URL },
    secondary: { label: '查看常见问题', href: '#faq' },
  },
  answer: {
    text: 'The Mindful Camp 的5天营期每周 $750 起（多项运动营 $880 起），时间为上午9:00至下午4:30。每天含午餐和两次点心，并提供素食、无麸质、无蛋无奶和无海鲜等选择。交通接送需另行向 MaxiCab Ride 预订：定点接驳每周 $60 起，上门接送每周 $250 起。',
    facts: [
      { label: '招牌营', value: '河流营、高山营、猎鹰营、成长营 Resilient Child Camp：$750 起' },
      { label: '多项运动营', value: '每周 $880 起' },
      { label: '时间', value: '周一至周五，上午9:00 – 下午4:30' },
      { label: '午餐', value: '每天含午餐和两次点心，可选特殊饮食' },
      { label: '交通', value: 'MaxiCab Ride：定点接驳 $60–$120/周，上门接送 $250–$350/周' },
      { label: '咨询', value: `WhatsApp ${site.phoneDisplay}` },
    ],
  },
  onThisPage: {
    label: '本页内容',
    links: [['#locations', '营地地点'], ['#rates', '费用'], ['#transport', '交通'], ['#lunch', '午餐'], ['#reviews', '家长评价'], ['#faq', '常见问题']],
  },
  locations: {
    title: '我们的营地地点',
    swiss: { title: '假期营 @ 瑞士俱乐部', imageAlt: '瑞士俱乐部被绿树环绕的开放式营地活动室', button: '查看营地' },
    dulwich: { title: '假期营 @ 德威国际（新加坡）', imageAlt: '营员们在德威国际学校（新加坡）校园', button: '查看营地' },
  },
  rates: {
    title: '费用',
    signature: {
      title: '5天招牌营',
      caption: '5天招牌营费用',
      rows: [['河流营', '/holiday-camps-singapore#camp-river'], ['高山营', '/holiday-camps-singapore#camp-mountain'], ['猎鹰营', '/holiday-camps-singapore#camp-falcon'], ['成长营 Resilient Child Camp', pages.resilientChildCamp]],
      price: '$750 起',
    },
    multi: {
      title: '多项运动营',
      before: '每周 $880 起。预订前请先通过 ',
      link: 'WhatsApp',
      after: ' 联系我们。',
    },
    button: '立即报名',
  },
  transport: {
    title: '交通接送',
    logoAlt: 'MaxiCab Ride 标志',
    partnerTitle: '交通服务合作伙伴',
    vanAlt: '营员们坐在 MaxiCab 面包车里',
    partnerText: '所有交通预订和付款均直接由 MaxiCab Ride 处理。如对时间安排或服务质量有任何疑问，请直接联系服务商，这些事务与 Mindful Camp 无关。',
    shuttle: {
      title: '班车定点接送',
      pointsTitle: '班车接送点',
      points: ['Sixth Avenue', 'Newton', 'Great World City', 'Harbourfront', '其他地点'],
      priceTitle: '价格',
      prices: ['$60 - $80/周', '$80/周', '$80/周', '$120/周'],
    },
    home: {
      title: '上门双程接送',
      price: '$250 - $350/周',
      before: '*预订前请联系 ',
      after: '',
    },
    button: 'MaxiCab 预订页面',
  },
  lunch: {
    imageAlt: '一位营员在午餐桌上端盘子',
    eyebrow: '午餐',
    title: '午餐和点心',
    lead: '营员每天都有一份营养午餐，每天还提供两次点心。此外，我们的餐饮供应商提供普通餐、素食、无麸质、无蛋无奶和无海鲜等选择。',
    dulwich: '德威国际学校（新加坡）营地的餐食由 VICTUS Catering 提供。',
    dietTitle: '特殊饮食需求',
    dietText: '如果您的孩子有其他特殊饮食需求或过敏，请告诉我们。',
    button: '了解更多：午餐菜单',
  },
  reviews: {
    title: '家长们怎么说',
    items: [
      { author: 'Riccardo Tan', body: '每天我们去接女儿时，她都有好多事情想和我们分享。最后一晚的豪华露营过夜体验让她特别难忘。\n最重要的是，我觉得她从营地回来后变得更加 Mindful（更有觉察力）了！' },
      { author: 'Itsuki Takahashi', body: '我的孩子参加过新加坡好几个有名的营地，她非常肯定地说这是最好的一个。她每天都玩得很开心。\n感谢工作人员 Hairul 和 Dinah，他们非常细心、亲切，把孩子们照顾得很好。下次我一定还会送孩子来。' },
      { author: 'Vanna Trinh', body: '这里有丰富多样、有趣又有教育意义的室内外活动，还有精彩的户外考察，营地老师们非常友善、专业。\n过去两年里，我们的儿子已经参加了4次，他一定还会再来。强烈推荐！' },
    ],
    note: '以上评价原文为英文，由我们翻译成中文。',
    more: '在 Google 上查看更多评价（英文）',
  },
  faq: {
    title: '常见问题',
    lead: '这里汇总了我们经常收到的问题。如果没有找到您想问的，欢迎给我们留言！',
    help: '我们随时为您提供帮助！',
    message: '给我们留言',
    whatsapp: '通过 WhatsApp 联系我们',
    moreTitle: '家长的更多问题',
  },
  gallery: {
    title: '营地照片',
    images: parentInfo.gallery.images.map((im, i) => ({ ...im, alt: galleryAltsZh[i] })),
  },
};
