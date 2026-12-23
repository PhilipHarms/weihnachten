/* Das kleine Berliner Ensemble: Bühne, Vorhang, Zuschauer. Wird in Kapitel 1 und 2 benutzt. */
"use strict";
const MONATE = ["JANUAR", "FEBRUAR", "MÄRZ", "APRIL", "MAI", "JUNI"];
function theater(o = {}){
  const falten = (n, b, h) => Array.from({length:n}, (_, i) => `<path d="M${(i + .15) * b / n} 0 V${h} h${b / n * .4} V0Z" fill="#7d1326" opacity=".75"/><path d="M${(i + .7) * b / n} 0 V${h} h${b / n * .12} V0Z" fill="#d6455a" opacity=".5"/>`).join("");
  const saeule = x => `<g transform="translate(${x} 0)"><rect x="-13" y="184" width="26" height="252" fill="#d9bd86"/><path d="M-8 192 V426 M-3 192 V426 M3 192 V426 M8 192 V426" stroke="#a98848" stroke-width="1.600"/><rect x="-17" y="176" width="34" height="9" rx="2" fill="#e8d09c"/><circle cx="-13" cy="187" r="5" fill="#e8d09c"/><circle cx="13" cy="187" r="5" fill="#e8d09c"/><circle cx="-13" cy="187" r="2" fill="#a98848"/><circle cx="13" cy="187" r="2" fill="#a98848"/><rect x="-17" y="424" width="34" height="13" rx="2" fill="#e8d09c"/></g>`;
  const loge = (x, y) => `<g transform="translate(${x} ${y})"><path d="M-30 -52 A30 34 0 0 1 30 -52 V0 H-30Z" fill="#2a0a14"/><path d="M-34 -4 H34 Q30 26 0 28 Q-30 26 -34 -4Z" fill="#caa45e"/><path d="M-28 2 H28 Q24 19 0 21 Q-24 19 -28 2Z" fill="#8a2236"/><circle cy="10" r="4" fill="#e8d09c"/></g>`;
  let faecher = ""; for (let i = 0; i < 13; i++){ const a = Math.PI * (1 + (i + .5) / 13); faecher += `<path d="M180 153 L${(180 + 86 * Math.cos(a - .1)).toFixed(1)} ${(153 + 39 * Math.sin(a - .1)).toFixed(1)} L${(180 + 86 * Math.cos(a + .1)).toFixed(1)} ${(153 + 39 * Math.sin(a + .1)).toFixed(1)}Z" fill="#b8954f"/>`; }
  const reihe = (y, s, f1, f2, v) => { let r = ""; for (let i = -6; i < 11; i++) r += `<g transform="translate(${28 + v + i * 76 * s} ${y}) scale(${s})"><path d="M-33 190 V20 Q-33 0 0 0 Q33 0 33 20 V190Z" fill="${f1}"/><path d="M-26 190 V24 Q-26 8 0 8 Q26 8 26 24 V190Z" fill="${f2}"/><path d="M-33 20 Q-33 0 0 0 Q33 0 33 20" fill="none" stroke="#caa45e" stroke-width="2.600"/></g>`; return r; };
  const g = szene(`
    <defs><clipPath id="buehneClip"><rect x="42" y="168" width="276" height="262"/></clipPath>
    <radialGradient id="saal" cx=".5" cy=".35" r=".9"><stop offset="0" stop-color="#6b1b2c"/><stop offset="1" stop-color="#24070f"/></radialGradient>
    <linearGradient id="dunkelU" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#24070f" stop-opacity="0"/><stop offset="1" stop-color="#12040a"/></linearGradient></defs>
    <rect x="-900" y="-900" width="2160" height="2600" fill="url(#saal)"/>
    <path d="M-900 -40 H1260 V-34 H-900Z M-900 96 H60 V100 H-900Z M300 96 H1260 V100 H300Z" fill="#a98848" opacity=".5"/>
    ${loge(-20, 262)}${loge(380, 262)}${loge(-20, 384)}${loge(380, 384)}${loge(-104, 262)}${loge(464, 262)}
    <g id="kronl"><path d="M180 -400 V-14" stroke="#a98848" stroke-width="2"/><path d="M130 0 Q180 40 230 0 Q180 18 130 0Z" fill="#e8c46e"/>${[132, 156, 180, 204, 228].map((x, i) => `<path d="M${x} ${[0, 12, 17, 12, 0][i]} v-12" stroke="#fffaf0" stroke-width="4"/><circle class="kerze" cx="${x}" cy="${[-15, -3, 2, -3, -15][i]}" r="4" fill="#ffd27a"/>`).join("")}</g>
    <g clip-path="url(#buehneClip)"><rect x="42" y="168" width="276" height="262" fill="#160a18"/><g id="akt"></g></g>
    <path d="M42 412 H318 V436 H42Z" fill="#5b3820" id="rampe" opacity="0"/>
    <g clip-path="url(#buehneClip)"><g id="vL"><rect width="140" height="270" fill="#a81d33"/>${falten(7, 140, 270)}<rect y="254" width="140" height="6" fill="#e8c46e"/></g><g id="vR"><rect width="140" height="270" fill="#a81d33"/>${falten(7, 140, 270)}<rect y="254" width="140" height="6" fill="#e8c46e"/></g>
    ${[0, 1, 2].map(i => `<g transform="translate(${42 + i * 92} 166)"><path d="M0 0 H92 V12 Q46 58 0 12Z" fill="#b9243b"/><path d="M4 6 Q46 38 88 6 M10 4 Q46 24 82 4" fill="none" stroke="#7d1326" stroke-width="3"/><path d="M0 12 Q46 58 92 12" fill="none" stroke="#e8c46e" stroke-width="4" stroke-dasharray="2.500 1.500"/></g>`).join("")}</g>
    ${saeule(30)}${saeule(330)}
    <path d="M94 154 A86 39 0 0 1 266 154Z" fill="#e8d09c"/>${faecher}<path d="M94 154 A86 39 0 0 1 266 154" fill="none" stroke="#f3e2bb" stroke-width="5"/>
    <rect x="6" y="150" width="348" height="28" fill="#d9bd86"/><rect x="0" y="146" width="360" height="7" rx="2" fill="#f0dcae"/><rect x="6" y="173" width="348" height="4" fill="#a98848"/>
    <text x="180" y="169" text-anchor="middle" font-size="18" font-weight="600" fill="#5b2412" textLength="250">BERLINER ENSEMBLE</text>
    <path d="M-900 436 H1260 V1700 H-900Z" fill="#3b0d1a"/><rect x="14" y="430" width="332" height="16" rx="3" fill="#7a4a28"/><rect x="14" y="430" width="332" height="4" fill="#b67c46"/>
    ${[60, 100, 140, 180, 220, 260, 300].map(x => `<path d="M${x - 9} 432 a9 8 0 0 1 18 0Z" fill="#ffe9b0"/>`).join("")}
    <g id="reiheVor">${reihe(478, .72, "#4d0f1f", "#6a1629", 0)}</g>
    <g id="leute"></g><g id="reiheWir">${reihe(536, 1, "#5f1426", "#861f36", -38)}</g><g id="davor"></g>
    <rect x="-900" y="600" width="2160" height="140" fill="url(#dunkelU)"/><rect x="-900" y="740" width="2160" height="900" fill="#12040a"/>
    <path id="dunkel" d="M-900 -900 H1260 V1700 H-900Z M42 176 V432 H318 V176Z" fill-rule="evenodd" fill="#08030a" opacity="0"/><g id="monat" opacity="0"><rect x="118" y="112" width="124" height="32" rx="6" fill="#1b0c12" stroke="#ffd27a" stroke-width="2"/><g id="monatT"><text x="180" y="135" text-anchor="middle" font-size="21" font-weight="600" fill="#ffd27a"></text></g></g><g id="ganzVorn"></g>`);
  const T = {g, akt:$("akt"), leute:$("leute"), davor:$("davor"), ganzVorn:$("ganzVorn"), k:o.offen ? 1 : 0};
  T.vorhang = k => { T.k = k; const b = 1 - k * .86; $("vL").setAttribute("transform", `translate(41 164) scale(${b.toFixed(3)} 1)`); $("vR").setAttribute("transform", `translate(319 164) scale(${(-b).toFixed(3)} 1)`); };
  T.auf = (ms = 1100) => { klang.vorhang(); const v = T.k; return tween(ms, e => T.vorhang(v + (1 - v) * e)); };
  T.zu = (ms = 900) => { klang.vorhang(); const v = T.k; return tween(ms, e => T.vorhang(v * (1 - e))); };
  T.licht = (st, ms = 900) => { const d = $("dunkel"), v = Number(d.getAttribute("opacity")); return tween(ms, e => d.setAttribute("opacity", v + (st - v) * e)); };
  T.monat = async (name, ms = 170) => { $("monat").setAttribute("opacity", 1); const t = $("monatT"); klang.blatt(); await tween(ms, e => t.setAttribute("transform", `translate(0 ${128 * e}) scale(1 ${1 - e})`), ein); t.firstElementChild.textContent = name; await tween(ms, e => t.setAttribute("transform", `translate(0 ${128 * (1 - e)}) scale(1 ${e})`), aus); };
  /* Vor der Vorstellung fährt der Kronleuchter nach oben */
  T.leuchter = (hoch, ms = 1200) => { const k = $("kronl"), v = Number(k.dataset.h || 0), z = hoch ? 1 : 0; k.dataset.h = z; return tween(ms, e => k.setAttribute("transform", `translate(0 ${66 - 420 * (v + (z - v) * e)})`)); };
  $("kronl").setAttribute("transform", "translate(0 66)"); T.vorhang(T.k); immer(t => g.querySelectorAll(".kerze").forEach((k, i) => k.setAttribute("r", 4 + .7 * Math.sin(t * 7 + i * 2))));
  return T;
}
/* Gäste von hinten: Katze, Schneemann, Lebkuchenmann, Nussknacker */
const GAST = {
  katze:`<path d="M-20 0 C-22 -30 -14 -44 0 -44 C14 -44 22 -30 20 0Z" fill="#3b3a4a"/><g class="kopf"><path d="M-17 -56 L-16 -80 L-5 -70 Q0 -71 5 -70 L16 -80 L17 -56 C17 -42 10 -36 0 -36 C-10 -36 -17 -42 -17 -56Z" fill="#4a4960"/><path d="M-13.500 -62 L-13 -73 L-7.500 -67Z M13.500 -62 L13 -73 L7.500 -67Z" fill="#33283a"/><path d="M-4 -68 v9 M0 -69 v11 M4 -68 v9" stroke="#33283a" stroke-width="2" stroke-linecap="round"/></g>`,
  schnee:`<circle cy="-8" r="27" fill="#dfe6f3"/><path d="M-22 -28 Q0 -16 22 -28 L20 -20 Q0 -8 -20 -20Z" fill="#3f8a6b"/><g class="kopf"><circle cy="-48" r="21" fill="#f4f7fb"/><rect x="-24" y="-68" width="48" height="6" rx="3" fill="#1d1a1f"/><rect x="-15" y="-102" width="30" height="36" rx="3" fill="#2b2730"/><rect x="-15" y="-74" width="30" height="6" fill="#b3283a"/></g>`,
  leb:`<path d="M-22 0 C-24 -26 -14 -38 0 -38 C14 -38 24 -26 22 0Z" fill="#a4662f"/><path d="M-19 -12 q4.700 -6 9.500 0 t9.500 0 t9.500 0 t9.500 0" fill="none" stroke="#fffaf0" stroke-width="2.200"/><g class="kopf"><circle cy="-54" r="21" fill="#b5763b"/><path d="M-13 -66 q4.300 -6 8.600 0 t8.600 0 t8.600 0" fill="none" stroke="#fffaf0" stroke-width="2.200"/></g>`,
  nuss:`<path d="M-22 0 V-26 Q-22 -38 -10 -40 H10 Q22 -38 22 -26 V0Z" fill="#a81d33"/><path d="M-22 -30 h10 v7 h-10Z M22 -30 h-10 v7 h10Z" fill="#e8c46e"/><g class="kopf"><rect x="-13" y="-66" width="26" height="28" rx="4" fill="#fffaf0"/><rect x="-15" y="-100" width="30" height="36" rx="7" fill="#1f2a5c"/><rect x="-15" y="-72" width="30" height="5" fill="#e8c46e"/></g>`
};
function gast(T, art, x, y = 548, s = 1){ const g = S(GAST[art], T.leute); setze(g, x, y, s); const k = g.querySelector(".kopf"), p = zuf(0, 6); immer(t => k.setAttribute("transform", `rotate(${(2.200 * Math.sin(t * .9 + p)).toFixed(2)})`)); return {g, k, x, y}; }
