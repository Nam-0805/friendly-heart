---
name: Friendly Heart
description: พื้นที่พักใจ · a soft place for your feelings
colors:
  sage: "#CFE2B8"
  sage-dark: "#A9C98A"
  leaf: "#4C6A34"
  blush: "#FBE3E6"
  heart: "#D98C9A"
  heart-fill: "#F4A9B5"
  rose: "#B05568"
  butter: "#FFE29A"
  cream: "#FFF6DC"
  butter-light: "#FFFCEB"
  petal: "#FFF1F2"
  peach: "#FFF0E4"
  sky: "#E7F1FB"
  paper: "#FAF6EF"
  cocoa: "#3B2E26"
  cocoa-soft: "#6A5A4E"
  white: "#FFFFFF"
typography:
  display:
    fontFamily: "Mali, cursive"
    fontSize: "3.75rem"
    fontWeight: 600
    lineHeight: 1.4
  headline:
    fontFamily: "Mali, cursive"
    fontSize: "2.25rem"
    fontWeight: 700
    lineHeight: 1.25
  title:
    fontFamily: "Mali, cursive"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.375
  body:
    fontFamily: "IBM Plex Sans Thai, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.625
  label:
    fontFamily: "IBM Plex Sans Thai, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: 1.43
  caption:
    fontFamily: "IBM Plex Sans Thai, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1.33
rounded:
  field: "18px"
  card: "22px"
  pill: "9999px"
spacing:
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "24px"
  xl: "40px"
  section: "80px"
components:
  button-primary:
    backgroundColor: "{colors.sage}"
    textColor: "{colors.cocoa}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "12px 28px"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.sage-dark}"
    textColor: "{colors.cocoa}"
  button-secondary:
    backgroundColor: "{colors.white}"
    textColor: "{colors.cocoa}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "12px 28px"
  chip-filter:
    backgroundColor: "{colors.white}"
    textColor: "{colors.cocoa}"
    rounded: "{rounded.pill}"
    padding: "0 20px"
    height: "44px"
  chip-filter-active:
    backgroundColor: "{colors.sage}"
    textColor: "{colors.cocoa}"
  chip-reaction-active:
    backgroundColor: "{colors.blush}"
    textColor: "{colors.cocoa}"
  card:
    backgroundColor: "{colors.white}"
    textColor: "{colors.cocoa}"
    rounded: "{rounded.card}"
    padding: "24px"
  input-textarea:
    backgroundColor: "{colors.white}"
    textColor: "{colors.cocoa}"
    rounded: "{rounded.field}"
    padding: "16px"
  nav-bar:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.cocoa-soft}"
    height: "64px"
---

# Design System: Friendly Heart

## Overview

**Creative North Star: "The Sunny Garden Path"**

Friendly Heart feels like walking slowly through a warm morning garden. The visit starts in front of a painted meadow (the Hero), then moves through small, quiet stops: a mood check-in, things to do, good stories from the garden, a card to pick, and gentle articles. At night the same garden is lit by the moon. Each section is a stop on the path. The background colors shift softly from one to the next like light changing through the day: butter light, then petal pink, peach, butter light again, petal pink and peach. Nothing shouts. Every stop asks for only one small action.

The look is warm, soft and friendly but still grown-up. Pastel surfaces sit on warm off-white paper. Text is always warm cocoa brown, never pure black. Headings are written in a rounded hand-written Thai font, as if a kind friend wrote them. Long text and controls use a clean, highly readable Thai sans so the page stays calm and easy to scan.

This system deliberately rejects four looks: a hospital or clinic (cold white and blue, medical), a loud tech app (neon, purple–blue gradients, urgency), something too childish or cartoon-heavy (cute until adults stop taking it seriously), and a dense news board (crowded, many columns, stressful).

**Key Characteristics:**
- Warm pastel surfaces on cream/paper, cocoa-brown text, no pure black.
- Hand-written Mali headings + IBM Plex Sans Thai body.
- Soft, fully rounded shapes: pill buttons and chips, 22px cards.
- Light, low shadows that lift a little on hover.
- One action per section, generous space between sections.
- Gentle, optional motion that respects reduced-motion settings.

## Colors

A warm garden palette: sage for growth and action, blush and heart-pink for care, butter and cream for sunlight, sky for calm, and cocoa for all text.

### Primary
- **Sprout Sage** (#CFE2B8): the main action color. Fills primary buttons (พักใจ 1 นาที, เริ่มหายใจ, แบ่งปันเรื่องดี ๆ, สมัครสมาชิก), active filter chips, category tags, and the breathing circle (at 50%).
- **Grown Sage** (#A9C98A): hover state of sage buttons, borders of active/selected items, and the breathing circle ring.
- **Leaf Green** (#4C6A34): text-level green for links (ดูทั้งหมด, ดูเรื่องดี ๆ ทั้งหมด) and breathing-circle text; the only green dark enough for text.

### Secondary
- **Petal Blush** (#FBE3E6): care and warmth. Quote card, the highlight behind "good things" in the Hero, active reaction chips, and section gradients.
- **Heart Pink** (#D98C9A): heart icons and the border of a pressed reaction. **Heart Fill** (#F4A9B5) fills a saved heart.
- **Rose** (#B05568): the brand name "Friendly Heart" in the NavBar and link hover color in the Footer.

### Tertiary
- **Morning Butter** (#FFE29A): sunlight accent. Grounding card (at 50%), the "ตัวอย่าง" / "เห็นเฉพาะคุณ" pills (at 60%), article cover backgrounds.
- **Clear Sky** (#E7F1FB): calm. The "waiting for review" status in the admin panel; no longer a section background.

### Neutral
- **Garden Cream** (#FFF6DC): warm cream accent: the lower part of the Footer and the garden rules card.
- **Butter Light** (#FFFCEB): Hero background and flower-field canvas, start of the mood section, and the articles section.
- **Petal Mist** (#FFF1F2): pale pink between sections (end of mood, start of break), and the top of member, article, sign-up and about pages.
- **Peach** (#FFF0E4): middle of the break section, end of the articles section and of the garden page, and the top of the Footer (which fades to Garden Cream).
- **Apricot** (#F6B99C): the selected topic chip and the focused field border in the garden story form.
- **Warm Paper** (#FAF6EF): page background and the NavBar (at 90% with blur).
- **Cocoa** (#3B2E26): all main text and headings. Also used at 10–15% opacity for hairline borders and at 5% for quiet hover backgrounds.
- **Soft Cocoa** (#6A5A4E): secondary text: subtitles, hints, captions, author/date, counters.
- **White** (#FFFFFF): cards, inputs and unselected chips, often at 60–90% so the pastel behind shows through.

### Night
Night mode is the same set of components with different values: `.dark` in `src/index.css` overrides the color tokens.
- **Night Sky** (#171131): page background. **Menu** (#2C225C): NavBar. **Night card** (#261D50): the `surface` token, which is white by day.
- **Moonlit Green** (#B9EAAA): the `heading` and `leaf` tokens, so headings and links match.
- Text is pale lilac (#EAE4F7, secondary #BDB2DE); sage buttons turn deep green (#3A6444) with light text.
- Photos and paintings use `dim-at-night` (18% darker). The meadow gets a moon, stars and slow fireflies (`NightSky.jsx`).

### Named Rules
**The Token Rule.** Use a token (`bg-surface`, `text-heading`, `bg-honey-light` …), never `bg-white` or a raw hex, unless the color must stay the same day and night.

**The Warm Ink Rule.** By day all text is cocoa (#3B2E26) or soft cocoa (#6A5A4E). Never use pure black or cold gray.

**The Changing Light Rule.** Each full-width section uses a vertical gradient whose last color equals the next section's first color (home: paper → peach at the end; break: petal → peach; articles: butter-light → peach; garden: paper → peach; Footer: peach → cream), so section edges never show a hard line.

**The Sage Means Go Rule.** Sage fill is reserved for the main action and the selected state. Don't use it for decoration.

## Typography

**Display / Heading Font:** Mali (fallback: cursive). Rounded, hand-written Thai and Latin letters that feel personal, like a note from a friend.
**Body / Label Font:** IBM Plex Sans Thai (fallback: sans-serif). Clean, open Thai letterforms that stay readable at small sizes.

Both are loaded from Google Fonts in `index.html` (Mali 400/600/700, IBM Plex Sans Thai 400/500/600). Thai needs taller line heights than Latin, so display and body text keep generous leading.

### Hierarchy
- **Display** (Mali 600, 2.25rem mobile → 3rem → 3.75rem desktop, line-height 1.4): Hero headline only.
- **Headline** (Mali 700, 1.875rem → 2.25rem at md, line-height 1.25): section titles (วันนี้รู้สึกยังไงบ้าง, มุมพักใจ 1 นาที, บทความ, สวนเรื่องดี ๆ).
- **Title** (Mali 600–700, 1.125–1.25rem, line-height 1.375): card titles, the quote text, the story form heading, breathing-circle text.
- **Body** (IBM Plex Sans Thai 400, 1rem, line-height 1.625): story text, mood messages, Hero subtitle (1.125rem at md).
- **Label** (IBM Plex Sans Thai 600, 0.875rem): buttons, chips, nav links, section subtitles (400 weight, soft cocoa).
- **Caption** (IBM Plex Sans Thai 400, 0.75rem): small notes, author line, quote-card label, footer credit.

### Named Rules
**The Hand-and-Print Rule.** Mali is only for headings and short emotional lines (titles, quotes, the brand name). Anything people read at length or tap (body text, buttons, chips, forms) uses IBM Plex Sans Thai.

## Layout

- **Container:** centered, max width 1152px (`max-w-6xl`) with 24px side padding. Section backgrounds run full width; the content stays in the container.
- **Section rhythm:** 80px top and bottom padding per section; 40px between a section heading and its content; 24px between cards.
- **Headings:** centered for the calm, guided stops (Mood, Break); left-aligned for browsable lists (Articles, Stories) with a "see all" link on the right.
- **Grids:** Mood faces 3 columns on mobile, 6 from md. Break section: breathing card centered (max 672px), then one horizontal row of equal-height cards (82vw, max 360px) inside 1152px. Articles 1 column (centered, max 448px) on mobile, 2 from md. Garden page: one column, plus the signpost (200px) from lg and the care column (276px) from xl.
- **Breakpoints:** Tailwind defaults: sm 640px, md 768px, lg 1024px. The desktop menu appears from xl (1280px), so both languages fit on one line; the brand text appears from sm.
- **Anchors:** sections use `scroll-mt-20` so the sticky 64px NavBar never covers a heading.

## Elevation & Depth

Elevation is light and low: cards float just a little above the pastel ground, and hover lifts them slightly. Layering mostly comes from tone (white or translucent white cards on pastel gradients); shadows only add a soft hint.

**Shadow Vocabulary**
- **Rest** (`0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)`): resting cards: breathing, grounding, quote, story, form, mood buttons, hotline card.
- **Lift** (`0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)`): hover on blog cards and the hotline card, and the selected mood.
- **Hover rise**: cards that can be clicked move up 4px on hover (only when motion is allowed).
- **NavBar**: 90% paper with backdrop blur and a 10% cocoa bottom hairline; sticky at the top.

### Named Rules
**The Barely-There Shadow Rule.** Only the Rest and Lift shadows exist. No large, dark or colored shadows, and no glow effects.

## Shapes

Everything is soft and round, like petals and pebbles.
- **Pill (9999px):** all buttons, filter chips, reaction chips, category tags, icon buttons.
- **Card (22px):** all cards, the mood message box, the empty state, and the hotline card.
- **Field (18px):** the story textarea and the Hero "good things" highlight.
- **Circle:** mood faces, story tag icons, the breathing circle.
- **Borders:** 1px hairlines in cocoa at 10–15%; selected states use a 1px sage-dark (or heart for reactions) border instead.

## Components

### Buttons
Soft, round and inviting; never sharp or loud.
- **Primary:** sage fill, cocoa text, semibold label, pill shape, 44–48px tall (12px × 28px padding in the Hero, 10px × 20px for inline actions). Hover: grown sage. Disabled: 10% cocoa fill, soft cocoa text, not-allowed cursor.
- **Secondary:** 80% white fill with a 1px grown-sage border, cocoa text, pill. Hover: solid white.
- **Soft button:** 80% white on a pastel card (สุ่มการ์ดใหม่), pill, 40px tall.
- **Text link:** leaf green, semibold, underlined with 4px offset, with a chevron; hover turns cocoa.
- **Icon button:** 44px round hit area, transparent; hover shows a 5% cocoa background.

### Chips
- **Category filter** (`CategoryFilter.jsx`, used by Articles): from md up, 44px pill buttons sit in a tray (cocoa at 5%, 22px radius, 6px padding). The selected button has a sage fill (darker than the tray), is semibold, and uses the `disabled` attribute so it cannot be clicked again. Unselected buttons are transparent and turn 80% white on hover (lighter than the tray). Below md, the buttons become a shadcn `Select`: a 48px white pill trigger, with a white 18px-radius menu whose items highlight in sage-light.
- **Reaction chip:** 44px pill (กอด / ดีใจด้วย / ฉันก็เคย), never with a count, so stories are not compared. Pressed: blush fill and heart-pink border.
- **Tag chip (form):** 44px pill with a colored dot per tag. Selected: sage-light at 60% with a leaf border.
- **Signpost filter** (`GardenFilter.jsx`, garden page only): wooden arrow planks on a post from lg up, tilted and pointing left and right in turn. It stays on screen while scrolling, planks lift 2px on hover and press in on click, and the active one is Sage Dark with a check; a scrolling row of pills below lg.
- **Category tag:** small pill, sage at 50%, caption-size semibold text.

### Cards
- **Content card:** white (or 60–90% white), 22px radius, 24px padding, Rest shadow. Blog cards have a 176px cover on top (image, or a pastel cover with a thin flower icon), a 10% cocoa border, and a peach heart pill with the like count; on hover they rise 4px with a soft green-grey shadow. The "View more" button under them is a white pill in Mali with a daisy, followed by a line inviting readers to the garden.
- **Break corner cards:** grounding card (#FBF0C4) with five tick rows (ticked: pale sage, struck through, Fern check) and a running count; quote card (#F8D9E7) with a white panel, a cosmos and a pink shuffle pill. Animal card (#DCEBD0, Fern pill) and flower card (#E6DDF3, violet #7A5FB0 pill) draw a friend for today from 20 animals (`companions.js`) or 24 flowers (`flowers.js`, shared with the garden): picture, name, meaning and one kind line, never the same one twice in a row. Card titles are tuned to each card's color.
- **Carousel (`Carousel.jsx`):** a native horizontal scroller with snap and no autoplay. Edges fade only on the side that still has cards. Round white 48px arrows overlap the edges at mid-height from md and sit under the cards on phones; at an end the arrow dims.
- **Language switch (`LanguageSwitch.jsx`):** plain text pair ไทย / ENG at the right end of the NavBar on every screen size (and in the admin panel). The language in use is bold cocoa, the other soft cocoa; 44px targets.
- **Flower pages (`FlowerPages.jsx`):** the garden's 24 flowers in 3 swipeable pages of 8 (4 × 2), with 44px arrows and page dots below. It opens on the page of the current flower. Shares `useCarousel.js` with the carousel.
- **Mood button:** a card-like button with a drawn mood face (56px), rising on hover, a grown-sage border and Lift shadow when selected.

### Inputs
- **Textarea:** white, 18px radius, 1px 15% cocoa border, 16px padding, soft cocoa placeholder at 70%. Focus: border turns grown sage. A character counter (e.g. 0/500) sits below on the right.
- **Article search (`SearchBox.jsx`):** 48px white pill input beside the category filter (above it on phones). Results open in a white 18px-radius list with 44px rows that turn sage-light on hover; loading, empty and error messages use the same panel.
- **Toast (Sonner, set up in `Layout.jsx`):** bottom right, 18px radius, cocoa text; sage for success, blush for errors, with a close button.
- **Checkbox:** native, 16px, sage-dark accent color.

### Navigation
- **NavBar:** sticky, 64px tall, translucent paper with blur. Logo icon + Mali brand name in rose on the left; bold text links in soft cocoa in the middle (lg+), each a 44px pill: Fern (#5F8F52) with white text when active, pale sage with leaf text and a 2px rise on hover. There is no Home link; the logo goes home. The search icon links to the search box on `/articles`. The day/night switch (`ThemeSwitch.jsx`) names the mode it changes to: a night-blue pill by day, a yellow one at night, icon only below xl; the page cross-fades in 0.6s. Logged out: a bold leaf เข้าสู่ระบบ link and a Fern สมัครสมาชิก pill with white text. Logged in: a bell (small rose dot when something is unread, no number) and the user's avatar and name, which open the account menu (`AccountMenuItems.jsx`). Below lg, a 44px menu button opens a shadcn `DropdownMenu` (white, 18px radius, 44px items) with the section links, the account items and a "สายด่วนสุขภาพจิต 1323" call link.
- **Footer:** peach fading to cream, three columns from md (full logo, disclaimer and credit / link list titled เดินชมสวน / white 1323 hotline card with a large bold number), closed by a row of the first eight garden flowers. A butter pill under the credit opens the support dialog (`SupportDialog.jsx`).

- **Article page (`PostPage.jsx`):** cover on top, a reading column with the Markdown body (`.markdown` in `index.css`: Mali headings, leaf bullets and links, blush quote box), and a white author card beside it (below the comments on phones). Under the text, a tray holds the like, copy-link and share pills.
- **Login dialog (`LoginDialog.jsx`):** white shadcn `AlertDialog` shown when a visitor tries to like or comment. A sage pill leads to sign up and a text link to log in; closing returns focus to the control that opened it.
- **Sign up and log in pages (`AuthCard.jsx`, `FormField.jsx`):** one white card centered on the section gradient, 48px fields with 18px radius, errors in rose text under the field with a rose border, and a butter note saying accounts are a trial. Sign up ends on a success state with a leaf check icon.
- **Member pages (`MemberLayout.jsx`):** a 14rem sidebar (avatar, name, pill links; the current page is sage) beside one white card. Below md the links become a row above the card. The profile form saves with a toast; changing the password asks first in a white `AlertDialog` (`ConfirmDialog.jsx`, shared with the admin panel; deleting uses a rose button).
- **Admin panel (`AdminLayout.jsx`):** its own shell without the site NavBar and Footer. A 17rem peach sidebar (sage pill for the current page) sits beside a paper work area; below lg it becomes a top bar with a dropdown. Every page starts with `AdminHeader`: Mali title on the left, actions on the right. Lists are white rounded tables with paper stripes that stack into two lines on phones. Status badges use color, an icon and text: butter draft, sky waiting for review, blush returned, sage published. A sky strip above the list points to articles waiting for review.
- **Avatar (`Avatar.jsx`):** round photo, or a person icon on butter when there is none.
- **Not Found page:** rose alert icon, short Mali heading and one sage pill back to the home page.

### Signature Components
- **Garden meadow (`GardenPage.jsx`, `components/garden/`):** a painted flower-meadow landscape, shared only with the home Hero. Each story stands in it as one flat, round-petalled SVG flower with a white name pill above it (butter for the visitor's own); positions come from `gardenField.js`. Flowers sway, and one butterfly and a few petals drift past (hidden with reduced motion). The grass fades into `bg-garden` (paper → peach). Under the field, the pills ตอนนี้ / 10 / 100 / 500 / 1,000 fill it with simulated flowers (`FlowerSimulation.jsx`, a canvas); the default is always the real field, and a note says which flowers are simulated.
- **Garden story form (`StoryForm.jsx`):** the visitor's flower floats gently beside the title, a peach text area holds the counter, topics are apricot chips, and the submit button is full width. All text stays cocoa. Buttons and signs on this page use Mali, an exception to the Hand-and-Print Rule.
- **Story card (`StoryCard.jsx`):** the writer's flower sits on a stem that runs down the left side into a mound of soil; replies are pale green notes joined to the stem by leaves.
- **Care notice (`CareNotice.jsx`):** appears before sending. Crisis: petal card, heart border, a sage "โทร 1323" button, and a quiet button to continue anyway. Harsh words: cream note asking for a kinder wording. Never red, never scolding.
- **Painted Hero (`HeroSection.jsx`):** the garden painting with a cream wash behind the text (night blue at night) and a few flowers that float slowly.
- **Home stops:** `GardenNumbers` (four counted numbers), `ActivitySection` (four cards that rise on hover), `LatestStories` (the shared Carousel; each card opens that story in the garden), `PickCardSection` (three cards to turn over), `FeaturedArticles` (one large `BlogCard` whose image fills the card, two small ones).
- **Petal Trail (`PetalTrail.jsx`):** a few petals fall behind the mouse on the home page and over the garden painting. Mouse only, never blocks clicks, off with reduced motion.
- **Breathing Circle (`BreathingCard.jsx`, `useBreathing.js`):** box breathing, 4 rounds (64 seconds) of four 4-second phases: inhale (grows), hold, exhale (shrinks), rest, each counting 4 to 1 inside a dashed ring. The circle and the whole section background cross-fade per phase: cream, pale green, peach pink, pinkish lilac. Round dots, stop and restart; the end suggests the garden or articles. With reduced motion the circle keeps its size.
- **Mood Faces:** hand-drawn SVG faces on pastel circles, one per mood (เหนื่อย, กังวล, เหงา, เศร้า, …).
- **Flower Scatter (section backgrounds):** small still flower heads (weighted toward pink and white) are scattered behind the content: heaps in the four corners of the break section (bottom corners only on mobile), light columns down both sides of the articles page (xl and up), kept inside the empty margin. Positions are seeded, so the pattern is the same on every visit. All of it is `aria-hidden` and clipped by the section wrapper.

## Do's and Don'ts

### Do:
- **Do** use cocoa (#3B2E26) for text and soft cocoa (#6A5A4E) for secondary text on every surface.
- **Do** keep sage (#CFE2B8, hover #A9C98A) for the main action and selected states.
- **Do** write headings and short emotional lines in Mali, and everything people read at length or tap in IBM Plex Sans Thai.
- **Do** round everything: pills for buttons and chips, 22px for cards, 18px for fields.
- **Do** chain section gradients so the last color of one section is the first color of the next.
- **Do** reuse the shared flower set (`src/components/garden/flowerTypes.js`) and `FlowerScatter` for any new flower detail, and keep it still, small and behind content.
- **Do** keep tap targets at least 44px tall for main buttons and filters, and use `aria-pressed` for toggle chips.
- **Do** show keyboard focus with the global 2px leaf outline (`:focus-visible`, 2px offset); never remove it with `outline-none`.
- **Do** mark features that are not built yet as disabled with a "เร็ว ๆ นี้" badge instead of dead links.
- **Do** respect `prefers-reduced-motion` for every animation (floating flowers, mouse petals, fireflies, breathing circle, hover rise).
- **Do** keep the disclaimer and the 1323 hotline visible in the Footer.

### Don't:
- **Don't** make it look like a hospital or clinic: no cold white-and-blue medical look.
- **Don't** make it look like a loud tech app: no neon colors, purple–blue gradients or urgent badges.
- **Don't** make it too childish or cartoon-heavy; cute details stay small and soft.
- **Don't** pack it like a news board: no dense multi-column grids or crowded text.
- **Don't** use pure black text, gray-on-gray text, or heavy dark shadows.
- **Don't** put long paragraphs in Mali.
- **Don't** add sharp corners or new radius values outside 18px, 22px and pill.
