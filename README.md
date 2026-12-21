# interview-prep-coach

A practice page for ERP and IT support interviews. Pick a question, answer it out loud against a timer, then write it up with the STAR steps (Situation, Task, Action, Result) so you remember it.

- 27 questions in four groups: About you, ERP support, Technical basics, Behavioural
- Each question says what the interviewer is checking, with tips you can reveal after you try
- Timer with a 2 minute marker, a random question button that prefers questions you have not answered yet, and a progress bar
- A list of questions you can ask the interviewer
- Your answers are saved in your browser only. Copy them as text or download them as a Markdown file

## Use it

Open `index.html` in a browser. No install, no build step, no network, no account.

## Honesty rule

The tips explain how to structure an answer. They are not scripts and contain no ready-made claims of experience. The page reminds you to use real examples and only say true things, including on salary and start date. The tests check that no tip contains "I have", "I worked", "I built" or "I managed".

## Tests

The question bank and helpers are in `coach.js`, which runs without a browser:

```
node test.js
```

7 tests check that every question has all its fields and a unique id, that each group has at least four questions, progress counting, the timer format, the Markdown export order, and that the random pick prefers unanswered questions.

## Limits

It is practice for thinking and wording. It does not listen to your voice or grade your answers. The question bank is general, so add questions that match the job advert you are preparing for by editing `coach.js`.

MIT License.
