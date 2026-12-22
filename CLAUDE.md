# Bodubadhalu survey

A static survey site served by GitHub Pages from `main` at https://bodubadhalumdp.github.io/survey/. Responses go to a Google Sheet through the Apps Script in `apps-script.gs`, whose Web app URL is in `config.js`. Pushing to `main` publishes the site within about a minute.

## Changing questions

- Questions live only in `questions.js`. The sheet adds a column for any new question automatically: don't edit `apps-script.gs` to add a question.
- Every question needs a unique id that starts with `q` and contains only letters, digits, `_` or `-`, for example `q14_term_limits`.
- Never change or reuse an existing id. A changed id is treated as a new question with a new column, and the old answers stop showing on the results page. To fix a typo in a question's text, keep its id.
- Removing a question hides it from the survey and the results page. Its column and past answers stay in the sheet.
- The paper form numbers questions 1–13; the page numbers them by their order in `questions.js`.

## Other notes

- Keep the design minimal: black and white with the brand yellow `#f8b018` as a small accent (see `style.css`).
- Don't show names, comments or places on `results.html`: totals only.
- `apps-script.gs` changes only take effect after the owner pastes it into Apps Script and deploys a new version (Deploy → Manage deployments → Edit → New version). Tell the user when they need to do this.
- Test changes in a browser before pushing: every question must be answerable and the form must submit.
