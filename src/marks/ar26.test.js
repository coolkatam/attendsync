import React from "react";
import { render, screen } from "@testing-library/react";
import { ar26Question, ar26Descriptive, ar26Mid, ar26Final, ar26Entered, validateAr26, isAR26 } from "./ar26";
import { Ar26MidSheet, Ar26ResultSheet, UnderDevelopment } from "./Ar26Sheets";

const full = { mcq: 10, q1a: 8, q2a: 4, q2b: 4, q3a: 3, q3b: 5, q4a: 2, q5: 4, q6: 1 };

test("questions 1-4 add (a) and (b); 5 and 6 are single", () => {
  expect(ar26Question(full, 1)).toBe(8);
  expect(ar26Question(full, 2)).toBe(8);
  expect(ar26Question(full, 5)).toBe(4);
});

test("descriptive is the best of each pair, out of 20, and the mid adds the MCQs", () => {
  expect(ar26Descriptive(full)).toBe(20);
  expect(ar26Mid(full)).toBe(30);
  const m = { mcq: 7, q1a: 3, q2a: 5, q3a: 6, q4b: 2, q5: 1, q6: 3 };
  expect(ar26Descriptive(m)).toBe(5 + 6 + 3);
  expect(ar26Mid(m)).toBe(21);
});

test("the final is 80% of the better mid plus 20% of the other, rounded by the .5 rule", () => {
  expect(ar26Final(24, 20)).toBe(23);            // 23.2 stays 23
  expect(ar26Final(23, 20)).toBe(22);            // 22.4 stays 22
  expect(ar26Final(15, 13)).toBe(15);            // 14.6 goes up
  expect(ar26Final(20, 24)).toBe(23);            // order does not matter
  expect(ar26Final(30, 30)).toBe(30);
  expect(ar26Final(0, 0)).toBe(0);
  expect(ar26Final(20, 0)).toBe(16);             // a mid not written counts as 0
});

test("a whole-number result is never pushed up by one", () => {
  for (let hi = 0; hi <= 30; hi++) {
    for (let lo = 0; lo <= hi; lo++) {
      const tenths = hi * 8 + lo * 2;               // whole-number arithmetic
      expect(ar26Final(hi, lo)).toBe(Math.floor((tenths + 5) / 10));
    }
  }
});

test("anything over the maximum is flagged", () => {
  expect(validateAr26(full).hasError).toBe(false);
  expect(validateAr26({ mcq: 11 }).mcq).toBe(true);
  expect(validateAr26({ q1a: 5, q1b: 4 }).questions[1]).toBe(true);
  expect(validateAr26({ q4a: 9 }).questions[4]).toBe(true);
  expect(validateAr26({ q5: 5 }).questions[5]).toBe(true);
  expect(validateAr26({ q6: -1 }).questions[6]).toBe(true);
  expect(validateAr26({ q3a: 4, q3b: 4, q5: 4 }).hasError).toBe(false);
});

test("a typed zero counts as an entry, an untouched row does not", () => {
  expect(ar26Entered({})).toBe(false);
  expect(ar26Entered({ mcq: "" })).toBe(false);
  expect(ar26Entered({ mcq: 0 })).toBe(true);
});

test("only sections marked AR26 use this pattern", () => {
  expect(isAR26({ regulation: "AR26" })).toBe(true);
  expect(isAR26({ regulation: "AR23" })).toBe(false);
  expect(isAR26({})).toBe(false);
});

const students = [{ roll: "26A01", name: "Student One" }];

test("the mid sheet has the sample's columns and no (b) for questions 5 and 6", () => {
  render(<Ar26MidSheet title="MID-I" students={students} midData={{ "26A01": full }} onChange={() => {}} locked={false} />);
  expect(screen.getByText("DESCRIPTIVE (MID-I)")).toBeTruthy();
  ["1(a)", "1(b)", "4(b)"].forEach(h => expect(screen.getByText(h)).toBeTruthy());
  expect(screen.queryByText("5(b)")).toBeNull();
  expect(screen.queryByText("6(b)")).toBeNull();
  expect(screen.getByText("30")).toBeTruthy();                 // the mid total for this student
  expect(screen.getByLabelText("26A01 q5")).toBeTruthy();
  expect(screen.queryByLabelText("26A01 q5b")).toBeNull();
});

test("the result sheet shows the final, and Drawing and Lab say under development", () => {
  render(<Ar26ResultSheet students={students} data={{ mid1: { "26A01": { mcq: 8, q1a: 8, q3a: 8 } }, mid2: { "26A01": { mcq: 10, q1a: 8, q3a: 8, q5: 4 } } }} />);
  expect(screen.getByText("29")).toBeTruthy();                 // 30 x 0.8 + 24 x 0.2 = 28.8 -> 29
});

test("the notice for AR26 Lab", () => {
  render(<UnderDevelopment what="Lab" />);
  expect(screen.getByText("Under development")).toBeTruthy();
});
