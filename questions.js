// The proposals, in the order they appear on the survey.
// Each id links a question to its column in the Google Sheet: never change or reuse one (see CLAUDE.md).
// Questions 3, 8 and 9 of the original form (q03, q08, q09) were removed on 22 December.
window.SURVEY_QUESTIONS = [
  { id: "q01_split_president", text: "Split the powers between a Head of Government and a Head of State" },
  { id: "q02_bodumajlis_approves", text: "The BoduMajlis (all MPs and councillors) votes on constitutional amendments" },
  { id: "q04_cap_89_seats", text: "Cap Parliament at 89 seats" },
  { id: "q05_atoll_constituencies", text: "Larger, atoll-wide constituencies that each elect several MPs" },
  { id: "q06_ranked_choice", text: "Ranked-choice voting for Parliament instead of the current system" },
  { id: "q07_women_seats", text: "Reserve seats for women" },
  { id: "q10_oversight_commission", text: "An Independent Oversight Commission oversees the independent institutions" },
  { id: "q11_constitutional_court", text: "A Constitutional Court" },
  { id: "q12_binding_public_votes", text: "More public referendums" },
  { id: "q13_register_where_live", text: "Register to vote where you live (for council elections)" }
];
window.SURVEY_CHOICES = ["Agree", "Not sure", "Disagree"];
window.SURVEY_AGES = ["Under 25", "25–40", "41–60", "Over 60"];
