/* Kapitel 3: Der Helm des Su-Ski-Clans */
"use strict";
async function szeneZauberstab(){
  buchszene(true); ton.lied("buch"); const w = $("wir2"), l = new Figur("mausL", 318, 566, 1.25, w), p = new Figur("mausP", 42, 570, 1.25, w); l.dreh = -1; l.stell();
  const st = S(ZAUBERSTAB); setze(st, 182, 300, 1.5, 1, 14); await irisAuf(180, 400);
  await sag(null, "Seite 394. Die Lesemäuse haben die Zeit vergessen, den Käse und beinahe auch den Winterurlaub.");
  await sag("Lotti", "Steckt da ein Lesezeichen im Buch?"); const s = immer(() => { if (Math.random() < .14) funken(190 + zuf(-14, 14), 254 + zuf(-14, 14), 1); });
  await tippAuf(188, 270, "Zieh das Lesezeichen heraus", 40); klang.funkel(); s();
  await tween(900, e => setze(st, 182 + 108 * e, 300 + 210 * e - 130 * Math.sin(e * Math.PI), 1.5 - .1 * e, 1, 14 + 360 * e)); st.remove(); l.halte("R", `<g transform="translate(0 20) rotate(150) scale(.900)">${ZAUBERSTAB}</g>`); l.arm("R", -100);
  await sag("Lotti", "Das ist kein Lesezeichen. Das ist ein <i>Zauberstab!</i>"); await sag("Prinz Pip", "Wünsch dir was. Aber bitte etwas mit Sonne.");
  await tippAuf(300, 490, "Schwing den Zauberstab", 52); ton.lied(null); klang.funkel();
  for (let i = 0; i < 3; i++){ await l.armZu("R", -150, 170); await l.armZu("R", -60, 170); funken(262, 470, 12, undefined, 140); klang.plus(i * 2); }
  const wirbel = immer(t => { for (let i = 0; i < 3; i++){ const a = t * 9 + i * 2.1, r = 20 + t * 130; teil(`<path d="${STERN(zuf(5, 12))}" fill="${wahl(["#ffd27a", "#cbb6ef", "#8fe8ff", "#fff"])}"/>`, {x:180 + Math.cos(a) * r, y:400 + Math.sin(a) * r, max:.9, vr:200}); } }); klang.schnee(); await warte(1300); wirbel(); klang.puff(); blitz(900); await irisZu(180, 400, 300);
}

/* ---------- Das Skigebiet ---------- */
function skigebiet(){
  const berg = (x, y, b, h, f1, f2, schnee) => `<path d="M${x - b} ${y} L${x} ${y - h} L${x + b} ${y}Z" fill="${f1}"/><path d="M${x} ${y - h} L${x + b} ${y} H${x + b * .25} L${x + b * .08} ${y - h * .5} L${x - b * .06} ${y - h * .72}Z" fill="${f2}"/><path d="M${x} ${y - h} L${x + b * schnee} ${y - h * (1 - schnee)} l${-b * .11} ${-h * .05} l${-b * .1} ${h * .09} l${-b * .11} ${-h * .08} l${-b * .1} ${h * .08} L${x - b * schnee} ${y - h * (1 - schnee)}Z" fill="#fff"/>`;
  const tanne = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-4" y="-10" width="8" height="12" fill="#6b4826"/><path d="M0 -84 L20 -52 H11 L28 -26 H16 L36 -6 H-36 L-16 -26 H-28 L-11 -52 H-20Z" fill="#2f6a5a"/><path d="M0 -84 L10 -68 Q0 -62 -10 -68Z M11 -52 L19 -40 Q0 -32 -19 -40 L-11 -52 Q0 -46 11 -52Z M16 -26 L26 -16 Q0 -8 -26 -16 L-16 -26 Q0 -20 16 -26Z" fill="#fff"/></g>`;
  szene(`<defs><linearGradient id="hi" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f8fe0"/><stop offset="1" stop-color="#d6f0fb"/></linearGradient><radialGradient id="so"><stop offset="0" stop-color="#fff6cf"/><stop offset=".3" stop-color="#ffe58a" stop-opacity=".8"/><stop offset="1" stop-color="#ffe58a" stop-opacity="0"/></radialGradient></defs>
    <rect x="-900" y="-900" width="2160" height="2600" fill="#2f8fe0"/><rect x="-900" y="-300" width="2160" height="780" fill="url(#hi)"/><circle cx="292" cy="172" r="120" fill="url(#so)"/><g id="strS"></g><circle cx="292" cy="172" r="27" fill="#fff3b0"/>
    <g id="wolk" fill="#fff" opacity=".9"><path d="M20 176 q4 -18 22 -14 q12 -18 30 -4 q20 -4 20 18Z"/><path d="M180 132 q3 -12 15 -10 q9 -13 22 -3 q14 -2 14 13Z"/></g>
    <g id="fern">${[-520, 0, 520].map(o => berg(o - 40, 440, 150, 190, "#8fb0d6", "#7598c4", .4) + berg(o + 150, 440, 170, 262, "#7fa3cf", "#6488b8", .42) + berg(o + 330, 440, 150, 170, "#8fb0d6", "#7598c4", .4)).join("")}</g>
    <path d="M-900 300 L1260 214" stroke="#4c5b80" stroke-width="2.500"/><g id="gondeln"></g>
    <path d="M-900 430 Q-300 372 60 420 T700 404 T1260 430 V1700 H-900Z" fill="#dcebf7"/><g id="mitte">${[-420, 0, 420].map(o => tanne(o + 18, 440, .75) + tanne(o + 58, 448, .95) + tanne(o + 316, 436, .8) + `<g transform="translate(${o + 232} 430)"><path d="M-34 0 V-30 H34 V0Z" fill="#8a5c3c"/><path d="M-44 -28 L0 -60 L44 -28Z" fill="#fff"/><path d="M-44 -28 L0 -60 L44 -28" fill="none" stroke="#6b4826" stroke-width="4"/><path d="M-22 -20 h12 v12 h-12Z M12 -20 h12 v12 h-12Z" fill="#ffd27a"/><path d="M-5 0 v-17 h10 v17Z" fill="#5b3a26"/></g>`).join("")}</g>
    <path d="M-900 500 Q-200 470 180 492 T1260 486 V1700 H-900Z" fill="#fff"/><g id="spurS"></g><path d="M-900 560 Q0 540 400 566 T1260 556 V1700 H-900Z" fill="#edf5fc"/><g id="wir3"></g><g id="vorn3"></g>`);
  let st = ""; for (let i = 0; i < 14; i++){ const a = i / 14 * 6.283; st += `<path d="M${36 * Math.cos(a)} ${36 * Math.sin(a)} L${(i % 2 ? 52 : 62) * Math.cos(a)} ${(i % 2 ? 52 : 62) * Math.sin(a)}" stroke="#fff3b0" stroke-width="5" stroke-linecap="round"/>`; } $("strS").innerHTML = st;
  const go = $("gondeln"); for (let i = 0; i < 5; i++) S(`<path d="M0 0 V16" stroke="#4c5b80" stroke-width="2.500"/><rect x="-14" y="16" width="28" height="22" rx="6" fill="${["#d8323b", "#e8c46e", "#7a5ba6"][i % 3]}"/><rect x="-10" y="20" width="20" height="9" rx="2" fill="#dff3fb"/>`, go);
  for (let i = 0; i < 24; i++) S(`<path d="M0 0 h${zuf(20, 60)}" stroke="#d3e3f1" stroke-width="3" stroke-linecap="round"/>`, $("spurS")).dataset.x = i * 52;
  const G = {v:0, weg:0}; immer((t, dt) => { G.weg += G.v * dt; $("strS").setAttribute("transform", `translate(292 172) rotate(${t * 8})`); $("wolk").setAttribute("transform", `translate(${Math.sin(t * .15) * 30} 0)`); $("fern").setAttribute("transform", `translate(${-(G.weg * .06) % 520} 0)`); $("mitte").setAttribute("transform", `translate(${-(G.weg * .4) % 420} 0)`); [...go.children].forEach((g, i) => { const x = ((i * 190 + t * 16) % 950) - 280; setze(g, x, 300 - (x + 900) * 86 / 2160); }); [...$("spurS").children].forEach((g, i) => { const x = (((Number(g.dataset.x) - G.weg) % 1248) + 1248) % 1248 - 420; setze(g, x, 506 + (i * 17) % 44); }); });
  return G;
}
const SCHAL = f => `<path d="M-9 -84 Q0 -78 9 -84 L9.500 -78 Q0 -72 -9.500 -78Z" fill="${f}"/><path d="M4 -78 L10 -62 L4 -60 L0 -76Z" fill="${f}"/>`;
function aufSki(f, farbe, schal){ const g = S(SKI(...farbe)); f.leib.prepend(g); f.teil("schal").innerHTML = SCHAL(schal); return f; }
const schneeStaub = (x, y, n = 6, v = -90) => { for (let i = 0; i < n; i++) teil(`<circle r="${zuf(3, 8)}" fill="#fff" stroke="#d3e3f1" stroke-width="1"/>`, {x, y, vx:zuf(v, v * .2), vy:zuf(-70, -10), g:120, max:.7}); };

async function szenePiste(){
  const G = skigebiet(), w = $("wir3"); let l = new Figur("mausL", 200, 566, 1.05, w), p = new Figur("mausP", 130, 570, 1.05, w); ton.lied("ski"); await irisAuf(180, 420, 900);
  await sag("Lotti", "Sonne! Schnee! Aber wir sind immer noch … piep."); await tippAuf(170, 520, "Noch einmal zaubern", 58); klang.funkel(); await warte(300);
  [l, p] = await verwandle(l, p, ["lotti", 206, 580, 1.3], ["pip", 120, 586, 1.36], w); aufSki(l, ["#7a5ba6", "#5b3f86"], "#fffaf0"); aufSki(p, ["#d8323b", "#9c1f2a"], "#3f4fae"); l.halte("R", STOCK); p.halte("L", STOCK); l.arm("R", -28).arm("L", 26); p.arm("L", 24).arm("R", -20); konfetti(24, 60);
  await warte(900); await sag("Prinz Pip", "Vier Beine, zwei Kronen, vier Ski. Fast perfekt.");
  await sag("Lotti", "Fast? Was fehlt denn?"); await sag("Prinz Pip", "Etwas auf dem Kopf. Etwas <i>Härteres</i> als Gold.");
  /* Schussfahrt */
  await sag("Lotti", "Ach was. Juhuuu!", {auto:300}); klang.schnee(); const fahrt = immer((t, dt) => { l.rot = -5 + 3 * Math.sin(t * 5); p.rot = -5 + 3 * Math.sin(t * 5 + 1); l.hoch = Math.abs(Math.sin(t * 6)) * 3; p.hoch = Math.abs(Math.sin(t * 6 + 1)) * 3; l.stell(); p.stell(); if (G.v > 120 && Math.random() < .5){ schneeStaub(l.x - 26, l.y, 1, -160); schneeStaub(p.x - 26, p.y, 1, -160); } });
  await tween(700, e => G.v = 430 * e); await warte(900); klang.hop(); const q = tween(900, (e, k) => { const h = 90 * 4 * k * (1 - k); l.y = 580 - h; p.y = 586 - h * .9; }, linear); wort(170, 380, "Juhuuu!", "#ffd27a", 34, -6); await q; schneeStaub(180, 584, 14); klang.schnee(); await warte(1100);
  ton.lied(null); klang.nein(); wort(286, 420, "EY!!!", "#ff8a72", 40, 8); await tween(500, e => G.v = 430 * (1 - e)); fahrt(); for (const f of [l, p]){ f.rot = f.hoch = 0; f.stell(); }
  return {G, l, p, w};
}

/* ---------- Auftritt des Pistenrüpels ---------- */
async function szeneRuepel({G, l, p, w}){
  l.blick(true); p.geh(62, 700); l.geh(140, 700); const r = new Figur("ruepel", 470, 584, 1.16, w); r.leib.prepend(S(SKI("#f0a63c", "#b8741a"))); r.halte("L", STOCK); r.halte("R", STOCK); r.dreh = -1; ton.lied("grantler"); klang.schnee();
  const staub = immer(() => { if (Math.random() < .6) schneeStaub(r.x + 30, r.y, 1, 160); }); await r.geh(268, 1100, {ease:aus, hub:6, dreh:false}); staub(); schneeStaub(r.x - 20, r.y, 16, -120); beben(300, 5); klang.bonk();
  const droh = immer(t => { r.arm("L", 60 + 34 * Math.sin(t * 7)); r.arm("R", -60 - 34 * Math.sin(t * 7 + 1)); r.hoch = Math.abs(Math.sin(t * 7)) * 2.500; r.stell(); });
  const g = $("gegner"); g.querySelector("b").textContent = "Der Pistenrüpel"; g.querySelector("span").textContent = "Laune: unterirdisch"; g.classList.add("an");
  await sag("Pistenrüpel", "EY! Piste frei, ihr zwei Kronkorken!"); await sag("Pistenrüpel", "Rechts vor links! Links vor rechts! Und ICH vor allen!"); l.blick(false);
  await sag("Lotti", "Entschuldigung, aber das hier ist die <i>Familienabfahrt</i>."); await sag("Pistenrüpel", "Pah! Kleidchen auf Ski! Was willst du machen? Mich zu Tode <i>winken</i>?!");
  await sag("Prinz Pip", "Oh. Das hätte er nicht sagen sollen."); await sag(null, "Prinzessin Lotti hebt ihren Skistock.", {auto:500});
  const HAU = [["BONK!", "−33", 67, "Aua! Mein Bommel! Ach nee, ist ja ein Helm."], ["DOING!", "−33", 34, "Das sag ich dem Liftwart!"], ["KRITISCHER TREFFER!", "−999", 0, null]], leben = g.querySelector("i");
  for (let i = 0; i < 3; i++){
    const [laut, zahl, rest, spruch] = HAU[i]; await tippAuf(r.x, 440, i === 2 ? "Noch einmal, mit Schwung!" : "Hau ihm auf den Helm!", 50);
    await Promise.all([l.armZu("R", -190, 220), l.geh(i === 2 ? 170 : 176, 220, {hub:8})]); if (i === 2){ const y0 = l.y; await tween(420, (e, k) => { l.y = y0 - 80 * Math.sin(k * Math.PI / 2); l.stell(); }, linear); await warte(200); tween(200, e => { l.y = y0 - 80 * (1 - e); l.stell(); }, ein); }
    await l.armZu("R", -78, 110, ein); klang.bonk(); beben(300 + i * 200, 6 + i * 4); if (i === 2) blitz(400, "#fff3c4", .7); funken(r.x - 10, 440, 18 + i * 10, ["#ffd27a", "#fff", "#ff8a72"], 170); wort(i === 2 ? 180 : 246, 372, laut, "#ffd27a", i === 2 ? 31 : 38, i % 2 ? 7 : -7); setTimeout(() => wort(r.x + 34, 420, zahl, "#ff8a72", 28), 160 / TEMPO); leben.style.width = rest + "%";
    await r.drueck(260); l.armZu("R", -28, 300); l.geh(140, 350); await warte(500); if (spruch) await sag("Pistenrüpel", spruch);
  }
  droh(); ton.lied(null); g.classList.remove("an"); r.arm("L", 20); r.arm("R", -20);
  /* Der Helm fliegt */
  const k = r.teil("kopf"), hx = r.x, hy = r.y - 92 * r.s; r.hut(""); r.teil("frisur").setAttribute("opacity", 1); const helm = S(HELM); setze(helm, hx, hy, 1.75); klang.hop();
  for (let i = 0; i < 5; i++){ const s = S(`<path d="${STERN(7)}" fill="#ffd27a"/>`, r.leib); immer(t => setze(s, Math.cos(t * 4 + i * 1.257) * 27, -112 + Math.sin(t * 4 + i * 1.257) * 6)); }
  r.teil("maul").innerHTML = `<path d="M-6 -73 Q-3 -76 0 -73 T6 -73" fill="none" stroke="#5a2436" stroke-width="2"/>`; r.teil("braue").setAttribute("d", "M-12 -95 L-2 -97 L-2 -94.500 L-12 -92Z M12 -95 L2 -97 L2 -94.500 L12 -92Z");
  await tween(1300, e => setze(helm, hx + (200 - hx) * e, hy + (556 - hy) * e - 190 * Math.sin(e * Math.PI), 1.75 - .25 * e, 1, 720 * e), linear); klang.bonk(); schneeStaub(200, 570, 8);
  const licht = S(`<path d="M172 562 L150 -400 H250 L228 562Z" fill="#b57bff" opacity=".35"/><ellipse cx="200" cy="566" rx="46" ry="10" fill="#b57bff" opacity=".5"/>`); licht.parentNode.insertBefore(licht, helm); immer(t => { licht.setAttribute("opacity", .75 + .25 * Math.sin(t * 5)); if (helm.isConnected && Math.random() < .15) funken(200 + zuf(-30, 30), 540 + zuf(-30, 10), 1, ["#d9b8ff", "#fff"]); }); klang.funkel();
  l.geh(110, 500); p.geh(48, 500); await r.geh(312, 900, {dreh:false}); await sag(null, "Der Pistenrüpel ist besiegt. Er hat etwas fallen lassen!"); await tippAuf(200, 540, "Beute einsammeln", 42); licht.remove(); helm.remove();
  await beute({fund:"Prinzessin Lotti hat erbeutet", farbe:"#b57bff", name:"Ski-Helm des Su-Ski-Clans", rang:"Epische Kopfbedeckung", bild:`<circle r="48" fill="#b57bff" opacity=".22"/><g transform="translate(0 14) scale(2.900)">${HELM}</g>`, spruch:"Sitzt wie eine Krone, hält aber deutlich mehr aus.", knopf:"Helm anlegen"});
  /* Anlegen: der Helm sitzt, die Krone obendrauf */
  ton.lied("ski"); puff(l.x, l.y - 125, .9, 8); klang.stufe(); lottiMitHelm(l); l.hops(26, 500); await warte(700); konfetti(40);
  await sag("Lotti", "Passt! Und die Krone hält auch noch drauf.");
  p.halte("R", `<g transform="translate(0 24)"><path d="M-6 -4 H6 L5 8 H-5Z" fill="#b3283a"/><path d="M6 -1 q5 0 4 4 q-1 3 -4.500 2.500" fill="none" stroke="#b3283a" stroke-width="1.800"/></g>`); await sag("Prinz Pip", "Und du da drüben: Auch einen heißen Kakao?"); r.teil("maul").innerHTML = `<path d="M-6 -74 Q0 -68 6 -74" fill="none" stroke="#5a2436" stroke-width="2.200" stroke-linecap="round"/>`;
  await sag("Pistenrüpel", "… mit Sahne? Na gut. Frohe Weihnachten, ihr Kronkorken."); herz(r.x, r.y - 150);
}
/* Bei Lotti sitzt die Skibrille oben auf dem Helm, damit man ihre Augen sieht */
const HELM_L = `<g transform="translate(0 -99)">${HELM.replace('class="brille"', 'class="brille" transform="translate(0 -5.200)"')}</g><g transform="translate(0 -6.500)">${KRONE}</g>`;
function lottiMitHelm(l){ l.hut(HELM_L); }
const PORTRAIT_HELM = LOTTI_VORN.replace(`<g class="hut">${KRONE}</g>`, `<g class="hut">${HELM_L}</g>`);

async function finale(){
  const G = skigebiet(), w = $("wir3"), p = aufSki(new Figur("pip", 118, 586, 1.4, w), ["#d8323b", "#9c1f2a"], "#3f4fae"), l = aufSki(new Figur("lotti", 206, 582, 1.34, w), ["#7a5ba6", "#5b3f86"], "#fffaf0"); lottiMitHelm(l); l.arm("L", 30).arm("R", -30); p.arm("R", -30).arm("L", 24); l.halte("R", STOCK); p.halte("L", STOCK);
  ton.lied("ski"); G.v = 260; immer(t => { for (const [f, o] of [[l, 0], [p, .8]]){ f.rot = -4 + 3 * Math.sin(t * 4 + o); f.hoch = Math.abs(Math.sin(t * 5 + o)) * 3; f.stell(); } if (Math.random() < .35){ schneeStaub(l.x - 26, l.y, 1, -140); schneeStaub(p.x - 26, p.y, 1, -140); } if (Math.random() < .014) herz(162, 420); });
  await irisAuf(180, 420, 900); konfetti(70); await warte(600); $("zettel").classList.add("fin"); zettel("Frohe Weihnachten, Prinzessin Lotti!", "Dein Prinz Pip"); while (true){ await irgendwo(); klang.funkel(); konfetti(24); herz(162, 420); }
}
async function kapitel3(){
  await szeneZauberstab(); const a = await szenePiste(); await szeneRuepel(a);
  await bogen(3, PORTRAIT_HELM, "<strong>Alle drei Geschenke gefunden!</strong>Prinzessin Lotti ist bereit für 2027.", ["Zum großen Finale"]); await irisZu(180, 420, 500); await finale();
}
