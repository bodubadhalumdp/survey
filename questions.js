// The proposals, in the order they appear on the paper form.
// The ids are the column names in the Google Sheet: keep them in step with apps-script.gs.
window.SURVEY_QUESTIONS = [
  { id: "q01_split_president", text: "Split the President's job between a Head of Government and a Head of State" },
  { id: "q02_bodumajlis_approves", text: "The BoduMajlis (all MPs and councillors) approves the Head of State" },
  { id: "q03_hos_removed_by_vote", text: "The Head of State can only be removed by a public vote" },
  { id: "q04_cap_89_seats", text: "Cap Parliament at 89 seats" },
  { id: "q05_atoll_constituencies", text: "Larger, atoll-wide constituencies that each elect several MPs" },
  { id: "q06_ranked_choice", text: "Ranked-choice voting for Parliament" },
  { id: "q07_women_seats", text: "Reserve about 27% of Parliament seats for women" },
  { id: "q08_recall_mp", text: "Voters can recall their MP" },
  { id: "q09_half_midterm", text: "Elect half of Parliament mid-term" },
  { id: "q10_oversight_commission", text: "An Independent Oversight Commission oversees the independent institutions" },
  { id: "q11_constitutional_court", text: "A Constitutional Court, convened by the Head of State" },
  { id: "q12_binding_public_votes", text: "Binding public votes on the biggest decisions" },
  { id: "q13_register_where_live", text: "Register to vote where you live" }
];
window.SURVEY_CHOICES = ["Agree", "Not sure", "Disagree"];
window.SURVEY_AGES = ["Under 25", "25–40", "41–60", "Over 60"];
