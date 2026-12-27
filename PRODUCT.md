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

Visitors come on phones and desktops, often in a short pause during the day. Main flow on the page: Hero → Mood check-in (วันนี้ใจเป็นยังไงบ้าง?) suggesting a next step per mood → 1-minute break (breathing, 5-4-3-2-1 grounding, quote card) → Articles (บทความ) → Good Stories garden (สวนเรื่องดี ๆ) with tag filters, a story form and reactions (กอด / ดีใจด้วย / ฉันก็เคย) → Footer with disclaimer and hotline. A search box above the articles finds them by title, description or content. Clicking an article opens its own page (`/post/:postId`) to read it in full, copy the link (confirmed with a toast) or share it; liking and commenting ask the visitor to log in (simulated accounts). Logged-in visitors can edit their profile and photo (`/profile`), change their password after confirming (`/reset-password`) and open notifications from the NavBar. The admin panel (`/admin`) manages articles (search, filter, draft or publish, edit, delete) and categories; published changes show on the site right away. Members write articles in `/my-articles` and send them for review; an admin publishes them or returns them with a note. Garden stories need no account; writers can delete their own. Unknown URLs show a Not Found page.

## Capabilities and Constraints

- Stack: React 19 + Vite, Tailwind CSS v4, shadcn/radix UI, lucide-react icons. Frontend only; no backend yet.
- Built by a student learning React: code should stay readable and explainable.
- Not working yet (planned for later):
  - Real accounts: `/signup` and `/login` are a simulation (`src/auth/`). Accounts, profile edits, photos, likes and comments live in React state only and disappear on refresh; passwords are never written to storage.
  - Notifications are sample data (`src/data/notifications.js`), labelled "ตัวอย่าง"
  - Admin changes live in memory (`src/api/posts.js`, `src/api/categories.js`) and reset on refresh. The `/admin` role check (`role` on the account) is client-side only; a backend must enforce it
  - Saving stories (new garden stories are visible only to the writer and lost on refresh)
  - About page (the `#about` link has no content)
- NavBar active state is hard-coded.

## Brand Commitments

- Name: Friendly Heart. Logos: `src/assets/logo-full.png`, `src/assets/logo-icon.png`.
- Language: Thai first (`lang="th"`), with short English touches.
- Voice: warm, soft and caring, like a kind friend. Short sentences, gentle particles (นะ), never judging or pushy (e.g. "วันนี้แค่ผ่านไปได้ ก็เก่งมากแล้ว").
- Disclaimer must stay: "Friendly Heart เป็นพื้นที่ให้กำลังใจ ไม่ได้แทนการปรึกษาผู้เชี่ยวชาญ", together with the 1323 mental-health hotline (24 hrs).

## Evidence on Hand

- Article cards: `public/posts.json` with images in `public/images/posts/` (sample content), loaded over HTTP with axios in `src/api/posts.js`.
- Moods and suggestions: `src/data/moods.js`. Quotes: `src/data/quotes.js`.
- Garden stories, tags and reactions: `src/data/stories.js` (sample stories, not real user posts).
- No real users, testimonials, statistics or partnerships yet. Do not invent them.

## Product Principles

1. Rest comes first: every action should be small, quick, and possible without an account.
2. Gentle, never pushy: no pressure, guilt or alarming language.
3. Always show a way to real help: the disclaimer and the 1323 hotline stay easy to find.
4. Feelings are welcome as they are: every mood gets an accepting answer and a next step.
5. Keep it simple enough for a learner to build and explain.

## Accessibility & Inclusion

Visitors of all ages, including people who may be in a fragile state: keep text readable in Thai, calm interactions, and screen-reader labels (already used, e.g. `aria-label` in Thai). No formal standard has been chosen yet.
