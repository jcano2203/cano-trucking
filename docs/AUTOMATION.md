# Automation: dispatch email → app + calendar (Make)

**What it does, with no clicks:** the dispatch email arrives → Claude reads it → the load is saved in the
database as **"needs review"** → it appears live in the app under **Needs your info** ("New from dispatch, check it") →
a Google Calendar event is created at the pickup time. The owner opens the load, checks it, taps **Looks right, save**.

```
Dispatch email ──► Make mailhook ──► Claude (Simple Text Prompt) ──► Parse JSON
                                                                      ├──► Supabase: new row in "loads" (status = review)
                                                                      └──► Google Calendar: event at pickup time
```

## Before you start
- Make account (free) at make.com. In your Make profile, set the **time zone to America/Chicago**.
- Supabase **Project URL** and **secret key** (Project Settings → API Keys). The secret key goes ONLY into Make's
  Supabase connection. Never in the app, never in GitHub, never in chat.

## Build it (Make → Scenarios → Create a new scenario)

### Module 1: Webhooks → Custom mailhook
1. Click the big **+**, search **Webhooks**, choose **Custom mailhook**, click **Create a mailhook**, name it `Cano dispatch`, Save.
2. Copy the email address it shows (ends in `@hook.…make.com`). This is the address dispatch emails go to.
3. Click **Run once** (bottom left), then send the test email below to that address. Make shows a bubble with "1"; that means it learned the email's layout.

**Test email** (subject: `Dispatch for tomorrow`):
```
Truck 1 - load for tomorrow
Client: Midwest Logistics
Container: TGHU6620418
Pickup #: P2301
Pick up at: Joliet Yard
Deliver to: Bedford Park
Appointment: 6:30 AM
Rate: $385
```

### Module 2: Anthropic Claude → Simple Text Prompt
(No Anthropic account or API key needed for this module.)
Click the half-circle on the right of module 1 → add **Anthropic Claude** → **Simple Text Prompt**. In the prompt box paste
this, then replace the two `{{…}}` parts by clicking the matching items from module 1 (**Subject** and **Text**):

```
You read trucking dispatch emails. Today is {{formatDate(now; "YYYY-MM-DD"; "America/Chicago")}}.
Read the email below and reply with ONLY one JSON object. No other words. No code fences.
{"date":"YYYY-MM-DD","due":"HH:MM 24-hour","client":"","container":"","pickup":"","from_yard":"","to_yard":"","pay":0}
Rules: use "" or 0 for anything not in the email; never guess. "pay" is what the truck is paid, numbers only.
If the email says tomorrow, use tomorrow's date. Container IDs look like 4 letters then 7 digits.

Subject: {{1.subject}}
Email: {{1.text}}
```
(If the Text item is empty for your emails, use the **HTML** item instead.)

### Module 3: JSON → Parse JSON
1. Add **JSON** → **Parse JSON**.
2. **Data structure** → **Add** → **Generate** → paste this sample and Save:
   `{"date":"2026-12-02","due":"06:30","client":"x","container":"x","pickup":"x","from_yard":"x","to_yard":"x","pay":385}`
3. **JSON string**: this box must hold **Claude's answer**, NOT the sample above (the sample only goes in Data structure).
   Click module 2's answer item (usually called **Text** or **Result**). To strip stray code fences, you can
   wrap it like this: `{{replace(replace(2.text; "```json"; emptystring); "```"; emptystring)}}`

### Module 4: Supabase → Create a Row
1. Add **Supabase** → **Create a Row**. **Create a connection**: paste your Project URL and the **secret** key.
2. **Table**: `loads`. Map the fields from module 3: date, due, client, container, pickup, from_yard, to_yard, pay.
3. Type these two by hand: **status** = `review`, **source** = `dispatch`.

### Module 5: Google Calendar → Create an Event
1. Add **Google Calendar** → **Create an Event**. Connect the owner's Google account.
2. **Create an Event: In Detail** (NOT "Quickly": Quickly guesses the time from one sentence and gets it wrong).
3. **Calendar ID**: the owner's primary calendar. **Attendees**: leave empty (no invite to accept).
4. **Event name**: `Load: {{3.client}} · {{3.from_yard}} to {{3.to_yard}}`
5. **Start date**: `{{parseDate(3.date + " " + 3.due; "YYYY-MM-DD HH:mm"; "America/Chicago")}}`
6. **End date**: `{{addHours(parseDate(3.date + " " + 3.due; "YYYY-MM-DD HH:mm"; "America/Chicago"); 1)}}`
7. **Description**: `Container {{3.container}} · Pickup {{3.pickup}} · Pay ${{3.pay}} · Check it in the app.`

### Turn it on
1. Click **Run once** again and resend the test email. All 5 modules should show a green check.
2. Open the app: the load is under **Needs your info** as "New from dispatch, check it". Check Google Calendar: the event is there at the pickup time.
3. Click **Save**, then flip the scenario switch to **ON** (scheduling: "Immediately"). Now it runs by itself.

## Real use: forward the dispatcher's emails automatically (Gmail)
Gmail → Settings → **Forwarding and POP/IMAP** → **Add a forwarding address** → paste the mailhook address.
Gmail sends a confirmation code to it: in Make, click **Run once**, open the bubble, copy the code from the email text,
and confirm in Gmail. Then create a **filter** (From: the dispatcher's address) → **Forward it to** the mailhook address.

## If something fails
- Red bubble on module 3: Claude added extra words. Use the `replace(...)` version above, or add "Reply with JSON only" again.
- Supabase error: check the table name is `loads`, the key is the **secret** key, and `status` is exactly `review`.
- Calendar time is off by hours: set Make's time zone to America/Chicago (profile settings).
- Event at a strange time with a messy title: the Calendar block is on "Quickly"; switch it to "In Detail".
- Every load says "x": the JSON string box holds the sample text instead of Claude's answer.
