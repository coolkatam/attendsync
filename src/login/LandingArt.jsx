// src/login/LandingArt.jsx
// What is drawn over the landing picture: faint pictures of campus life, the product name with its line, and the
// firm's small logo. They are separate from the picture so that nothing gets cut off on wide or tall screens.

import React from "react";

const LINE = "rgba(27,42,78,0.19)";
const FILL = "rgba(27,42,78,0.12)";

function Watermark() {
  const people = [[668, 292], [728, 278], [788, 292]];
  return (
    <svg className="ll-art" viewBox="80 68 1175 328" preserveAspectRatio="xMinYMid meet" aria-hidden="true" focusable="false">
      <g stroke={LINE} strokeWidth="7" fill="none" strokeLinecap="round" strokeLinejoin="round">
        {/* graduation cap */}
        <polygon points="90,160 220,100 350,160 220,220" fill={FILL} />
        <path d="M145 188 C150 265 290 265 295 188 M350 160 V235" />
        <ellipse cx="350" cy="249" rx="12" ry="17" fill={FILL} stroke="none" />
        {/* open book */}
        <polygon points="455,110 525,92 585,118 585,232 525,208 455,224" fill={FILL} />
        <polygon points="585,118 645,92 715,110 715,224 645,208 585,232" fill={FILL} />
        {/* calendar */}
        <path d="M812 96 H982 V246 H812 Z M812 138 H982 M852 80 V112 M942 80 V112" />
        {[0, 1].map(r => [0, 1, 2].map(c => <rect key={r + "-" + c} x={836 + c * 48} y={160 + r * 42} width="28" height="24" fill={FILL} stroke="none" />))}
        {/* marks chart */}
        <path d="M1085 232 H1245" />
        <rect x="1100" y="180" width="30" height="52" fill={FILL} />
        <rect x="1150" y="140" width="30" height="92" fill={FILL} />
        <rect x="1200" y="100" width="30" height="132" fill={FILL} />
        {/* pencil */}
        <polygon points="150,330 262,296 270,322 158,356" fill={FILL} />
        <polygon points="150,330 116,354 158,356" fill={FILL} />
        {/* attendance sheet */}
        <path d="M420 262 H530 V390 H420 Z M445 248 H505" />
        {[0, 1, 2].map(k => <path key={k} d={`M438 ${292 + k * 32} l10 8 l14 -16 M474 ${292 + k * 32} H512`} />)}
        {/* people */}
        {people.map(([x, y]) => <path key={x} d={`M${x - 18} ${y + 18} a18 18 0 1 0 36 0 a18 18 0 1 0 -36 0 M${x - 32} ${y + 79} a32 33 0 0 1 64 0`} />)}
        {/* atom */}
        <g transform="translate(960 326)">
          {[0, 60, 120].map(a => <ellipse key={a} rx="66" ry="24" transform={`rotate(${a})`} />)}
          <circle r="12" fill="rgba(27,42,78,0.27)" stroke="none" />
        </g>
      </g>
    </svg>
  );
}

export default function LandingArt() {
  return (
    <>
      <div className="ll-brand">
        <Watermark />
        <h1 className="ll-name">CampusDesk</h1>
        <div className="ll-rule" aria-hidden="true"><span /><span /></div>
        <p className="ll-tag">A Unified Digital Platform for Academic Administration</p>
      </div>
      <img className="ll-firm" src="/siyaram-logo.png" alt="SiyaRam AI Solutions. Smarter Systems. Simpler Work." width="720" height="185" />
    </>
  );
}

export const ART_CSS = `
  .ll-brand { position: absolute; left: 4vw; top: max(20px, 4vh); width: min(47vw, 108vh, 900px); z-index: 2; pointer-events: none; }
  .ll-art { display: block; width: 100%; max-height: 27vh; }
  .ll-name { margin: 1vh 0 0; font-size: min(7.4vw, 13vh, 144px); line-height: 1.12; font-weight: 700; color: #1b2a4e; }
  .ll-rule { display: flex; margin: 1.2vh 0 1.4vh; }
  .ll-rule span { width: 10vw; max-width: 190px; height: 6px; background: #1b2a4e; }
  .ll-rule span + span { background: #f0a91c; }
  .ll-tag { margin: 0; font-size: clamp(13px, min(1.75vw, 3.1vh), 34px); color: #33415c; }
  .ll-firm { position: absolute; left: 18px; bottom: 14px; width: clamp(170px, 12vw, 240px); height: auto; border-radius: 10px; box-shadow: 0 6px 18px rgba(20,40,80,0.3); z-index: 3; }
  @media (max-width: 820px) {
    .ll-stage { display: flex; flex-direction: column; align-items: center; box-sizing: border-box; padding: 66px 0 16px; }
    .ll-brand { position: static; width: 92vw; text-align: center; }
    .ll-art { display: none; }
    .ll-name { font-size: 12.5vw; }
    .ll-rule { justify-content: center; }
    .ll-rule span { width: 70px; }
    .ll-firm { position: static; width: 200px; margin-top: 16px; }
  }
`;
