// Simplified Chinese versions of the content shared by several pages (src/content/shared.ts).
// NEW translation awaiting native-speaker review (see CHANGES.md).
// Terminology follows the client's own former Chinese summer-camp page (瑞士俱乐部, 德威国际, 主题教学 …).
//
// Exports (same names and types as shared.ts, so pages can swap the import by language):
//   pillarNote, holidayGallery, dulwichGallery, selTiles, swissThemes, holidayFaqs, extraFaqs, parentFaqs
// Plus, for convenience:
//   schedule     – the sample weekly schedule in Chinese (= scheduleZh from shared.ts)
//   scheduleZh   – same object, re-exported under its original name
//   pillars(variant) – Core Pillars in Chinese (= shared.ts pillars('zh', variant))
//   types CampBlock, Pillar, Schedule – re-exported from shared.ts
import {
  pillars as basePillars,
  scheduleZh,
  holidayGallery as holidayGalleryEn,
  dulwichGallery as dulwichGalleryEn,
  selTiles as selTilesEn,
  swissThemes as swissThemesEn,
  holidayFaqs as holidayFaqsEn,
  extraFaqs as extraFaqsEn,
  parentFaqs as parentFaqsEn,
  type Pillar,
} from './shared';

export type { CampBlock, Pillar, Schedule } from './shared';
export { scheduleZh, scheduleZh as schedule };

/** Core Pillars with Chinese captions and alt text. */
export const pillars = (variant: 'standard' | 'dulwich' = 'standard'): Pillar[] => basePillars('zh', variant);

export const pillarNote: string = '*活动内容可能会根据主题和当天的课程安排有所不同。';

const holidayAlts = [
  '小营员们坐在地上认真听营地活动讲解',
  '营员们在树林间打水仗',
  '一大群穿着 Mindful Camp T恤的营员在户外排队',
  '露营之夜，营员们在草坪上的钟形帐篷外',
  '穿着足球衣的营员从充气滑水道上滑下',
  '两个男孩在体育馆前开心合影',
  '营员们在营地教室的长桌旁欢呼',
  '营地老师在室内和营员一起跳舞',
  '两个小营员在营地教室里一起微笑',
  '营员们在草坪上冲下滑水道',
  '海岛校外教学中，营员们套着游泳圈在海里玩耍',
  '营员在滑水垫上滑行，朋友们在一旁观看',
  '老师在白板前给营员上课',
  '孩子们在烹饪活动中揉面团',
  '营员们在有顶棚的球场上玩沙滩球',
  '营员们一起坐在教室里参加活动',
  '孩子们在花园里从滑水道旁跑过',
  '营员在荡秋千，营地老师在一旁照看',
  '营员和营地老师在秋千旁玩耍',
  '小营员们在营地教室里竖起大拇指欢呼',
  '戴着遮阳帽、笑容灿烂的营员在荡秋千',
  '在户外开怀大笑的小营员',
  '营地老师和小营员聊天',
  '营地老师和营员一起跳舞',
  '两个小伙伴在儿童戏水池旁合影',
];
export const holidayGallery: typeof holidayGalleryEn = holidayGalleryEn.map((g, i) => ({ ...g, alt: holidayAlts[i] }));

const dulwichAlts = [
  '营员们穿着蜘蛛侠和超级英雄服装在德威国际学校的草地上',
  '营员拿着水枪在草地上奔跑',
  '两个营员在花园里玩水枪',
  '男孩在草坪上举起水枪瞄准',
  '戴着遮阳帽的营员在植物间玩水枪',
  '两个营员坐在编织游戏舱里',
  '两个穿着 Mindful Camp T恤的男孩比出剪刀手',
  '角色扮演日，三个女孩穿着公主裙',
  '烘焙活动中露出惊讶表情的营员',
  '小营员在烹饪桌前捏面团',
  '营员们穿着戏服在庭院里拍大合照',
  '戴着遮阳帽的营员们在人造草坪上欢呼',
  '校外教学中，营员们在超市里购物',
  '校外教学中，营员们在商店货架间合影',
  '营员在运动场上吹巨型泡泡',
  '穿着芭蕾纱裙的小营员在吹巨型泡泡',
  '营员在操场上的戏水池里玩水',
  '两个营员坐在戏水池里，头上顶着杯子',
  '营员们在德威国际学校（新加坡）的校牌前合影',
];
export const dulwichGallery: typeof dulwichGalleryEn = dulwichGalleryEn.map((g, i) => ({ ...g, alt: dulwichAlts[i] }));

/** SEL competency tiles (Resilient Child Camp + Programme). */
export const selTiles: typeof selTilesEn = {
  socialAwareness: { ...selTilesEn.socialAwareness, title: '社会觉察', text: '理解他人，对他人表现出同理心', imageAlt: '两个女孩在篮球场上一起跳舞' },
  selfManagement: { ...selTilesEn.selfManagement, title: '自我管理', text: '理解并管理自己的情绪和行为，以实现自己的目标', imageAlt: '营员们展示一起搭建的房屋模型' },
  relationshipSkills: { ...selTilesEn.relationshipSkills, title: '人际关系技能', text: '建立积极的人际关系，融入团队合作，有效处理冲突', imageAlt: '两个营员一起烤棉花糖' },
  decisionMaking: { ...selTilesEn.decisionMaking, title: '负责任的决策', text: '在个人和社交行为上，做出合乎道德、有建设性的选择', imageAlt: '营员引导一位蒙着眼睛的朋友沿小路前行' },
  selfAwareness: { ...selTilesEn.selfAwareness, title: '自我觉察', text: '了解自己的情绪、想法和价值观，以及它们如何影响自己的行为。', imageAlt: '营员们一起丝网印刷帆布袋' },
  campActivities: { ...selTilesEn.campActivities, title: '营地活动', text: '在快乐中成长——通过游戏和团体活动学习生活技能。', imageAlt: '营员们在河上划龙舟' },
};

/** Camp themes (Swiss Club). Wording follows the client's former Chinese page. */
const themeZh = [
  {
    title: '主题教学',
    text: '在有趣的动手实践中激发好奇心和创造力。每周探索一个全新主题，例如宇宙、世界各大洲或动物，把知识探索融入精彩的营地活动中，让孩子的思维保持活跃，投入其中，乐在其中。',
    alt: '戴护目镜做科学实验的营员',
  },
  {
    title: '连接',
    text: '这个主题注重培养有意义的人际关系和归属感。通过关爱项目、有意义的手工和增进感情的团体活动，孩子们探索与他人、与自然、与自己连接的不同方式。',
    alt: '两个营员在户外跳舞',
  },
  {
    title: '生活技能',
    text: '生活技能主题帮助孩子为真实世界做好准备。通过团队合作、户外冒险、日常职责和小小创业项目等有趣的实践体验，孩子们将建立自信、培养独立性，并学到受用一生的实用技能。',
    alt: '营员从充气滑水道上滑下',
  },
];
export const swissThemes: typeof swissThemesEn = swissThemesEn.map((t, i) => ({
  ...t,
  title: themeZh[i].title,
  text: themeZh[i].text,
  images: t.images.map((img) => ({ ...img, alt: themeZh[i].alt })),
  link: { ...t.link, label: '示例课程表' },
}));

/** Holiday Camps FAQ. */
export const holidayFaqs: typeof holidayFaqsEn = [
  { q: '可以报名多周吗？营地主题会重复吗？', a: '可以，您可以报名多周。我们的营地主题会轮换，我们还会推出不同的季节性营地，敬请留意。' },
  { q: '含过夜的营地，一定要参加过夜吗？可以选择不过夜吗？', a: '过夜是自愿参加的。您可以选择让孩子留到傍晚，并在方便的时间来接孩子。' },
  { q: '我打算报名4–5周的营地，有折扣吗？', a: '有的！请通过 WhatsApp +65 9797 0091 联系我们，我们很乐意为您提供折扣码。' },
  { q: '有半天营吗？', a: '有，我们为4–6岁的孩子提供半天营，时间为上午9:00至中午12:30，含午餐，费用为每周 $480。\n如果您希望孩子参加校外教学，每天需另加 $90。' },
  { q: '可以只报名1、2、3或4天，而不是整周吗？', a: '我们鼓励营员参加整周，以获得完整的营地体验。如有需要，也可以按天报名。\n- 1天 – $200\n- 2天 – $360\n- 3天 – $500\n- 4天 – $650' },
  { q: '孩子校外教学会去哪里？', a: '校外教学的地点取决于营地主题和周次。如遇下雨或其他突发情况，当周的地点可能会有所调整。请放心，所有调整都以安全和乐趣为首要考虑。\n以下是部分可能的目的地：\n- 4–6岁：KIDSTOP 儿童科学馆、滨海堤坝、植物园、星耀樟宜 Canopy Park 等。\n- 7–14岁：拉撒路岛、东海岸公园骑行、Enabling Village、圣淘沙、铁路走廊等。' },
  { q: '我想为不止一个孩子报名，该怎么做？', a: '每个孩子都需要单独提交报名，因为我们需要了解饮食要求、过敏等信息。请观看这段视频，了解如何在我们的报名平台上操作：https://youtu.be/JH8HeUJetQ4' },
  { q: '我的孩子分别6岁和7岁，可以分在同一组吗？', a: '可以在一起。您可以为两个孩子都报名河流营；7岁的孩子可以加入年龄较小的组别，但6岁的孩子不能升到7–9岁组。' },
];

/** NEW: extra parent questions (answers drawn only from facts on the site). */
export const extraFaqs: typeof extraFaqsEn = [
  { q: '营地时间是几点到几点？', a: '营地周一至周五开放，时间为上午9:00至下午4:30。我们的办公时间为周一至周五上午9:00 – 下午4:30。' },
  { q: '包含午餐吗？', a: '包含。营员每天都有一份营养午餐，另外每天提供两次点心。我们的餐饮供应商提供普通餐、素食、无麸质、无蛋无奶和无海鲜等选择。' },
  { q: '我的孩子有食物过敏，你们可以照顾到吗？', a: '请在报名时告诉我们任何特殊饮食要求或过敏情况。瑞士俱乐部的厨房并非无坚果厨房，如果孩子对花生过敏，请自带午餐或联系我们作其他安排。' },
  { q: '你们提供往返营地的交通吗？', a: '提供，由我们的交通合作伙伴 MaxiCab Ride 负责：定点接驳巴士每周 $60 起，或往返上门接送每周 $250 – $350。预订和付款需直接与 MaxiCab Ride 办理。' },
  { q: '兄弟姐妹可以一起参加营地吗？', a: '可以。同一年龄组的兄弟姐妹会参加同一个营地。7岁的孩子可以和弟弟妹妹一起参加河流营（4–6岁），但6岁的孩子不能升到7–9岁组。每个孩子需要分别报名。' },
  { q: '退款或取消政策是怎样的？', a: '如需更改预订，请通过 WhatsApp +65 9797 0091 或电邮 info@themindfulcamp.com 联系我们。完整条款会在报名平台结账时显示。' },
];

export const parentFaqs: typeof parentFaqsEn = [
  { q: '新加坡有哪些适合孩子的优质假期营？', a: '河流营是为4至6岁孩子设计的5天假期营，有趣又投入！在河流营里，孩子可以尝试新体验、尽情玩耍、学习新技能，并和新朋友一起创造美好回忆。\n高山营是为7至9岁孩子打造的5天假期营！高山营帮助孩子与大自然建立深厚的连接，和同伴建立牢固的友谊，提升已有的技能并发掘新的兴趣！\n猎鹰营适合10至14岁、希望迎接更大挑战的大孩子。营地重点培养领导力和独立性，让孩子在探索新活动、迎接新挑战的同时，建立有意义的人际连接。' },
  { q: '怎样为孩子报名营地？', a: '添加第二个孩子，请按以下步骤操作：https://youtu.be/JH8HeUJetQ4\n1. 选择想参加的营地\n2. 填写第一个孩子的资料\n3. 签名并提交\n4. 返回报名主页\n5. 选择另一周或想参加的营地\n6. 在页面顶部会看到已报名孩子的名字，点击下拉按钮并添加学生\n7. 填写第二个孩子的资料并提交' },
  { q: '我想为不止一个孩子报名，该怎么做？', a: '每个孩子都需要单独提交报名，因为我们需要了解饮食要求、过敏等信息。请观看这段视频，了解如何在我们的报名平台上操作：https://youtu.be/JH8HeUJetQ4' },
  { q: '你们有老营员或兄弟姐妹折扣吗？', a: '为了简化行政流程，我们暂时取消了老营员和兄弟姐妹折扣，恢复时间另行通知。我们希望通过全年举办的免费活动，继续服务老营员及其家庭。欢迎关注我们的社交媒体 @themindfulcamp。' },
  { q: '你们提供素食或无麸质餐吗？', a: '提供，我们可以安排素食和无麸质饮食。但请注意，俱乐部的厨房并非无坚果厨房，如果孩子对花生过敏，请自带午餐或联系我们作其他安排。' },
  { q: '你们能照顾有特殊需要的营员吗？', a: '每个孩子的需要都不同，因此我们会根据孩子需要的支持程度逐一评估，确保他们能充分参与并享受营地活动。如果您的孩子有特殊需要，请在报名前致电 +65 9797 0091 与我们沟通。\n我们的营地老师无法提供与教育助理或行为治疗师同等程度的支持。' },
  { q: '我想要的营地日期已经满了，该怎么办？', a: '请在我们的营地候补名单上登记您想要的营地日期。' },
];
