// About Us in Simplified Chinese: same structure as about-us.ts.
// NEW translation awaiting native-speaker review (see CHANGES.md).
// People's names stay as written; job titles are translated.
import { aboutUs, type AboutUsContent } from './about-us';

const roleZh: Record<string, string> = {
  'Camp Director': '营地总监',
  'Camp Manager': '营地经理',
  'Camp Leader': '营地组长',
  'Senior Camp Facilitator': '资深营地导师',
  'Camp Facilitator': '营地导师',
};

export const aboutUsZh: AboutUsContent = {
  meta: {
    title: '关于 The Mindful Camp：我们的故事、团队与理念',
    description:
      '新加坡首个社交情绪学习（SEL）营地：了解 The Mindful Camp 如何从一个小小的游戏小组发展至今，认识我们训练有素的团队、公益项目和合作伙伴。',
  },
  crumbs: { home: '首页', page: '关于我们' },
  ogImageAlt: '营地导师带领小营员们围坐成一圈',
  hero: {
    imageAlt: '一位面带笑容的导师在体育馆里和小营员们围坐成一圈',
    title: 'The Mindful Camp 起步于一个简单的游戏小组，守护无忧无虑的童年。',
    lead: ['我们在不断成长，但初心和理念始终如一——让每个孩子都有家的感觉……'],
  },
  answer: {
    text: 'The Mindful Camp 是新加坡首个社交情绪学习（SEL）营地。我们从一个简单的游戏小组起步，如今在瑞士俱乐部和德威国际学校（新加坡）为4–14岁孩子举办假期营。我们遵循 ACA 认证的营地标准，所有员工均通过背景审查并持有急救证书，并采用系统化的课程体系。',
    facts: [
      { label: '起源', value: '一个简单的游戏小组' },
      { label: '理念', value: '通过营地活动培养社交情绪能力和生活技能' },
      { label: '团队', value: '通过背景审查、持急救证书、接受儿童保护培训' },
      { label: '地点', value: '瑞士俱乐部和德威国际学校（新加坡）' },
    ],
  },
  story: {
    imageAlt: '导师为正在叠杯子的营员加油',
    title: '我们的“初心”',
    backgroundTitle: '背景',
    background:
      'The Mindful Camp 是新加坡首个社交情绪学习营地。我们遵循 ACA 认证的营地标准，拥有严格培训的员工、系统化的课程，以及被郁郁葱葱的绿意环绕的现代化场地——为孩子们营造理想的环境，让他们在城市中亲近自然的同时，培养必备的生活技能。',
    whyTitle: '我们为什么这样做……',
    why: [
      '大多数营地机构都知道自己在做什么，以及怎么做。',
      '但普通营地与优秀营地的区别在于——是否清楚并始终以“为什么”为出发点。',
    ],
    whyBold: '我们所做的一切，都从“为什么”开始。',
    whyAfter: '我们相信，营地不只是漫无目的的玩耍——它是学习生活技能的绝佳环境，这些技能在营火熄灭之后，仍将长久伴随孩子成长。',
  },
  trust: {
    title: '用心关爱，',
    line2: '追求卓越',
    intro: '因为每一段经历都在塑造童年',
    items: ['接受儿童保护培训', '通过背景审查', '系统化课程', '一流场地设施'],
  },
  team: {
    title: '认识 Mindful 大家庭',
    intro:
      '我们是一支有趣、有爱心、充满热情的团队，相信人与人之间连结的力量。关爱与归属感的文化是我们的根基——我们的导师致力于与孩子们建立稳固、互信的关系，帮助他们健康成长。所有团队成员均通过背景审查、持有急救证书，并接受培训，以我们的理念为根基，提供清晰、一致的课程。',
    members: aboutUs.team.members.map((m) => ({ ...m, role: roleZh[m.role] ?? m.role })),
  },
  join: {
    imageAlts: ['导师们在营地拿着彩球跳舞', '导师们挥舞蓝色彩球欢呼'],
    title: '加入我们',
    body: [
      '我们一直在寻找热情、有爱心、有责任感，并认同我们理念的伙伴，加入我们充满活力、互相支持的团队。',
      '无论您有兴趣成为营地辅导员、营地导师，参加暑期实习，还是希望与我们合作，我们都很期待收到您的来信。',
    ],
    button: '成为营地的一份子',
  },
  csr: {
    title: '我们的社会公益',
    cambodia: {
      imageAlt: '营员们为柬埔寨项目递交捐款',
      title: '柬埔寨项目',
      body: [
        '我们富有创意的营员和慷慨的家长们一起筹款，支持 Touch A Life – Cambodia 的重要工作。该组织为暹粒的弱势儿童提供餐食和帮助。',
        '作为一个以关爱为核心价值的机构……',
      ],
    },
    iftar: {
      imageAlt: '志愿者在 Sponsor-An-Iftar 开斋餐活动中分发食物',
      title: 'Sponsor-An-Iftar 开斋餐赞助',
      subtitle: '（餐食分发）',
      body: 'TMC 组织游戏并赞助餐食。这不只是分发食物，更是一次让家庭相聚的活动：大家坐下来一起开斋，在温暖、包容的氛围中交流、联谊、一起玩游戏，远不止简单地派发餐食。',
    },
  },
  partners: {
    title: '我们重视的合作伙伴',
    listLabel: '我们的合作伙伴',
    alts: ['新加坡瑞士俱乐部 Swiss Club', '德威国际学校（新加坡）', '实里达乡村俱乐部 Seletar Country Club', 'Cosmo United 足球学院'],
  },
};
