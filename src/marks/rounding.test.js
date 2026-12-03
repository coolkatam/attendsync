import { roundMark, theoryMid, drawingMid, calcFinalInternal, calcAssignment, calcLabTotal, calcTheoryTotal } from "./marksCalc";

test(".5 and above goes up, below .5 stays", () => {
  expect(roundMark(12.5)).toBe(13);
  expect(roundMark(12.6)).toBe(13);
  expect(roundMark(12.4)).toBe(12);
  expect(roundMark(12.49)).toBe(12);
  expect(roundMark(12)).toBe(12);
  expect(roundMark(0)).toBe(0);
});

test("AR23 final: equal mids give the same mark, and no whole result is pushed up", () => {
  expect(calcFinalInternal(7, 7)).toBe(7);             // used to give 8
  expect(calcFinalInternal(12, 2)).toBe(10);           // used to give 11
  for (let hi = 0; hi <= 25; hi++) {
    for (let lo = 0; lo <= hi; lo++) {
      const tenths = hi * 8 + lo * 2;
      expect(calcFinalInternal(hi, lo)).toBe(Math.floor((tenths + 5) / 10));
    }
  }
});

test("mid, assignment and lab totals follow the same rule", () => {
  expect(theoryMid({ a1: 2, b2a: 5 })).toBe(5);        // 2 + 2.5 = 4.5 -> 5
  expect(drawingMid({ b1a: 3 })).toBe(2);              // 1.5 -> 2
  expect(calcAssignment(4, 5, true)).toBe(5);          // 4.5 -> 5
  expect(calcLabTotal({ practical: 10.4 })).toBe(10);
  expect(calcLabTotal({ practical: 10.5 })).toBe(11);
  expect(calcTheoryTotal({ a1: 2, a2: 2 }, { a1: 2, a2: 2 }, 3, "", false)).toBe(7);
});
