# Cano's Trucking: CLAUDE.md

## The business
Cano's Trucking is a small, family-run owner-operator trucking company. The owner drives one semi-truck and hauls containers between yards around the Chicago area for a handful of clients. Dispatch details (container ID, pickup number, yards, pay) arrive by email or paper.

## The problem
Load details, fuel, tolls, and repair receipts end up scattered across emails, paper, and memory. At tax time or in an audit it is slow and stressful to answer: "What did I earn, what did I spend, and what did I keep?" The owner also has no simple view of tomorrow's loads.

## What we are building (MVP)
A simple, one-truck trip logger and record portfolio with two modes:
- **On the Road**: today's loads, the next 7 days, and anything that needs info. Big text, big buttons.
- **Office**: Overview (money earned, money spent, profit, miles, 6-month chart), Coming up (future loads), Records (all past loads and expenses, search, CSV export for the accountant).

Main workflow, start to finish: a dispatch email arrives -> the Make automation adds the load as "review" -> it appears live under Needs your info -> the owner checks and saves it -> finishes it after the trip (miles, fuel, tolls, other) -> it shows in Records and the Office totals. Records live in Supabase; the owner logs in.

## Automation (built)
Make scenario: mailhook -> Claude "Simple Text Prompt" -> Parse JSON -> Supabase row in `loads` (status `review`, source `dispatch`) -> Google Calendar event. Full guide: `docs/AUTOMATION.md`.

## Still out of scope
GPS, multiple drivers, public client-facing site, text messages. Photo scan on the live site needs a Make webhook (`SCAN_WEBHOOK` in config.js), not built yet.

## Who uses it
An older owner-operator who is not very tech-savvy. Keep text large, buttons big, wording plain, and screens uncluttered.

## Color rules (never change their meaning)
Green = money earned. Red = money spent. Blue = miles. Teal = coming up. Orange = needs the owner's info. Always pair color with an icon or word. Keep both light and dark themes working.

## Tech
Plain HTML, CSS, and JavaScript. No build step, no frameworks. The ONE library is supabase-js (pinned version, loaded from jsDelivr in index.html).
- `index.html`: page shell
- `style.css`: colors and layout (CSS variables at the top)
- `app.js`: all logic (numbered STEP comments)
- `cloud.js`: the only file that talks to Supabase (login, load, save, delete, live updates)
- `config.js`: Supabase URL + publishable key (public by design). Empty URL = demo mode with sample data in localStorage.
- `supabase/schema.sql`: tables, Row Level Security, realtime
Load statuses: `up` (upcoming), `done`, `review` (from the automation, waiting for the owner).
Never put the Supabase secret / service_role key in this repo. It lives only in Make.
After changing any .js or .css file, bump the `?v=` number on its tag in index.html so phones and laptops load the new version instead of an old cached copy.

## Run it
Open `index.html` in a browser, or run `python3 -m http.server 8000` in this folder and visit http://localhost:8000.

## Simplicity rules (from owner feedback, keep these)
- **Big cards only for TODAY's loads.** Everything else (needs info, next 7 days, Coming up, Records) is a one-row summary: date or time, client, from → to, and the money. Tapping a row opens it.
- **One way to add things:** the dark "＋ Add" button fixed at the bottom of every screen. It opens a small menu (A load / An expense / Scan a document only when scanning works). Do not add more "Add …" buttons on screens.
- **No warning banners.** "Needs your info" is a section right after Today. A load is never listed twice on one screen.
- **Tags only when they matter:** show a tag only for "⚠ Needs info" or "✔ Done". No tag for upcoming loads.
- **One main button per form.** Cancel and Delete are quiet text links, not big buttons. Delete always asks twice.
- **Short forms.** "Finish this load" asks only for miles, fuel, tolls, other costs. The new-load form shows job details; trip numbers stay folded under "Trip already done? Add miles & costs".
- **One headline number per screen.** The Overview leads with Profit; Earned, Spent, Miles sit under it. Extra detail (breakdown, chart, color guide) stays behind "See details".
- **Choices in a drop-down** when there are more than 2 or 3 options (like the time period).
- **Flat, clean, modern:** no shadows, no emojis (plain words instead), sharp corners (4-10px), Space Grotesk headings + Inter text. The theme switch is a small "Dark"/"Light" text button.
- Before adding anything new, ask: can it go in an existing menu, row, or "See details" instead of a new button or card?

## Rules for Claude
- Keep changes small and simple; explain each change in plain English.
- Do not add libraries or frameworks.
- Do not commit secrets, API keys, or real business data.
- Test at phone width (about 390px) and in both themes.
- Make small commits with clear messages.

## Next ideas
Photo scan via Make webhook, evening summary email, text reminders, multiple trucks/drivers.
