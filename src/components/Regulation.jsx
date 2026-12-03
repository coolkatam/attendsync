// src/components/Regulation.jsx
// The academic regulation a section follows. Chosen when the section is created and changeable on its card.

import React, { useState } from "react";
import { doc, updateDoc } from "firebase/firestore";
import { db } from "../firebase";
import { P } from "./UI";

export const REGULATIONS = ["AR23", "AR26"];

const base = { border: "1.5px solid " + P.border, borderRadius: 8, padding: "5px 8px", fontSize: 13, fontWeight: 700, fontFamily: "inherit", background: "#fff", cursor: "pointer" };

export function RegulationPicker({ value, onChange, style, label = "Regulation" }) {
  return (
    <select aria-label={label} value={value || ""} onChange={e => onChange(e.target.value)}
      style={{ ...base, color: value ? P.navy : P.amber, borderColor: value ? P.border : P.amber, ...style }}>
      <option value="">Regulation not set</option>
      {REGULATIONS.map(r => <option key={r} value={r}>{r}</option>)}
    </select>
  );
}

// shows the section's regulation and saves a change straight away
export default function RegulationSelect({ collectionName = "sections", section }) {
  const [failed, setFailed] = useState("");
  async function change(regulation) {
    setFailed("");
    try { await updateDoc(doc(db, collectionName, section.id), { regulation }); }
    catch (e) { setFailed("Could not save"); }
  }
  return (
    <span onClick={e => e.stopPropagation()} style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
      <RegulationPicker value={section.regulation} onChange={change} label={"Regulation of " + section.name} />
      {failed && <span style={{ fontSize: 12, color: P.red }}>{failed}</span>}
    </span>
  );
}
