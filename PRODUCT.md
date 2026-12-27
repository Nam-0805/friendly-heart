# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Thai-speaking people of any age who feel tired, stressed, anxious, lonely or sad and want a short, low-pressure place to rest their mind for a moment. They arrive without an account and usually stay only a few minutes: check in with their mood, take a one-minute break, read something gentle, or share/read small good stories from others.

## Product Purpose

Friendly Heart (พื้นที่พักใจ · a soft place for your feelings) is a small website that offers emotional comfort and small self-care actions. It started as a React course assignment and is intended to grow into a site real people use (deploy target: Vercel).

Success means: the assignment is complete and working, and visitors leave feeling a bit lighter after one quick visit, with a clear way to get professional help if they need it.

## Positioning

Not a therapy or clinical tool. A gentle, friendly Thai-language space built around tiny actions anyone can do in about a minute, without signing up ("ทำได้ทุกที่ ไม่ต้องสมัครสมาชิก"), plus a community "garden" of small good stories.

## Operating Context

Visitors come on phones and desktops, often in a short pause during the day. Home page flow: Hero → numbers counted from the site's own data → Mood check-in (วันนี้รู้สึกยังไงบ้าง) suggesting a next step per mood → four activities (break, garden, articles, shopping) → latest garden stories → pick an encouragement card → recommended articles → Footer with disclaimer and hotline. `/break` holds the 1-minute break (breathing, then a row of cards to swipe: 5-4-3-2-1 grounding, quote, animal friend of the day, flower of the day with its meaning). `/articles` lists every article with search, category filter and View more. `/shopping` (ช้อปปิ้งฮีลใจ) only says "เร็ว ๆ นี้" for now. The menu has no Home link; the logo goes home. A day/night switch sits in the NavBar and the admin panel: the first visit follows the system setting, then the choice is remembered in localStorage. The Good Stories garden (สวนเรื่องดี ๆ) has its own page (`/garden`): a painted meadow where one story is one flower, a personal flower to choose, a story form with an optional picture, tag filters and saved stories, reactions without counts (กอด / ดีใจด้วย / ฉันก็เคย) and short, kind conversations under each story. Anonymous stories are always dandelions. Before a story or comment is sent, a simple word check offers the 1323 hotline when someone may not be coping, or asks for a kinder wording. `/about` says what the site is and is not. The search box on `/articles` finds them by title, description or content. Clicking an article opens its own page (`/post/:postId`) to read it in full, copy the link (confirmed with a toast) or share it; liking and commenting ask the visitor to log in (simulated accounts). Logged-in visitors can edit their profile and photo (`/profile`), change their password after confirming (`/reset-password`) and open notifications from the NavBar. The admin panel (`/admin`) manages articles (search, filter, draft or publish, edit, delete) and categories; published changes show on the site right away. Members write articles in `/my-articles` and send them for review; an admin publishes them or returns them with a note. Garden stories and replies need no account; writers can delete their own stories. Unknown URLs show a Not Found page.

## Capabilities and Constraints

- Stack: React 19 + Vite, Tailwind CSS v4, shadcn/radix UI, lucide-react icons. Frontend only; no backend yet.
- Built by a student learning React: code should stay readable and explainable.
- Not working yet (planned for later):
  - Real accounts: `/signup` and `/login` are a simulation (`src/auth/`). Accounts, profile edits, photos, likes and comments live in React state only and disappear on refresh; passwords are never written to storage.
  - Notifications are sample data (`src/data/notifications.js`), labelled "ตัวอย่าง"
  - Admin changes live in memory (`src/api/posts.js`, `src/api/categories.js`) and reset on refresh. The `/admin` role check (`role` on the account) is client-side only; a backend must enforce it
  - Garden stories, replies, chosen flower and saved stories (`src/api/stories.js`, `src/api/garden.js`) live in memory: visible only to the writer and lost on refresh
  - Safety needs a backend before real users come: the word check (`src/lib/checkText.js`) runs only in the browser, reporting only hides a story for the person who reports, and nobody reviews garden stories yet. The garden page says so ("เร็ว ๆ นี้")
  - The footer's support dialog (เลี้ยงกาแฟนามิ: 39, 99, 199 baht or a custom amount) shows "เร็ว ๆ นี้" where the PromptPay QR will be; no payment can be made yet
- The share-preview image URL in `index.html` uses the full domain; update it if the domain changes.

## Brand Commitments

- Name: Friendly Heart. Logos: `src/assets/logo-full.webp`, `src/assets/logo-icon.webp` (small versions the site loads); the `.png` files beside them are the full-size originals.
- Language: Thai first (`lang="th"`), with short English touches.
- Voice: warm, soft and caring, like a kind friend. Short sentences, gentle particles (นะ), never judging or pushy (e.g. "วันนี้แค่ผ่านไปได้ ก็เก่งมากแล้ว").
- Disclaimer must stay: "Friendly Heart เป็นพื้นที่ให้กำลังใจ ไม่ได้แทนการปรึกษาผู้เชี่ยวชาญ", together with the 1323 mental-health hotline (24 hrs).

## Evidence on Hand

- Article cards: `public/posts.json` with images in `public/images/posts/` (sample content), loaded over HTTP with axios in `src/api/posts.js`.
- Moods and suggestions: `src/data/moods.js`. Languages: Thai is the source text in the code, wrapped in `t("...")`; English lives in `src/language/en.js`, and article translations in the `en` field of `public/posts.json`. The choice is remembered in localStorage. Text typed by users is never translated, and editing an article drops its old translation. Quotes: `src/data/quotes.js`. Animal and flower friends: `src/data/companions.js`.
- Garden stories, tags and reactions: `src/data/stories.js` (sample stories, not real user posts, labelled "ตัวอย่าง"). Flower names: `src/data/flowers.js`; flower and meadow art: `public/images/garden/`.
- `public/images/posts/letter.jpg`: CC0 photo by Kristin Hardwick on StockSnap.
- No real users, testimonials, statistics or partnerships yet. Do not invent them. The numbers on the home page (`GardenNumbers.jsx`) are counted from the stories, articles, flowers and animals on the site.

## Product Principles

1. Rest comes first: every action should be small, quick, and possible without an account.
2. Gentle, never pushy: no pressure, guilt or alarming language.
3. Always show a way to real help: the disclaimer and the 1323 hotline stay easy to find.
4. Feelings are welcome as they are: every mood gets an accepting answer and a next step.
5. Keep it simple enough for a learner to build and explain.

## Accessibility & Inclusion

Visitors of all ages, including people who may be in a fragile state: keep text readable in Thai, calm interactions, and screen-reader labels (already used, e.g. `aria-label` in Thai). No formal standard has been chosen yet.
