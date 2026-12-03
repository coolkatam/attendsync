// src/marks/ar26.js
// AR26 theory internal marks (Mid exams only for now).
//   MCQs         one mark per student, out of 10
//   Descriptive  questions 1 to 4: parts (a) and (b), 8 marks per question; questions 5 and 6: 4 marks, no parts
//                best of (1,2) + best of (3,4) + best of (5,6) = total out of 20
//   Mid          MCQs + descriptive, out of 30
//   Final        80% of the better mid + 20% of the other, out of 30 (the same weighting as AR23)
// Rounding (mid and final): .5 and above goes up to the next whole number, below .5 stays.
// No assignment marks for now. AR26 Drawing and Lab are not built yet.

import { roundMark } from "./marksCalc";

export const AR26_MCQ_MAX = 10;
export const AR26_MID_MAX = 30;
export const AR26_DESC_MAX = 20;
export const AR26_QUESTIONS = [
  { n: 1, max: 8, parts: true }, { n: 2, max: 8, parts: true },
  { n: 3, max: 8, parts: true }, { n: 4, max: 8, parts: true },
  { n: 5, max: 4, parts: false }, { n: 6, max: 4, parts: false },
];
export const AR26_PAIRS = [[1, 2], [3, 4], [5, 6]];
export const AR26_FIELDS = ["mcq", "q1a", "q1b", "q2a", "q2b", "q3a", "q3b", "q4a", "q4b", "q5", "q6"];

export const isAR26 = section => !!section && section.regulation === "AR26";

const num = v => Number(v) || 0;
const clean = x => Math.round(x * 1e6) / 1e6;       // removes the computer's own decimal noise

// marks of one question: (a) + (b), or the single entry
export function ar26Question(m, n) {
  return n <= 4 ? clean(num(m && m["q" + n + "a"]) + num(m && m["q" + n + "b"])) : num(m && m["q" + n]);
}
export const ar26Best = (m, pair) => Math.max(ar26Question(m, pair[0]), ar26Question(m, pair[1]));
export const ar26Descriptive = m => clean(AR26_PAIRS.reduce((s, p) => s + ar26Best(m, p), 0));
export const ar26Mid = m => roundMark(num(m && m.mcq) + ar26Descriptive(m));

export function ar26Final(mid1, mid2) {
  const hi = Math.max(mid1, mid2), lo = Math.min(mid1, mid2);
  return roundMark(hi * 0.8 + lo * 0.2);
}

// has anything been typed for this student? (a typed 0 counts; an untouched row does not)
export const ar26Entered = m => AR26_FIELDS.some(f => m && m[f] !== undefined && m[f] !== "" && m[f] !== null);

// which entries are wrong: { mcq: true, questions: { 1: true, ... }, hasError }
export function validateAr26(m) {
  const bad = v => v !== undefined && v !== "" && v !== null && (Number(v) < 0 || Number.isNaN(Number(v)));
  const mcq = bad(m && m.mcq) || num(m && m.mcq) > AR26_MCQ_MAX;
  const questions = {};
  AR26_QUESTIONS.forEach(q => {
    const fields = q.parts ? ["q" + q.n + "a", "q" + q.n + "b"] : ["q" + q.n];
    if (fields.some(f => bad(m && m[f])) || ar26Question(m, q.n) > q.max) questions[q.n] = true;
  });
  return { mcq, questions, hasError: mcq || Object.keys(questions).length > 0 };
}
