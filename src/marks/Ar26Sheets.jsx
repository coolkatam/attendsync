// src/marks/Ar26Sheets.jsx
// The AR26 screens: Mid entry sheet, result sheet, and the "under development" notice for Drawing and Lab.

import React from "react";
import {
  AR26_MCQ_MAX, AR26_PAIRS, AR26_QUESTIONS, ar26Best, ar26Descriptive, ar26Mid, ar26Final, ar26Entered, validateAr26,
} from "./ar26";

const cell = { border: "0.5px solid var(--border, #cfd6de)", padding: 0, textAlign: "center" };
const th = (bg, color, width) => ({ padding: "6px 5px", textAlign: "center", fontWeight: 600, fontSize: 12.5, background: bg, color, border: "0.5px solid var(--border, #cfd6de)", width, lineHeight: 1.25 });
const computed = (bg, color, size = 13) => ({ ...cell, padding: "3px 6px", fontWeight: 700, fontSize: size, background: bg, color });
const wrong = { ...cell, padding: "3px 6px", fontWeight: 700, background: "#fee2e2", color: "#991b1b" };

function Entry({ value, onChange, onKeyDown, readOnly, warn, max, label }) {
  return (
    <input type="number" min="0" max={max} className="marks-input" aria-label={label}
      value={value === undefined || value === null ? "" : value}
      onChange={e => onChange(e.target.value === "" ? "" : Number(e.target.value))}
      onKeyDown={onKeyDown} readOnly={readOnly}
      title={warn ? "More than the maximum allowed (" + max + ")" : undefined}
      style={{ width: 40, height: 30, boxSizing: "border-box", padding: 2, borderRadius: 4, textAlign: "center", fontSize: 14, fontWeight: 600, cursor: readOnly ? "default" : "text",
        border: readOnly ? "1px solid #e0e0e0" : warn ? "2px solid #dc2626" : "1px solid #b0c4de",
        background: readOnly ? "#f5f5f5" : warn ? "#fee2e2" : "#fff", color: readOnly ? "#888" : warn ? "#991b1b" : "#222" }} />
  );
}

export function Ar26MidSheet({ students, midData, onChange, locked, onKeyDown, title }) {
  return (
    <div style={{ overflowX: "auto" }}>
      <table style={{ borderCollapse: "collapse", fontSize: 12.5, width: "100%", minWidth: 980 }}>
        <thead>
          <tr>
            <th rowSpan={2} style={th("var(--surface-1, #f3f5f8)", "#5b6673", 90)}>Roll</th>
            <th rowSpan={2} style={{ ...th("var(--surface-1, #f3f5f8)", "#5b6673", 150), textAlign: "left" }}>Name</th>
            <th rowSpan={2} style={th("#E1F5EE", "#085041", 56)}>MCQs<br />({AR26_MCQ_MAX})</th>
            <th colSpan={14} style={th("#E6F1FB", "#0C447C")}>DESCRIPTIVE ({title})</th>
            <th rowSpan={2} style={th("#EEEDFE", "#26215C", 60)}>30<br />Marks</th>
          </tr>
          <tr>
            {AR26_PAIRS.map(pair => (
              <React.Fragment key={pair[0]}>
                {pair.map(n => AR26_QUESTIONS[n - 1].parts ? (
                  <React.Fragment key={n}>
                    <th style={th("#E6F1FB", "#185FA5", 44)}>{n}(a)</th>
                    <th style={th("#E6F1FB", "#185FA5", 44)}>{n}(b)</th>
                  </React.Fragment>
                ) : <th key={n} style={th("#E6F1FB", "#185FA5", 44)}>{n}<br /><span style={{ fontWeight: 400 }}>(4)</span></th>)}
                <th style={th("#B5D4F4", "#0C447C", 58)}>Best of<br />({pair[0]} &amp; {pair[1]})</th>
              </React.Fragment>
            ))}
            <th style={th("#85B7EB", "#042C53", 52)}>Total<br />(20)</th>
          </tr>
        </thead>
        <tbody>
          {students.map((st, i) => {
            const m = (midData && midData[st.roll]) || {};
            const v = validateAr26(m);
            const any = ar26Entered(m);
            const input = (field, max, warn) => (
              <td key={field} style={cell}>
                <Entry value={m[field]} max={max} warn={warn} readOnly={locked} onKeyDown={onKeyDown} label={st.roll + " " + field} onChange={val => onChange(st.roll, field, val)} />
              </td>
            );
            return (
              <tr key={st.roll} style={{ background: i % 2 === 0 ? "transparent" : "var(--surface-1, #f7f9fb)" }}>
                <td style={{ ...cell, padding: "5px 6px", fontSize: 12, whiteSpace: "nowrap" }}>{st.roll}</td>
                <td style={{ ...cell, padding: "5px 8px", textAlign: "left", whiteSpace: "nowrap", fontSize: 13.5 }}>{st.name || ""}</td>
                {input("mcq", AR26_MCQ_MAX, v.mcq)}
                {AR26_PAIRS.map(pair => {
                  const pairBad = v.questions[pair[0]] || v.questions[pair[1]];
                  return (
                    <React.Fragment key={pair[0]}>
                      {pair.map(n => AR26_QUESTIONS[n - 1].parts ? (
                        <React.Fragment key={n}>
                          {input("q" + n + "a", 8, v.questions[n])}
                          {input("q" + n + "b", 8, v.questions[n])}
                        </React.Fragment>
                      ) : <React.Fragment key={n}>{input("q" + n, 4, v.questions[n])}</React.Fragment>)}
                      {pairBad ? <td style={wrong}>!</td> : <td style={computed("#E6F1FB", "#0C447C")}>{any ? ar26Best(m, pair) : ""}</td>}
                    </React.Fragment>
                  );
                })}
                {Object.keys(v.questions).length ? <td style={wrong}>!</td> : <td style={computed("#D6E8FA", "#042C53")}>{any ? ar26Descriptive(m) : ""}</td>}
                {v.hasError ? <td style={wrong}>!</td> : <td style={computed("#EEEDFE", "#26215C", 14)}>{any ? ar26Mid(m) : ""}</td>}
              </tr>
            );
          })}
        </tbody>
      </table>
      <div style={{ fontSize: 12.5, color: "var(--text-muted, #5b6673)", marginTop: 8, lineHeight: 1.6 }}>
        Questions 1 to 4 carry 8 marks each: enter all 8 under (a), or split them between (a) and (b). Questions 5 and 6 carry 4 marks each. A box turns red if it goes over.
      </div>
    </div>
  );
}

export function Ar26ResultSheet({ students, data }) {
  const mid1 = (data && data.mid1) || {}, mid2 = (data && data.mid2) || {};
  const c = (bg, color, fw) => ({ padding: "8px 10px", textAlign: "center", fontSize: 14, background: bg || "#fff", color: color || "#222", fontWeight: fw || 400, border: "1px solid #c8c8c8" });
  return (
    <div style={{ overflowX: "auto" }}>
      <table style={{ borderCollapse: "collapse", fontSize: 14, width: "100%", minWidth: 780 }}>
        <thead>
          <tr>
            <th style={c("var(--surface-1, #f3f5f8)", "#5b6673", 500)}>Roll No</th>
            <th style={{ ...c("var(--surface-1, #f3f5f8)", "#5b6673", 500), textAlign: "left" }}>Name</th>
            {["MID-1 MCQs (10)", "MID-1 Descriptive (20)", "MID-1 (30)", "MID-2 MCQs (10)", "MID-2 Descriptive (20)", "MID-2 (30)"].map(h => <th key={h} style={c("#E6F1FB", "#185FA5", 500)}>{h}</th>)}
            <th style={c("#E1F5EE", "#0F6E56", 600)}>Final (30)</th>
          </tr>
        </thead>
        <tbody>
          {students.map(st => {
            const a = mid1[st.roll] || {}, b = mid2[st.roll] || {};
            const e1 = ar26Entered(a), e2 = ar26Entered(b);
            const bad = validateAr26(a).hasError || validateAr26(b).hasError;
            const mids = (m, e) => (
              <>
                <td style={c()}>{e && m.mcq !== "" && m.mcq !== undefined ? m.mcq : ""}</td>
                <td style={c()}>{e ? ar26Descriptive(m) : ""}</td>
                <td style={c("#E6F1FB", "#185FA5", 600)}>{e ? ar26Mid(m) : ""}</td>
              </>
            );
            return (
              <tr key={st.roll}>
                <td style={c()}>{st.roll}</td>
                <td style={{ ...c(), textAlign: "left" }}>{st.name || ""}</td>
                {mids(a, e1)}
                {mids(b, e2)}
                <td style={bad ? c("#fee2e2", "#991b1b", 700) : c("#E1F5EE", "#0F6E56", 700)}>{bad ? "!" : e1 || e2 ? ar26Final(ar26Mid(a), ar26Mid(b)) : ""}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <div style={{ fontSize: 12.5, color: "var(--text-muted, #5b6673)", marginTop: 8 }}>Final = 80% of the better mid + 20% of the other. Decimals of .5 and above go up to the next mark. A mid not written counts as 0.</div>
    </div>
  );
}

export function UnderDevelopment({ what }) {
  return (
    <div style={{ minHeight: "60vh", display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center", padding: 24 }}>
      <div>
        <div style={{ fontSize: 24, fontWeight: 700, marginBottom: 8 }}>Under development</div>
        <div style={{ fontSize: 15, color: "var(--text-muted, #5b6673)" }}>AR26 {what} internal marks entry will be added later.</div>
      </div>
    </div>
  );
}
