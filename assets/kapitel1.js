/* Kapitel 1: Der Geheimgang ins Berliner Ensemble */
"use strict";
const STUECKE = [
  ["Januar", "Mutter Courage und ihre Kinder", "Bertolt Brecht · Regie: Ulrich Rasche"],
  ["März", "Der große Gatsby", "nach F. Scott Fitzgerald · Regie: Nils Strunk und Lukas Schrenk"],
  ["Mai", "Leider kein Foto für Dich", "Uraufführung · Regie: Fritzi Wartenberg"],
  ["Juni", "Hamlet", "William Shakespeare und Wilke Weermann · Regie: Ersan Mondtag"]
];

function rolleHtml(knopf){
  return `<section id="rolle" aria-label="Schriftrolle"><div class="stab"></div><div class="auf"><div><div class="in">
    <p class="an-von">An Prinzessin Lotti<br>von Prinz Pip</p><h2>Königliche Unterhaltung im Berliner Ensemble</h2>
    <p class="abo">mit BE-Card:<br>Alle Stücke zum halben Preis</p>
    <p class="hof">Der Hof empfiehlt untertänigst folgenden Spielplan:</p>
    <dl>${STUECKE.map(s => `<div><dt>${s[0]}</dt><dd>${s[1]}<small>${s[2]}</small></dd></div>`).join("")}</dl>
    <p class="klein">Begleitprinz im Lieferumfang enthalten. Krone bitte an der Garderobe abgeben, die hintere Reihe sieht sonst nichts.</p>
    <svg class="siegel" viewBox="-32 -32 64 64" aria-hidden="true"><path d="${zotteln(0, 0, 25, 25, 13, .16)}" fill="#a81d33"/><circle r="19" fill="none" stroke="#7a1022" stroke-width="2"/><text y="9" text-anchor="middle" font-size="27" font-weight="600" font-style="italic" font-family="Cormorant Garamond,Georgia,serif" fill="#ffdf9a">P</text></svg>
    <button class="knopf" id="gelesen" type="button">${knopf}</button></div></div></div><div class="stab"></div></section>`;
}
async function leseRolle(knopf){ await zeigLage(rolleHtml(knopf)); await warte(250); klang.blatt(); $("rolle").classList.add("offen"); await klick($("gelesen")); klang.ok(); await lageZu(); }

/* ---------- Szene: Schlossflur ---------- */
function flur(){
  let steine = ""; for (let r = -9; r < 14; r++) for (let c = -7; c < 13; c++) if ((r * 7 + c * 13) % 5 === 0) steine += `<rect x="${c * 44 + (r % 2) * 22}" y="${r * 40}" width="40" height="36" rx="5" fill="#fff" opacity=".045"/>`;
  const fackel = x => `<g transform="translate(${x} 300)"><circle class="schein" r="66" fill="url(#gl)"/><path d="M-5 0 H5 L3 34 H-3Z" fill="#6b4a2f"/><rect x="-8" y="-4" width="16" height="7" rx="2" fill="#a98848"/><path class="flamme" d="M0 -34 C10 -20 10 -8 0 -4 C-10 -8 -10 -20 0 -34Z" fill="#ff9a3d"/><path class="flamme" d="M0 -22 C5 -14 5 -8 0 -5 C-5 -8 -5 -14 0 -22Z" fill="#ffe08a"/></g>`;
  szene(`<defs><radialGradient id="gl"><stop offset="0" stop-color="#ffd27a" stop-opacity=".55"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></radialGradient></defs>
    <rect x="-900" y="-900" width="2160" height="2600" fill="#3d3558"/>${steine}
    <g transform="translate(62 170)"><path d="M-44 120 V0 A44 44 0 0 1 44 0 V120Z" fill="#0b1130"/><circle cx="14" cy="4" r="15" fill="#f4ecd2"/><circle cx="20" cy="0" r="13" fill="#0b1130"/><path d="M-22 -10 l1 3 3 1 -3 1 -1 3 -1 -3 -3 -1 3 -1Z M-28 30 l1 3 3 1 -3 1 -1 3 -1 -3 -3 -1 3 -1Z M8 48 l1 3 3 1 -3 1 -1 3 -1 -3 -3 -1 3 -1Z" fill="#fff3c4"/><path d="M-44 96 Q-20 84 4 98 T44 92 V120 H-44Z" fill="#e3eaf5"/><path d="M-44 120 V0 A44 44 0 0 1 44 0 V120Z M0 -44 V120 M-44 40 H44" fill="none" stroke="#6d6390" stroke-width="7"/><rect x="-54" y="118" width="108" height="11" rx="3" fill="#7a6fa0"/></g>
    ${fackel(142)}${fackel(338)}
    <g id="tuer25" transform="translate(240 540)"><path d="M-62 0 V-172 A62 62 0 0 1 62 -172 V0Z" fill="#57507c"/><path d="M-52 0 V-170 A52 52 0 0 1 52 -170 V0Z" fill="#05060f"/><g id="blattL"><path d="M-52 0 V-170 A52 52 0 0 1 52 -170 V0Z" fill="#8a6038"/><path d="M-30 -2 V-214 M0 -2 V-222 M30 -2 V-214" stroke="#6b4826" stroke-width="3"/><path d="M-52 -40 H52 M-52 -150 H52" stroke="#3c3550" stroke-width="8"/><circle cy="-104" r="25" fill="#7a1f2e" stroke="#e8c46e" stroke-width="4"/><text y="-93" text-anchor="middle" font-size="33" font-weight="600" fill="#ffd27a">25</text><circle cx="38" cy="-92" r="5" fill="#e8c46e"/></g></g>
    <g id="teppichW" transform="translate(240 282)"><g><rect x="-84" y="-18" width="168" height="9" rx="4" fill="#e8c46e"/><circle cx="-86" cy="-13" r="7" fill="#e8c46e"/><circle cx="86" cy="-13" r="7" fill="#e8c46e"/><path d="M-72 -10 H72 V236 L48 224 L24 236 L0 224 L-24 236 L-48 224 L-72 236Z" fill="#7a5ba6"/><path d="M-62 -2 H62 V214 L48 208 L24 219 L0 208 L-24 219 L-48 208 L-62 214Z" fill="none" stroke="#e8c46e" stroke-width="2.500"/><g transform="translate(0 96) scale(1.300)"><path d="M-26 34 V-6 l8 -6 v-10 h8 v7 h6 v-13 l4 -8 4 8 v13 h6 v-7 h8 v10 l8 6 V34Z" fill="#e8c46e"/><path d="M-6 34 V20 a6 6 0 0 1 12 0 V34Z" fill="#7a5ba6"/></g><path d="M0 164 l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3Z" fill="#e8c46e"/></g></g>
    <path d="M-900 540 H1260 V1700 H-900Z" fill="#2a2342"/><path d="M-900 552 H1260 V640 H-900Z" fill="#8a2236"/><path d="M-900 558 H1260 M-900 634 H1260" stroke="#e8c46e" stroke-width="2.500"/><g id="vorne"></g>`);
  immer(t => welt.querySelectorAll(".flamme").forEach((f, i) => f.setAttribute("transform", `scale(${(1 + .1 * Math.sin(t * 9 + i)).toFixed(3)} ${(1 + .14 * Math.sin(t * 11 + i * 2)).toFixed(3)})`)));
}
async function szeneFlur(){
  flur(); ton.lied("gang"); const lotti = new Figur("lotti", -50, 598, 1.45); await irisAuf(120, 420);
  await lotti.geh(96, 1900);
  await sag(null, "24 Türchen hat Prinzessin Lotti geöffnet. Sie kennt jetzt jede Tür im Schloss.");
  const s = immer(() => { if (Math.random() < .05) funken(240 + zuf(-70, 70), 480 + zuf(-40, 30), 1); });
  await sag("Lotti", "Moment. Warum zieht es hinter dem Wandteppich?");
  await tippAuf(240, 390, "Tipp auf den Wandteppich"); s();
  lotti.armZu("R", -110, 300); klang.vorhang(); const w = $("teppichW").firstElementChild;
  await tween(1100, e => w.setAttribute("transform", `translate(0 ${-9 * e}) scale(1 ${1 - .9 * e})`)); lotti.armZu("R", -15, 400);
  lotti.blick(true); await sag("Lotti", "Ein <i>fünfundzwanzigstes</i> Türchen?!");
  await tippAuf(240, 436, "Türchen 25 öffnen"); klang.tuer(); beben(700, 3); const b = $("blattL");
  await tween(1200, e => b.setAttribute("transform", `translate(${-52 * e} 0) scale(${1 - .88 * e} 1)`)); lotti.blick(false);
  await sag(null, "Dahinter liegt ein Geheimgang. Es riecht nach Staub, Samt und Pausenbrezel.");
  await lotti.geh(228, 1300); await tween(700, e => { lotti.s = 1.45 - .45 * e; lotti.y = 598 - 54 * e; lotti.stell(); }); await irisZu(240, 440);
}

/* ---------- Szene: Geheimgang ---------- */
async function szeneGang(){
  const breite = 2050, schild = (x, a, b = "") => `<g transform="translate(${x} 330)"><rect x="-4" y="28" width="8" height="26" fill="#6b4826"/><path d="M-76 -26 H66 L86 2 L66 30 H-76Z" fill="#c99a5b" stroke="#6b4826" stroke-width="3"/><text x="-2" y="${b ? -3 : 8}" text-anchor="middle" font-size="20" font-weight="600" fill="#3a2110">${a}</text>${b ? `<text x="-2" y="18" text-anchor="middle" font-size="16" fill="#3a2110">${b}</text>` : ""}</g>`;
  let w = ""; for (let i = 0; i < 30; i++) w += `<path d="M${i * 90 - 200} 640 V230 A45 45 0 0 1 ${i * 90 - 110} 230 V640" fill="none" stroke="#3a3356" stroke-width="${i % 2 ? 5 : 9}" opacity=".7"/>`;
  for (let i = 0; i < 9; i++) w += `<g transform="translate(${i * 250 + 40} 268)"><path class="flamme" d="M0 -22 C8 -12 8 -3 0 0 C-8 -3 -8 -12 0 -22Z" fill="#ffb14d"/><path d="M-5 0 H5 V20 H-5Z" fill="#fffaf0"/><rect x="-10" y="19" width="20" height="5" rx="2" fill="#a98848"/></g>`;
  szene(`<defs><radialGradient id="lampe" gradientUnits="userSpaceOnUse" cx="150" cy="440" r="270"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset=".45" stop-color="#05060f" stop-opacity=".25"/><stop offset="1" stop-color="#05060f" stop-opacity=".93"/></radialGradient></defs>
    <rect x="-900" y="-900" width="2160" height="2600" fill="#231e38"/><g id="band">${w}${schild(420, "Berliner Ensemble", "300 m")}${schild(850, "Achtung!", "Krone einziehen")}
    <g transform="translate(1180 400)"><path d="M-30 0 A30 30 0 0 1 30 0 V30 H-30Z" fill="#05060f"/><g class="glotz"><ellipse cx="-9" cy="8" rx="5" ry="6" fill="#ffd27a"/><ellipse cx="9" cy="8" rx="5" ry="6" fill="#ffd27a"/><circle cx="-9" cy="9" r="2" fill="#05060f"/><circle cx="9" cy="9" r="2" fill="#05060f"/></g></g>
    ${schild(1420, "Fast da!")}<g transform="translate(${breite - 190} 560)"><path d="M-60 0 V-210 H60 V0Z" fill="#7a1f2e" stroke="#e8c46e" stroke-width="6"/><path d="M0 -207 V0" stroke="#4d0f1f" stroke-width="3"/><circle cx="-10" cy="-100" r="5" fill="#e8c46e"/><circle cx="10" cy="-100" r="5" fill="#e8c46e"/><rect x="-66" y="-250" width="132" height="30" rx="5" fill="#1b0c12" stroke="#ffd27a" stroke-width="2"/><text y="-228" text-anchor="middle" font-size="20" font-weight="600" fill="#ffd27a">Großes Haus</text></g></g>
    <path id="gboden" d="M-900 560 H1260 V1700 H-900Z" fill="#17132a"/><rect id="lampeR" x="-900" y="-900" width="2160" height="2600" fill="url(#lampe)"/>`);
  const lotti = new Figur("lotti", 150, 596, 1.35); $("gboden").after(lotti.g); welt.firstElementChild.append($("lampeR")); const band = $("band");
  immer(t => { welt.querySelectorAll(".flamme").forEach((f, i) => f.setAttribute("transform", `scale(1 ${(1 + .18 * Math.sin(t * 10 + i * 2)).toFixed(3)})`)); const g = welt.querySelector(".glotz"); if (g) g.setAttribute("transform", `translate(0 7) scale(1 ${Math.sin(t * 2.6) > .93 ? .1 : 1})`); });
  const ende = breite - 190 - 200; band.setAttribute("transform", "translate(-60 0)");
  const lauf = tween(7600, (e, k) => { band.setAttribute("transform", `translate(${(-60 - (ende - 60) * e).toFixed(1)} 0)`); const v = Math.min(1, k * 8, (1 - k) * 8); lotti.hoch = Math.abs(Math.sin(k * 62)) * 4 * v; const x = 850 - 60 - (ende - 60) * e; lotti.dehn = 1 - .24 * Math.max(0, 1 - Math.abs(x - 150) / 110); lotti.stell(); }, k => k < .12 ? k * k / .24 / .88 : k > .88 ? 1 - (1 - k) * (1 - k) / .24 / .88 : (k - .06) / .88);
  await irisAuf(150, 440, 700); await lauf; await lotti.geh(196, 700); await warte(200); klang.tuer(); await irisZu(200, 440);
}

/* ---------- Die vier Stücke ---------- */
const TANNE = (x, y, s, f = "#2b2a3a") => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 -60 L16 -30 H8 L22 -6 H4 V4 H-4 V-6 H-22 L-8 -30 H-16Z" fill="${f}"/>`;
const AKTE = [
  /* Mutter Courage: der Wagen rollt, die Welt zieht vorbei */
  async (T, ms) => {
    T.akt.innerHTML = `<defs><linearGradient id="h1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#575468"/><stop offset="1" stop-color="#c79a7c"/></linearGradient></defs><rect x="42" y="168" width="276" height="262" fill="url(#h1)"/><g id="hinten">${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<path d="M${i * 110 - 20} 380 q55 -52 110 0Z" fill="#6b5f6c"/><g transform="translate(${i * 110 + 40} 376)"><path d="M0 0 V-46 M0 -20 l-13 -15 M0 -27 l14 -17 M0 -36 l-9 -11" stroke="#3c3440" stroke-width="4" stroke-linecap="round"/></g>`).join("")}</g>
      <path d="M42 378 H318 V430 H42Z" fill="#5d4a44"/><g id="spur">${Array.from({length:26}, (_, i) => `<rect x="${i * 34}" y="${390 + (i * 11) % 28}" width="14" height="3" rx="1.500" fill="#8a7164"/>`).join("")}</g>
      <g id="wagen"><path d="M150 372 L96 366" stroke="#d9c7a4" stroke-width="2.500"/><path d="M146 340 H268 L262 372 H152Z" fill="#7a4f2c"/><path d="M146 340 H268 M149 356 H265" stroke="#54341b" stroke-width="3"/><path d="M148 340 C140 268 178 262 206 262 C236 262 276 268 266 340Z" fill="#e8dcc2"/><path d="M178 264 C166 290 166 316 172 340 M207 262 V340 M236 264 C248 290 248 316 242 340" fill="none" stroke="#bfae8c" stroke-width="2.500"/><path d="M212 292 h20 v18 h-20Z" fill="#b98f6a" stroke="#7a4f2c" stroke-width="1.500" stroke-dasharray="3 2"/><path d="M262 306 q12 4 10 18 M266 318 a5 5 0 1 0 8 4" fill="none" stroke="#a98848" stroke-width="3"/>${[176, 240].map(x => `<g class="rad" data-x="${x}"><circle r="22" fill="none" stroke="#3c2413" stroke-width="6"/><path d="M-20 0 H20 M0 -20 V20 M-14 -14 L14 14 M-14 14 L14 -14" stroke="#5b3a1e" stroke-width="3"/><circle r="5" fill="#a98848"/></g>`).join("")}</g>
      <g id="courage"><path d="M-16 0 C-18 -30 -8 -44 0 -48 C10 -44 20 -28 20 0Z" fill="#5a4a58"/><path d="M-9 -4 C-9 -26 -4 -38 2 -42 L9 -38 C12 -26 12 -14 12 -4Z" fill="#a8998a"/><path d="M4 -36 L24 -22" stroke="#e4bfa2" stroke-width="5" stroke-linecap="round"/><circle cx="-4" cy="-57" r="11" fill="#e4bfa2"/><path d="M-15 -56 C-17 -72 4 -74 8 -62 C10 -54 8 -46 4 -44 C6 -54 0 -62 -8 -62 C-12 -61 -14 -59 -15 -56Z" fill="#a83b3b"/><circle cx="-10" cy="-56" r="1.500" fill="#33283a"/><path d="M-13 -50.500 q3 -2 5 0" stroke="#8d5a4a" stroke-width="1.500" fill="none"/></g>
      <g id="kinder">${[[0, "#6f7d5c"], [22, "#7a6a90"]].map(([x, f], i) => `<g transform="translate(${x} 0)"><path d="M-9 0 L-7 -26 H7 L9 0Z" fill="${f}"/><path d="M-4 -20 L-16 -24" stroke="#e4bfa2" stroke-width="4" stroke-linecap="round"/><circle cy="-34" r="8.500" fill="#e4bfa2"/><path d="M-9 -34 q0 -12 9 -11 q10 0 9 9 q-5 -5 -11 -5 q-4 2 -7 7Z" fill="${i ? "#7a4f2c" : "#c99a5b"}"/><circle cx="-4" cy="-33" r="1.200" fill="#33283a"/></g>`).join("")}</g>`;
    const h = $("hinten"), sp = $("spur"), c = $("courage"), k = $("kinder"), wa = $("wagen"), r = [...T.akt.querySelectorAll(".rad")];
    const st = immer((t, dt) => { h.setAttribute("transform", `translate(${(t * 26) % 110 - 330} 0)`); sp.setAttribute("transform", `translate(${(t * 90) % 340 - 340} 0)`); r.forEach(q => q.setAttribute("transform", `translate(${q.dataset.x} 382) rotate(${-t * 190})`)); wa.setAttribute("transform", `translate(0 ${Math.abs(Math.sin(t * 7)) * -2})`); setze(c, 88, 404 - Math.abs(Math.sin(t * 6)) * 4, 1.15, 1, -9 + 2 * Math.sin(t * 6)); k.setAttribute("transform", `translate(284 ${404 - Math.abs(Math.cos(t * 6)) * 4})`); if (Math.random() < .3) teil(`<circle r="2" fill="#fff"/>`, {x:zuf(40, 330), y:170, vx:zuf(6, 24), vy:zuf(40, 70), max:3.400, in:T.akt}); });
    await warte(ms); return st;
  },
  /* Der große Gatsby: Art déco, grünes Licht, Champagner */
  async (T, ms) => {
    let strahl = ""; for (let i = 0; i < 17; i++){ const a = Math.PI * (1 + i / 16); strahl += `<path d="M180 392 L${180 + 230 * Math.cos(a)} ${392 + 230 * Math.sin(a)}" stroke="#d9b25a" stroke-width="${i % 2 ? 1.500 : 4}" opacity=".5"/>`; }
    const glas = (x, y) => `<path d="M${x - 9} ${y - 15} h18 q-1 9 -7.500 9.500 v5 h4 v1.500 h-11 v-1.500 h4 v-5 q-6.500 -.5 -7.500 -9.500Z" fill="#fff3d0" opacity=".92"/>`;
    T.akt.innerHTML = `<rect x="42" y="168" width="276" height="262" fill="#0d2438"/>${strahl}${[60, 100, 140].map(r => `<path d="M${180 - r} 392 A${r} ${r} 0 0 1 ${180 + r} 392" fill="none" stroke="#d9b25a" stroke-width="2.500" opacity=".6"/>`).join("")}<path d="M42 330 H318 V392 H42Z" fill="#123a52" opacity=".85"/><path d="M250 342 h40 M262 352 h26 M256 362 h34 M266 372 h18" stroke="#58e0a0" stroke-width="2" opacity=".6"/><g id="gruen" transform="translate(276 316)"><circle r="34" fill="#58e0a0" opacity=".22"/><circle r="15" fill="#58e0a0" opacity=".4"/><circle r="6" fill="#d8ffe9"/><path d="M0 6 V22" stroke="#0a1a28" stroke-width="4"/></g>
      <path d="M42 388 H318 V430 H42Z" fill="#1b1c2a"/><path d="M42 388 H318" stroke="#d9b25a" stroke-width="4"/>${Array.from({length:12}, (_, i) => `<path d="M${42 + i * 24} 430 l12 -36 l12 36Z" fill="#262a3e"/>`).join("")}
      <g>${glas(180, 412)}${glas(160, 412)}${glas(200, 412)}${glas(170, 391)}${glas(190, 391)}${glas(180, 370)}</g>
      <g id="gats"><path d="M-7 0 V-34 h5.500 V0Z M1.500 0 V-34 H7 V0Z" fill="#14141f"/><path d="M-11 -32 L-10 -62 Q0 -66 10 -62 L11 -32Z" fill="#14141f"/><path d="M-4 -63 L0 -44 L4 -63Z" fill="#fff"/><path d="M-3.500 -60 l3.500 2 3.500 -2 v4 l-3.500 -2 -3.500 2Z" fill="#a81d33"/><g id="gArm" transform="translate(10 -59)"><path d="M0 0 L17 -15" stroke="#14141f" stroke-width="6.500" stroke-linecap="round"/><circle cx="19" cy="-17" r="3.500" fill="#f3d3b8"/><g transform="translate(22 -16)">${glas(0, 0)}</g></g><circle cy="-75" r="10.500" fill="#f3d3b8"/><path d="M-11 -76 C-12 -88 8 -92 11 -78 C6 -83 -4 -83 -11 -76Z" fill="#3a2a1c"/><circle cx="-3.500" cy="-75" r="1.300" fill="#33283a"/><circle cx="4" cy="-75" r="1.300" fill="#33283a"/><path d="M-3 -70 q3.500 3 7 0" fill="none" stroke="#a4505c" stroke-width="1.500"/></g>
      <g id="daisy"><path d="M-3 0 V-16 M4 0 V-16" stroke="#f6d5bd" stroke-width="3.500"/><path d="M-8 -58 H8 L12 -20 H-12Z" fill="#e8c46e"/><path class="franse" d="M-12 -22 v9 M-8 -22 v10 M-4 -22 v9 M0 -22 v10 M4 -22 v9 M8 -22 v10 M12 -22 v9" stroke="#fff3c4" stroke-width="1.800"/><path d="M-8 -54 L-20 -66 M8 -54 L20 -66" stroke="#f6d5bd" stroke-width="4" stroke-linecap="round"/><circle cy="-70" r="10" fill="#f6d5bd"/><path d="M-11 -66 C-13 -84 13 -84 11 -66 L7 -68 C6 -76 -6 -76 -7 -68Z" fill="#33283a"/><path d="M-10.500 -75 H10.500" stroke="#e8c46e" stroke-width="2.500"/><path d="M8 -77 q9 -10 5 -19 q-9 6 -5 19Z" fill="#7fd0c8"/><circle cx="-3.500" cy="-69" r="1.300" fill="#33283a"/><circle cx="3.500" cy="-69" r="1.300" fill="#33283a"/><circle cy="-64" r="1.600" fill="#b3283a"/></g>`;
    const gr = $("gruen"), ga = $("gats"), da = $("daisy"), arm = $("gArm"); let n = 0;
    const st = immer((t, dt) => { gr.setAttribute("opacity", .55 + .45 * Math.sin(t * 2.6)); setze(ga, 112, 420, 1.25); arm.setAttribute("transform", `translate(10 -59) rotate(${-10 + 12 * Math.sin(t * 3)})`); setze(da, 246, 420 - Math.abs(Math.sin(t * 6)) * 6, 1.2, 1, 12 * Math.sin(t * 6)); n += dt; if (n > .8){ n = 0; const x = zuf(70, 220), y = zuf(195, 270), f = wahl(["#ffd27a", "#ff9ad0", "#8fe8ff", "#fff"]); klang.funkel(); for (let i = 0; i < 16; i++){ const a = i / 16 * 6.283; teil(`<circle r="2.200" fill="${f}"/>`, {x, y, vx:Math.cos(a) * 50, vy:Math.sin(a) * 50, g:40, max:1, in:T.akt}); } } if (Math.random() < .2) teil(`<rect width="5" height="3" fill="#e8c46e"/>`, {x:zuf(45, 315), y:170, vy:zuf(50, 90), vr:300, max:3, in:T.akt}); });
    await warte(ms); return st;
  },
  /* Leider kein Foto für Dich: Catwalk, wörtlich genommen */
  async (T, ms) => {
    T.akt.innerHTML = `<rect x="42" y="168" width="276" height="262" fill="#4a1450"/><path d="M42 168 H318 V330 H42Z" fill="#6b1d6a"/>${[80, 130, 180, 230, 280].map(x => `<circle cx="${x}" cy="196" r="6" fill="#ffe9f6"/>`).join("")}<g id="kegel" opacity=".28"><path d="M80 196 L130 420 H40Z M280 196 L320 420 H230Z M180 196 L236 420 H124Z" fill="#fff"/></g><path d="M150 300 H210 L262 430 H98Z" fill="#f4e9f8"/><path d="M150 300 H210 L262 430 H98Z" fill="none" stroke="#ff7ac8" stroke-width="4"/>
      <g id="fotogr">${[[62, 1], [92, .86], [298, 1], [268, .86]].map(([x, s]) => `<g transform="translate(${x} 430) scale(${s})"><path d="M-20 0 V-22 Q-20 -36 0 -36 Q20 -36 20 -22 V0Z" fill="#1c0a22"/><circle cy="-46" r="13" fill="#1c0a22"/><rect x="${x < 180 ? 2 : -22}" y="-54" width="20" height="13" rx="3" fill="#3a2744"/><circle cx="${x < 180 ? 14 : -14}" cy="-47.500" r="4.500" fill="#8fe8ff"/></g>`).join("")}</g>
      <g id="mieze"><path id="mSchw" d="M12 -14 C34 -16 34 -44 24 -52" fill="none" stroke="#f0a63c" stroke-width="7" stroke-linecap="round"/><path d="M-13 0 C-17 -26 -10 -42 0 -44 C10 -42 17 -26 13 0Z" fill="#f0a63c"/><path d="M-7 0 C-9 -20 -5 -32 0 -34 C5 -32 9 -20 7 0Z" fill="#fff3dc"/><path d="M-13 -36 Q0 -26 13 -36 Q22 -20 9 -18 Q0 -26 -9 -18 Q-22 -20 -13 -36Z" fill="#ff5fae"/><g id="mKopf"><path d="M-18 -56 L-18 -80 L-7 -70 H7 L18 -80 L18 -56 C18 -44 10 -38 0 -38 C-10 -38 -18 -44 -18 -56Z" fill="#f0a63c"/><path d="M-4 -69 v8 M0 -70 v10 M4 -69 v8" stroke="#c97a1c" stroke-width="2"/><g id="mBrille"><rect x="-15" y="-61" width="13" height="9" rx="3" fill="#1c0a22"/><rect x="2" y="-61" width="13" height="9" rx="3" fill="#1c0a22"/><path d="M-2 -58 h4" stroke="#1c0a22" stroke-width="2"/></g><path d="M-2 -49 h4 l-2 2.500Z" fill="#d45a7a"/><path id="mMund" d="M-5 -43 Q0 -40 5 -43" fill="none" stroke="#7a3f14" stroke-width="1.800"/></g></g>
      <g id="rahmen" opacity="0"><rect x="-30" y="-38" width="60" height="70" fill="#fffaf0"/><rect x="-24" y="-32" width="48" height="46" fill="#cbb6d2"/><text y="-3" text-anchor="middle" font-size="26" font-weight="600" fill="#6b1d6a">?</text><path d="M-14 24 H14" stroke="#cbb6d2" stroke-width="3"/><path d="M-26 -34 L26 28 M26 -34 L-26 28" stroke="#d63a2e" stroke-width="5" stroke-linecap="round"/></g>`;
    const m = $("mieze"), k = $("mKopf"), kg = $("kegel"); let n = 0, zu = true, L = ms / 1000 / TEMPO;
    const st = immer((t, dt) => { const q = Math.min(1, t / (L * .55)), s = .75 + .75 * q, y = 318 + 92 * q; if (q < 1){ setze(m, 180 + Math.sin(t * 5) * 9, y - Math.abs(Math.sin(t * 5)) * 4, s, 1, Math.sin(t * 5) * 6); } else setze(m, 180, 410, 1.5); kg.setAttribute("transform", `translate(${Math.sin(t * 1.4) * 14} 0)`); n += dt; if (n > .55 && q < 1){ n = 0; const x = wahl([74, 100, 286, 262]); klang.blatt(); teil(`<path d="${STERN(24)}" fill="#fff"/>`, {x, y:382, max:.28}); } });
    await warte(ms * .58); klang.nein(); const r = $("rahmen"); $("mMund").setAttribute("d", "M-5 -41 Q0 -45 5 -41"); $("mBrille").setAttribute("transform", "translate(0 5) rotate(5)");
    await tween(350, e => { r.setAttribute("opacity", Math.min(1, e)); r.setAttribute("transform", `translate(252 290) rotate(8) scale(${.3 + e})`); }, feder); await warte(ms * .42 - 350); return st;
  },
  /* Hamlet: Schloss, Mond, Schädel mit eigener Meinung */
  async (T, ms) => {
    T.akt.innerHTML = `<defs><linearGradient id="h4" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0c1433"/><stop offset="1" stop-color="#46558c"/></linearGradient></defs><rect x="42" y="168" width="276" height="262" fill="url(#h4)"/><circle cx="256" cy="234" r="27" fill="#f4ecd2"/><circle cx="248" cy="228" r="4" fill="#dcd0ac"/><circle cx="264" cy="242" r="6" fill="#dcd0ac"/><path d="M42 392 V292 h12 v-12 h10 v12 h12 v-12 h10 v12 h12 v44 h26 v-64 h9 v-11 h10 v11 h9 v-11 h10 v11 h9 v64 h30 v-22 h9 v-10 h10 v10 h10 v-10 h10 v10 h9 v76Z" fill="#1c2348"/><path d="M62 316 h8 v14 h-8Z M142 292 h9 v16 h-9Z M206 340 h8 v14 h-8Z" fill="#ffd27a"/><path d="M42 388 H318 V430 H42Z" fill="#2c3055"/><g id="nebel" opacity=".35"><ellipse cx="110" cy="396" rx="90" ry="11" fill="#cfd6f2"/><ellipse cx="260" cy="406" rx="100" ry="10" fill="#cfd6f2"/></g>
      <g id="ham"><path d="M-18 0 C-22 -30 -14 -58 -8 -62 H8 C14 -58 20 -30 16 0Z" fill="#14121f"/><path d="M-7 0 V-34 h6 V0Z M1 0 V-34 h6 V0Z" fill="#2b2740"/><path d="M-10 -34 L-9 -62 H9 L10 -34Z" fill="#201c30"/><path d="M-12 -61 q3 -6 6 0 q3 -6 6 0 q3 -6 6 0 q3 -6 6 0 l-2 5 H-10Z" fill="#fffaf0"/><path d="M8 -56 L28 -64" stroke="#201c30" stroke-width="7" stroke-linecap="round"/><circle cx="31" cy="-65" r="4" fill="#f3d3b8"/><circle cy="-75" r="11" fill="#f3d3b8"/><path d="M-12 -70 C-15 -90 12 -94 12 -74 C6 -80 0 -81 -5 -80 C-9 -78 -11 -75 -12 -70Z" fill="#e0c27e"/><circle cx="-1" cy="-75" r="1.400" fill="#33283a"/><circle cx="6.500" cy="-75" r="1.400" fill="#33283a"/><path d="M-3 -80 l4 1 M5 -79 l4 -1" stroke="#8d6f3a" stroke-width="1.300"/><circle cx="3" cy="-68.500" r="1.800" fill="#a4505c"/></g>
      <g id="yor"><path d="M-12 -4 C-13 -20 13 -20 12 -4 C12 2 8 3 7 6 H-7 C-8 3 -12 2 -12 -4Z" fill="#fffaf0"/><circle cx="-5" cy="-4" r="3.600" fill="#1c2348"/><circle cx="5" cy="-4" r="3.600" fill="#1c2348"/><path d="M0 0 l-1.800 3.500 h3.600Z" fill="#1c2348"/><g id="kiefer"><path d="M-6.500 7 H6.500 L5 12.500 H-5Z" fill="#efe6d2"/><path d="M-3 7 v3 M0 7 v3 M3 7 v3" stroke="#1c2348" stroke-width="1"/></g></g>
      <g id="b1" opacity="0"><path d="M116 264 l4 22 l14 -23Z" fill="#fffaf0"/><rect x="62" y="220" width="126" height="46" rx="16" fill="#fffaf0"/><text x="125" y="240" text-anchor="middle" font-size="18" font-weight="600" fill="#2d2440">Sein oder</text><text x="125" y="257" text-anchor="middle" font-size="18" font-weight="600" fill="#2d2440">nicht sein?</text></g>
      <g id="b2" opacity="0"><path d="M214 296 l-10 20 l22 -14Z" fill="#ffe9b0"/><rect x="200" y="266" width="106" height="34" rx="15" fill="#ffe9b0"/><text x="253" y="289" text-anchor="middle" font-size="19" font-weight="600" fill="#2d2440">Ja, bitte.</text></g>`;
    const h = $("ham"), y = $("yor"), kf = $("kiefer"); let red = false; setze(h, 128, 422, 1.35);
    const st = immer(t => { $("nebel").setAttribute("transform", `translate(${Math.sin(t * .7) * 16} 0)`); setze(y, 180, 330 + Math.sin(t * 2) * 2, 1.35, 1, Math.sin(t * 2) * 5); kf.setAttribute("transform", `translate(0 ${red ? Math.abs(Math.sin(t * 13)) * 5 : 0})`); });
    await warte(ms * .16); $("b1").setAttribute("opacity", 1); klang.tick(); await warte(ms * .42); $("b2").setAttribute("opacity", 1); red = true; klang.ok(); await warte(900); red = false; await warte(Math.max(0, ms * .42 - 900)); return st;
  }
];
const REAKTION = [["Uff.", "Schwerer Wagen!"], ["Prost!", "Party!"], ["Miau.", "Skandal!"], ["Haha!", "Hihi!"]];

/* ---------- Szene: Im Theater ---------- */
async function szeneTheater(){
  const T = theater(); ton.lied(null);
  const katze = gast(T, "katze", 66), schnee = gast(T, "schnee", 294), leb = gast(T, "leb", -10), nuss = gast(T, "nuss", 370);
  const pip = new Figur("pipHinten", 218, 676, 1.62, T.leute, false), lotti = new Figur("lottiHinten", -120, 676, 1.62, T.leute, false);
  T.leute.prepend(lotti.g); $("dialog").style.opacity = ""; await irisAuf(180, 300, 900);
  await sag(null, "Prinzessin Lotti steht mitten im Berliner Ensemble. Und das Licht geht gleich aus!");
  const lauf = lotti.geh(142, 5200, {hub:5, schritte:13, ease:linear}); const kipp = async (g, ms, txt) => { await warte(ms); tween(700, (e, k) => setze(g.g, g.x, g.y + 9 * Math.sin(k * Math.PI), 1, 1, 7 * Math.sin(k * Math.PI)), linear); wort(g.x, g.y - 112, txt, "#ffe9b0", 19); klang.nein(); };
  kipp(leb, 1900, "Autsch, mein Zuckerguss!"); kipp(katze, 3500, "Miau!"); setTimeout(() => wort(74, 452, "’tschuldigung …", "#e9ddfb", 20), 1100 / TEMPO); setTimeout(() => wort(96, 420, "Darf ich mal? …", "#e9ddfb", 20), 2900 / TEMPO); await lauf; await lotti.drueck();
  await sag("Lotti", "Ist der Platz hier noch frei?");
  const kopf = pip.teil("kopf"); await tween(300, e => kopf.setAttribute("transform", `rotate(${-7 * e} 0 -86)`));
  await sag("Prinz Pip", "Für Prinzessinnen immer. Ich halte ihn seit 24 Tagen warm.");
  herz(180, 480); setTimeout(() => herz(170, 470), 250); klang.funkel(); tween(300, e => { kopf.setAttribute("transform", `rotate(${-7 + 7 * e} 0 -86)`); });
  await warte(500); klang.gong(); T.leuchter(true, 1500); await T.licht(.7, 1300); ton.lied("walzer");
  let m = 0; const dauer = [6200, 6200, 6400, 6200];
  for (let i = 0; i < 4; i++){
    const ziel = [0, 2, 4, 5][i]; while (m <= ziel){ await T.monat(MONATE[m], i ? 190 : 230); m++; await warte(220); }
    const los = AKTE[i](T, dauer[i]); zettel(STUECKE[i][1], STUECKE[i][2].split(" · ")[0]); T.auf(800);
    setTimeout(() => { wort(140, 484, REAKTION[i][0], "#e9ddfb", 21, -5); lotti.hops(9, 340); }, dauer[i] * .5 / TEMPO); setTimeout(() => { wort(232, 480, REAKTION[i][1], "#ffd9a0", 21, 5); pip.hops(9, 340); }, dauer[i] * .68 / TEMPO);
    const stopp = await los; zettel(null); klang.klatschen(1); await T.zu(600); stopp(); T.akt.replaceChildren();
  }
  ton.lied(null); klang.klatschen(2.8); konfetti(50, 100); T.licht(.15, 900); $("monat").setAttribute("opacity", 0);
  for (let i = 0; i < 9; i++) setTimeout(() => teil(`<g><path d="M0 0 V13" stroke="#3f8a6b" stroke-width="2"/><circle r="5" fill="#e2304a"/><path d="M-2.500 -1 q2.500 -3 5 0 q-2.500 4 -5 0Z" fill="#a81d33"/></g>`, {x:zuf(60, 300), y:560, vy:-zuf(170, 250), g:200, vr:zuf(-300, 300), vx:zuf(-20, 20), max:2, in:T.ganzVorn}), i * 210 / TEMPO);
  for (let i = 0; i < 5; i++){ lotti.hops(12, 380); pip.hops(12, 380); await warte(430); }
  /* Die Schriftrolle schwebt herab */
  const strahl = S(`<path d="M180 -300 L250 430 H110Z" fill="#ffe9b0" opacity=".2"/>`, T.ganzVorn), r = S(ROLLE_KLEIN, T.ganzVorn); klang.funkel(); setze(r, 180, -60, 1.6);
  const fall = tween(2300, e => setze(r, 180 + Math.sin(e * 9) * 24 * (1 - e), -60 + 372 * e, 1.6, 1, Math.sin(e * 9) * 14 * (1 - e)), aus); await sag(null, "Vom Schnürboden schwebt etwas herab …", {auto:1100}); await fall;
  const sch = immer(t => { setze(r, 180, 312 + Math.sin(t * 2.4) * 5, 1.6); if (Math.random() < .08) funken(180 + zuf(-40, 40), 312 + zuf(-24, 24), 1); });
  await tippAuf(180, 312, "Tipp auf die Schriftrolle", 44); sch(); strahl.remove(); r.remove(); await irisZu(180, 312, 450);
}

/* ---------- Szene: Fund der Schriftrolle ---------- */
function strahlen(farbe = "#ffd27a", grund = "#2a1d52"){
  let s = ""; for (let i = 0; i < 16; i++){ const a = i / 16 * 6.283; s += `<path d="M0 0 L${900 * Math.cos(a - .1)} ${900 * Math.sin(a - .1)} L${900 * Math.cos(a + .1)} ${900 * Math.sin(a + .1)}Z" fill="${farbe}" opacity=".2"/>`; }
  szene(`<rect x="-900" y="-900" width="2160" height="2600" fill="${grund}"/><g id="str">${s}</g><circle cx="180" cy="300" r="120" fill="${farbe}" opacity=".18"/>`); immer(t => $("str").setAttribute("transform", `translate(180 300) rotate(${t * 9})`));
}
async function heb(form, x, y, s, item, is = 1.5){ const f = new Figur(form, x, y, s), it = S(item); setze(it, x, y - 150 * s, .01); f.armZu("L", 158, 350, feder); f.armZu("R", -158, 350, feder); await tween(500, e => setze(it, x, y - 148 * s, is * s * e), feder); immer(t => { setze(it, x, y - 148 * s + Math.sin(t * 3) * 3, is * s, 1, Math.sin(t * 2) * 3); if (Math.random() < .12) funken(x + zuf(-60, 60), y - 148 * s + zuf(-40, 40), 1); }); return f; }
async function szeneFund(){
  strahlen(); await irisAuf(180, 300, 400); klang.fanfare(); await heb("lotti", 180, 560, 1.75, ROLLE_KLEIN);
  await sag(null, "Prinzessin Lotti erhält: <i>Königliche Schriftrolle!</i>");
  await tippAuf(180, 301, "Schriftrolle entrollen", 54); await leseRolle("Gelesen und für gut befunden");
}

/* ---------- Schlussbild, mit dem auch Kapitel 2 beginnt ---------- */
function schlussbild(){
  const T = theater(); gast(T, "katze", 66); gast(T, "schnee", 294); gast(T, "leb", -10); gast(T, "nuss", 370); T.licht(.12, 1); T.leuchter(true, 1);
  let boden = ""; for (let i = 0; i < 26; i++) boden += `<rect x="${zuf(50, 306)}" y="${zuf(424, 433)}" width="5" height="3" rx=".6" fill="${wahl(["#ffd27a", "#e07ac0", "#b79ad8", "#7fd0c8", "#fffaf0"])}"/>`; S(boden, T.davor);
  const lotti = new Figur("lotti", 156, 432, 1.18, T.davor), pip = new Figur("pip", 206, 432, 1.24, T.davor); lotti.arm("R", -34).arm("L", 22); pip.arm("L", 34).arm("R", -8); lotti.halte("L", `<g transform="translate(0 22) rotate(80) scale(.62)">${ROLLE_KLEIN}</g>`);
  return {T, lotti, pip};
}
async function kapitel1(){
  await szeneFlur(); await szeneGang(); await szeneTheater(); await szeneFund();
  const schluss = "<strong>Das war erst der erste Akt.</strong>Zieh die zweite Karte von der Bühne.";
  while (true){
    const b = await bogen(1, LOTTI_VORN, schluss, ["Zurück ins Theater", "Schriftrolle nochmal lesen"]);
    if (b === 1){ await leseRolle("Zurück"); continue; }
    break;
  }
  await irisZu(180, 300, 350); const {lotti, pip} = schlussbild(); ton.lied("walzer"); await irisAuf(180, 380); konfetti(40);
  immer(t => { if (Math.random() < .012) herz(181, 296); }); zettel("Fortsetzung folgt", "auf der zweiten Karte"); const nochmal = S(""); while (nochmal.isConnected){ await irgendwo(); lotti.hops(); await warte(120); await pip.hops(); herz(181, 300); }
}
