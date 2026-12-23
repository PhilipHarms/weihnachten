/* Spiel-Mechanik: Bühne, Bewegung, Dialoge, Tippen, Ton, Beute und Attribute. */
"use strict";
const NS = "http://www.w3.org/2000/svg";
const $ = id => document.getElementById(id);
const TEMPO = Number(new URLSearchParams(location.search).get("tempo")) || 1;   // nur zum Testen
const RUHIG = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Grundgerüst der Seite ---------- */
document.body.insertAdjacentHTML("beforeend", `
<svg id="welt" viewBox="0 0 360 640" preserveAspectRatio="xMidYMid meet" aria-hidden="true"></svg>
<div id="blitz"></div>
<div id="zettel" aria-live="polite"><strong></strong><span></span></div>
<div id="dialog" role="status" aria-live="polite"><div class="wer"></div><p></p><div class="weiter" aria-hidden="true">▼</div></div>
<div id="gegner"><div><b></b><span></span></div><div class="leben"><i></i></div></div>
<div id="tipp" role="status" aria-live="polite"><span></span></div>
<button id="tonBtn" type="button" aria-pressed="true" aria-label="Ton"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#ffd27a" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5h3.5L12 5.5v13l-4.500-4H4z" fill="#ffd27a"/><g class="wellen"><path d="M15.500 9.200q2 2.800 0 5.600M18 6.800q3.800 5.200 0 10.400"/></g><path class="aus" d="M16 9.500l5 5M21 9.500l-5 5"/></svg></button>
<div class="lage" id="lage"></div>
<button id="titel" type="button"><p class="kap"></p><h1></h1><span class="los">Tippen zum Start</span><p class="klein">Am schönsten mit Ton</p></button>`);

const welt = $("welt");
function S(html, parent){ const g = document.createElementNS(NS, "g"); g.innerHTML = html; (parent || welt).appendChild(g); return g; }
const setze = (g, x, y, s = 1, sx = 1, rot = 0) => g.setAttribute("transform", `translate(${x.toFixed(2)} ${y.toFixed(2)})${rot ? ` rotate(${rot.toFixed(2)})` : ""} scale(${(s * sx).toFixed(4)} ${s.toFixed(4)})`);
const zuf = (a, b) => a + Math.random() * (b - a);
const wahl = a => a[Math.floor(Math.random() * a.length)];

/* ---------- Zeit ---------- */
const warte = ms => new Promise(r => setTimeout(r, ms / TEMPO));
const io = k => k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
const aus = k => 1 - Math.pow(1 - k, 3);
const ein = k => k * k * k;
const linear = k => k;
const feder = k => 1 + 2.7 * Math.pow(k - 1, 3) + 1.7 * Math.pow(k - 1, 2);
function tween(ms, fn, ease = io){
  return new Promise(r => {
    const t0 = performance.now(), d = Math.max(1, ms / TEMPO);
    (function step(){ const k = Math.min(1, (performance.now() - t0) / d); fn(ease(k), k); k < 1 ? requestAnimationFrame(step) : r(); })();
  });
}
let schleifen = [];
function immer(fn){ const s = {fn, t0:performance.now()}; schleifen.push(s); return () => { schleifen = schleifen.filter(x => x !== s); }; }
let zuletzt = performance.now();
(function takt(){
  const t = performance.now(), dt = Math.min(.05, (t - zuletzt) / 1000); zuletzt = t;
  for (const s of schleifen.slice()) s.fn((t - s.t0) / 1000, dt * TEMPO);
  requestAnimationFrame(takt);
})();
function szene(html){ schleifen = []; welt.replaceChildren(); return html ? S(html) : null; }

/* ---------- Übergänge ---------- */
async function irisZu(x = 180, y = 320, ms = 700){
  const p = punkt(x, y), R = Math.hypot(innerWidth, innerHeight);
  await tween(ms, e => { welt.style.clipPath = `circle(${(R * (1 - e)).toFixed(1)}px at ${p.x}px ${p.y}px)`; });
}
async function irisAuf(x = 180, y = 320, ms = 800){
  const p = punkt(x, y), R = Math.hypot(innerWidth, innerHeight);
  await tween(ms, e => { welt.style.clipPath = `circle(${(R * e).toFixed(1)}px at ${p.x}px ${p.y}px)`; });
  welt.style.clipPath = "circle(150% at 50% 50%)";
}
function punkt(x, y){ const m = welt.getScreenCTM(), p = new DOMPoint(x, y).matrixTransform(m); return {x:p.x, y:p.y}; }
function blitz(ms = 500, farbe = "#fff", st = .9){ const b = $("blitz"); b.style.background = farbe; return tween(ms, e => { b.style.opacity = (RUHIG ? .35 : st) * (1 - e); }, aus); }
async function beben(ms = 350, a = 6){ if (RUHIG) return warte(ms); await tween(ms, (e, k) => { welt.style.transform = `translate(${(Math.sin(k * 40) * a * (1 - k)).toFixed(1)}px,${(Math.cos(k * 33) * a * .6 * (1 - k)).toFixed(1)}px)`; }, linear); welt.style.transform = ""; }

/* ---------- Funken, Herzen, Konfetti ---------- */
const teile = [];
function teil(html, o){ const g = S(html, o.in); teile.push({g, x:o.x, y:o.y, vx:o.vx || 0, vy:o.vy || 0, g0:o.g || 0, s:o.s || 1, r:o.r || 0, vr:o.vr || 0, t:0, max:o.max || 1, wachs:o.wachs || 0}); setze(g, o.x, o.y, o.s || 1); return g; }
(function teileTakt(){
  let z = performance.now();
  (function f(){
    const t = performance.now(), dt = Math.min(.05, (t - z) / 1000) * TEMPO; z = t;
    for (let i = teile.length - 1; i >= 0; i--){
      const p = teile[i]; p.t += dt; if (p.t >= p.max || !p.g.isConnected){ p.g.remove(); teile.splice(i, 1); continue; }
      p.vy += p.g0 * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.r += p.vr * dt; p.s += p.wachs * dt;
      setze(p.g, p.x, p.y, Math.max(.01, p.s), 1, p.r); p.g.setAttribute("opacity", Math.min(1, (1 - p.t / p.max) * 2).toFixed(2));
    }
    requestAnimationFrame(f);
  })();
})();
const STERN = s => `M0 ${-s} Q0 0 ${s} 0 Q0 0 0 ${s} Q0 0 ${-s} 0 Q0 0 0 ${-s}Z`;
const HERZ = "M0 4 C-7 -1 -5 -7 -2 -6.500 Q0 -6 0 -3.600 Q0 -6 2 -6.500 C5 -7 7 -1 0 4Z";
function funken(x, y, n = 14, farben = ["#fff3c4", "#ffd27a", "#cbb6ef"], v = 90){ for (let i = 0; i < n; i++){ const a = zuf(0, 6.3), w = zuf(.3, 1) * v; teil(`<path d="${STERN(zuf(3, 7))}" fill="${wahl(farben)}"/>`, {x, y, vx:Math.cos(a) * w, vy:Math.sin(a) * w - 20, g:70, max:zuf(.6, 1.2), vr:zuf(-200, 200)}); } }
function herz(x, y, s = 1.6){ teil(`<path d="${HERZ}" fill="#e0607a"/>`, {x, y, vx:zuf(-8, 8), vy:-32, max:1.7, s}); }
function konfetti(n = 60, y = -40){ for (let i = 0; i < n; i++) setTimeout(() => teil(`<rect x="-3" y="-2" width="6" height="4" rx=".8" fill="${wahl(["#ffd27a", "#e07ac0", "#b79ad8", "#7fd0c8", "#fffaf0", "#e2604f"])}"/>`, {x:zuf(-30, 390), y:zuf(y - 40, y), vx:zuf(-20, 20), vy:zuf(60, 130), g:20, max:zuf(3, 5), vr:zuf(-300, 300)}), i * 22 / TEMPO); }
function puff(x, y, s = 1, n = 12){ for (let i = 0; i < n; i++){ const a = i / n * 6.283; teil(`<circle r="11" fill="${i % 3 ? "#efe6fa" : "#d8c4f2"}"/>`, {x:x + Math.cos(a) * 12 * s, y:y + Math.sin(a) * 14 * s, vx:Math.cos(a) * 52 * s, vy:Math.sin(a) * 46 * s - 14, max:zuf(.5, .9), s:s * zuf(.8, 1.5), wachs:.7}); } funken(x, y, 16); }
function wort(x, y, txt, farbe = "#fff", gr = 26, dreh = 0){ return teil(`<text text-anchor="middle" font-size="${gr}" font-weight="600" fill="${farbe}" stroke="#1b1330" stroke-width="5" paint-order="stroke" stroke-linejoin="round">${txt}</text>`, {x, y, vy:-34, max:1.5, r:dreh}); }

/* ---------- Ton (alles selbst erzeugt, keine Dateien) ---------- */
const ton = {ctx:null, an:true, takt:null};
ton.start = () => { try { ton.ctx = ton.ctx || new (window.AudioContext || window.webkitAudioContext)(); ton.ctx.resume(); if (!ton.raus){ ton.raus = ton.ctx.createGain(); ton.raus.gain.value = .5; const c = ton.ctx.createDynamicsCompressor(); ton.raus.connect(c); c.connect(ton.ctx.destination); } } catch (e) { ton.ctx = null; } };
const hz = n => 440 * Math.pow(2, (n - 69) / 12);
ton.note = (n, t = 0, d = .15, form = "square", laut = .1, zu = null) => {
  if (!ton.ctx || !ton.an) return; const c = ton.ctx, s = c.currentTime + t, o = c.createOscillator(), g = c.createGain(), f = c.createBiquadFilter();
  o.type = form; o.frequency.setValueAtTime(hz(n), s); if (zu != null) o.frequency.exponentialRampToValueAtTime(hz(zu), s + d);
  f.type = "lowpass"; f.frequency.value = 2600; g.gain.setValueAtTime(.0001, s); g.gain.linearRampToValueAtTime(laut, s + .012); g.gain.exponentialRampToValueAtTime(.0001, s + d);
  o.connect(f); f.connect(g); g.connect(ton.raus); o.start(s); o.stop(s + d + .03);
};
ton.rausch = (t = 0, d = .2, laut = .2, hoch = 1200) => {
  if (!ton.ctx || !ton.an) return; const c = ton.ctx, s = c.currentTime + t, b = c.createBuffer(1, c.sampleRate * d, c.sampleRate), a = b.getChannelData(0); for (let i = 0; i < a.length; i++) a[i] = (Math.random() * 2 - 1) * (1 - i / a.length);
  const q = c.createBufferSource(), g = c.createGain(), f = c.createBiquadFilter(); q.buffer = b; f.type = "bandpass"; f.frequency.value = hoch; f.Q.value = .8; g.gain.value = laut; q.connect(f); f.connect(g); g.connect(ton.raus); q.start(s);
};
const klang = {
  tick:() => ton.note(76, 0, .03, "square", .025), ok:() => { ton.note(79, 0, .07); ton.note(84, .06, .1); }, nein:() => ton.note(52, 0, .12, "square", .08),
  hop:() => ton.note(67, 0, .14, "square", .07, 79), funkel:() => [84, 88, 91, 96, 100].forEach((n, i) => ton.note(n, i * .055, .2, "triangle", .12)),
  tuer:() => { ton.rausch(0, 1, .25, 180); ton.note(36, 0, .9, "sawtooth", .08, 41); }, gong:() => { [50, 57, 62].forEach(n => ton.note(n, 0, 1.6, "sine", .16)); },
  vorhang:() => ton.rausch(0, .8, .12, 900), klatschen:(d = 2.4) => { for (let i = 0; i < d * 26; i++) ton.rausch(zuf(0, d), .05, .12, zuf(900, 2400)); },
  blatt:() => ton.rausch(0, .07, .2, 3200), puff:() => { ton.rausch(0, .45, .3, 600); ton.note(60, 0, .4, "triangle", .14, 84); }, happ:() => { ton.note(88, 0, .06, "square", .07); ton.note(93, .05, .09, "square", .07); },
  bonk:() => { ton.note(55, 0, .22, "square", .2, 34); ton.rausch(0, .12, .4, 500); }, plus:i => { ton.note(72 + i * 2, 0, .1, "square", .09); ton.note(79 + i * 2, .08, .16, "square", .09); },
  fanfare:() => { [[67, 0, .14], [72, .14, .14], [76, .28, .14], [79, .42, .3], [77, .74, .13], [79, .88, .13], [84, 1.02, .9]].forEach(([n, t, d]) => { ton.note(n, t, d, "square", .1); ton.note(n - 12, t, d, "triangle", .14); }); [60, 64, 67].forEach(n => ton.note(n, 1.02, .9, "triangle", .08)); },
  stufe:() => [60, 64, 67, 72, 76, 79, 84, 88].forEach((n, i) => ton.note(n, i * .07, .22, "square", .08)), schnee:() => ton.rausch(0, .6, .22, 1700)
};
/* Kleine eigene Melodien: [Takt in Sekunden, Oberstimme, Bass], 0 = Pause */
const LIED = {
  gang:[.3, [69,0,72,71,0,69,68,0, 69,0,76,75,0,72,71,0, 74,0,77,76,0,74,72,0, 71,0,68,69,0,0,0,0], [45,0,0,0,52,0,0,0, 45,0,0,0,51,0,0,0, 50,0,0,0,53,0,0,0, 52,0,0,0,45,0,0,0]],
  walzer:[.2, [76,0,0,79,0,77, 76,0,74,72,0,0, 74,0,0,77,0,76, 74,0,72,71,0,0, 72,0,0,76,0,79, 84,0,83,81,0,0, 79,0,77,76,0,74, 72,0,0,0,0,0], [48,0,55,0,55,0, 45,0,52,0,52,0, 50,0,57,0,57,0, 43,0,50,0,50,0, 48,0,55,0,55,0, 53,0,60,0,60,0, 43,0,50,0,53,0, 48,0,55,0,48,0]],
  maus:[.13, [84,0,86,88,0,86,84,0, 81,0,83,84,0,0,79,0, 84,0,86,88,0,91,88,0, 86,83,79,83,84,0,0,0], [48,0,60,0,52,0,60,0, 53,0,57,0,48,0,55,0, 48,0,60,0,52,0,60,0, 55,0,59,0,48,0,43,0]],
  buch:[.34, [72,0,76,79,0,76,74,0, 72,0,69,72,0,0,0,0, 74,0,77,81,0,79,77,0, 76,0,74,72,0,0,0,0], [48,0,0,55,0,0,0,0, 45,0,0,52,0,0,0,0, 50,0,0,57,0,0,0,0, 43,0,0,48,0,0,0,0]],
  ski:[.16, [72,76,79,76,84,0,79,0, 77,81,84,81,86,0,84,0, 83,79,83,86,83,0,79,0, 84,0,79,76,72,0,0,0], [48,0,55,0,48,0,55,0, 53,0,60,0,53,0,60,0, 43,0,50,0,43,0,50,0, 48,0,43,0,48,0,48,0]],
  grantler:[.17, [60,0,60,63,0,60,66,65, 60,0,60,63,0,67,66,63, 58,0,58,61,0,58,65,63, 60,0,54,55,60,0,0,0], [36,0,36,0,36,36,0,36, 36,0,36,0,36,36,0,36, 34,0,34,0,34,34,0,34, 36,0,42,43,36,0,36,0]]
};
ton.lied = name => {
  clearInterval(ton.takt); ton.name = name; if (!name) return; const [d, o, b] = LIED[name]; let i = 0, wann = 0;
  ton.takt = setInterval(() => { if (!ton.ctx || !ton.an || document.hidden) return; const jetzt = ton.ctx.currentTime; if (wann < jetzt) wann = jetzt + .05;
    while (wann < jetzt + .25){ const n = o[i % o.length], m = b[i % b.length]; if (n) ton.note(n, wann - jetzt, d * 1.7, "square", .032); if (m) ton.note(m, wann - jetzt, d * 1.9, "triangle", .085); wann += d; i++; } }, 90);
};
$("tonBtn").addEventListener("click", e => { e.stopPropagation(); ton.an = !ton.an; $("tonBtn").setAttribute("aria-pressed", ton.an); if (ton.an) ton.start(); });

/* iPhone: nach einer Unterbrechung den Ton wieder aufwecken */
for (const e of ["pointerup", "visibilitychange"]) document.addEventListener(e, () => { if (ton.ctx && ton.an && !document.hidden && ton.ctx.state !== "running") ton.ctx.resume().catch(() => {}); });

/* ---------- Tippen ---------- */
let horcher = null;
const drueck = (x, y) => { if (horcher) horcher(x, y); };
document.addEventListener("pointerdown", e => { if (e.target.closest("button,a,.lage.an")) return; drueck(e.clientX, e.clientY); });
document.addEventListener("keydown", e => { if ((e.key === "Enter" || e.key === " ") && !e.target.closest("button,a")){ e.preventDefault(); drueck(null, null); } });
const irgendwo = () => new Promise(r => { horcher = () => { horcher = null; r(); }; });

/* Wartet, bis die Stelle (x, y) in der Szene angetippt wird. Nach zwei Fehlversuchen zählt jeder Tipp. */
async function tippAuf(x, y, text, r = 46){
  const ring = S(`<circle r="${r}" fill="none" stroke="#ffd27a" stroke-width="3"/><circle r="${r}" fill="none" stroke="#ffd27a" stroke-width="2"/>`); setze(ring, x, y);
  const [a, b] = ring.children, stop = immer(t => { const k = (t * .8) % 1; b.setAttribute("r", r + 22 * k); b.setAttribute("opacity", 1 - k); a.setAttribute("opacity", .55 + .35 * Math.sin(t * 4)); });
  const tp = $("tipp"); tp.firstElementChild.textContent = text; tp.classList.add("an"); let daneben = 0;
  await new Promise(ok => { horcher = (cx, cy) => { const p = punkt(x, y), m = welt.getScreenCTM().a; if (cx == null || daneben >= 2 || Math.hypot(cx - p.x, cy - p.y) < (r + 26) * m){ horcher = null; ok(); } else { daneben++; klang.nein(); tp.classList.remove("wackel"); void tp.offsetWidth; tp.classList.add("wackel"); } }; });
  klang.ok(); stop(); ring.remove(); tp.classList.remove("an"); funken(x, y, 8);
}

/* ---------- Dialoge ---------- */
async function sag(wer, text, o = {}){
  const d = $("dialog"), p = d.querySelector("p"); d.querySelector(".wer").textContent = wer || ""; d.classList.remove("fertig");
  const roh = text.replace(/<[^>]+>/g, ""); p.innerHTML = text; const knoten = []; (function lauf(n){ for (const c of [...n.childNodes]) c.nodeType === 3 ? knoten.push(c) : lauf(c); })(p);
  const buch = []; for (const k of knoten){ const f = document.createDocumentFragment(); for (const ch of k.textContent){ const s = document.createElement("span"); s.className = "noch"; s.textContent = ch; f.append(s); buch.push(s); } k.replaceWith(f); }
  d.classList.add("an"); let alles = false; const t0 = performance.now(); horcher = () => { alles = true; };
  for (let i = 0; i < buch.length;){ const soll = alles ? buch.length : Math.floor((performance.now() - t0) * TEMPO / 26) + 1; if (soll > i){ if (!alles && Math.floor(i / 3) !== Math.floor(soll / 3)) klang.tick(); while (i < Math.min(soll, buch.length)) buch[i++].className = ""; } await new Promise(requestAnimationFrame); }
  p.innerHTML = text; horcher = null;
  if (o.auto){ await warte(o.auto); } else { d.classList.add("fertig"); await irgendwo(); klang.tick(); }
  if (!o.bleib) d.classList.remove("an", "fertig"); await warte(120); return roh;
}
const stumm = () => $("dialog").classList.remove("an", "fertig");
function zettel(titel, unter){ const z = $("zettel"); if (!titel){ z.classList.remove("an"); return; } z.children[0].textContent = titel; z.children[1].textContent = unter || ""; z.classList.add("an"); }

/* ---------- Titelbild ---------- */
async function titelbild(kap, name){ const t = $("titel"); t.querySelector(".kap").textContent = kap; t.querySelector("h1").textContent = name; document.title = `${name} · Prinzessin Lotti`; await new Promise(r => t.addEventListener("click", r, {once:true})); ton.start(); klang.funkel(); t.classList.add("weg"); await warte(600); t.hidden = true; }

/* ---------- Überlagerungen ---------- */
const lage = $("lage");
async function zeigLage(html){ lage.innerHTML = html; lage.scrollTop = 0; void lage.offsetWidth; lage.classList.add("an"); }
async function lageZu(){ lage.classList.remove("an"); await warte(350); lage.innerHTML = ""; }
const klick = el => new Promise(r => el.addEventListener("click", r, {once:true}));

async function beute(o){
  klang.fanfare();
  await zeigLage(`<section id="karte" style="--selten:${o.farbe || "#b57bff"}" aria-label="Beute"><p class="fund">${o.fund}</p><svg class="bild" viewBox="-60 -50 120 100">${o.bild}</svg><h2>${o.name}</h2><p class="rang">${o.rang}</p><p class="spruch">${o.spruch}</p><div class="knoepfe">${o.link ? `<a class="knopf gold" href="${o.link[0]}" target="_blank" rel="noopener">${o.link[1]}</a>` : ""}<button class="knopf${o.link ? " still" : " gold"}" id="nimm" type="button">${o.knopf}</button></div></section>`);
  await klick($("nimm")); klang.ok(); await lageZu();
}

/* Attribute: nur der Bonus zählt */
const BONUS = {
  1:[["Weisheit", 15], ["Unterhaltung", 20], ["Spaß", 25]],
  2:[["Intelligenz", 15], ["Gelassenheit", 30]],
  3:[["Verteidigung", 40], ["Gute Laune", 20], ["Ski-Skills", 25]]
};
async function bogen(kap, portrait, schluss, knoepfe){
  await zeigLage(`<section id="bogen" aria-label="Attribute"><svg class="portrait" viewBox="-22 -128 44 44">${portrait}</svg><h2>Prinzessin Lotti steigt auf!</h2><ul class="boni">${BONUS[kap].map(b => `<li><span>${b[0]}</span> <b>+${b[1]}</b></li>`).join("")}</ul><p class="fort">${schluss}</p><div class="knoepfe">${knoepfe.map((k, i) => `<button class="knopf${i ? " still" : ""}" type="button" data-k="${i}">${k}</button>`).join("")}</div></section>`);
  await warte(500); let i = 0;
  for (const z of lage.querySelectorAll(".boni li")){ z.classList.add("an"); klang.plus(i++); await warte(650); }
  klang.stufe(); $("bogen").classList.add("fertig");
  const b = await new Promise(r => lage.querySelectorAll("[data-k]").forEach(x => x.addEventListener("click", () => r(Number(x.dataset.k)), {once:true})));
  klang.ok(); await lageZu(); return b;
}
