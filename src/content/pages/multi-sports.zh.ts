// Sports Camp page in Simplified Chinese: same structure as multi-sports.ts.
// NEW translation awaiting native-speaker review (see CHANGES.md).
// Camp names follow camps.zh.ts and the client's own Chinese summer-camp page (奥林匹克营).
import { BOOKING_URL, pages } from '../../data/site';
import { M, FOOTBALL_URL, type MultiSportsContent } from './multi-sports';

const afternoonBody = '手工、生活技能、户外考察等精彩活动贯穿全天，还有美味的午餐和点心为孩子们补充能量！';

export const multiSportsZh: MultiSportsContent = {
  meta: {
    title: '新加坡运动假期营：足球、游泳、网球 | The Mindful Camp',
    description:
      '适合4–14岁孩子的运动假期营：足球探险营、奥林匹克营（游泳 + 网球）和游泳营，上午专业运动训练，下午 Mindful Camp 营地活动。$880 起。',
  },
  crumbs: [
    { name: '首页', path: '/' },
    { name: '假期营', path: pages.holidayCamps },
    { name: '运动营', path: pages.multiSports },
  ],
  ogImageAlt: '一个男孩在带球，一个女孩拿着网球拍',
  hero: {
    imageAlt: '一个男孩在带足球，旁边的女孩正在击打网球',
    title: '运动营',
    lead: ['运动与生活技能完美结合，尽在一个营地！'],
    primary: { label: '立即报名', href: FOOTBALL_URL },
  },
  answer: {
    text: 'The Mindful Camp 的运动营把上午的专业教练运动训练与下午的 Mindful Camp 探险和生活技能活动结合在一起，周一至周五，到下午4:30结束。可选择与 Foundation Football Club 合作的足球探险营（4–12岁，$880）、奥林匹克营游泳 + 网球（6–12岁，$960）或游泳营（7–14岁，$880）。',
    facts: [
      { label: '足球探险营', value: '4至12岁 · $880（5天）· 瑞士俱乐部' },
      { label: '奥林匹克营', value: '6至12岁 · $960（5天）· 游泳 + 网球' },
      { label: '游泳营', value: '7至14岁 · $880（5天）' },
      { label: '上午', value: '专业教练指导的运动训练（8:30或9:00至12:00）' },
      { label: '下午', value: 'The Mindful Camp 营地活动，12:00至下午4:30，含午餐和点心' },
    ],
  },
  why: {
    title: '为什么选择运动营？',
    body: [
      '我们与经验丰富的教练和各项运动的专家合作，为孩子们带来一系列精彩的运动探险营。',
      '我们热爱运动——运动让孩子们动起来，同时培养自信、团队合作和抗逆力。我们把合作伙伴的专业运动经验与 The Mindful Camp 在生活技能和户外探险方面的优势结合起来，让孩子们两全其美。',
    ],
    button: '在此报名',
    videoLabel: '视频：营员们在足球场上排队准备接力赛',
    play: '播放视频',
    pause: '暂停视频',
  },
  programmes: [
    {
      id: 'football',
      title: '全新 足球探险营',
      kicker: '给每位营员的全新体验！',
      tone: 'white',
      halves: [
        { time: '上午：9:00至12:00', title: '足球', image: 'holiday-camps-singapore/oct-dec-camps_12.webp', imageAlt: '孩子们与 Foundation Football 教练一起踢足球比赛', body: ['我们与新加坡最优秀的4–12岁儿童足球俱乐部之一 Foundation Football Club 合作，提供系统的足球训练、技术练习和比赛。'], logo: `${M}multi-sports_3.png` },
        { time: '下午：12:00至4:30', title: 'The Mindful Camp', image: `${M}multi-sports_4.jpg`, imageAlt: '营员们在户外水上游戏中欢呼', body: ['延续 The Mindful Camp 招牌的户外探险与生活技能教学方式。每个下午都是一次全新的冒险——导航、探索、建造和连接。'] },
      ],
      price: '$880（5天）',
      ages: '4至12岁',
      buttons: [
        { label: '营地介绍样本（PDF，英文）', href: '/files/football-adventure-camp-sample-pack.pdf', variant: 'outline' },
        { label: '在此报名', href: FOOTBALL_URL },
      ],
    },
    {
      id: 'olympia',
      title: '奥林匹克营 Camp Olympia',
      tone: 'sand',
      halves: [
        { time: '上午：8:30至12:00', title: '游泳 + 网球', image: `${M}multi-sports_5.jpg`, imageAlt: '戴着泳镜的小泳手在泳池里跟教练练习', body: ['孩子们将参加有趣的训练，提升步法，享受刺激的友谊赛，每天都带着笑容回家。'], note: '*营员必须能在无辅助的情况下游10米才能参加' },
        { time: '下午：12:00至4:30', title: 'The Mindful Camp', image: `${M}multi-sports_7.png`, imageAlt: '营员们在球场上玩拔河团队游戏', body: [afternoonBody] },
      ],
      price: '$960（5天）',
      ages: '6至12岁',
      buttons: [{ label: '在此报名', href: BOOKING_URL }],
    },
    {
      id: 'swim',
      title: '游泳营 Swim Camp x The Mindful Camp',
      tone: 'white',
      halves: [
        { time: '上午：9:00至12:00', title: '游泳', image: `${M}multi-sports_8.jpg`, imageAlt: '泳手们在户外泳池的泳道里训练', body: ['适合谁参加？'], list: ['希望提升游泳技术的7–14岁泳手。', '希望在学校假期保持体能、精进技术的泳手。'] },
        { time: '下午：12:00至4:30', title: 'The Mindful Camp', image: `${M}multi-sports_9.jpg`, imageAlt: '营员们一起爬树', body: [afternoonBody] },
      ],
      price: '$880（5天）',
      ages: '7至14岁',
      buttons: [{ label: '在此报名', href: BOOKING_URL }],
    },
  ],
  footballLogoAlt: 'Foundation Football Club 标志',
  tracks: {
    title: '两个不同年龄组',
    junior: {
      title: '少儿营（4–6岁）',
      text: '节奏更轻松，以探索和游戏为主：水上游戏和团队挑战、游泳、户外出游、烹饪和烘焙，最后以感恩交流为一周画上句号——同时安排安静的“暂停与充电”时间，周五还有嘉年华压轴活动。',
      button: '在此预订',
      ariaLabel: '在此预订：少儿营',
    },
    senior: {
      title: '大童营（7–12岁）',
      text: '为期一周的旅程，每天一个主题，共五个主题：',
      themes: [
        ['探索', '远足和户外发现任务'],
        ['导航', '看地图和预算挑战'],
        ['解谜', '策略和益智游戏'],
        ['建造', '团队发明和纸板工程'],
        ['奉献', '回馈社区、帮助他人'],
      ],
      button: '在此预订',
      ariaLabel: '在此预订：大童营',
    },
  },
  join: {
    title: '为什么参加',
    titleLine2: '多项运动营？',
    items: [
      '专业教练助力成长',
      '用有趣又活跃的运动开启每一天！',
      '非常适合既想运动又想玩耍的孩子！',
      '精进某项运动的技能！',
      '下午培养社交情绪能力',
      '通过团队合作建立自信和尊重',
    ],
    imageAlt: '心、脑、身',
  },
};
