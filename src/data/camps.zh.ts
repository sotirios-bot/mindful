// Simplified Chinese text for each camp in camps.ts (same ids). Prices, ages, links and images come from camps.ts.
// Camp names follow the client's own Chinese summer-camp page (河流营, 高山营, 猎鹰营 …).
// NEW translation awaiting native-speaker review (see CHANGES.md).
import type { Camp } from './camps';

export type CampText = Pick<Camp, 'name' | 'cardTitle' | 'menuBlurb' | 'menuMeta' | 'ageLabel' | 'priceLines' | 'description' | 'focus' | 'imageAlt'> &
  Partial<Pick<Camp, 'cardSubtitle' | 'badge'>>;

export const campsZh: Record<string, CampText> = {
  'camp-river': {
    name: '河流营',
    cardTitle: '河流营 Camp River',
    menuBlurb: '4–6岁。主题式、快乐的第一次营地体验',
    menuMeta: '$750 / 5天',
    ageLabel: '4至6岁',
    priceLines: ['5天：$750'],
    description: '快乐又充满魔力的主题营，小营员在这里探索、玩耍，结交营地里的第一批朋友。',
    focus: '主题游戏、故事、艺术和第一批朋友',
    imageAlt: '4至6岁的小营员在新加坡河流营一起玩耍',
  },
  'camp-mountain': {
    name: '高山营',
    cardTitle: '高山营 Camp Mountain',
    menuBlurb: '7–9岁。学习新技能、建立自信；可选过夜',
    menuMeta: '$750 起',
    ageLabel: '7至9岁',
    priceLines: ['5天：$750', '5天（含过夜）：$780'],
    description: '在这个营地，营员发现新技能，参与适合年龄的活动，并通过共同的经历建立自信。',
    focus: '新技能、团队合作和自信；可选过夜',
    imageAlt: '7至9岁的高山营营员在新加坡参加户外活动',
  },
  'camp-falcon': {
    name: '猎鹰营',
    cardTitle: '猎鹰营 Camp Falcon',
    menuBlurb: '10–14岁。领导力、独立性、同伴关系',
    menuMeta: '$750',
    ageLabel: '10至14岁',
    priceLines: ['5天：$750'],
    description: '猎鹰营专为年龄较大的营员设计，重点培养领导力、独立性和有意义的同伴关系。',
    focus: '领导力、独立性和同伴关系',
    imageAlt: '猎鹰营的少年营员在新加坡假期营穿着万圣节服装',
  },
  'adventure-overnight': {
    name: '探险与过夜营',
    cardTitle: '探险与过夜营',
    menuBlurb: '女孩营、过夜营、3天2夜探险营',
    menuMeta: '$780 起',
    ageLabel: '8至12岁',
    priceLines: ['5天：$780 起'],
    description: '探索我们的季节性女孩营、过夜营和3天2夜探险营，专为7-14岁的大孩子设计，帮助他们建立更深的同伴关系、独立性和冒险精神。',
    focus: '女孩营、过夜营和3天2夜探险：独立与冒险',
    imageAlt: '女孩们在新加坡参加过夜探险营',
  },
  'mindful-academy': {
    name: 'Mindful 学术营',
    cardTitle: 'Mindful 学术营 Mindful Academy',
    menuBlurb: '上午数学/华文 + 下午营地活动',
    menuMeta: '$880 起',
    ageLabel: '8至12岁',
    priceLines: ['5天：$880 起'],
    description: '均衡的假期课程：上午专注学术学习（数学/华文），下午享受有趣的营地体验。',
    focus: '上午数学或华文课，下午营地活动',
    imageAlt: '孩子们在新加坡 Mindful 学术营假期课程中一起学习',
  },
  'resilient-child-camp': {
    name: '成长营 Resilient Child Camp',
    cardTitle: '成长营 Resilient Child Camp',
    menuBlurb: '社交情绪学习，7–12岁',
    menuMeta: '$750',
    ageLabel: '7至12岁',
    priceLines: ['5天：$750'],
    description: '社交情绪学习（SEL）营，帮助孩子建立情绪觉察、抗逆力和健康的人际关系。',
    focus: '社交情绪学习：觉察、抗逆力、人际关系',
    imageAlt: '孩子们在新加坡 Resilient Child 社交情绪学习营',
  },
  football: {
    name: '足球探险营',
    cardTitle: 'Foundation Football x The Mindful Camp',
    menuBlurb: '上午足球 + 下午营地活动',
    menuMeta: '$880',
    badge: '新',
    ageLabel: '5至12岁',
    priceLines: ['5天：$880'],
    description: '与 Foundation Football Club 合作，上午享受有趣的足球训练，下午参加营地活动。',
    focus: '上午由 Foundation Football Club 足球教练指导，下午营地活动',
    imageAlt: '孩子们穿着服装在新加坡足球假期营的球场上',
  },
  olympia: {
    name: '奥林匹克营',
    cardTitle: '奥林匹克营 Olympia',
    cardSubtitle: '（游泳 + 网球）x The Mindful Camp',
    menuBlurb: '游泳 + 网球，10–12岁',
    menuMeta: '$960',
    ageLabel: '10至12岁',
    priceLines: ['5天：$960'],
    description: '与 Aquaducks 和 40XV 合作，每天上午游泳和网球，下午享受营地乐趣！',
    focus: '上午与 Aquaducks 和 40XV 游泳和网球，下午营地活动',
    imageAlt: '奥林匹克营：孩子们在新加坡运动营游泳和打网球',
  },
  swim: {
    name: '游泳营',
    cardTitle: '游泳营 Swim Camp x The Mindful Camp',
    menuBlurb: '竞技游泳技能，7–14岁',
    menuMeta: '$880',
    ageLabel: '7至14岁',
    priceLines: ['5天：$880'],
    description: '通过技能学习、心态训练和陆上训练，全面提升竞技游泳的各个方面',
    focus: '竞技游泳技术、心态和陆上训练',
    imageAlt: '小泳手在新加坡游泳营的泳池中训练',
  },
};

/** Chinese names for the two campuses. */
export const locationsZh = {
  'swiss-club': {
    name: '瑞士俱乐部 Swiss Club',
    shortName: '瑞士俱乐部',
    blurb: '坐落在郁郁葱葱的绿地中，拥有开放式活动室，非常适合创意和活动类营地。',
    street: '36 Swiss Club Road',
  },
  dulwich: {
    name: '德威国际学校（新加坡）',
    shortName: '德威国际',
    blurb: '现代化校园，一流设施，非常适合充满活力的动手实践营地',
    street: '71 Bukit Batok West Avenue 8',
  },
} as const;
