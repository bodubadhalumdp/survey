// Paste the Web app URL from Google Apps Script between the quotes.
// It looks like: https://script.google.com/macros/s/XXXXXXXX/exec
window.SURVEY_ENDPOINT = "https://script.google.com/macros/s/AKfycbxOQ3xC2Gq0G7KaYdR4nwkxM_IAmx0XefjLzLDrxA35HMksZmjjLNO0pccY6TXXGwG3Gg/exec";

// The questions the live Apps Script has its own columns for. The deployed script is still the
// first version, which only knows these 13: answers to any other question are saved at the start
// of the Comments column instead (as "[Extra question] <question>: <answer>"), so nothing is lost.
// Once the new apps-script.gs is deployed, set this to null and every question gets its own column.
window.SURVEY_SHEET_COLUMNS = [
  "q01_split_president", "q02_bodumajlis_approves", "q03_hos_removed_by_vote", "q04_cap_89_seats",
  "q05_atoll_constituencies", "q06_ranked_choice", "q07_women_seats", "q08_recall_mp",
  "q09_half_midterm", "q10_oversight_commission", "q11_constitutional_court",
  "q12_binding_public_votes", "q13_register_where_live"
];
