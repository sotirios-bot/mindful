// Holiday Camps (Sept–Dec) in Simplified Chinese: same structure as holiday-camps.ts.
// NEW translation awaiting native-speaker review (see CHANGES.md).
// Camp names follow camps.zh.ts and the client's former Chinese page (河流营, 高山营, 猎鹰营, 瑞士俱乐部, 德威国际 …).
// Images, links, prices and booking URLs come from holiday-camps.ts.
import type { CampBlock } from '../shared';
import { holidayCamps as en, type HolidayCampsContent } from './holiday-camps';

const camp = (id: string, zh: Partial<CampBlock>): CampBlock => {
  const base = en.camps.find((c) => c.id === id) as CampBlock | undefined;
  if (!base) throw new Error(`Unknown camp block: ${id}`);
  return { ...base, ...zh };
};
const packs = (id: string, labels: string[]) => {
  const base = en.camps.find((c) => c.id === id) as CampBlock;
  return (base.packs ?? []).map((p, i) => ({ ...p, label: labels[i] ?? p.label }));
};

export const holidayCampsZh: HolidayCampsContent = {
  lastUpdated: en.lastUpdated,
  meta: {
    title: '新加坡12月儿童假期营（4–14岁）| The Mindful Camp',
    description:
      '9月、10月和12月学校假期，为4–14岁孩子开设的假期营，地点在瑞士俱乐部和德威国际学校（新加坡）。河流营、高山营、猎鹰营、ASCENT 等，$750 起。',
  },
  hero: {
    ...en.hero,
    imageAlt: '两个女孩在新加坡假期营玩投沙包游戏',
    title: '快乐的孩子，',
    titleLine2: '有意义的假期。',
    lead: ['9月 • 10月 • 12月', '探险、学习、友谊和回忆——尽在一次假期体验中。'],
    primary: { ...en.hero.primary, label: '立即报名' },
  },
  answer: {
    text: 'The Mindful Camp 在新加坡9月、10月和12月学校假期期间，为4–14岁孩子举办5天假期营。营地周一至周五上午9:00至下午4:30开放，地点在瑞士俱乐部和德威国际学校（新加坡），每周 $750 起，含午餐和点心。',
    facts: [
      { label: '时间', value: '9月、10月和12月学校假期' },
      { label: '年龄', value: '4–6岁 河流营 · 7–9岁 高山营 · 10–14岁 猎鹰营' },
      { label: '营地时间', value: '周一至周五，上午9:00 – 下午4:30' },
      { label: '费用', value: '5天 $750 起；半天营（4–6岁）$480' },
      { label: '师生比例', value: '1:6（4–6岁），1:8（7–14岁）' },
      { label: '地点', value: '瑞士俱乐部和德威国际学校（新加坡）' },
    ],
  },
  glance: {
    ...en.glance,
    title: '营地一览~',
    intro: '每周选择一个不同的营地，让孩子拥有难忘又全面的假期体验！',
    columns: ['年龄组', '@瑞士俱乐部', '@德威国际'],
    rows: [
      { age: '4至6岁', swiss: ['河流营', 'Football x TMC 足球营'], dulwich: ['河流营'] },
      { age: '7至9岁', swiss: ['高山营', '成长营 Resilient Child Camp', 'Football x TMC 足球营'], dulwich: ['高山营', '英语营'] },
      { age: '10至12岁', swiss: ['猎鹰营', '成长营 Resilient Child Camp', 'Football x TMC 足球营'], dulwich: ['猎鹰营', '英语营'] },
    ],
    overnight: { age: '8至14岁', note: '（5天1夜）', camps: ['女孩营', 'ASCENT 探险营'] },
  },
  campsTitle: '我们的假期营',
  campsIntro: '新加坡最有趣、最有参与感的假期营！',
  camps: [
    camp('camp-river', {
      title: '河流营',
      ages: '4–6岁',
      imageAlt: '帽子上顶着玩具小鸡的河流营营员',
      body: ['河流营是温和又充满魔力的营地初体验。', '这一季，小营员每周都可以开启一段精彩的主题旅程：'],
      list: ['戏剧——舞台小明星', '城市小农夫', '玩转科学'],
      packs: packs('camp-river', ['营地资料包（瑞士俱乐部）', '营地资料包（德威国际）']),
    }),
    camp('resilient-child-camp', {
      title: '成长营 Resilient Child Camp',
      ages: '7–12岁',
      imageAlt: '成长营营员在草地上合影',
      body: [
        '成长营把社交情绪学习（SEL）直接融入精彩的营地生活。今年9月和10月，我们的重点是“自我管理”，特别关注“专注力”，帮助营员提升专注、应对分心，并有效地引导自己的注意力。',
        '上午的课程介绍专注与自我调节的核心 SEL 技巧，下午则转入活跃的游戏、创意项目和团体挑战。这些互动活动为孩子创造了自然、真实的机会，让他们在有趣的社交环境中练习持续专注和自我控制。',
      ],
      packs: packs('resilient-child-camp', ['营地资料包（瑞士俱乐部）', '了解成长营']),
    }),
    camp('camp-mountain', {
      title: '高山营 & 猎鹰营',
      ages: '高山营（7–9岁）· 猎鹰营（10–12岁）',
      tagline: '最受欢迎的假期营——高山营 & 猎鹰营，在这里，孩子的好奇心得以成长，自信心逐渐建立。',
      imageAlt: '高山营和猎鹰营营员在户外步道上骑自行车',
      body: [
        '这一季，我们推出“生活技能”主题下的“走进自然”，以及“连接”主题下的“宠物疗愈”。',
        '课程特别设计了更具结构性的挑战，营员将参与符合年龄的探险活动，提升团队合作与解决问题的能力，建立更深的同伴关系——在这个过程中，发现自己真正的潜能。',
      ],
      packs: packs('camp-mountain', ['营地资料包（瑞士俱乐部）', '营地资料包（德威国际）']),
    }),
    camp('ascent', {
      title: 'ASCENT 探险营 5天1夜',
      ages: '8–12岁',
      tagline: '为勇敢又好奇的孩子打造的探险营。',
      imageAlt: 'ASCENT 营员沿着森林步道前行',
      body: [
        '在5天里，营员将踏上一段充满探索、团队合作和个人成长的体验之旅。',
        '营期的高潮是在樟宜湾酒店（Changi Cove Hotel）的精彩过夜（周四），营员将在那里放松身心，回顾这一路的旅程。从穿越自然步道到迎接身体和心理上的挑战，ASCENT 探险营帮助孩子突破自我、建立抗逆力，并创造难忘的回忆。',
      ],
      packs: packs('ascent', ['营地资料包']),
    }),
    camp('girls-camp', {
      title: '女孩营 5天1夜',
      ages: '8–12岁',
      tagline: '用女孩的方式来！',
      imageAlt: '两个女孩在女孩营一起跳舞',
      body: [
        '无限可能、无所畏惧、闪闪发光——这是一个关于冒险、姐妹情谊和领导力的营地。在这里，女孩们可以勇敢做自己、迎接挑战，成长为自信、势不可挡的女孩。一起欢笑、探索、连接，结下营地之外也能延续的友谊。',
      ],
      extra: [{ label: '过夜（周四）', value: 'The Mindful Camp Studio@瑞士俱乐部' }],
      packs: packs('girls-camp', ['营地资料包']),
    }),
    camp('boys-camp', {
      title: '男孩营 5天1夜',
      ages: '8–12岁',
      tagline: '为勇敢者而生！',
      imageAlt: '男孩们一起坐在营地活动室外的长椅上',
      body: [
        '狂野、爱冒险、充满毅力——这是一个为团队合作、兄弟情谊和领导力而设计的营地。在这里，男孩们可以挺身而出、迎接大挑战，建立真正的抗逆力。一起探索、创造、增进感情，结下营地结束后依然牢固的友谊。',
      ],
      after: ['日期即将公布，敬请期待！'],
    }),
    camp('football', {
      title: '足球 X 多元活动营',
      ages: '4–12岁',
      tagline: '⚽🌿 准备好迎接终极混合式营地体验了吗？',
      imageAlt: '孩子们和 Foundation Football 教练一起踢足球比赛',
      body: [
        '想象一下：',
        '上午在球场上，跟着 Foundation Football 提升球技、团队合作和自信；下午放慢节奏，参加有趣的动手活动，既开拓思维，又让身体平静下来。',
        '高能量，深专注。',
        '运动与意义——尽在一天之中。',
      ],
      packs: packs('football', ['营地资料包（瑞士俱乐部）', '了解更多运动营']),
    }),
  ],
  lunch: {
    ...en.lunch,
    title: '午餐 &',
    titleLine2: '交通。',
    quote: '“家长们，交给我们吧！”',
    body: [
      '每天提供午餐，以及上午和下午的点心，让孩子精力充沛地度过一整天的活动。',
      '需要交通服务？我们的第三方合作伙伴 MaxiCab 提供定点接驳和上门接送服务，覆盖多个地点。',
    ],
    links: en.lunch.links.map((l, i) => ({ ...l, label: ['午餐菜单', '交通服务'][i] ?? l.label })),
  },
  faq: {
    ...en.faq,
    title: '常见问题',
    intro: '查看常见问题，快速找到答案！没找到需要的信息？WhatsApp 联系我们 📞 +65 9797 0091',
    moreTitle: '家长的更多问题',
  },
  pillars: { title: '一个全年都能成长、', titleLine2: '连接和玩耍的地方', subtitle: '核心理念' },
  galleryTitle: '营地精彩瞬间',
  ui: {
    crumbs: { home: '首页', page: '假期营' },
    glanceTable: '按年龄组和地点划分的营地',
    register: '立即报名',
    compare: {
      title: '哪个营地适合我的孩子？',
      intro: '按年龄、重点、费用和地点比较我们所有的营地。',
      caption: '按年龄、重点、费用和地点比较各营地',
    },
    parentNote: { before: '有关费用、交通和饮食需求的完整信息，请查看', link: '家长须知', after: '。' },
    galleryLabel: '假期营照片',
  },
};
