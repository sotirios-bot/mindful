// Camps at Dulwich College (Singapore) in Simplified Chinese: same structure as dulwich.ts.
// NEW translation awaiting native-speaker review (see CHANGES.md).
// Terminology follows the client's own Chinese summer-camp page and data/camps.zh.ts (河流营, 高山营, 猎鹰营 …).
// The English page's extra Chinese lines (camp `zh`, hero subtitle, "课程亮点") are dropped here: the whole page is Chinese.
import { BOOKING_URL, locations } from '../../data/site';
import { scheduleZh } from '../shared';
import { dulwich, type DulwichContent } from './dulwich';

const loc = locations.dulwich;
const [river, mountain, falcon, drama, football, swim] = dulwich.camps.items;
const [tRiver, tMountain, tDrama] = dulwich.themes.items;
const noZh = { zh: undefined };

export const dulwichZh: DulwichContent = {
  meta: {
    title: '德威国际学校（新加坡）假期营（4–14岁）| The Mindful Camp',
    description:
      '武吉巴督德威国际学校（新加坡）假期营，适合4–14岁孩子：河流营、高山营、猎鹰营、戏剧英语营、足球营和游泳营。$750 起。',
  },
  crumbs: { home: '首页', page: '德威国际学校' },
  ogImageAlt: '营员们在德威国际学校的嘉年华游戏摊位前',
  hero: {
    ...dulwich.hero,
    imageAlt: '嘉年华日，穿着服装的营员在德威国际学校经营幸运保龄球摊位',
    title: '德威国际学校（新加坡）',
    titleLine2: '假期营',
    lead: ['4至14岁孩子的最佳假期营'],
    primary: { label: '立即报名', href: BOOKING_URL },
    secondary: { label: '查看我们的营地', href: '#camps' },
    zhLine: null,
  },
  answer: {
    text: 'The Mindful Camp 在德威国际学校（新加坡）（71 Bukit Batok West Avenue 8, Singapore 658966）为4–14岁的孩子举办为期5天的假期营。营期为周一至周五，上午9:00至下午4:30，全天课程每周 $750 起；河流营可选半天课程，并提供接送服务。',
    facts: [
      { label: '地址', value: `${loc.street}, Singapore ${loc.postalCode}` },
      { label: '上课日', value: '周一至周五' },
      { label: '时间', value: '上午9:00至下午4:30' },
      { label: '费用', value: '$750 起（全天）' },
      { label: '营地', value: '河流营、高山营、猎鹰营、戏剧英语营、足球营、游泳营' },
      { label: '交通', value: '提供接送服务' },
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
    transport: { before: '*提供接送服务。', link: '查看交通详情' },
    lead: '这不仅仅是一个假期营，更是一段独特的体验：孩子将在这里学习重要的生活技能，同时创造难忘的回忆！',
    maps: '在 Google 地图中打开',
    funFactAlt: '趣味小知识：2024年我们已服务超过1000名快乐营员！',
  },
  camps: {
    title: '我们的营地课程',
    intro: '新加坡最有趣、最有参与感的假期营！',
    items: [
      {
        ...river,
        ...noZh,
        title: '河流营',
        ages: '4–6岁',
        imageAlt: '德威国际学校的小营员在玩袋鼠跳比赛',
        body: ['河流营是一个温和并充满魔力的营地，是孩子营地生活的第一步。每周围绕一个新主题展开，例如“太空”或“环游世界”，让小营员通过动手游戏、故事、艺术和律动来学习。在贴心的引导员和规律的日常安排下，孩子们安心地探索、表达自己、结交新朋友，度过充满欢笑与惊喜的一周。'],
        after: ['5天：$750', '*可选半天课程'],
      },
      {
        ...mountain,
        ...noZh,
        title: '高山营',
        ages: '7–9岁',
        imageAlt: '营员们坐在一棵大树的树枝上',
        body: ['在高山营，孩子的好奇心得以成长，自信心逐渐建立。课程专为这个“过渡阶段”的孩子设计，在保留游戏与想象力的同时，加入更具结构性的挑战。营员参与与自身能力和兴趣相匹配的活动，学习合作、解决问题，并建立更深的同伴关系，在过程中发现自己的潜能。', '我们最受欢迎的营地！'],
        after: ['5天：$750 起'],
      },
      {
        ...falcon,
        ...noZh,
        title: '猎鹰营',
        ages: '10–14岁',
        imageAlt: '猎鹰营营员合作完成团队挑战',
        body: ['猎鹰营专为准备好迎接更多责任与挑战的大孩子和少年设计。营员参与培养领导力、主动性与协作能力的活动，学习应对团队中的人际互动，建立真诚的友谊。随着自主选择和独立性的增加，营员会变得更加自信、更了解自己，也更有责任感，这些能力将在营地之外长久地帮助他们。'],
        after: ['5天：$750 起'],
      },
      {
        ...drama,
        ...noZh,
        title: '戏剧英语营 English Thru Drama',
        ages: '7–12岁 · 适合非英语母语的孩子',
        imageAlt: '穿着戏服的营员在戏剧汇演中表演',
        body: ['这是一个充满活力的沉浸式课程，借助戏剧的力量让语言学习变得生动起来。通过角色扮演和即兴表演等有趣的方式，营员主动提升英语的流利度、词汇量和语法。在轻松愉快、没有压力的环境中，孩子们更有自信地表达自己、当众说话。营员们还会一起准备最后的汇演，培养团队合作精神，在舞台上尽情展现所学。'],
        after: ['5天：$780'],
      },
      {
        ...football,
        ...noZh,
        title: '足球营',
        ages: '7–14岁',
        imageAlt: '男孩们在德威国际学校的球场上踢足球比赛',
        body: ['足球营是一个帮助球员提升球技的趣味课程。营地由经验丰富的教练带领，通过每天的训练和比赛，重点掌握控球、传球和防守站位等基本技术。这个既有挑战又充满鼓励的环境，非常适合热爱足球的小球员。'],
        after: ['半天（5天）：$500', '全天（Football x TMC）：$880'],
      },
      {
        ...swim,
        ...noZh,
        title: '游泳营',
        ages: '8–14岁',
        imageAlt: '小泳手在游泳营训练中扶着池边',
        body: ['游泳营专为8–14岁的小泳手设计，理念是全面教授四种竞技泳姿的技能、心态与发展。每天安排两次下水训练，有系统地提升泳姿技术、心理素质和比赛策略。'],
        status: '即将推出',
        bookLabel: '立即报名',
        packs: [{ label: '了解更多运动营', href: swim.packs![0].href }],
      },
    ],
    seeAll: { before: '各营地的日期和费用，请查看我们的', link: '假期营', after: '页面。' },
  },
  themes: {
    title: '营地主题',
    items: [
      {
        ...tRiver,
        label: '河流营（4至6岁）',
        title: '主题教学课程',
        text: '在有趣的动手学习中激发好奇心和创造力。每周探索一个全新主题，例如宇宙、大洲或动物，把知识探索融入精彩的营地活动中，让孩子的思维保持活跃、投入，并且乐在其中。',
        images: [{ src: tRiver.images[0].src, alt: '营员和引导员一起叠杯子' }],
        link: { label: '营地简介', href: tRiver.link.href },
      },
      {
        ...tMountain,
        label: '高山营 / 猎鹰营（7至14岁）',
        title: '连接或生活技巧',
        text: '帮助孩子在真实世界中茁壮成长。通过团队合作、户外冒险、每日职责，以及经营迷你小生意等创意项目，营员们增强自信、学会独立，并掌握实用的生活技能。',
        images: [{ src: tMountain.images[0].src, alt: '营员在攀爬单杠' }],
        link: { label: '营地简介', href: tMountain.link.href },
      },
      {
        ...tDrama,
        label: '戏剧英语营（7至12岁）',
        title: '英语也可以很有趣！',
        text: '我们的课程通过烹饪、校外教学、游戏和创意玩耍等有趣的动手活动，帮助孩子建立自信、提升语言能力。营员们在为家长准备最后一场戏剧汇演的过程中，锻炼口语和听力！',
        images: [{ src: tDrama.images[0].src, alt: '营员们拿着彩球、穿着戏服排练表演' }],
        link: { label: '营地简介（PDF，英文）', href: tDrama.link.href },
      },
    ],
  },
  highlights: { title: '最好的朋友，最棒的营地，', line2: '最美好的回忆。', eyebrow: '课程亮点', eyebrowZh: null },
  // The Chinese sample week already reads "主题活动", so the Dulwich variant needs no change here.
  schedule: { title: '课程表示例', caption: '德威国际学校一周营地安排示例', table: scheduleZh },
  gallery: { heading: '德威国际学校营地精彩瞬间', title: '德威国际学校营地照片' },
};
