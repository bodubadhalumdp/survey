// Paste the Web app URL from Google Apps Script between the quotes.
// It looks like: https://script.google.com/macros/s/XXXXXXXX/exec
window.SURVEY_ENDPOINT = "https://script.google.com/macros/s/AKfycbzK7qSKwfzf7V8qoRMZy8hmrwt36qA6EGnpJqLJgKKtwhQN5Jum--Zdly_TvsxlMmWukQ/exec";

// The questions the live Apps Script has its own columns for, when it can't add columns itself.
// The script deployed now adds a column for any new question, so this is null. (Until 23 December
// an older script was live: answers to questions it didn't know went into Comments, and removed
// questions were sent as "Not sure" with a "[Not asked: ...]" note in Comments.)
window.SURVEY_SHEET_COLUMNS = null;
