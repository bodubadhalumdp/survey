# Bodubadhalu survey: setup (about 10 minutes)

The survey page saves every response as a new row in a Google Sheet that you own.

## 1. Make the Google Sheet and connect it

1. Go to <https://sheets.new> (signed in to the Google account that should own the data) and name the sheet, e.g. **Bodubadhalu survey responses**.
2. In the sheet, open **Extensions → Apps Script**.
3. Delete everything in the editor, paste in the whole of `apps-script.gs` from this repository, and click **Save** (the disk icon).
4. Click **Deploy → New deployment**. Click the gear next to "Select type" and choose **Web app**.
   - Description: `survey`
   - Execute as: **Me**
   - Who has access: **Anyone**
5. Click **Deploy**. Google asks you to authorize: choose your account. If you see "Google hasn't verified this app", click **Advanced → Go to (project name) (unsafe)**. This is your own script, so that's expected. Then click **Allow**.
6. Copy the **Web app URL**. It ends in `/exec`.

## 2. Put the link in the site

Open `config.js` and paste the URL between the quotes:

```js
window.SURVEY_ENDPOINT = "https://script.google.com/macros/s/XXXXXXXX/exec";
```

Commit and push the change.

## 3. Publish with GitHub Pages

In the GitHub repository: **Settings → Pages → Build and deployment → Source: Deploy from a branch**, choose branch `main` and the `/ (root)` folder, then **Save**. After a minute or two the survey is at:

- Survey: `https://bodubadhalumdp.github.io/survey/`
- Live totals: `https://bodubadhalumdp.github.io/survey/results.html`

GitHub Pages on a free account only publishes **public** repositories. If the repository is private, either make it public (**Settings → General → Danger Zone → Change visibility**) or use a paid plan. Nothing secret is stored in the repository: responses live in your Google Sheet.

## 4. Test before sharing

1. Open the survey link on your phone, fill it in, and send it.
2. Check that a new row appears in the **Responses** tab of the sheet.
3. Delete that test row before you share the link.

## Good to know

- **Changing questions:** edit `questions.js` only. The sheet adds a column for a new question the first time someone answers it. Give every new question a new id starting with `q`, and never reuse or change an existing id: the id is what links a question to its column (it's kept as a note on the column's header cell, so don't delete those notes).
- **Updating the Apps Script:** if `apps-script.gs` changes, paste it in again and use **Deploy → Manage deployments → Edit (pencil) → Version: New version → Deploy**. This keeps the same URL.
- **One response per device:** the page remembers a device that already responded. On a device shared at a workshop, tap "start a new response" for the next person. This check isn't foolproof: anyone can clear it.
- **Limits:** a free Google account handles thousands of submissions a day, far more than 200.
- **Privacy:** a name is optional and no contact details are collected. The results page shows totals only. Names, comments and island/atoll stay in the sheet.
- **Export:** in the sheet, **File → Download → Microsoft Excel (.xlsx) or CSV**.
