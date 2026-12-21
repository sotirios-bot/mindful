# CHANGES

Everything that differs from the live Wix site, plus open questions for the client.
Status: **all 11 pages built**, SEO/AI layer in place, QA run (see section 7). Nothing here is live until the client approves the items in sections 3 and 5.

---

## 1. Typo fixes (copy otherwise word for word)

| Page | Was | Now |
|---|---|---|
| Home, Camp Mountain card | 5 days with sleeover: $780 | 5 days with sleepover: $780 |
| Home, Summer panel | ASCENT (8 - 14 y.0 | ASCENT (8 - 14 y.o) |
| Home, Summer panel | Earthopia (Dr.Suess) | Earthopia (Dr. Seuss) |
| Home, all camp cards | `5 days:  $750` (double space, stray zero-width characters) | `5 days: $750` |
| Contact / footer address | 36 Swiss Club, Singapore 288139 | 36 Swiss Club Road, Singapore 288139 |
| Holiday Camps, Lunch FAQ | complementary | complimentary |
| Holiday Camps, FAQ | beforeyou | before you |
| Holiday Camps, Camp Mountain | Camp mountain is design | Camp Mountain is designed |
| Holiday Camps, Camp Falcon | Camp Falcon designed for… | Camp Falcon is designed for… |
| Parent Info, shuttle points | Habourfront | Harbourfront |
| Dulwich, themes | hrough teamwork | Through teamwork |
| Swiss Club, Dulwich, Camp River | Each week revolves around a new theme -such as | … theme - such as |
| Resilient Child Camp | What matters is what children do next.This week | … next. This week |
| About Us, CSR | As a organisation | As an organisation |
| Parent Info, rates | Snacks are provided twice a day.​ (zero-width space) | removed |
| Chinese page, Camp Mountain | 提升团队合租 | 提升团队合作 |
| Chinese page, 成长突破营 | 自助独立性 | 自主独立性 |
| Chinese page, 生活技巧 | …实践性的生活技巧。i | …实践性的生活技巧。 |

## 2. Structure and link changes

- **Heading levels fixed, wording unchanged.** Home hero headline H2 → **H1** (the only H1). Section titles are H2. Camp, location and feature titles H4 → H3. Testimonial names are no longer headings.
- **Home "VIEW OUR CAMPS"** linked to the Home page itself. It now jumps to the camp cards (`/#camps`).
- **Home Summer panel "Learn More"** linked to the Home page itself. It now goes to `/holiday-camps-singapore`.
- **Home camp cards** now show a **Book now** button (each camp's ClassCard link) alongside the location buttons, so every card links to both its location page and booking.
- **Google Reviews button** label: "Read More: Google Review" → "Read more Google reviews".
- **One H1 per page.** About Us had three H1s ("The Mindful Camp began…", "Our "Why"", "Our CSR"); only the first is H1 now. Wix H5/H6 labels (opening hours, testimonial names, schedule days) are plain text or table headers. On Multi-sports, the Senior Camp themes and prices were H2s; they are a list and plain text now.
- **Removed stale heading.** Resilient Child Camp: the empty "Focused Attention Camp" H2 (Sep/Oct theme) sat above the "Nov/Dec SEL Skills" section and contradicted it. Removed; please confirm.
- **"Chinese SEL skills" screenshot** (`chinese-summer-camp_6`, a table image) is now a real HTML table with the same text, so it is readable by screen readers and search.
- **Sports GIF** (`multi-sports_2.gif`, 22.9 MB) is now a 0.6 MB MP4 (`/media/multi-sports-camp-kids-playing.mp4`) with a poster and a Play/Pause button. It only plays on screen and never for visitors who ask for reduced motion.
- **Wix PDFs** are now served from `/files/`: `resilient-child-camp-nov-dec-curriculum.pdf`, `english-thru-drama-camp-pack.pdf`, `thematic-learning-sample-schedule.pdf`, `football-adventure-camp-sample-pack.pdf`. Google Drive links are unchanged.
- **Empty or broken links on the live site:** Multi-sports "SCHEDULE" buttons (Olympia, Swim) and Swim "REGISTER HERE" had no URL. The schedule buttons are left out; Swim registration goes to the general ClassCard page. Dulwich Swim Camp "COMING SOON" is shown as a label, not a button.
- **Contact:** maps load only when the visitor presses "Show map" (no Google requests or cookies before that). Each campus has a Get directions link.
- **Every page** ends with a "Still have questions?" strip linking Parent Info, Contact and WhatsApp (the Contact page itself excepted).
- **Brand colours and contrast (WCAG AA).** Brand orange `#D04C00` measures 4.45:1 with white text, and brand green `#0A9562` 3.8:1. Both are slightly under AA for normal-size text. Text-bearing uses (orange buttons, badges, small orange headings, green section backgrounds) use the slightly deeper `#B34200` and `#08855A`. Icons, borders and tints keep the exact brand values.

## 3. New copy for client approval

| Where | Copy |
|---|---|
| Home `<title>` | Holiday Camps Singapore for Kids 4–14 \| The Mindful Camp |
| Home meta description | Award-winning holiday camps in Singapore for kids aged 4–14 at Swiss Club and Dulwich College. 5-day camps from $750, lunch included. Book now. |
| Home "At a glance" answer block | The Mindful Camp runs 5-day holiday camps for children aged 4–14 at Swiss Club and Dulwich College Singapore, from SGD 750. Camps run Monday to Friday, 9:00 am to 4:30 pm, during the school holidays, with lunch and two snacks included every day. |
| Home fact table | Ages 4 to 14 · Hours Mon–Fri 9:00 am – 4:30 pm · Ratio 1:6 (4–6), 1:8 (7–14) · From $750 for 5 days · Swiss Club and Dulwich College · Daily lunch, morning and afternoon snacks · Optional MaxiCab shuttle and home pickup |
| Home comparison | "Which camp is right for my child?" + "Compare our camps by age, focus, price and location. Every camp runs for 5 days, Monday to Friday." The "Focus" column text is in `src/data/camps.ts` (`focus`) |
| Home link lines | "Explore our multi-sports camps" · "See all holiday camp dates" · "Fees, transport and lunch details are on Parent Info. Not sure which camp fits? Contact us." |
| Home enrolment section heading | Enrolment dates |
| CTA band | Second button "WhatsApp us" |
| Mega menu | Item descriptions in `src/data/nav.ts`: the brief's wording, plus new lines for SEL, Parents and About items (e.g. "10-session SEL programme", "Everything you need before camp", "From playgroup to holiday camp") |
| Image alt text | All Home alt text is new; the Wix alts were file names (e.g. "Falcon.heic", "5.png"). See `src/content/pages/home.ts` and `src/data/camps.ts`. Award logos: "Sassy Mama Reader Awards 2024 winner", "Readers' Choice Awards 2024 finalist, Best Kids' Holiday Camp", "American Camp Association member", "Childsafeguarding.com recognized company" |
| Privacy Policy, Terms | **Placeholder pages** (`/privacy-policy`, `/terms`, set to `noindex`). Replace with the client's real text |
| 404 page | "Oops! This page went on a field trip." + links |
| `<title>` and meta description, every page | In each page file: `src/content/pages/holiday-camps.ts` and the `meta` object at the top of each file in `src/pages/` |
| "At a glance" answer block + fact table, every page | Same places (`answer` object). The Chinese page's block is new Chinese copy and needs a native-speaker check |
| Holiday Camps "Which camp is right for my child?" | Reuses the Home comparison table |
| FAQ "More questions from parents" (Holiday Camps, Parent Info) | Six new Q&As on hours, lunch, allergies, transport, siblings and refunds, in `src/content/shared.ts` (`extraFaqs`). **Please check the refund and allergy answers against your terms** |
| Resilient Child Program, intake note | "These dates have passed. For the next intake, WhatsApp us or send us a message." (the March–June 2026 dates are kept as on the live site) |
| Link lines | "See dates and fees for every camp on our Holiday Camps page", "Looking for SEL support during term time? See our Resilient Child Program", "Prefer a holiday option? Try the 5-day Resilient Child Camp", "Full details on fees, transport and dietary needs are on Parent Info", "Read more reviews on Google" |
| Help strip | "Still have questions? Read Parent Info: rates, transport, lunch and FAQs · Contact us · +65 9797 0091 (WhatsApp)". Chinese: "还有疑问？家长须知：费用、交通、午餐（英文）· 联系我们（英文）" |
| Contact form | Labels, hints ("Include the country code…"), errors, "Thank you! Your message has been sent. We will get back to you soon.", "Sorry, your message could not be sent. Please try again, or WhatsApp us…" |
| Chinese page extras | CTA "The Mindful Camp 准备好啦，随时欢迎您的加入" (the two source lines joined), "通过 WhatsApp 联系我们", "报名日期", "查看所有假期营日期（英文）", skip link "跳到主要内容" |
| Image alt text | All pages. Team photos use "Name, Role at The Mindful Camp". Gallery alts are in `src/content/shared.ts` and `src/pages/parent-info.astro` |
| Image file names | Generated from the alt text (`src/data/image-names.json`), e.g. `young-campers-aged-4-to-6-playing-together-at-camp.jpg` |
| `/llms.txt`, `/llms-full.txt` | Site summary for AI assistants (generated from `camps.ts` and the built pages) |

## 4. Redirects (301, in `vercel.json`)

| Old Wix URL | New URL |
|---|---|
| `/team` | `/about-us#team` |
| `/jobs` | `/about-us#join-us` |
| `/jobs-1` | `/about-us#join-us` |
| `/camp-schedule` | `/holiday-camps-singapore` |
| `/book-online` | `/holiday-camps-singapore` |
| `/event-list` | `/holiday-camps-singapore` |
| `/members` | `/` |
| `/inquiry-services-page` | `/contact` |
| `/service-page/*` | `/holiday-camps-singapore` |

All page slugs are unchanged except the Chinese summer-camp page, which was removed in round 2 and now 301-redirects to `/zh` (see section 8). Confirm the redirects on the first Vercel preview deployment.

## 5. Questions for the client and missing items

1. ~~Social profile URLs~~: resolved. Instagram, Facebook, LinkedIn and YouTube URLs are taken from the live site footer (`src/data/site.ts`).
2. **Enrolment dates poster** (`homepage_27`, `oct-dec-camps_27`). The image file only contains the "Camp Dates" colour key; there are no dates in it. The Home page shows the key and links to the holiday camps page. Please send the dates (or the full poster). With dates in `camps.ts`, each camp week also gets `Event` schema.
3. ~~FAQ answers~~: resolved. The answers were taken word for word from the live Holiday Camps and Parent Info pages.
4. **Conflicting camp facts on the live site.** The Home page values are used for now:
   - Camp Falcon: ages 10–14 (Home, Swiss Club, Dulwich) vs 10–12 (Holiday Camps page)
   - Camp Olympia: ages 10–12 (Home) vs 6–12 (Multi-sports page). Location assumed Swiss Club
   - Football: ages 5–12 (Home) vs 4–12 (Holiday Camps, Multi-sports) vs 7–14 (Dulwich page, which also lists a $500 half-day option)
   - Swim Camp: ages 7–14 (Home, Multi-sports) vs 8–14 (Dulwich page). Location assumed Dulwich ("Swimming@Dulwich" in the dates key)
   - Adventure & Overnight: "Ages 8 to 12" vs "older campers aged 7-14" in the same card
   - Mindful Academy: ages 8–12 (Home) vs 7–12 (Swiss Club page)
   - Resilient Child Camp: ages 7–12 (Home) vs 7–14 (Summer panel)
5. **Campus coordinates.** Not in the content, so `LocalBusiness` schema has no `geo` yet. Add verified lat/lng in `site.ts` if wanted.
6. **Parent Info testimonials.** The roles under the three names ("Social Media", "Founder, KNJ Label", "President, The Plew") look like Wix template placeholders, so they are not shown, and these three are **not** marked up as `Review` schema. Please confirm the names are real parents. "What Our Campers Say" was empty on the live site and is left out.
7. **Shuttle prices are ambiguous.** Five shuttle points (Sixth Avenue, Newton, Great World City, Harbourfront, others) but four prices ($60–$80, $80, $80, $120/week). Shown as two lists, as on the live site. Please say which price goes with which point.
8. **Resilient Child Program dates** (March–June 2026) have passed. A note points parents to WhatsApp. Please send the next intake.
9. **Booking links that look wrong on the live site** (kept as they are; please check):
   - Chinese page: 高山营, 英语提高营, 成长突破营 and 奥林匹克营 all "BOOK NOW" to course **30297** (the Resilient Child Camp).
   - Chinese page: 成长突破营 is at 德威国际 but its camp pack button says 瑞士俱乐部.
   - Dulwich page: the Chinese lines under English Thru Drama and Football say "高山营 7至9岁" / "高山营 7至12岁" (copied from Camp Mountain).
   - Dulwich uses different ClassCard courses from Swiss Club for River (30947), Mountain (28714) and Falcon (15746). Kept per page.
10. **More conflicting facts:** ASCENT is $950 at "Ages 8 - 12" on Holiday Camps but "8 to 14 years old" in the at-a-glance table; English Thru Drama $780 (Dulwich) vs 英语提高营 $950 (Chinese page); Swiss Club hero says ages 4 to 12 while Camp Falcon there is 10-14.
11. **Privacy Policy and Terms** text is needed (placeholders today). The contact form sends personal data to Zapier, so the privacy policy should mention it.

## 6. Assumptions and technical notes

- **Campus schema type:** each campus is a `ChildCare` (a `LocalBusiness` subtype) named "The Mindful Camp at Swiss Club" / "… at Dulwich College", linked to the `Organization`.
- **Reviews schema:** only the four real Home testimonials are marked up as `Review`. There is no `AggregateRating`.
- **Images:** `/images` is never modified. `npm run prepare:images` (runs automatically before `dev` and `build`) copies it to `src/assets/images/`, shrinking anything over 2560px (JPEG q85, PNG lossless). One exception: `homepage_5.png` (award logo) is trimmed of its large transparent margin. `src/assets/images/` is git-ignored because it is generated.
- **More trimmed images:** `resilient-child-camp_1/_2`, `contact_2`, partner logos `about-us_30–33` and team cut-outs `about-us_7–25` have their transparent margins trimmed so they display at a consistent size.
- **Image output format:** every image is served as AVIF with a WebP fallback at the size it is shown. No full-size PNG/JPEG copies are built (they had pushed the build to 750 MB).
- **`FAQPage` schema** is on Holiday Camps and Parent Info only (questions + answers exactly as shown). Holiday Camps and Parent Info carry a visible "Last updated" date and `dateModified`.
- **Hreflang:** every page links its English (en-SG) and Chinese (zh-Hans-SG) version, plus x-default → English. See section 8.
- **Contact form:** posts to `/api/contact` (the only serverless function). Honeypot field + at least 3 s to fill in; bots get a normal "sent" reply and nothing is forwarded. The form needs JavaScript; without it a message shows the WhatsApp number and email instead.

## 7. QA results (local production build, 21 Dec 2026)

Lighthouse 12, mobile, served with gzip from `dist/client`. Performance / Accessibility / Best Practices / SEO:

| Page | Scores | LCP | CLS |
|---|---|---|---|
| Home | 99 / 100 / 100 / 100 | 2.11 s | 0 |
| Holiday Camps | 99 / 100 / 100 / 100 | 1.95 s | 0 |
| Resilient Child Camp | 100 / 100 / 100 / 100 | 1.65 s | 0 |
| Swiss Club | 97 / 100 / 100 / 100 | 2.48 s | 0 |
| Dulwich | 99 / 100 / 100 / 100 | 1.96 s | 0 |
| Sports Camp | 98 / 100 / 100 / 100 | 2.26 s | 0 |
| 夏令营 (Chinese) | 99 / 100 / 100 / 100 | 2.18 s | 0 |
| Resilient Child Program | 100 / 100 / 100 / 100 | 1.66 s | 0 |
| Parent Info | 100 / 100 / 100 / 100 | 1.66 s | 0.008 |
| About Us | 99 / 100 / 100 / 100 | 1.96 s | 0 |
| Contact | 100 / 100 / 100 / 100 | 1.66 s | 0 |

- **LCP target (< 2.0 s) is met on 7 of 11 pages.** Swiss Club, Sports, Chinese and Home are 2.1–2.5 s in the lab. Most of it is "render delay" (decoding the hero photo on a throttled phone CPU), and the local server adds ~450 ms of simulated server time. Re-measure on the Vercel preview; if still over, the next step is a smaller, more compressed hero crop for mobile.
- **Schema:** JSON-LD parses on every page. Types per page: Organization + EducationalOrganization, WebSite, WebPage/AboutPage/ContactPage, BreadcrumbList, ChildCare per campus, Course + Offer (SGD) per camp, FAQPage (Holiday Camps, Parent Info), Review (Home only). No AggregateRating. `Event` is ready but empty until camp dates are added to `camps.ts`. Not yet run through Google's Rich Results Test (needs the public URL).
- **SEO checks:** unique titles (≤ 60 chars) and descriptions (≤ 155 chars), exactly one H1, canonical URL, OG/Twitter tags on every page; hreflang on Home ↔ Chinese page; no duplicate `id`s; every image has alt text (decorative ones `alt=""`); every page links to Parent Info and Contact.
- **Sitemap** lists the 11 indexable pages (404, Privacy and Terms excluded). `robots.txt` allows search and AI crawlers and blocks `/api/`.
- **Layout:** no horizontal scrolling at 375 and 768 px on any page; pages were reviewed in screenshots at 375 and 1280 px.
- **Contact form:** tested end to end against a mock Zapier hook: empty and invalid fields show inline errors and move focus, a valid message reaches the hook with the expected JSON, and a failed send shows the error with the WhatsApp link. The webhook URL does not appear anywhere in the built site.
- **Still to check on the Vercel preview:** redirects in `vercel.json`, the live Zapier hook, and Lighthouse on the real CDN.

## 8. Round 2 (21 Dec 2026): Chinese site, floating buttons, camp finder

Requested by the client: remove the Chinese page, add an English/中文 switch with every page in Chinese, add WhatsApp + ClassCard floating buttons, put WhatsApp in the header, and add an age + camp finder on the Home page.

### What changed
- **Chinese summer-camp page removed** (`/新加坡儿童夏令营-7月至8月`). It 301-redirects to the Chinese Home page `/zh` (`vercel.json`, both the raw and the percent-encoded form). Its menu and footer links are gone. Its Chinese wording (河流营, 高山营, 猎鹰营, 瑞士俱乐部, 德威国际 …) was reused for the new Chinese site.
- **Every page now exists in Simplified Chinese** under `/zh` (e.g. `/zh/parent-info`). The header has an **EN / 中文** switch that goes to the same page in the other language (also in the mobile menu). Header, mega menu, footer, buttons, forms, image alt text, schema names and meta titles are all translated. Anchors (`#faq`, `#transport` …) are the same in both languages.
- **SEO for the two languages:** `<html lang>` is `en-SG` / `zh-Hans-SG`; every page has `hreflang` links to both versions plus `x-default` (English); `og:locale` + `og:locale:alternate`; the sitemap lists both with alternates. Camp `Course`/`Event` schema and quoted reviews stay in English (the original wording).
- **Contact menu** (header): "Contact" is now a dropdown with WhatsApp, Email and Book directly (ClassCard), plus a link to the full Contact page. Same in the mobile menu. (A separate WhatsApp button in the header was tried and removed at the client's request.)
- **Two floating buttons** (bottom right, every page), same pill style: "Book a camp / 预订营地" → ClassCard (`https://themindfulcamp-1.classcard.app/en/?view=Grid`), and "WhatsApp" (WhatsApp green). Both open in a new tab.
- **"New" badge removed** from the Football camp (menu, Home card and finder).
- **Camp finder on Home** ("Find the right camp / 找到合适的营地"), just under the hero: a child's-age dropdown (4–14) and a camp field you can type into (autocomplete; English or Chinese names both work) or open as a list. Matching camps appear with "Camp details" and "Book now". Keyboard and screen-reader accessible (ARIA combobox). Without JavaScript only the "Compare all camps" link shows.
- **Header at 1024–1279 px:** the yellow "Register now" button is hidden at this width only (the menu did not fit); the floating "Book a camp" button covers booking there.
- **404 page** shows English and Chinese on the same page.
- `llms.txt` points to the Chinese site; `llms-full.txt` stays English only.

### Chinese translation: needs a native-speaker review
All Chinese copy is **NEW** (machine-assisted translation by us, not the client's wording, except where reused from the old Chinese page). Please have a native speaker review it before launch. Files: `src/content/pages/*.zh.ts`, `src/content/shared.zh.ts`, `src/data/camps.zh.ts`, `src/i18n/ui.ts`, `src/data/nav.ts` (zh block). Testimonials are translated and marked "以上评价原文为英文，由我们翻译成中文。"

Wording to check in particular:
- Camp and programme names: 河流营, 高山营, 猎鹰营, 探险与过夜营, Mindful 学术营, 成长营 Resilient Child Camp, 足球探险营, 奥林匹克营, 游泳营; the 10-week programme as "Resilient Child 十周课程".
- Resilient Child Program: "(4th Good Friday Weekend no session)" was read as Saturday 4 April (4月4日为耶稣受难节周末，不上课); "We live it." → 我们每天都在实践它。
- Holiday Camps: "Football x TMC 足球营", "英语营" (the old Chinese page said 英语提高营), "ASCENT 探险营", "女孩营 / 男孩营"; theme names 戏剧——舞台小明星, 城市小农夫, 玩转科学, 走进自然, 宠物疗愈; Changi Cove Hotel → 樟宜湾酒店; field-trip places (KIDSTOP 儿童科学馆, 滨海堤坝, 星耀樟宜 Canopy Park, 拉撒路岛, 铁路走廊; Enabling Village left in English).
- SEL competencies: 自我觉察, 自我管理, 社会觉察, 人际关系技能, 负责任的决策.
- The old Chinese page used 成长突破营 for the 5-day/1-night camp; the new site uses 成长营 for the Resilient Child Camp. Confirm both names.
- About Us: roles 营地总监 / 营地经理 / 营地组长 / 资深营地导师 / 营地导师; "Our 'Why'" → 我们的"初心"; "Trained to Care, Committed to Excellence" → 用心关爱，追求卓越; Sponsor-An-Iftar → 开斋餐赞助.
- Contact: the Chinese at-a-glance block reads "WhatsApp only" as "不接听电话" (no phone calls). Please confirm that is correct.
- Contact form errors come from `/api/contact` in English. On `/zh` they are translated in the browser from a lookup table in `src/content/pages/contact.zh.ts`; if the API wording changes, update that table.
- Privacy Policy and Terms are still placeholders, in both languages.
- Swiss Club / Dulwich: new Chinese names 多元运动营 (Multi Sports Camp), 女孩营, 高山过夜营 (Sleepover Camp Mountain), 戏剧英语营 English Thru Drama, 足球营; hero titles "瑞士俱乐部假期营" / "德威国际学校（新加坡）假期营". The images with English text baked in (fun facts, date poster) are unchanged; only their alt text is translated.
- **Home hero (desktop):** headline and subheading are centred and wider. The subheading shows the key facts in bold yellow: "**Holiday Camps, Summer and Spring Break Camps** for kids **ages 4 to 14**!" (same words; Chinese: 为**4至14岁**孩子开设的**假期营、夏令营和春假营**！). Mobile keeps the left-aligned layout, with the same bold words.

### Round 3 (21 Dec 2026)
- **"Enrolment dates" section removed from every page** (Holiday Camps, Swiss Club, Dulwich, Multi-Sports, Resilient Child, Resilient Child Camp), in English and Chinese. The camp-dates colour-key poster went with it. Booking stays available from the floating "Book a camp" button, the camp cards and the header.
- **Home hero subheading:** only "for kids ages 4 to 14!" is bold yellow; "Holiday Camps, Summer and Spring Break Camps" is regular white (Chinese: 为4至14岁孩子 highlighted).
- **Contact, Campsite Location:** the Google Maps for Swiss Club and Dulwich now show straight away (lazy-loaded when scrolled to), instead of behind a "Show map" button. Note: Google Maps can set cookies; mention it in the privacy policy.
- **Floating buttons (tablet/desktop):** "Book a camp" and "WhatsApp" are now the same width.
- **"At a glance" renamed "Quick facts"** (Chinese: 快速了解) on every page. **Home:** the awards / trust logos (Readers' Choice, Sassy Mama, ACA, Child Safeguarding) now sit directly under Quick facts.
- **Phones:** "Book a camp" and "WhatsApp" sit side by side in a bar fixed to the bottom of the screen. Tablet/desktop keep the two floating pills.
- **Home, camp sections:** "Our Multi Activity Camps" is renamed **"Our Holiday Camps"**, subtitle NEW: "Multi-activity camps for ages 4 to 14: the most fun and engaging holiday camps in Singapore!". Multi Sports subtitle NEW: "Sport in the morning with expert coaches – football, swimming or tennis – and camp fun in the afternoon. For ages 5 to 14." (Chinese versions too.)
- **Camp cards:** only "Book now" and "WhatsApp" (opens WhatsApp with "Hi! I'd like to know more about <camp>." typed in). The Swiss Club / Dulwich buttons are gone; the locations are still listed on the card, and the camp name links to its full description.
- **"Olympia" → "Camp Olympia"** on its Home card.
- **Home "Enrolment dates" section removed.** The same band is still on Holiday Camps, Swiss Club and Dulwich.
- **Mega menu icons** are blue instead of orange on beige.
- **Camp facts in one format everywhere** (Home cards, Camps menu, camp finder, comparison table), built from `camps.ts`: **age** ("Ages 4–6" / "4–6岁"), **short description**, **days and "from" price** ("5 days · from $750" / "5天 · $750起"). Cards show title, age, description, days · price, locations, then Book now / WhatsApp. The old per-card price lines ("5 days with sleepover: $780", "5 days: From $780") are replaced by the single "from" price; the sleepover price is still on the camp pages. The short menu descriptions are NEW copy (`menuBlurb` in `camps.ts` / `camps.zh.ts`).
- Ages come from `camps.ts`: Football 5–12, Olympia 10–12, Adventure & Overnight 8–12. The Sports page says Football 4–12 and Olympia 6–12, and the Adventure card text says 7–14: please confirm the right ranges.
