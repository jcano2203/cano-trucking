# Changelog

## 2026-12-01: Clean, modern look
- No emojis anywhere: labels are plain words (colors still always come with a word).
- Sharper corners (4-10px instead of fully rounded).
- Space Grotesk for headings and numbers, Inter for text, the same look as the presentation.
- Warm off-white and navy palette in light mode, deep navy in dark mode. Color meanings unchanged.
- Theme switch is a small "Dark" / "Light" text button.

## 2026-12-01: Database, login, and the dispatch automation
### Features finished
- **Online records (Supabase):** loads and expenses are saved in a database, so the owner's phone and computer show the same records.
- **Owner login:** a simple Sign in screen. Only the logged-in owner can read or change records (Row Level Security). Sign out is in Office → Records.
- **Dispatch automation (Make, no clicks):** dispatch email → Claude reads it → new load saved as "needs review" → Google Calendar event at pickup time. See `docs/AUTOMATION.md`.
- **Live updates:** new loads from the automation appear in the app by themselves, without refreshing. Open forms are never wiped by an update.
- **Review step:** automation loads show under ⚠ Needs your info as "📧 New from dispatch". Tapping one opens the full form with a note; "✔ Looks right, save" confirms it.
- **Owner guide + maintenance note:** `docs/OWNER-GUIDE.md`.
- No sample/test data in the real app; demo mode (sample data) only runs when no database is configured.

### Bugs fixed
- A wrong password used to clear the email box; the email now stays filled in.
- Saving a load that was deleted on another device could crash the form; it now closes safely.
- "Delete sample data" could have wiped real records; it is hidden when the database is on.
- Needs-info rows now show the pickup time, not only the date.
- If the internet drops, the owner sees "Not saved, check your internet" and the screen reloads the real data.


## 2026-11-23: Simplify UI from owner feedback
The owner liked the app but found it cluttered. No features were removed.

### On the Road
- Only today's loads are big cards. Needs info and the next 7 days are now one-row summaries (date or time, client, from → to, earned). Tapping a row opens it.
- Removed the warning banner at the top. "Needs your info" now comes right after Today, and tapping a row opens the Finish form.
- A load that is both today and needs info shows only once (as a today card).
- Big cards: removed the "UPCOMING" tag and the "Change details" button. Tapping the card opens it. Tags show only for "Needs info" or "Done". The green "Finish this load" button stays.

### Adding things
- The separate add-load, add-expense, and scan buttons are now ONE dark "＋ Add" button fixed at the bottom of every screen. It opens a small menu: A load / An expense / Scan a document (only when scanning is available).

### Forms
- "Finish this load" opens a short form with only miles, fuel, tolls, and other costs.
- The new-load form shows only the job details. Miles and costs are folded under "Trip already done? Add miles & costs".
- One Save button. A load with miles dated today or earlier is saved as done.
- Cancel and Delete are now quiet text buttons.

### Office
- Overview: one big Profit number with Earned, Spent, and Miles under it. The five period buttons are now one drop-down.
- The fuel/tolls/repairs breakdown, the 6-month chart, and the color guide are behind a "See details" button.
- Coming up and Records use the same one-row style. Colors are unchanged: green = earned, red = spent, blue = miles, teal = coming up, orange = needs info.
- "Save everything for my accountant" stays visible near the top of Records. "Delete sample data" is now a small red text link.

### Look
- Flat cards (no shadows), calmer spacing.
- The theme switch is a small round icon button (🌙 / ☀️).
- The "Next 7 days" heading is now teal (coming up) instead of blue, since blue means miles.

### Docs
- Added "Simplicity rules" to CLAUDE.md.
