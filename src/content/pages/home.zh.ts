// Home page in Simplified Chinese: same structure as home.ts. NEW translation awaiting native-speaker
// review (see CHANGES.md). Camp names follow the client's own Chinese summer-camp page.
import { BOOKING_URL, site } from '../../data/site';
import { home, type HomeContent } from './home';

export const homeZh: HomeContent = {
  meta: {
    title: '新加坡儿童假期营（4–14岁）| The Mindful Camp',
    description:
      '屡获殊荣的新加坡儿童假期营，适合4–14岁孩子，地点在瑞士俱乐部和德威国际学校。5天营期 $750 起，含午餐。立即报名。',
  },
  hero: {
    ...home.hero,
    imageAlt: '穿着 Mindful Camp T恤的孩子们在新加坡假期营玩水上游戏',
    title: '新加坡最值得信赖、最受喜爱的儿童假期营！',
    text: '为**4至14岁**孩子开设的**假期营、夏令营和春假营**！',
    primary: { label: '立即报名', href: BOOKING_URL },
    secondary: { label: '查看我们的营地', href: '#camps' },
  },
  answer: {
    text: `${site.name} 在新加坡瑞士俱乐部和德威国际学校（新加坡）为4–14岁孩子举办5天假期营，费用750新元起。营地在学校假期期间开放，周一至周五上午9:00至下午4:30，每天含午餐和两次点心。`,
    facts: [
      { label: '年龄', value: '4至14岁' },
      { label: '时间', value: '周一至周五，上午9:00 – 下午4:30' },
      { label: '师生比例', value: '1:6（4–6岁），1:8（7–14岁）' },
      { label: '费用', value: '5天 $750 起' },
      { label: '地点', value: '瑞士俱乐部和德威国际学校（新加坡）' },
      { label: '包含', value: '每日午餐、上午和下午点心' },
      { label: '交通', value: '可选 MaxiCab 接驳和上门接送' },
    ],
  },
  summer: {
    ...home.summer,
    title: '夏令营（6月 - 8月）',
    imageAlt: 'Mindful Camp 营员手绘拼贴画：举旗徒步、做科学实验、烹饪和手工',
    groups: [
      {
        heading: '主题营',
        items: [
          { name: '河流营（4 - 6岁）', detail: ['Earthopia（苏斯博士）| Astro Adventure 太空探险', 'Amazing Rainforest 神奇雨林 | Wonder Lab 奇妙实验室'] },
          { name: '高山营 & 猎鹰营（7 - 14岁）', detail: ['Into The Wild 走进自然 | Connections 连接'] },
        ],
      },
      {
        heading: '社交情绪学习',
        items: [{ name: 'The Resilient Child 成长营（7 - 14岁）', detail: ['自我管理', '自我觉察'] }],
      },
      {
        heading: '5天1夜营',
        items: [
          { name: '女孩营（8 - 12岁）', detail: [] },
          { name: 'ASCENT（8 - 14岁）', detail: [] },
        ],
      },
    ],
    primary: { label: '立即报名', href: BOOKING_URL },
    secondary: { label: '了解更多', href: '/holiday-camps-singapore' },
  },
  awards: [
    { src: 'homepage/homepage_4.png', alt: 'Sassy Mama 2024 读者奖得主' },
    { src: 'homepage/homepage_5.png', alt: '2024 读者选择奖入围：最佳儿童假期营' },
    { src: 'homepage/homepage_6.png', alt: '美国营地协会（ACA）会员' },
    { src: 'homepage/homepage_7.jpg', alt: 'Childsafeguarding.com 认可机构' },
  ],
  locations: {
    title: '我们的营地地点',
    cards: [
      { ...home.locations.cards[0], title: '瑞士俱乐部营地', imageAlt: '新加坡瑞士俱乐部被绿树环绕的开放式活动室', button: '瑞士俱乐部营地' },
      { ...home.locations.cards[1], title: '德威国际学校（新加坡）营地', imageAlt: '新加坡德威国际学校的校园建筑和运动场', button: '德威国际营地' },
    ],
  },
  multiActivity: {
    ...home.multiActivity,
    title: '我们的综合活动营',
    subtitle: '新加坡最有趣、最吸引孩子的假期营！',
  },
  sports: {
    ...home.sports,
    title: '我们的多项运动营',
    subtitle: '新加坡最有趣、最吸引孩子的假期营！',
  },
  compare: {
    title: '哪个营地适合我的孩子？',
    intro: '按年龄、重点、费用和地点比较我们的营地。每个营地为期5天，周一至周五。',
  },
  whyUs: {
    title: '为什么选择我们？',
    features: [
      {
        ...home.whyUs.features[0],
        title: '丰富多样的活动！',
        imageAlt: '穿着服装的营员在德威国际学校的草地上与恐龙吉祥物合影',
        body: [
          '我们为4至14岁的孩子提供多种假期营主题，专为学校假期精心设计。The Mindful Camp 的核心是我们的招牌5天课程，全面支持孩子在心灵、思维和身体方面的发展。',
        ],
      },
      {
        ...home.whyUs.features[1],
        title: '低师生比例！',
        imageAlt: '一小组营员与 The Mindful Camp 的辅导员一起活动',
        body: ['为了促进营地中的友谊、情感联系和社交学习，我们根据不同年龄段量身设计课程。'],
        list: { heading: '师生比例', items: ['4至6岁，1:6', '7至14岁，1:8'] },
      },
      {
        ...home.whyUs.features[2],
        title: '快乐的领队，快乐的营员！',
        imageAlt: 'The Mindful Camp 面带笑容的领队和营员们',
        body: [
          'The Mindful Camp 团队以真心关爱营员而深受喜爱。我们的员工完全根据他们与孩子有效沟通、坚守营地价值观的能力来选拔和留任。',
        ],
      },
    ],
  },
  testimonials: {
    ...home.testimonials,
    title: '深受家长信赖',
    intro: '不只是我们这么说——来看看家长们怎么评价孩子们难忘的假期，以及他们为什么年复一年地为孩子报名！',
    reviewsLink: { label: '阅读更多 Google 评价', href: site.googleReviewsUrl },
    items: [
      {
        ...home.testimonials.items[0],
        body: '一切都很省心，安排得井井有条。我10岁的儿子很喜欢这里的活动、餐食、学习内容，以及和新朋友、教练们的互动。他已经在期待下一次假期营了！',
      },
      {
        ...home.testimonials.items[1],
        body: '我儿子在 The Mindful Camp 度过了美好的时光。营地环境优美舒适。虽然这是他第一次参加海外营地，但 Dini、Kai、Aidil 和 Nas 老师给了很多帮助，让他很快融入并享受了5天的营地生活。我一定会把 The Mindful Camp 推荐给我在上海的朋友们。',
      },
      {
        ...home.testimonials.items[2],
        body: '今年7月，我7岁的儿子第一次从日本来参加河流营。他一开始有点紧张，但工作人员非常亲切，让他很快放松下来。从最近的车站到我们住处有接驳巴士服务，非常方便。巴士的实时位置也会通过聊天群即时分享给我们。我儿子特别喜欢跳舞，和来自其他国家的小朋友交朋友玩得非常开心，他一定还会再来！我们一定会再来！',
      },
      {
        ...home.testimonials.items[3],
        body: '我儿子非常喜欢这个营地，一再跟我说“这是我参加过最好的营地”。提供的餐食也很适合像我儿子这样挑食的孩子。他说：“他们好像就是懂我！”我有任何问题或疑虑，都能很快得到回复。总之，妈妈开心，儿子也开心！',
      },
    ],
  },
  enrolment: {
    ...home.enrolment,
    title: '报名日期',
    posterAlt: '营期日期颜色说明：河流营、高山营、猎鹰营、英语营、德威游泳营、女孩营、成长营、奥林匹克营、ASCENT 过夜营、瑞士俱乐部足球营',
    button: { label: '立即预订', href: BOOKING_URL },
  },
  ui: {
    learnMoreSr: '我们的假期营',
    awardsLabel: '奖项与认证',
    exploreSports: '探索我们的多项运动营',
    compareCaption: '按年龄、重点、费用和地点比较营地',
    compareNote: { before: '费用、交通和午餐详情请见', parentInfo: '家长须知', middle: '。不确定哪个营地适合？', contact: '联系我们', after: '。' },
    seeDates: '查看所有假期营日期',
    reviewsNote: '以上评价原文为英文，由我们翻译成中文。',
  },
};
