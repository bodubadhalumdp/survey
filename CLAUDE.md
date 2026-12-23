# Bodubadhalu survey

A static survey site served by GitHub Pages from `main` at https://bodubadhalumdp.github.io/survey/. Responses go to a Google Sheet through the Apps Script in `apps-script.gs`, whose Web app URL is in `config.js`. Pushing to `main` publishes the site within about a minute.

## Changing questions

- Questions live only in `questions.js`. The sheet adds a column for any new question automatically: don't edit `apps-script.gs` to add a question.
- Every question needs a unique id that starts with `q` and contains only letters, digits, `_` or `-`, for example `q14_term_limits`.
- Never change or reuse an existing id. A changed id is treated as a new question with a new column, and the old answers stop showing on the results page. To fix a typo in a question's text, keep its id.
- Removing a question hides it from the survey and the results page. Its column and past answers stay in the sheet.
- The paper form numbers questions 1–13; the page numbers them by their order in `questions.js`, so after removals the numbers differ.

## History of the sheet

- Until 23 December the first Apps Script was live. It had columns only for the 13 original questions, so `config.js` listed them in `window.SURVEY_SHEET_COLUMNS`: answers to other questions went at the start of Comments as `[Extra question] <question>: <answer>`, and removed questions were sent as "Not sure" with Comments starting `[Not asked: Q3, Q8, Q9 - ignore these columns for this row]`.
- On 22 December questions 3, 8 and 9 were removed and questions 1, 2, 6, 7, 11, 12 and 13 were reworded. The sheet's column headers may still show the old wording.
- Since 23 December the current `apps-script.gs` is live at the URL in `config.js`, and `SURVEY_SHEET_COLUMNS` is `null`. To check which script a URL runs, POST `__questions=[]` to it: the current script answers `no answers`, the first one `missing q01_split_president`.

## Other notes

- Keep the design minimal: black and white with the brand yellow `#f8b018` as a small accent (see `style.css`).
- Don't show names, comments or places on `results.html`: totals only.
- `apps-script.gs` changes only take effect after the owner pastes it into Apps Script and deploys a new version (Deploy → Manage deployments → Edit → New version). Tell the user when they need to do this.
- Test changes in a browser before pushing: every question must be answerable and the form must submit.
