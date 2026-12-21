# CHANGES

Everything that differs from the live Wix site, plus open questions for the client.
Status: **Steps 1–3 done** (scaffold, header + mega menu, footer, Home page). The other 10 pages, the SEO/AI layer and QA are still to come.

---

## 1. Typo fixes (copy otherwise word for word)

| Page | Was | Now |
|---|---|---|
| Home, Camp Mountain card | 5 days with sleeover: $780 | 5 days with sleepover: $780 |
| Home, Summer panel | ASCENT (8 - 14 y.0 | ASCENT (8 - 14 y.o) |
| Home, Summer panel | Earthopia (Dr.Suess) | Earthopia (Dr. Seuss) |
| Home, all camp cards | `5 days:  $750` (double space, stray zero-width characters) | `5 days: $750` |
| Contact / footer address | 36 Swiss Club, Singapore 288139 | 36 Swiss Club Road, Singapore 288139 |

## 2. Structure and link changes

- **Heading levels fixed, wording unchanged.** Home hero headline H2 → **H1** (the only H1). Section titles are H2. Camp, location and feature titles H4 → H3. Testimonial names are no longer headings.
- **Home "VIEW OUR CAMPS"** linked to the Home page itself. It now jumps to the camp cards (`/#camps`).
- **Home Summer panel "Learn More"** linked to the Home page itself. It now goes to `/holiday-camps-singapore`.
- **Home camp cards** now show a **Book now** button (each camp's ClassCard link) alongside the location buttons, so every card links to both its location page and booking.
- **Google Reviews button** label: "Read More: Google Review" → "Read more Google reviews".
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

All 11 page slugs are unchanged, including `/新加坡儿童夏令营-7月至8月`. Confirm the redirects on the first Vercel preview deployment.

## 5. Questions for the client and missing items

1. **Social profile URLs.** The live site footer could not be read from the build environment. `src/data/site.ts` holds best-guess Instagram / Facebook / LinkedIn / YouTube URLs. **Confirm before launch**: they also feed the `sameAs` schema.
2. **Enrolment dates poster** (`homepage_27`, `oct-dec-camps_27`). The image file only contains the "Camp Dates" colour key; there are no dates in it. The Home page shows the key and links to the holiday camps page. Please send the dates (or the full poster). With dates in `camps.ts`, each camp week also gets `Event` schema.
3. **FAQ answers.** The content files list the FAQ questions (Holiday Camps, Parent Info) but not the answers. They are needed for those pages and for the `FAQPage` schema.
4. **Conflicting camp facts on the live site.** The Home page values are used for now:
   - Camp Falcon: ages 10–14 (Home, Swiss Club, Dulwich) vs 10–12 (Holiday Camps page)
   - Camp Olympia: ages 10–12 (Home) vs 6–12 (Multi-sports page). Location assumed Swiss Club
   - Football: ages 5–12 (Home) vs 4–12 (Holiday Camps, Multi-sports) vs 7–14 (Dulwich page, which also lists a $500 half-day option)
   - Swim Camp: ages 7–14 (Home, Multi-sports) vs 8–14 (Dulwich page). Location assumed Dulwich ("Swimming@Dulwich" in the dates key)
   - Adventure & Overnight: "Ages 8 to 12" vs "older campers aged 7-14" in the same card
   - Mindful Academy: ages 8–12 (Home) vs 7–12 (Swiss Club page)
   - Resilient Child Camp: ages 7–12 (Home) vs 7–14 (Summer panel)
5. **Campus coordinates.** Not in the content, so `LocalBusiness` schema has no `geo` yet. Add verified lat/lng in `site.ts` if wanted.

## 6. Assumptions and technical notes

- **Campus schema type:** each campus is a `ChildCare` (a `LocalBusiness` subtype) named "The Mindful Camp at Swiss Club" / "… at Dulwich College", linked to the `Organization`.
- **Reviews schema:** only the four real Home testimonials are marked up as `Review`. There is no `AggregateRating`.
- **Images:** `/images` is never modified. `npm run prepare:images` (runs automatically before `dev` and `build`) copies it to `src/assets/images/`, shrinking anything over 2560px (JPEG q85, PNG lossless). One exception: `homepage_5.png` (award logo) is trimmed of its large transparent margin. `src/assets/images/` is git-ignored because it is generated.
- **Still to do in step 4:** SEO-friendly output image file names, `multi-sports_2.gif` → MP4/WebM, downloading the Wix PDFs to `/public/files/`, `llms.txt` / `llms-full.txt`, the remaining 10 pages.
