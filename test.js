// Run with: node test.js
const assert = require("assert");
const C = require("./coach.js");
let n = 0;
const test = (name, fn) => { fn(); n++; console.log("ok -", name); };

test("every question has an id, category, text, what they check and tips", () => {
  const ids = new Set();
  for (const x of C.QUESTIONS) {
    for (const k of ["id", "cat", "q", "checking", "tips"]) assert.ok(typeof x[k] === "string" && x[k].trim(), `${x.id} missing ${k}`);
    assert.ok(C.CATEGORIES.includes(x.cat), `${x.id} has unknown category ${x.cat}`);
    assert.ok(!ids.has(x.id), `duplicate id ${x.id}`);
    ids.add(x.id);
  }
});

test("every category has at least four questions", () => {
  for (const c of C.CATEGORIES) assert.ok(C.filter(c).length >= 4, c);
  assert.strictEqual(C.filter("All").length, C.QUESTIONS.length);
});

test("tips do not hand out ready-made claims of experience", () => {
  for (const x of C.QUESTIONS) assert.ok(!/\bI (have|worked|built|managed)\b/.test(x.tips), x.id);
});

test("progress counts only questions with writing in them", () => {
  const answers = { "me-intro": { s: "text" }, "me-salary": { s: "   " }, "erp-used": { notes: "x" } };
  assert.deepStrictEqual(C.progress(answers), { done: 2, total: C.QUESTIONS.length });
});

test("timer format", () => {
  assert.strictEqual(C.formatTime(0), "0:00");
  assert.strictEqual(C.formatTime(65), "1:05");
  assert.strictEqual(C.formatTime(600), "10:00");
  assert.strictEqual(C.formatTime(-3), "0:00");
});

test("markdown export lists only answered questions, in question order", () => {
  const md = C.exportMarkdown({ "erp-used": { a: "did X" }, "me-intro": { s: "hello", r: "done" } });
  assert.ok(md.indexOf("Tell me about yourself") < md.indexOf("ERP system you have used"));
  assert.ok(md.includes("**Situation:** hello") && md.includes("**Result:** done") && md.includes("**Action:** did X"));
  assert.ok(!md.includes("Why do you want this role"));
  assert.ok(C.exportMarkdown({}).includes("No answers written yet"));
});

test("random pick prefers questions without an answer", () => {
  const answered = {};
  C.filter("About you").slice(1).forEach(x => (answered[x.id] = { s: "x" }));
  for (const r of [0, 0.5, 0.99]) assert.strictEqual(C.pick("About you", answered, () => r).id, C.filter("About you")[0].id);
  const all = {};
  C.QUESTIONS.forEach(x => (all[x.id] = { s: "x" }));
  assert.ok(C.pick("All", all, () => 0.3));  // falls back to the full list
});

console.log(`\n${n} tests passed, ${C.QUESTIONS.length} questions`);
