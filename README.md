# Cano's Trucking: trip logger

A one-truck trip logger with online records, owner login, and an email-to-calendar automation: loads (past and upcoming), expenses, profit after fuel/tolls/repairs,
and an "On the Road" / "Office" mode. Built with plain HTML, CSS, and JavaScript. No install needed.

## Run it
1. Unzip the folder.
2. Double-click `index.html` (it opens in your browser), or open the folder in VS Code
   and use the "Live Server" extension, or run `python3 -m http.server 8000` in the
   folder and visit http://localhost:8000.

## Live link
https://jcano2203.github.io/cano-trucking/

## Files
- `index.html`: the page shell
- `style.css`: colors, layout, light/dark themes
- `app.js`: all the logic (read the numbered STEP comments)
- `CLAUDE.md`: instructions for Claude Code (business, problem, what we're building, rules)
- `FEEDBACK.md`: owner demo notes

## How it works
- Records live in **Supabase** (`supabase/schema.sql`); the owner signs in. Settings in `config.js`.
- A **Make** automation turns dispatch emails into loads + calendar events: `docs/AUTOMATION.md`.
- Owner how-to and maintenance: `docs/OWNER-GUIDE.md`. Changes: `CHANGELOG.md`.
- With `config.js` left empty, the app runs as a demo with fake sample data saved in your browser.
