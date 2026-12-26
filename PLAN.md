# Purdue JSA Run Club Website Planning

Purdue Japan Student Association Run Club. Used mostly on phones at runs.

## Theme
- Two colors only: red + white. Use red for backgrounds and buttons and white for text and the mascot, and the other way round. No third accent color; greys only for disabled states if they're really needed.
- Check that red/white text contrast meets WCAG AA (pick a red dark enough for white body text).
- Mascot: a white Shiba Inu that runs. Use it on the homepage hero, the member card and empty states.
- Mobile-first: design at 375px wide and scale up. Bottom tab bar for the main pages; tap targets at least 44px.

## Stack (Vercel + Neon)
- **Next.js on Vercel** (free Hobby tier): pages plus API routes in one project.
- **Neon Postgres** (free tier): members, runs, check-ins.
- **Email + password sign-in** through Better Auth. Officers create one-time reset links from the members list and show them in person as a QR. Emails are not verified until the club has a domain to send email from. Officers are members with `role = 'officer'`.
- **Club calendar**: events live in Neon. Officers add and delete them on the Calendar page; everyone else only sees them.

## Pages
Every page has a top bar with the club name and a Log in button, or a profile picture menu (Profile, Log out) when logged in. Officers also get an Officer tools button next to it.

| Page | Login? | What it does |
|---|---|---|
| Homepage | no | Mascot hero, next run (from the calendar), Join button |
| Calendar | no | Upcoming events as tile cards, latest first |
| Member card | yes | Digital ID: name, status, stamp collection, club mileage, check-in QR (details below) |
| Stretches | no | Rebuilt SAM routines as mobile web pages (details below) |
| Invitation card | no | Big QR pointing to `/join` (the sign-up page) with Share and Copy link buttons, for officers to show at runs and tabling |
| Join | no | Steps to register, and the form to create an account (first name, last name, email, password) |
| Welcome | yes | Shown after registering: Instagram group chat, Strava club, and a button to the member card |
| Log in | no | Log in with email and password, with a link to Join |
| About Purdue JSA | no | Who we are, officers, socials |
| Officer: scanner | officer | In-app camera QR scanner for check-ins (details below) |
| Officer: check-in | officer | Confirm screen for one scanned member (also opens from the phone camera app) |
| Officer: members | officer | Search members, set active/alumni and officer role, create password reset links |

## Member card
- Name, membership status (active/alumni, semester, dues paid).
- **Stamp collection (badges)**: every club run attended adds a stamp to an ever-growing collection grid. It opens in a pop-up from the card's "See stamps" button. No card size, no filling up, no resets. Each run can have its own stamp art; otherwise it uses the default Shiba stamp.
- **Club mileage**: the total of `distance_mi` across every run the member checked in to. One SQL sum, no stored total.
- **Share card**: the ⋯ menu makes a 4:5 picture (`/card/image`) with the display name, public handles, mileage and the 3 chosen stamps (the 3 latest if none are chosen), and opens the phone's share sheet. It never includes the check-in QR or dues status.
- **Edit profile**: the ⋯ menu turns the card into a form for a display name, Strava name and Instagram handle. Strava and Instagram each show on the card and the shared picture only if the member turns them on. Officers, check-ins and waivers always use the registered name.
- **Stamp slots**: three in a row at the bottom of the card. Tapping one picks a stamp from the member's collection.
- **Check-in QR**: encodes `https://<site>/checkin/<member's random token>`.

## Check-in flow (officer scans member)
1. An officer taps "Start run" on today's calendar event. This creates a `runs` row with the event's title and opens the scanner. Starting the same event again that day reopens its run.
   - Mileage is logged by hand: the officer enters or fixes the run's `distance_mi` afterwards, and everyone checked in gets it automatically.
2. The member opens their card and signs the day's waiver (`/waiver`): they type their name, and a parent or guardian does too if they are under 18. Only then does the card show the QR, and the server refuses to stamp anyone who has not signed.
3. The officer scans it on the **officer scanner page** (`/officer/scan`), which opens the camera in the browser. It stays open for back-to-back scans and shows a toast after each one.
   - The browser library (e.g. `qr-scanner`) is needed because iOS Safari has no built-in `BarcodeDetector`. The camera needs HTTPS, which Vercel provides.
   - Fallback: the phone's built-in camera app also works, because the QR is a `/checkin/<token>` URL that opens the same confirm screen.
4. The confirm screen shows the member's name (so the officer can ask who they are) with a "Stamp" button. It records one check-in for today's run.
   - Officer-only: anyone else gets nothing.
   - A unique `(member, run)` pair blocks double stamps.
   - Alumni can check in like active members.
5. "Waivers (PDF)" next to the run on the officer page makes Purdue's waiver (RM29, February 2026, page 2 of `assets/waiver.pdf`), one page per signed waiver, filled in and signed. Purdue requires keeping waivers for 2 years, and a minor's until they turn 18.

## Stretches
- Content comes from the 4 PDFs in `stretches/` (SAM Phase 1/2 × Easy/Hard Day by Coach Jay Johnson).
- **Retype only the exercise names, reps and times.** The PDFs are "All Rights Reserved", so their images are not copied.
- **Figures: we draw our own** for each exercise, ideally the Shiba mascot doing it. Save them as SVG/PNG in `public/stretches/`.
- Add a credit line linking to CoachJayJohnson.com.
- **Drawings are required for launch.** The figure brief, full exercise list and style guide are in `stretches/DRAWINGS.md`.
- Warm up tab: Lunge Matrix, then Leg Swings, with Coach Jay's YouTube videos embedded instead of drawings.
- Cooldown tab: Phase (1/2) × Day (Easy/Hard). Remember the choice in `localStorage`, so it works without an account.
- Content lives in one data file (`stretches.ts`: phase, day, list of `{name, reps, image, alt, cue}`; alt text and cues come from `stretches/DRAWINGS.md`) and one page renders it.

## Data model (Neon)
- Tables are in `db/schema.sql`, with camelCase column names. Better Auth's are `users`, `account`, `session`, `verification` and `rateLimit`.
- `users` extra columns: `role` (member | officer), `status` (active | alumni), `dues_paid_semester`, `checkin_token` (random, unique), `display_name`, `strava`, `strava_public`, `instagram`, `instagram_public`, `stamp_slots` (3 run ids).
- `runs`: `id`, `date`, `title`, `distance_mi` (nullable until logged), `stamp_image_url` (nullable), `created_by`
- `events`: `id`, `starts_at` (Purdue wall-clock time, no zone), `title`, `place`
- `checkins`: `user_id`, `run_id`, `checked_by`, `created_at`, unique `(user_id, run_id)`

## Social Media
- Instagram (for communication): link. No embed, which keeps the pages fast on mobile.

## Build order
1. Static pages: Homepage, Calendar, About, Stretches, Invitation card. Deploy to Vercel. Start the stretch drawings now, since they block launch.
2. Email + password sign-in.
3. Member card with the stamp collection and club mileage, plus the officer scanner, check-in confirm, run mileage editing and members page.

## Out of scope (for now)
Payments and dues collection, leaderboards, push notifications, a native app.

## Decisions
- Stamps are a collection, not a card that fills up.
- The first officer is set by hand in Neon (`role = 'officer'`). After that, officers promote others from Officer tools.
- Alumni keep their collection and can check in.
- Domain: the default `*.vercel.app` for now.
- Stretch drawings must be ready for launch.
- Mileage comes only from check-ins, using the distance officers log for each run.

## Open questions
- Stretch PDF problems to check with a coach: Iron Cross listed twice in Phase 2, numbering gaps in Phase 2 Easy, which moves are "each side", and the meaning of Lateral Leg Raise reps. (Full list in `stretches/DRAWINGS.md`.)
- Theme red: the drawings use `#BC002D` as a placeholder. Lock the site red so the SVGs match it.
- Who makes per-run stamp art, or is the default Shiba stamp enough for launch?
- Who are the artists for the stretch drawings, and what's the deadline? (See `stretches/DRAWINGS.md`.)
