const KEY = "rai_teacher_demo_v1";
const STAGES = [
  { id: "empathize", title: "Empathize", description: "Listen to people experiencing the issue before proposing a solution.", teacher: "Model follow-up questions, make space for local knowledge, and collect de-identified patterns.", student: "What did you hear directly from the community? What surprised you?", resources: [{ label: "Interview guide", url: "interview-guide.html" }, { label: "Classroom rubric: Empathize", url: "classroom-rubrics.html#empathize" }, { label: "AI Wayfinders Pause & Respond Worksheet", url: "https://docs.google.com/document/d/19mDUlgnPct8t8u7n3hSEtCEg-pkpdCRFmGw69HUvw80/edit" }] },
  { id: "define", title: "Define", description: "Turn observations into a specific, evidence-backed need.", teacher: "Check whether the problem statement reflects what people said, not a first guess.", student: "Who experiences the problem, and what evidence supports your definition?", resources: [{ label: "Classroom rubric: Rate the Problems", url: "classroom-rubrics.html#define" }] },
  { id: "ideate", title: "Ideate", description: "Explore several possible responses before choosing one.", teacher: "Ask for alternatives, constraints, and reasons for the choice.", student: "What approaches did you consider, and why is this one worth testing?", resources: [{ label: "Classroom rubric: From Problem to Solution", url: "classroom-rubrics.html#ideate" }] },
  { id: "prototype", title: "Prototype", description: "Make the solution visible enough for someone else to react to it.", teacher: "Invite feedback on usefulness, accessibility, and safety before polishing.", student: "What is the smallest version someone can try or critique?", resources: [{ label: "Pitch deck template and speaker notes", url: "pitch-deck-outline.html" }, { label: "Classroom rubric: Pitch Your Solution", url: "classroom-rubrics.html#pitch" }] },
  { id: "test", title: "Test & reflect", description: "Use feedback to revise the idea and document the first design loop.", teacher: "Separate what was observed from what you hope happens next.", student: "What changed after feedback? What still needs testing?", resources: [{ label: "Classroom rubric: Pitch Your Solution", url: "classroom-rubrics.html#pitch" }] },
];
const AUDIT = [
  ["intent", "Chart the intent", "Goal and privacy check"],
  ["waters", "Test the waters", "What did the AI produce?"],
  ["triangulate", "Triangulate & stress-test", "What sources or people checked it?"],
  ["pono", "Steer with pono", "What did a person accept, change, or reject?"],
];
const CLASSROOM_ACTIVITIES = [
  { stages: ["empathize"], title: "Learning How to Empathize", kind: "Core design activity", time: "23 min video + two interviews", purpose: "Listen before choosing a problem or proposing a solution.", steps: ["Watch the Wayfinders video and pause to respond to its prompts.", "Prepare mostly open-ended questions and interview two people.", "Record what surprised the learner, what mattered to each interviewee, and a hidden challenge; compare both perspectives."], evidence: "Teacher checks the questions, interview notes, takeaways, and the comparison across interviews.", access: "If a peer interview is difficult, interview another willing person at a different time; use the same criteria." },
  { stages: ["empathize"], title: "Community Building BINGO", kind: "Optional collaboration warm-up", time: "About 45 min", purpose: "Practice talking across groups and explaining an unfamiliar pathway.", steps: ["Form a team and make a shared card.", "Move together, ask other teams about their squares, and explain the answers back.", "Each person writes what they learned and what made conversation easier or harder."], evidence: "Individual exit ticket; the number of squares or a win does not determine credit.", access: "An absent or solo participant can research three unfamiliar squares and reflect on how they worked." },
  { stages: ["define"], title: "Rate the Problems", kind: "Core design activity", time: "About half a period", purpose: "Choose a need using evidence and a testable definition.", steps: ["Review the class's de-identified problem list in groups.", "Discuss which need matters and invite reasons before voting.", "Have each learner rate every candidate 1–3 on Grounded, Reachable, and Observable."], evidence: "Individual ratings; listen for evidence in the discussion. Ratings have no single correct answer.", access: "A learner can complete the ratings independently." },
  { stages: ["ideate"], title: "From Problem to Solution", kind: "Core design activity", time: "About 35 min", purpose: "Generate several ideas before the group selects one.", steps: ["Write a need statement: who struggles, why, and what change could be seen or counted.", "Give each person quiet time to write three possible solutions before discussion.", "Choose the most Reachable and Observable idea, then name a first test and how to tell whether it worked.", "Each person reflects on their contribution and the decision process."], evidence: "Need statement, three ideas per person, reason for the choice, first test, and individual reflection.", access: "The same steps can be completed in an individual document for equal credit." },
  { stages: ["prototype"], title: "Pitch Your Solution: build", kind: "Core design activity", time: "About 40 min", purpose: "Make the proposed solution visible and explain the evidence behind it.", steps: ["Assign ownership of each slide: problem, empathy, evidence, solution, responsible AI, plan, and closing.", "Build concise slides and put the explanation in speaker notes.", "Check that each person owns a part and the whole proposal is coherent."], evidence: "A shared pitch with roles, evidence, a responsible-AI choice, success measure, and speaker notes.", access: "A missed build day can be made up with an assigned slide or an individual copy." },
  { stages: ["test"], title: "Pitch Your Solution: present and reflect", kind: "Core design activity", time: "Follow-up session", purpose: "Use peer feedback to choose a next iteration.", steps: ["Give each group up to five minutes; each person presents their part.", "Ask peers to rate Grounded, Reachable, and Observable, and name one strength.", "Have each presenter reflect on what they would change in the next presentation or test."], evidence: "Peer feedback and an individual reflection, followed by a teacher-reviewed next step.", access: "A missed presentation can be made up live or with a short recording." },
];
const OPENING_PROMPTS = {
  empathize: [
    { id: "q6", label: "#6 · Notice a community problem", text: "Think of a community you belong to. What is one problem you would want to understand better? Who experiences it, and who could you ask before proposing a solution?" },
    { id: "q9", label: "#9 · Help that missed the need", text: "Think of a time someone tried to help without asking what you needed. What did they miss? What question could they have asked first?" },
    { id: "q11", label: "#11 · Listen behind the first answer", text: "If someone says ‘It’s fine’ but seems unsure, what would you notice? What open-ended follow-up could help you understand their experience?" },
    { id: "q14", label: "#14 · What surprised you?", text: "Recall an interview answer you did not expect. What might it reveal about the person’s need, and what would you ask next?" },
    { id: "q15", label: "#15 · Separate observation from inference", text: "Choose one interview moment. What did the person say or do? What do you think they may have thought or felt? Which parts are observations, and which are your interpretation?" },
  ],
  define: [
    { id: "q16", label: "#16 · Find a root cause", text: "List problems you noticed, cluster similar ones, then ask why one cluster occurs. Write the need behind it and one observable sign that the situation improved." },
    { id: "q21", label: "#21 · Find a missing problem", text: "Which problem from the listening work is most worthwhile to address, and why? What problem affecting your community is missing from the list, and who experiences it?" },
  ],
  ideate: [
    { id: "q26", label: "#26 · Learn from a real change", text: "Recall something in a school or community that improved because someone changed it. What changed, who acted, and how could people tell it worked?" },
    { id: "q31", label: "#31 · Flip the worst idea", text: "Choose a problem and invent the least helpful solution you can. Flip that idea: what would its opposite look like, and could that point toward a workable first test?" },
  ],
  prototype: [
    { id: "q28", label: "#28 · Human judgment with AI", text: "If AI helps with this solution, what would good judgment look like? What should a person still check or decide, and why?" },
    { id: "q36", label: "#36 · Prepare a short pitch", text: "What makes a short presentation clear? Review your part of the pitch: what evidence or decision must listeners understand, and how will you explain it in under a minute?" },
  ],
  test: [
    { id: "q33", label: "#33 · Reflect on growth", text: "What can your team now explain or try that it could not at the start? What evidence shows that growth, and what would you change in the next iteration?" },
  ],
};
const blankStage = () => ({ path: "unplugged", artifactTitle: "", artifactUrl: "", note: "", complete: false, audit: { intent: "", waters: "", triangulate: "", pono: "" } });
let data;
try { data = JSON.parse(localStorage.getItem(KEY)) || {}; } catch { data = {}; }
data.projectTitle ??= "Community Design Pilot";
data.projectContext ??= "";
data.ratingProblems ??= [
  { id: 1, title: "A bus stop needs shade", count: 12, grounded: 2.7, reachable: 2.2, observable: 2.8 },
  { id: 2, title: "The library closes before study groups can meet", count: 12, grounded: 2.5, reachable: 2.6, observable: 2.3 },
  { id: 3, title: "A neighborhood crosswalk feels unsafe", count: 12, grounded: 2.8, reachable: 1.8, observable: 2.5 },
];
data.selectedProblem ??= "";
data.openingPrompts ??= {};
data.stages ??= {};
for (const stage of STAGES) data.stages[stage.id] ??= blankStage();
let current = STAGES[0].id;
let exporting = false;
const $ = id => document.getElementById(id);
function save() { localStorage.setItem(KEY, JSON.stringify(data)); $("save-status").textContent = "Saved on this device"; updateProgress(); }
function field(tag, label, placeholder, value, onInput) { const wrap = document.createElement("div"); wrap.className = "audit-card"; const heading = document.createElement("h3"); heading.textContent = label; const input = document.createElement(tag); input.placeholder = placeholder; input.value = value; input.addEventListener("input", e => onInput(e.target.value)); wrap.append(heading, input); return wrap; }
function renderNav() { const nav = $("stage-nav"); nav.replaceChildren(); STAGES.forEach((stage, i) => { const button = document.createElement("button"); button.className = "stage"; button.type = "button"; button.setAttribute("aria-current", current === stage.id ? "step" : "false"); const number = document.createElement("span"); number.className = "number"; number.textContent = i + 1; const label = document.createElement("span"); label.textContent = stage.title; button.append(number, label); if (data.stages[stage.id].complete) { const done = document.createElement("span"); done.className = "done"; done.textContent = "✓"; button.append(done); } button.addEventListener("click", () => { readForm(); current = stage.id; exporting = false; render(); }); nav.append(button); }); }
function readForm() { if (exporting) return; const s = data.stages[current]; s.path = $("learning-path").value; s.artifactTitle = $("artifact-title").value.trim(); s.artifactUrl = $("artifact-url").value.trim(); s.note = $("teacher-note").value.trim(); AUDIT.forEach(([key]) => s.audit[key] = $("audit-" + key).value.trim()); save(); }
function renderActivities(stageId) { const container = $("classroom-activities"); container.replaceChildren(); for (const activity of CLASSROOM_ACTIVITIES.filter(item => item.stages.includes(stageId))) { const card = document.createElement("article"); card.className = "activity-card"; const meta = document.createElement("div"); meta.className = "activity-meta"; meta.textContent = activity.kind + " · " + activity.time; const heading = document.createElement("h4"); heading.textContent = activity.title; const purpose = document.createElement("p"); purpose.textContent = activity.purpose; const list = document.createElement("ol"); for (const step of activity.steps) { const item = document.createElement("li"); item.textContent = step; list.append(item); } const evidence = document.createElement("p"); evidence.className = "activity-detail"; evidence.textContent = "Teacher check: " + activity.evidence; const access = document.createElement("p"); access.className = "activity-detail"; access.textContent = "Equal-access path: " + activity.access; card.append(meta, heading, purpose, list, evidence, access); container.append(card); } }
function renderOpeningPrompt() { const options = OPENING_PROMPTS[current]; const select = $("warmup-select"); select.replaceChildren(); const skip = document.createElement("option"); skip.value = ""; skip.textContent = "Skip opening prompt"; select.append(skip); for (const prompt of options) { const option = document.createElement("option"); option.value = prompt.id; option.textContent = prompt.label; select.append(option); } const chosen = data.openingPrompts[current] ?? options[0].id; select.value = chosen; $("warmup-text").textContent = options.find(item => item.id === chosen)?.text || "No opening prompt selected for this stage."; }
function ratingField(label, value, onChange, number = false) { const wrap = document.createElement("label"); wrap.textContent = label; const input = document.createElement("input"); input.type = number ? "number" : "text"; input.value = value; if (number) { input.min = label === "Responses" ? "0" : "1"; input.max = label === "Responses" ? "999" : "3"; input.step = label === "Responses" ? "1" : "0.1"; } input.addEventListener("input", () => onChange(number ? Number(input.value) : input.value)); wrap.append(input); return wrap; }
function validRating(row) { return row.title.trim() && Number.isInteger(row.count) && row.count > 0 && [row.grounded, row.reachable, row.observable].every(n => Number.isFinite(n) && n >= 1 && n <= 3); }
function renderRatingRows() {
  const container = $("rating-rows");
  container.replaceChildren();
  for (const row of data.ratingProblems) {
    const line = document.createElement("div");
    line.className = "rating-grid";
    const fields = [["Problem", "title"], ["Responses", "count"], ["Grounded", "grounded"], ["Reachable", "reachable"], ["Observable", "observable"]];
    for (const [label, key] of fields) line.append(ratingField(label, row[key], value => {
      if (key === "title" && data.selectedProblem === row.title) data.selectedProblem = value;
      row[key] = value;
      save();
      renderRanking();
    }, key !== "title"));
    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "button secondary";
    remove.textContent = "Remove";
    remove.setAttribute("aria-label", "Remove " + row.title);
    remove.addEventListener("click", () => {
      data.ratingProblems = data.ratingProblems.filter(item => item.id !== row.id);
      if (data.selectedProblem === row.title) data.selectedProblem = "";
      save(); renderRatingRows(); renderRanking();
    });
    line.append(remove);
    container.append(line);
  }
}
function renderRanking() { const valid = data.ratingProblems.filter(validRating).map(row => ({ ...row, score: (row.grounded + row.reachable + row.observable) / 3 })).sort((a, b) => b.score - a.score); const names = data.ratingProblems.map(row => row.title.trim()).filter(Boolean); $("form-blueprint").textContent = "Problems: " + (names.join(" · ") || "[Add problems above]") + "\n\nCreate three required rating grids: Grounded (interview evidence), Reachable (a team can act), Observable (change can be seen or counted). Use the problems as rows and 1, 2, 3 stars as columns. Collect and retain individual responses in the school system; enter only aggregate means here."; const container = $("ranking-results"); container.replaceChildren(); if (!valid.length) { container.textContent = "Add a response count and three averages from 1 to 3 to see a shortlist."; return; } const intro = document.createElement("p"); intro.className = "hint"; intro.textContent = "Suggested order by average of the three criteria. Response count is shown for context; the teacher chooses the need."; container.append(intro); for (const row of valid) { const item = document.createElement("div"); item.className = "rating-result"; const info = document.createElement("p"); const name = document.createElement("strong"); name.textContent = row.title; const detail = document.createElement("small"); detail.textContent = " · " + row.score.toFixed(2) + " / 3 · " + row.count + " responses"; info.append(name, detail); const choose = document.createElement("button"); choose.type = "button"; choose.className = "button secondary"; choose.textContent = data.selectedProblem === row.title ? "Selected" : "Use this need"; choose.addEventListener("click", () => { data.selectedProblem = row.title; save(); renderRanking(); }); item.append(info, choose); container.append(item); } }
function renderPlanningTools() { $("rating-workbench").hidden = current !== "define"; $("selected-issue-section").hidden = !["ideate", "prototype", "test"].includes(current); $("selected-issue").textContent = data.selectedProblem || "Choose a need in Define to carry it forward."; $("resources-section").hidden = STAGES.find(stage => stage.id === current).resources.length === 0; if (current === "define") { renderRatingRows(); renderRanking(); } }
function render() {
  renderNav();
  $("workspace").classList.toggle("hidden", exporting);
  $("export-view").classList.toggle("active", exporting);
  $("export-toggle").textContent = exporting ? "Back to stages" : "Preview export";
  if (exporting) { renderExport(); return; }
  const stage = STAGES.find(s => s.id === current);
  const record = data.stages[current];
  $("stage-tag").textContent = "STAGE " + (STAGES.indexOf(stage) + 1) + " OF 5";
  $("stage-title").textContent = stage.title;
  $("stage-description").textContent = stage.description;
  $("teacher-move").textContent = stage.teacher;
  $("student-prompt").textContent = stage.student;
  renderOpeningPrompt();
  renderActivities(stage.id);
  renderPlanningTools();
  const resources = $("resources");
  resources.replaceChildren();
  stage.resources.forEach(item => {
    const el = document.createElement(item.url ? "a" : "span");
    el.className = "resource" + (item.url ? "" : " muted");
    el.textContent = item.label;
    if (item.url) { el.href = item.url; el.target = "_blank"; el.rel = "noopener noreferrer"; }
    resources.append(el);
  });
  $("learning-path").value = record.path || "unplugged";
  $("artifact-title").value = record.artifactTitle;
  $("artifact-url").value = record.artifactUrl;
  $("teacher-note").value = record.note;
  const audit = $("audit-fields");
  audit.replaceChildren();
  AUDIT.forEach(([key, label, placeholder], i) => {
    const wrap = field("textarea", (i + 1) + ". " + label, placeholder, record.audit[key], value => { record.audit[key] = value; });
    wrap.querySelector("textarea").id = "audit-" + key;
    audit.append(wrap);
  });
  $("complete-button").textContent = record.complete ? "Mark stage incomplete" : "Mark stage complete";
  $("save-status").textContent = "";
  updateProgress();
}
function updateProgress() { const n = STAGES.filter(s => data.stages[s.id].complete).length; $("completed-count").textContent = n + " / 5"; $("progress").value = n; }
function summary(id) { const s = data.stages[id]; return ["Path: " + (s.path === "ai" ? "AI supported" : "Unplugged"), s.note, s.artifactTitle ? "Artifact: " + s.artifactTitle : "", s.artifactUrl ? "Reference: " + s.artifactUrl : ""].filter(Boolean).join("\n"); }
function renderExport() { const lines = ["AI FOR COMMUNITY CHANGE · ONE ITERATION", "", "Project: " + (data.projectTitle || "[Add project title]"), "Context: " + (data.projectContext || "[Add local context]"), "", "SUMMARY", "[Write a one-page summary of the first design loop.]", "", "OBJECTIVE", "Teacher-selected need: " + (data.selectedProblem || "[Choose a need in Define]"), summary("empathize") + "\n" + summary("define"), "", "SOLUTION", summary("ideate") + "\n" + summary("prototype"), "", "SAFETY", "Wayfinding Audit: " + (data.stages.prototype.audit.triangulate || data.stages.ideate.audit.triangulate || "[Add source and bias checks]") + "\nHuman decision: " + (data.stages.prototype.audit.pono || data.stages.ideate.audit.pono || "[Add human review]") , "", "LEARNING ACHIEVEMENTS", summary("test"), "", "NEXT STEPS", "[Describe the next test or revision.]", "", "REFERENCES", "[Add sources and approved artifact links.]"]; $("export-body").textContent = lines.join("\n"); }
$("project-title").value = data.projectTitle; $("project-context").value = data.projectContext;
$("project-title").addEventListener("input", e => { data.projectTitle = e.target.value; save(); if (exporting) renderExport(); });
$("project-context").addEventListener("input", e => { data.projectContext = e.target.value; save(); if (exporting) renderExport(); });
$("warmup-select").addEventListener("change", e => { data.openingPrompts[current] = e.target.value; save(); renderOpeningPrompt(); });
$("add-problem").addEventListener("click", () => { const id = Math.max(0, ...data.ratingProblems.map(row => Number(row.id) || 0)) + 1; data.ratingProblems.push({ id, title: "", count: 0, grounded: 0, reachable: 0, observable: 0 }); save(); renderRatingRows(); renderRanking(); });
$("save-button").addEventListener("click", readForm);
$("complete-button").addEventListener("click", () => { readForm(); data.stages[current].complete = !data.stages[current].complete; save(); render(); });
$("export-toggle").addEventListener("click", () => { if (!exporting) readForm(); exporting = !exporting; render(); });
$("print-button").addEventListener("click", () => window.print());
render();
