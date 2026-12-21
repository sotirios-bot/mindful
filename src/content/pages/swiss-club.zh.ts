// Camps at Swiss Club in Simplified Chinese: same structure as swiss-club.ts.
// NEW translation awaiting native-speaker review (see CHANGES.md).
// Terminology follows the client's own Chinese summer-camp page and data/camps.zh.ts (河流营, 高山营, 猎鹰营 …).
import { BOOKING_URL, locations } from '../../data/site';
import { swissClub, type SwissClubContent } from './swiss-club';

const loc = locations['swiss-club'];
const [river, mountain, falcon, resilient, academy, sports, girls, sleepover] = swissClub.camps.items;

export const swissClubZh: SwissClubContent = {
  meta: {
    title: '瑞士俱乐部假期营（4–12岁）| The Mindful Camp',
    description:
      '武吉知马瑞士俱乐部假期营，适合4–12岁孩子：河流营、高山营、猎鹰营、成长营、Mindful 学术营、运动营和女孩营。$750 起。',
  },
  crumbs: { home: '首页', page: '瑞士俱乐部' },
  ogImageAlt: '营员们在瑞士俱乐部爬大树',
  hero: {
    ...swissClub.hero,
    imageAlt: '四名营员坐在瑞士俱乐部一棵大树的树枝上',
    title: '瑞士俱乐部',
    titleLine2: '假期营',
    lead: ['4至12岁孩子的最佳假期营'],
    primary: { label: '立即报名', href: BOOKING_URL },
    secondary: { label: '查看我们的营地', href: '#camps' },
  },
  answer: {
    text: 'The Mindful Camp 在瑞士俱乐部（36 Swiss Club Road, Singapore 288139）为4–12岁的孩子举办为期5天的假期营。营期为周一至周五，上午9:00至下午4:30，全天课程每周 $750 起；河流营可选半天课程，并可预订接送服务。',
    facts: [
      { label: '地址', value: `${loc.street}, Singapore ${loc.postalCode}` },
      { label: '上课日', value: '周一至周五' },
      { label: '时间', value: '上午9:00至下午4:30' },
      { label: '费用', value: '$750 起（全天）' },
      { label: '半天课程', value: '仅限河流营（4–6岁），请发邮件咨询' },
      { label: '交通', value: '可预订接送服务' },
    ],
  },
  welcome: {
    title: '欢迎来到一段难忘的营地体验！',
    details: [
      { term: '上课日', value: '周一至周五' },
      { term: '时间', value: '上午9:00至下午4:30' },
      { term: '费用', value: '$750 起（全天）' },
    ],
    halfDay: { before: '*可选半天课程（仅限河流营，请', link: '发邮件给我们！', after: '）' },
    transport: { before: '*可预订接送服务。', link: '查看交通详情' },
    lead: '这不仅仅是一个假期营，更是一段独特的体验：孩子将在这里学习重要的生活技能，同时创造难忘的回忆！',
    maps: '在 Google 地图中打开',
    funFactAlt: '趣味小知识：2024年我们已服务超过1000名快乐营员！',
  },
  camps: {
    title: '我们的假期营',
    intro: '新加坡最有趣、最有参与感的假期营！',
    items: [
      {
        ...river,
        title: '河流营',
        ages: '4–6岁',
        imageAlt: '小营员排队玩沙包投掷游戏',
        body: ['河流营是一个温和并充满魔力的营地，是孩子营地生活的第一步。每周围绕一个新主题展开，例如“太空”或“环游世界”，让小营员通过动手游戏、故事、艺术和律动来学习。在贴心的引导员和规律的日常安排下，孩子们安心地探索、表达自己、结交新朋友，度过充满欢笑与惊喜的一周。'],
      },
      {
        ...mountain,
        title: '高山营',
        ages: '7–9岁',
        imageAlt: '两个女孩在营地拥抱并比出剪刀手',
        body: ['在高山营，孩子的好奇心得以成长，自信心逐渐建立。课程专为这个“过渡阶段”的孩子设计，在保留游戏与想象力的同时，加入更具结构性的挑战。营员参与与自身能力和兴趣相匹配的活动，学习合作、解决问题，并建立更深的同伴关系，在过程中发现自己的潜能。', '我们最受欢迎的营地！'],
      },
      {
        ...falcon,
        title: '猎鹰营',
        ages: '10–14岁',
        imageAlt: '猎鹰营营员合作完成团队挑战',
        body: ['猎鹰营专为准备好迎接更多责任与挑战的大孩子和少年设计。营员参与培养领导力、主动性与协作能力的活动，学习应对团队中的人际互动，建立真诚的友谊。随着自主选择和独立性的增加，营员会变得更加自信、更了解自己，也更有责任感，这些能力将在营地之外长久地帮助他们。'],
      },
      {
        ...resilient,
        title: '成长营 Resilient Child Camp',
        ages: '7–12岁',
        imageAlt: '成长营营员在户外一起微笑',
        body: [
          '成长营 Resilient Child Camp 将社交情绪学习（SEL）融入营地的一天。每一季的上午专注于一项核心 SEL 能力，例如自我觉察、自我管理、社会觉察、人际关系技能或负责任的决策。',
          '下午进入营地模式，孩子们参加游戏、创意活动和团队挑战。这些体验自然地为孩子提供练习上午所学技能的机会，帮助他们在真实的社交情境中运用情绪觉察与调节能力。',
        ],
        packs: [{ label: '了解成长营', href: resilient.packs![0].href }],
      },
      {
        ...academy,
        title: 'Mindful 学术营',
        ages: '7–12岁',
        imageAlt: 'Mindful 学术营的营员专心上课',
        body: [
          'Mindful 学术营专为希望假期既能充实学习、又能尽情玩乐的家庭设计。我们与经验丰富的教师和行业专家合作，营员在每天的前半段学习数学或华文，建立信心并弥补学习上的不足。',
          '下午转为营地活动，让孩子们恢复精力、与人交流、尽情玩耍。这样的安排既支持学习，又不失营地环境带来的益处。',
        ],
      },
      {
        ...sports,
        title: '多元运动营',
        ages: '5–12岁',
        imageAlt: '两个男孩在瑞士俱乐部球场上带球',
        body: ['准备好迎接孩子一定会爱上的终极混合营地体验吧！上午是运动时间，可选择 Foundation 足球或奥林匹克营（游泳和网球）；下午安排丰富有趣、引人投入的正念活动，让孩子充实又开心。'],
        packs: [{ label: '了解更多运动营', href: sports.packs![0].href }],
      },
      {
        ...girls,
        title: '女孩营',
        ages: '8–12岁',
        imageAlt: '女孩营的营员一起开怀大笑',
        body: ['女孩营是一个充满支持与鼓励的空间，女孩们在这里学习适度冒险、建立真诚的关系，并不断增强自信。通过共同的活动和挑战，营员在支持下勇于尝试新事物、一起解决问题，并建立牢固的同伴关系。营地由经验丰富的引导员带领，他们给予引导和支持，营造安全的环境，让女孩们可以自在地做自己，因此深受营员喜爱。（周四过夜）'],
      },
      {
        ...sleepover,
        title: '高山过夜营',
        ages: '8–12岁',
        imageAlt: '过夜营的营员从帐篷里探出头来',
        body: ['过夜营让孩子在安全、有序的环境中体验独立。除了白天的营地活动，周四晚上的过夜体验还加入了共同用餐、睡前放松活动和团队分工等日常安排。这些经历帮助营员练习自我管理、适应能力和社交技能，并在日营之外的共同经历中加深友谊。'],
      },
    ],
    seeAll: { before: '各营地的日期和费用，请查看我们的', link: '假期营', after: '页面。' },
  },
  schedule: { title: '营地安排示例', caption: '瑞士俱乐部一周营地安排示例' },
  pillars: { title: '一个全年都能成长、', line2: '连接与玩耍的地方', eyebrow: '核心理念' },
  themes: { title: '我们的营地主题' },
  gallery: { heading: '瑞士俱乐部营地精彩瞬间', title: '瑞士俱乐部营地照片' },
};
