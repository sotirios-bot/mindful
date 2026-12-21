// Contact page in Simplified Chinese: same structure as contact.ts.
// NEW translation awaiting native-speaker review (see CHANGES.md).
import { site } from '../../data/site';
import { contact, type ContactContent } from './contact';

export const contactZh: ContactContent = {
  meta: {
    title: '联系 The Mindful Camp | 新加坡儿童假期营',
    description:
      '给 The Mindful Camp 留言，或通过 WhatsApp +65 9797 0091 联系我们（周一至周五，上午9:00 – 下午4:30）。营地位于瑞士俱乐部和德威国际学校（新加坡）。',
  },
  crumbs: { home: '首页', page: '联系我们' },
  ogImageAlt: 'The Mindful Camp 的营员和导师们',
  hero: {
    imageAlt: '营员和导师们在营地一起开心地微笑',
    title: '联系 The Mindful Camp',
    lead: ['期待收到您的来信！'],
  },
  answer: {
    text: '联系 The Mindful Camp 最快的方式是通过 WhatsApp +65 9797 0091（仅限 WhatsApp，不接听电话），或发送电子邮件至 info@themindfulcamp.com。我们的团队在周一至周五上午9:00 – 下午4:30回复。您也可以通过本页的表单给我们留言。',
    facts: [
      { label: 'WhatsApp', value: '+65 9797 0091（仅限 WhatsApp）' },
      { label: '电子邮件', value: site.email },
      { label: '办公时间', value: '周一至周五，上午9:00 – 下午4:30' },
      { label: '营地地点', value: '新加坡瑞士俱乐部；德威国际学校（新加坡）' },
    ],
  },
  form: {
    title: '给我们留言',
    required: '所有栏位均为必填。',
    noscriptBefore: '此表单需要启用 JavaScript。您也可以',
    noscriptWhatsapp: (phone: string) => `通过 WhatsApp ${phone} 联系我们`,
    noscriptMiddle: '，或发送电子邮件至 ',
    noscriptAfter: '。',
    labels: { name: '您的姓名', email: '电子邮件', whatsapp: 'WhatsApp 号码', childAge: '孩子年龄', message: '留言内容' },
    hints: {
      whatsapp: '请包含国家/地区代码，例如 +65 9123 4567',
      childAge: '如有多个孩子，请分别填写年龄，例如 6 和 9',
    },
    honeypot: '公司（请留空）',
    submit: '发送留言',
    replyHours: '我们在周一至周五上午9:00 – 下午4:30回复。',
  },
  script: {
    messages: {
      name: '请输入您的姓名。',
      email: '请输入有效的电子邮件地址，例如 name@example.com。',
      whatsapp: '请输入有效的电话号码，例如 +65 9123 4567。',
      childAge: '请输入孩子的年龄。',
      message: '请输入留言内容。',
    },
    sending: '发送中…',
    send: '发送留言',
    failed: '抱歉，您的留言未能发送。',
    waLink: `通过 WhatsApp ${site.phoneDisplay} 联系我们`,
    newTab: '（在新标签页打开）',
    retry: '请重试，或{wa}。',
    offline: '请检查网络连接后重试，或{wa}。',
    // The API (src/pages/api/contact.ts) answers in English; these show its messages in Chinese.
    server: {
      'Thank you! Your message has been sent.': '谢谢！您的留言已发送。',
      'Thank you! Your message has been sent. We will get back to you soon.': '谢谢！您的留言已发送，我们会尽快回复您。',
      'Please check the highlighted fields.': '请检查标出的栏位。',
      'Our form is not available right now.': '留言表单暂时无法使用。',
      'Sorry, your message could not be sent.': '抱歉，您的留言未能发送。',
      'We could not read your message. Please try again.': '我们无法读取您的留言，请重试。',
      'Please enter your name.': '请输入您的姓名。',
      'Please enter your email address.': '请输入您的电子邮件地址。',
      'Please enter a valid email address, like name@example.com.': '请输入有效的电子邮件地址，例如 name@example.com。',
      'Please enter your WhatsApp number.': '请输入您的 WhatsApp 号码。',
      'Please enter a valid phone number, like +65 9123 4567.': '请输入有效的电话号码，例如 +65 9123 4567。',
      "Please enter your child's age.": '请输入孩子的年龄。',
      'Please enter a message.': '请输入留言内容。',
    },
    serverLimit: '请控制在 {n} 个字符以内。',
  },
  aside: {
    label: '联系方式',
    hoursTitle: '办公时间',
    days: '周一至周五',
    hours: '上午9:00 – 下午4:30',
    contactTitle: '联系我们',
    whatsapp: '+(65) 9797-0091（仅限 WhatsApp）',
    newTab: '（在新标签页打开）',
    bookTitle: '新加坡最好的假期营，一键即可报名！',
    book: '立即报名',
    parentInfo: '阅读家长须知：费用、交通、午餐和常见问题',
  },
  location: {
    title: '营地地点',
    mapTitle: (name: string) => `${name}地图`,
    showMap: '显示地图',
    mapNote: '将加载 Google 地图，可能会设置 Cookie。',
    directions: '获取路线',
    directionsLabel: (name: string) => `获取路线：${name}`,
    campsHere: '这里的营地',
    campsHereLabel: (name: string) => `这里的营地：${name}`,
    // Addresses stay in English, as written on letters and in map apps.
    sites: [
      { ...contact.location.sites[0], name: '新加坡瑞士俱乐部 Swiss Club' },
      { ...contact.location.sites[1], name: '德威国际学校（新加坡）' },
    ],
  },
};
