# Cano's Trucking: Owner Guide

**Your app:** https://jcano2203.github.io/cano-trucking/
Works on any phone or computer. On iPhone: open it in Safari → Share → **Add to Home Screen**, so it opens like an app.

**Your login:** the email and password were given to you in person. They are not written in this guide.
Forgot the password? Ask Jorge to reset it in Supabase (Authentication → Users).

## The two modes (buttons at the top)
- **🚛 On the Road:** what's ahead. Today's loads are big cards. Under them: **⚠ Needs your info** and **📅 Next 7 days**.
- **🏢 Office:** the big picture. **Overview** (profit, earned, spent, miles), **Coming up**, and **Records** (everything, searchable).

## Colors always mean the same thing
Green = money earned · Red = money spent · Blue = miles · Teal = coming up · Orange = needs your info

## Every day
1. **New dispatch loads come in by themselves.** When the dispatcher's email arrives, the load shows up under
   **⚠ Needs your info** with **📧 New from dispatch**, and it goes on your Google Calendar.
   Tap it → check the details → tap **✔ Looks right, save**.
2. **After a trip:** tap **✔ Finish this load** → type miles, fuel, tolls, other costs → **Save**.
3. **Paid for something else** (repair, parking, insurance): tap **＋ Add** → **An expense**.
4. **A load that didn't come by email:** tap **＋ Add** → **A load**.

## At tax time or for an audit
Office → Records → **⬇ Save everything for my accountant**. That gives a spreadsheet of every load and expense.
Use **Overview → Time period → Last year** to see last year's totals.

## Good to know
- Everything is saved online right away. Your phone and computer show the same records.
- No internet? The app tells you a change was not saved. Try again when you have signal.
- To delete something, open it and tap **🗑 Delete** twice (it asks twice on purpose).
- **Sign out:** Office → Records → Sign out (bottom).

---

# Keeping the app running (maintenance)

| Part | Where it lives | Cost now | What to check |
|---|---|---|---|
| Website | GitHub Pages (`jcano2203/cano-trucking`) | Free | Nothing; it updates when code is pushed |
| Records + login | Supabase project `cano-trucking` | Free tier | Free projects pause after long inactivity; open the app weekly, or upgrade |
| Dispatch automation | Make scenario "Cano dispatch" | Free tier (limited runs per month) | Make → Scenarios → History shows each email it handled |
| Calendar | Owner's Google Calendar | Free | — |

- **Backups:** once a month, Office → Records → Save everything (keep the spreadsheet in a safe folder).
  Supabase also offers backups on paid plans.
- **Who maintains it:** Jorge Cano (developer). Changes are made with Claude Code and pushed to GitHub;
  the live site updates in about a minute.
- **Passwords and keys:** the Supabase secret key lives only inside Make. The website only contains the public
  "publishable" key, which can't read anything without the owner's login.
- **If the automation stops:** check Make → the scenario is ON, and its History shows errors. See `docs/AUTOMATION.md`.
- **Next ideas (not built yet):** photo scan of paper receipts, an evening summary email, text reminders, more trucks/drivers.
