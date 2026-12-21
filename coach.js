/* Question bank and helpers for the interview coach. No browser needed, so it can be tested in Node. */
(function (root) {
  "use strict";

  var CATEGORIES = ["About you", "ERP support", "Technical basics", "Behavioural"];

  var QUESTIONS = [
    // About you
    { id: "me-intro", cat: "About you", q: "Tell me about yourself.",
      checking: "Can you give a clear, short summary and connect it to this job?",
      tips: "Aim for about a minute. Present, past, future: what you do now, the experience that led to this job, and why this job next. Skip your life story." },
    { id: "me-why-role", cat: "About you", q: "Why do you want this role?",
      checking: "Do you understand what the job is, and does it fit what you want?",
      tips: "Name two or three things about the actual duties that you like, and link each to something you have already done." },
    { id: "me-why-company", cat: "About you", q: "Why do you want to work for this company?",
      checking: "Did you prepare, and are you applying on purpose or in bulk?",
      tips: "Say what the company makes or does, and one thing you learned about it. If you cannot find much, say so and ask them to tell you more." },
    { id: "me-support", cat: "About you", q: "Why support or functional work and not programming?",
      checking: "Is this a real preference, and will you still want the job in a year?",
      tips: "Talk about what you enjoy: understanding how a business process works, solving problems for users, explaining things. Give a real example." },
    { id: "me-salary", cat: "About you", q: "What are your salary expectations?",
      checking: "Are you realistic, and can you discuss money calmly?",
      tips: "Check typical pay for the role before the interview. Give a range, say it is negotiable, and ask what range they have in mind. Only state figures that are true, including any past pay." },
    { id: "me-start", cat: "About you", q: "When can you start?",
      checking: "Is your availability clear and honest?",
      tips: "Give a real date and mention any commitment up front, such as finishing a semester, instead of surprising them later." },
    { id: "me-future", cat: "About you", q: "Where do you see yourself in three years?",
      checking: "Do you want to grow here, and are your goals realistic?",
      tips: "Describe the skills you want to build in this kind of role, such as deeper knowledge of the system and the business, rather than a job title." },
    { id: "me-strength", cat: "About you", q: "What are your strengths and weaknesses?",
      checking: "Do you know yourself, and are you honest and improving?",
      tips: "Pick strengths you can prove with an example. For a weakness, pick a real one that is not essential to the job and say what you are doing about it." },

    // ERP support
    { id: "erp-used", cat: "ERP support", q: "Tell me about the ERP system you have used and what you did in it.",
      checking: "Is your experience real, and how deep is it?",
      tips: "Say which modules, for how long, and what you actually did: transactions, checks, reports, documentation. Be exact about the time and your role. If you only observed something, say so." },
    { id: "erp-cannot-post", cat: "ERP support", q: "A user cannot post a goods movement. How do you find the cause?",
      checking: "Do you troubleshoot in a sensible order?",
      tips: "Ask for the exact error message and what they were doing. Check the basics: authorisation, master data such as the material and plant, stock available, closed posting period. Reproduce it, fix it, confirm with the user, record the cause." },
    { id: "erp-stock-mismatch", cat: "ERP support", q: "The stock in the system does not match what is on the shelf. What do you check?",
      checking: "Do you understand that stock is built from movements?",
      tips: "Look at the movement history for that item: receipts, issues, transfers, reversals. Check unposted or wrongly posted documents and the unit of measure. Find what happened before correcting the number, and correct it with a proper posting." },
    { id: "erp-master-vs-transaction", cat: "ERP support", q: "What is the difference between master data and transaction data?",
      checking: "Do you know the basics of how an ERP is organised?",
      tips: "Master data describes things that change rarely: materials, customers, suppliers. Transaction data records events: orders, goods receipts, invoices. Bad master data causes many transaction errors." },
    { id: "erp-process", cat: "ERP support", q: "Walk me through a business process end to end, for example purchase to pay or order to cash.",
      checking: "Do you see how steps and documents connect?",
      tips: "Pick one you know well. Purchase to pay: requisition, purchase order, goods receipt, invoice check, payment. For each step say what document is created and what could go wrong." },
    { id: "erp-priority", cat: "ERP support", q: "Several users report problems at the same time. How do you prioritise?",
      checking: "Can you judge business impact?",
      tips: "Ask who and what is blocked: many users or one, a deadline such as month end or a shipment, a workaround or not. Handle the highest impact first, tell the others when to expect an update." },
    { id: "erp-explain", cat: "ERP support", q: "How do you explain a system problem to a user who is not technical?",
      checking: "Communication and patience.",
      tips: "Use plain words, say what happened, what you did and what they should do next. Avoid system jargon. Give a real example of explaining something to someone." },
    { id: "erp-stuck", cat: "ERP support", q: "What do you do when you cannot solve a ticket yourself?",
      checking: "Do you ask for help at the right time?",
      tips: "Show you try first: search documentation and past tickets, test ideas. Then escalate with what you have already checked, so the other person does not start from zero. Tell the user the status." },
    { id: "erp-change-test", cat: "ERP support", q: "How do you make sure a fix does not break something else?",
      checking: "Do you understand testing and change control?",
      tips: "Test in a non-production system first, check related processes, get the user to confirm (user acceptance testing), and keep a record of the change so it can be undone." },
    { id: "erp-docs", cat: "ERP support", q: "How do you document your work?",
      checking: "Will others be able to follow what you did?",
      tips: "Describe a real example: step-by-step guides with screenshots, a note of the cause and fix on each ticket, a short checklist for repeated problems." },

    // Technical basics
    { id: "tech-uat", cat: "Technical basics", q: "What is user acceptance testing, and who does it?",
      checking: "Do you know where you fit in a project?",
      tips: "Business users check that the system works for their real tasks before go-live. Support or functional staff prepare the test cases and data, record defects and retest fixes." },
    { id: "tech-sql", cat: "Technical basics", q: "How would you find duplicate records in a table?",
      checking: "Basic data skills.",
      tips: "Group by the columns that should be unique and keep groups with a count above one, for example selecting the material code and count, grouped by code, having count greater than 1. Mention checking near-duplicates such as spacing and case." },
    { id: "tech-roles", cat: "Technical basics", q: "What are user roles and authorisations, and why do they matter?",
      checking: "Do you understand access control?",
      tips: "Roles give people only the access they need for their job. They protect data and prevent mistakes, and a missing authorisation is a common cause of 'I cannot do this' tickets." },
    { id: "tech-learn", cat: "Technical basics", q: "How would you learn a new ERP system quickly?",
      checking: "Are you able to learn without much supervision?",
      tips: "Describe how you really learn: follow one business process through the system, use training environments, read documentation, ask users how they work. Give an example of a time you did this." },

    // Behavioural
    { id: "beh-mistake", cat: "Behavioural", q: "Tell me about a time you made a mistake.",
      checking: "Honesty and learning.",
      tips: "Choose a real, modest mistake. Say what happened, how you found out, what you did to fix it, and what you changed so it does not happen again. Do not blame others." },
    { id: "beh-difficult", cat: "Behavioural", q: "Tell me about a time you worked with someone difficult.",
      checking: "Can you stay professional under friction?",
      tips: "Describe the situation without criticising the person. Focus on what you did to understand them, find common ground and finish the work." },
    { id: "beh-fast-learn", cat: "Behavioural", q: "Tell me about a time you had to learn something quickly.",
      checking: "Speed and method of learning.",
      tips: "A real example: a new tool or process at an internship or in a project. Say how long you had, what you did first, and the result." },
    { id: "beh-deadline", cat: "Behavioural", q: "Tell me about a time you worked to a tight deadline.",
      checking: "Planning and pressure handling.",
      tips: "State the deadline, how you decided what mattered most, who you asked for help, and what was delivered." },
    { id: "beh-explain", cat: "Behavioural", q: "Tell me about a time you explained something technical to someone.",
      checking: "Communication.",
      tips: "Say who the person was, what they needed to understand, how you made it simple, and how you knew it worked." }
  ];

  var ASK_THEM = [
    "What does a typical day look like in this role, and what are the main kinds of tickets or tasks?",
    "Which ERP system and modules do you use, and how long has the company used them?",
    "How big is the IT team, and who would I report to?",
    "What would success look like in the first three months?",
    "What training or handover would I get?",
    "Are there fixed working hours, shifts or on-call duties?",
    "What are the next steps, and when can I expect to hear from you?"
  ];

  var STAR = [
    { key: "s", label: "Situation", hint: "Where and when? Set the scene in one or two sentences." },
    { key: "t", label: "Task", hint: "What was your responsibility or the problem to solve?" },
    { key: "a", label: "Action", hint: "What did you do yourself? Say 'I', and give steps." },
    { key: "r", label: "Result", hint: "What happened? Use a real number or outcome if you have one." }
  ];

  function filter(category) {
    return category && category !== "All" ? QUESTIONS.filter(function (x) { return x.cat === category; }) : QUESTIONS.slice();
  }

  function isAnswered(a) {
    if (!a) return false;
    return ["s", "t", "a", "r", "notes"].some(function (k) { return (a[k] || "").trim() !== ""; });
  }

  function progress(answers) {
    var done = QUESTIONS.filter(function (x) { return isAnswered(answers[x.id]); }).length;
    return { done: done, total: QUESTIONS.length };
  }

  function formatTime(seconds) {
    var s = Math.max(0, Math.floor(seconds));
    return Math.floor(s / 60) + ":" + (s % 60 < 10 ? "0" : "") + (s % 60);
  }

  /** Plain Markdown of every answer you wrote, in question order. */
  function exportMarkdown(answers) {
    var out = ["# My interview answers", ""];
    QUESTIONS.forEach(function (x) {
      var a = answers[x.id];
      if (!isAnswered(a)) return;
      out.push("## " + x.q, "");
      STAR.forEach(function (f) {
        if ((a[f.key] || "").trim()) out.push("**" + f.label + ":** " + a[f.key].trim(), "");
      });
      if ((a.notes || "").trim()) out.push("**Notes:** " + a.notes.trim(), "");
    });
    if (out.length === 2) out.push("(No answers written yet.)", "");
    return out.join("\n");
  }

  /** Pick a question at random, preferring ones with no answer yet. */
  function pick(category, answers, rand) {
    rand = rand || Math.random;
    var pool = filter(category), fresh = pool.filter(function (x) { return !isAnswered(answers[x.id]); });
    var from = fresh.length ? fresh : pool;
    return from[Math.floor(rand() * from.length)];
  }

  var api = { CATEGORIES: CATEGORIES, QUESTIONS: QUESTIONS, ASK_THEM: ASK_THEM, STAR: STAR,
              filter: filter, isAnswered: isAnswered, progress: progress, formatTime: formatTime,
              exportMarkdown: exportMarkdown, pick: pick };
  if (typeof module !== "undefined" && module.exports) module.exports = api; else root.Coach = api;
})(typeof window !== "undefined" ? window : this);
