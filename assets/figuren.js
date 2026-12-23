/* Figuren. Lotti und Pip stammen aus Prinzessin Lottis Adventsschloss. Ursprung (0, 0) ist immer der Boden unter der Figur. */
"use strict";
const KRONE = `<polygon points="-7,-109 -8,-117 -4,-113 0,-120 4,-113 8,-117 7,-109" fill="#e8c46e"/><circle cx="0" cy="-113.5" r="1.4" fill="#b79ad8"/>`;
const KRONE_P = `<polygon points="-5.6,-110.6 -6.6,-117 -3.2,-114 .4,-119.6 3.8,-114 7,-117 6.2,-110.6" fill="#e8c46e"/><circle cx=".3" cy="-114.2" r="1.2" fill="#d8323b"/>`;
const L_ARM = `<line x1="0" y1="0" x2="0" y2="19" stroke="#f6d5bd" stroke-width="3.8" stroke-linecap="round"/><circle cx="0" cy="20.5" r="2.5" fill="#f6d5bd"/><g class="hand"></g><path d="M-3.2 -1.5 C-3.6 4 -6 9 -9.5 14.5 Q0 19 9.5 14.5 C6 9 3.6 4 3.2 -1.5Z" fill="#d3a9e8" opacity=".88"/><path d="M-9.5 14.5 Q0 19 9.5 14.5" fill="none" stroke="#ecdaf6" stroke-width="1"/>`;
const P_ARM = `<path d="M-3.3 0 L3.3 0 L3.7 18 L-3.7 18Z" fill="#8b7462"/><rect x="-3.9" y="16.6" width="7.8" height="2.6" rx="1" fill="#7a6352"/><circle cx="0" cy="21.4" r="2.6" fill="#f3d3b8"/><g class="hand"></g>`;

/* Der Helm: dieselbe Form für den Rüpel, die Beute und Lotti. Mittelpunkt ist die Kopfmitte, Kopfradius etwa 11. */
const HELM = `
  <path d="M-13.4 1.500 C-14.800 -12 -8 -17.500 0 -17.500 C8 -17.500 14.800 -12 13.400 1.500 C12.800 6.500 10.500 8 9.800 5 L9.400 -1.500 H-9.400 L-9.800 5 C-10.500 8 -12.800 6.500 -13.400 1.500Z" fill="#c3a2e6"/>
  <path d="M4 -17 C10.500 -15.500 14.500 -10.500 13.400 1.500 C12.800 6.500 10.500 8 9.800 5 L9.400 -1.500 C9.800 -8 8 -13.500 4 -17Z" fill="#a37fcb"/>
  <path d="M-3 -17.200 Q0 -18 3 -17.200 L3.600 -3 H-3.600Z" fill="#fffaf0"/>
  <path d="M-8 -12.500 q1.800 -2.200 3.200 -2.600 l-.6 3.600 q-1.600 .4 -3 1.600Z M8 -12.500 q-1.800 -2.200 -3.200 -2.600 l.6 3.600 q1.600 .4 3 1.600Z" fill="#5b3f86"/>
  <path d="M-13.600 -3.600 Q0 -7.600 13.600 -3.600 L13.500 -.6 Q0 -4.400 -13.500 -.6Z" fill="#fffaf0"/>
  <g class="brille"><path d="M-10.600 -5.600 Q0 -9 10.600 -5.600 Q12.200 -4.800 11.600 -1 Q11 2.600 7.400 2.800 Q3.200 3 1.700 1 Q0 -.8 -1.700 1 Q-3.200 3 -7.400 2.800 Q-11 2.600 -11.600 -1 Q-12.200 -4.800 -10.600 -5.600Z" fill="#1b1330"/>
  <path d="M-9.400 -4.400 Q0 -7.400 9.400 -4.400 Q10.400 -3.800 10 -1 Q9.400 1.400 7 1.500 Q4 1.600 2.700 0 Q0 -2.600 -2.700 0 Q-4 1.600 -7 1.500 Q-9.400 1.400 -10 -1 Q-10.400 -3.800 -9.400 -4.400Z" fill="#ff9a4d"/>
  <path d="M-8 -3.800 L-4.600 -4.800 L-6.600 .6 L-8.600 -.4Z M-3.200 -5.100 L-1.900 -5.300 L-3.600 -.6 L-4.600 -.2Z" fill="#ffe2b0" opacity=".85"/></g>`;
const SKI = (f1, f2) => `<g class="ski"><path d="M-17 1.500 H15 Q21 1.200 22.500 -3.500" fill="none" stroke="${f2}" stroke-width="3" stroke-linecap="round" transform="translate(4 -2.600)"/><path d="M-19 1.500 H14 Q20 1.200 21.500 -3.500" fill="none" stroke="${f1}" stroke-width="3.200" stroke-linecap="round"/></g>`;
const STOCK = `<g class="stock"><line x1="0" y1="14" x2="0" y2="64" stroke="#d9dde8" stroke-width="1.500" stroke-linecap="round"/><rect x="-1.600" y="13" width="3.200" height="9" rx="1.500" fill="#2d2440"/><ellipse cx="0" cy="59" rx="4" ry="1.300" fill="#7a5ba6"/></g>`;

const LOTTI_VORN = `
  <path d="M-12 -104 C-16 -96 -17 -80 -17 -66 C-17 -58 -19 -52 -15 -48 C-10 -46 -6 -50 0 -48 C6 -50 10 -46 15 -48 C19 -52 17 -58 17 -66 C17 -80 16 -96 12 -104 C6 -113 -6 -113 -12 -104Z" fill="#c9a463"/>
  <rect x="-5.4" y="-15" width="2.8" height="13" rx="1.2" fill="#f6d5bd"/><rect x="2.6" y="-15" width="2.8" height="13" rx="1.2" fill="#f6d5bd"/>
  <path d="M-6.6 -2.4 h5 l.5 2.4 h-6Z M1.6 -2.4 h5 l.5 2.4 h-6Z" fill="#1d1a1f"/><path d="M-5.6 -5.2 h3.2 M2.4 -5.2 h3.2 M-5.6 -8 h3.2 M2.4 -8 h3.2" stroke="#1d1a1f" stroke-width=".8"/>
  <path d="M-7 -54 C-12 -42 -20 -27 -27 -13 Q-13.5 -9 0 -11 Q13.5 -9 27 -13 C20 -27 12 -42 7 -54Z" fill="#c995de"/><path d="M2 -54 L7 -54 C12 -42 20 -27 27 -13 Q19.5 -10.5 12 -10 C11 -27 6 -42 2 -54Z" fill="#b682cd"/>
  <path d="M-3 -54 Q-6 -33 -12 -10.4 M-9.5 -40 Q-15 -27 -21 -11.8 M3 -54 Q5.5 -33 8 -10.2" fill="none" stroke="#a873c2" stroke-width=".7" opacity=".7"/><path d="M-27 -13 Q-13.5 -9 0 -11 Q13.5 -9 27 -13" fill="none" stroke="#e6d0f3" stroke-width="1.3"/>
  <rect x="-2.6" y="-88" width="5.2" height="11.5" fill="#f6d5bd"/>
  <path d="M-9.5 -80 L-4 -80 Q0 -76.5 4 -80 L9.5 -80 C9 -72 8 -62 7 -54 L-7 -54 C-8 -62 -9 -72 -9.5 -80Z" fill="#c995de"/><path d="M5 -80 L9.5 -80 C9 -72 8 -62 7 -54 L4.5 -54 C5.5 -62 6 -72 5 -80Z" fill="#b682cd"/>
  <path d="M-4.5 -77.5 Q-5 -66 -3.5 -54 M4.5 -77.5 Q5 -66 3.5 -54" stroke="#a873c2" stroke-width=".6" fill="none" opacity=".7"/>
  <circle cx="-9.5" cy="-76.5" r="3.6" fill="#c995de"/><circle cx="9.5" cy="-76.5" r="3.6" fill="#c995de"/>
  <g class="schal"></g>
  <g class="armL" data-x="-10" data-y="-74" transform="translate(-10 -74) rotate(22)">${L_ARM}</g>
  <g class="kopf"><circle cx="0" cy="-97" r="11" fill="#f6d5bd"/><g class="augen"><circle cx="-4" cy="-97" r="1.3" fill="#5a4048"/><circle cx="4" cy="-97" r="1.3" fill="#5a4048"/></g>
  <circle cx="-6.5" cy="-93" r="2.2" fill="#f2a7a2" opacity=".55"/><circle cx="6.5" cy="-93" r="2.2" fill="#f2a7a2" opacity=".55"/><path class="mund" d="M-2.5 -91.5 Q0 -89.5 2.5 -91.5" fill="none" stroke="#c0727a" stroke-width="1" stroke-linecap="round"/>
  <path d="M-12 -100 C-14 -90 -15 -78 -14 -66 C-13 -62 -9 -62 -9 -66 C-10 -78 -10 -90 -8 -100Z M12 -100 C14 -90 15 -78 14 -66 C13 -62 9 -62 9 -66 C10 -78 10 -90 8 -100Z" fill="#dcbf80"/><path d="M-12 -99 C-13 -110 -5 -114 0 -114 C6 -114 13 -110 12 -99 C9 -104 5 -106 1 -104 C-3 -107 -8 -106 -12 -99Z" fill="#dcbf80"/>
  <g class="hut">${KRONE}</g></g>
  <g class="armR" data-x="10" data-y="-74" transform="translate(10 -74) rotate(-15)">${L_ARM}</g>`;

const PIP_VORN = `
  <rect x="-6.6" y="-42" width="5.6" height="39" rx="1.2" fill="#2f3345"/><rect x="1" y="-42" width="5.6" height="39" rx="1.2" fill="#2f3345"/><path d="M-8 -3.6 h7 l.4 3.6 h-8.2Z M1 -3.6 h7 l.8 3.6 h-8.2Z" fill="#1d1a1f"/>
  <g class="armL" data-x="-10" data-y="-78" transform="translate(-10 -78) rotate(10)">${P_ARM}</g>
  <path d="M-10.5 -80 Q0 -83.5 10.5 -80 L12.8 -40 Q0 -36.8 -12.8 -40Z" fill="#8b7462"/><path d="M4.5 -81.6 Q8 -81 10.5 -80 L12.8 -40 Q9.5 -38.8 6.8 -38.4 Q6.6 -60 4.5 -81.6Z" fill="#7a6352"/>
  <path d="M-7 -74 V-42 M-3.5 -75 V-40 M0 -75.4 V-39.6 M3.5 -75 V-40" stroke="#9c8572" stroke-width=".55" opacity=".6"/><path d="M-12.8 -40 Q0 -36.8 12.8 -40" fill="none" stroke="#6e5847" stroke-width="2"/>
  <rect x="-2.7" y="-89" width="5.4" height="9" fill="#f3d3b8"/><path d="M-5.6 -81.8 L0 -78.4 L-1.2 -84Z M5.6 -81.8 L0 -78.4 L1.2 -84Z" fill="#d4e4f3"/><path d="M-6.4 -81.6 Q0 -76.6 6.4 -81.6" fill="none" stroke="#6e5847" stroke-width="1.6"/>
  <g class="schal"></g>
  <g class="kopf"><circle cx="-11" cy="-96" r="2.3" fill="#ecc6a8"/><circle cx="11" cy="-96" r="2.3" fill="#ecc6a8"/><circle cx="0" cy="-97" r="11" fill="#f3d3b8"/><g class="augen"><circle cx="-4" cy="-97.4" r="1.3" fill="#3b3a4a"/><circle cx="4" cy="-97.4" r="1.3" fill="#3b3a4a"/></g>
  <circle cx="-6.8" cy="-93" r="2.1" fill="#f2a7a2" opacity=".5"/><circle cx="6.8" cy="-93" r="2.1" fill="#f2a7a2" opacity=".5"/><path class="mund" d="M-4.2 -92 Q0 -87.4 4.2 -92 Q0 -90.4 -4.2 -92Z" fill="#ffffff" stroke="#b5636b" stroke-width=".7" stroke-linejoin="round"/>
  <path d="M-11.6 -98.5 C-12.6 -108 -6.5 -114 .5 -113.6 C8 -113.4 13 -108 11.7 -98.5 C10.8 -102.5 8.6 -105.4 5 -106.2 C1 -104.6 -5 -104.2 -9 -101.8 C-10 -100.8 -11 -99.8 -11.6 -98.5Z" fill="#a8743f"/><path d="M-9 -102.6 C-5.5 -108.6 3.5 -111.4 10.2 -106.4 C6.2 -107.6 0 -106.8 -4.5 -104.2Z" fill="#c8975e"/>
  <g class="hut">${KRONE_P}</g></g>
  <g class="armR" data-x="10" data-y="-78" transform="translate(10 -78) rotate(-8)">${P_ARM}</g>`;

const LOTTI_HINTEN = `<path d="M-15 -40 C-16 -60 -14 -76 -10 -80 L10 -80 C14 -76 16 -60 15 -40Z" fill="#b682cd"/><circle cx="-10.500" cy="-75" r="4.500" fill="#c995de"/><circle cx="10.500" cy="-75" r="4.500" fill="#c995de"/>
  <g class="kopf"><path d="M-12.500 -100 C-16 -88 -16.500 -74 -15 -58 C-10 -54 -5 -57 0 -55.500 C5 -57 10 -54 15 -58 C16.500 -74 16 -88 12.500 -100 C10 -114 -10 -114 -12.500 -100Z" fill="#dcbf80"/><path d="M-8 -104 C-11 -88 -10.500 -72 -9.500 -58 M-3 -108 C-4.500 -90 -4 -74 -3.500 -57 M3 -108 C4.500 -90 4 -74 3.500 -57 M8 -104 C11 -88 10.500 -72 9.500 -58" fill="none" stroke="#c9a463" stroke-width="1.100"/><g class="hut">${KRONE}</g></g>`;
const PIP_HINTEN = `<path d="M-15 -40 C-15.500 -62 -13 -78 -9 -81 Q0 -84 9 -81 C13 -78 15.500 -62 15 -40Z" fill="#8b7462"/><path d="M-7.500 -78 V-42 M-2.500 -80 V-42 M2.500 -80 V-42 M7.500 -78 V-42" stroke="#9c8572" stroke-width=".6" opacity=".6"/><rect x="-3.200" y="-88" width="6.400" height="8" fill="#ecc6a8"/><path d="M-6.500 -82 Q0 -78.500 6.500 -82" fill="none" stroke="#d4e4f3" stroke-width="2.200"/>
  <g class="kopf"><circle cx="-11.200" cy="-96" r="2.400" fill="#ecc6a8"/><circle cx="11.200" cy="-96" r="2.400" fill="#ecc6a8"/><path d="M-11.800 -97 C-13 -108 -6 -114 0 -113.800 C7 -113.800 13 -108 11.800 -97 C11 -90 7 -86.500 0 -86.500 C-7 -86.500 -11 -90 -11.800 -97Z" fill="#a8743f"/><path d="M-6 -110 C-8 -104 -8 -98 -6 -92 M1 -112 C0 -104 0 -98 1 -90 M7 -109 C8.500 -103 8 -98 6.500 -92" fill="none" stroke="#8d5f31" stroke-width=".9"/><g class="hut">${KRONE_P}</g></g>`;

/* Mäuse: stehend und laufend, Blick nach rechts */
const MAUS = {l:{fell:"#dccba6", dunkel:"#c4b088", kleid:"#c995de", rand:"#e6d0f3", krone:"#b79ad8"}, p:{fell:"#a89182", dunkel:"#8d776a", kleid:"#8b7462", rand:"#d4e4f3", krone:"#d8323b"}};
const mausKrone = f => `<g class="hut"><polygon points="-5,0 -6,-6 -3,-3 0,-8 3,-3 6,-6 5,0" fill="#e8c46e"/><circle cy="-2.600" r="1.100" fill="${f}"/></g>`;
function mausStehend(wer){
  const m = MAUS[wer];
  return `<path class="schwanz" d="M-9 -4 C-22 -2 -26 -10 -34 -6" fill="none" stroke="#e6a9a6" stroke-width="2.600" stroke-linecap="round"/>
  <circle cx="16" cy="-64" r="7.500" fill="${m.dunkel}"/><circle cx="16.500" cy="-64" r="4.700" fill="#e6a9a6"/>
  <path d="M-11 0 C-19 -10 -16 -30 -7 -40 C3 -42 12 -28 12 -12 C12.500 -4 9 0 4 0Z" fill="${m.fell}"/>
  ${wer === "l" ? `<path d="M-8 -39 C-13 -28 -20 -14 -22 -6 Q-4 -1 17 -6 C14 -16 8 -30 4 -39Z" fill="${m.kleid}"/><path d="M-22 -6 Q-4 -1 17 -6" fill="none" stroke="${m.rand}" stroke-width="1.600"/><path d="M-4 -38 Q-8 -20 -11 -4.500 M1 -38 Q5 -20 7 -4.500" fill="none" stroke="#a873c2" stroke-width=".8" opacity=".7"/>` : `<path d="M-8 -40 C-15 -30 -17 -20 -15.500 -10 Q-2 -6 12.500 -10 C12.500 -24 9 -34 4 -40Z" fill="${m.kleid}"/><path d="M-15.500 -10 Q-2 -6 12.500 -10" fill="none" stroke="#6e5847" stroke-width="2"/><path d="M-8 -39 Q-1 -34 6 -39" fill="none" stroke="${m.rand}" stroke-width="3"/>`}
  <ellipse cx="6" cy="-1" rx="8.500" ry="2.800" fill="#e6a9a6"/>
  <g class="kopf"><path d="M-10 -52 C-10 -62 0 -66 8 -62 C14 -59 20 -53 24 -49 C25 -46 22 -44 18 -43.500 C10 -40 -8 -40 -10 -52Z" fill="${m.fell}"/><circle cx="24" cy="-48" r="2.300" fill="#5a4048"/><circle class="auge" cx="11" cy="-54" r="1.900" fill="#33283a"/><circle cx="11.700" cy="-54.700" r=".6" fill="#fff"/><circle cx="8" cy="-47.500" r="2.600" fill="#f2a7a2" opacity=".6"/><path d="M19 -46 L31 -43 M19 -47.500 L32 -48" stroke="#7b6e82" stroke-width=".6"/>
  <circle cx="-7" cy="-65" r="9.500" fill="${m.dunkel}"/><circle cx="-6.400" cy="-65" r="6.200" fill="#efb9b4"/><g transform="translate(5 -60.500) rotate(10) scale(1.450)">${mausKrone(m.krone)}</g></g>
  <g class="armR" data-x="4" data-y="-32" transform="translate(4 -32) rotate(-50)"><line y2="13" stroke="${wer === "l" ? m.fell : m.kleid}" stroke-width="5" stroke-linecap="round"/><circle cy="15" r="2.800" fill="#e6a9a6"/><g class="hand" transform="translate(0 -5.500)"></g></g>`;
}
function mausLaufend(wer){
  const m = MAUS[wer], bein = (x, k) => `<line class="bein" data-k="${k}" x1="${x}" y1="-8" x2="${x}" y2="-1" stroke="#d79894" stroke-width="3.400" stroke-linecap="round"/>`;
  return `<path class="schwanz" d="M-17 -12 C-28 -10 -30 -22 -42 -17" fill="none" stroke="#e6a9a6" stroke-width="2.600" stroke-linecap="round"/>${bein(-10, 0)}${bein(9, 1)}
  <circle cx="28" cy="-31" r="6.500" fill="${m.dunkel}"/><circle cx="28.500" cy="-31" r="4" fill="#e6a9a6"/><ellipse cx="-2" cy="-14" rx="19" ry="11.500" fill="${m.fell}"/>
  ${wer === "l" ? `<path d="M6 -24 C-4 -29 -18 -26 -25 -14 Q-20 -5 -8 -4 Q4 -5 10 -9Z" fill="${m.kleid}"/><path d="M-25 -14 Q-20 -5 -8 -4 Q4 -5 10 -9" fill="none" stroke="${m.rand}" stroke-width="1.600"/>` : `<path d="M8 -24.500 C-2 -28 -12 -26.500 -15 -22 Q-17 -12 -12 -4.500 Q2 -1.500 11 -6Z" fill="${m.kleid}"/><path d="M8 -24.500 Q13 -15 11 -6" fill="none" stroke="${m.rand}" stroke-width="2.600"/>`}
  ${bein(-5, 1)}${bein(13, 0)}
  <g class="kopf"><path d="M6 -20 C5 -30 15 -33 22 -29 C28 -26 34 -21 37 -17 C38 -14 35 -12 31 -11.500 C22 -8 8 -9 6 -20Z" fill="${m.fell}"/><circle cx="37" cy="-16" r="2.200" fill="#5a4048"/><circle cx="25" cy="-22" r="1.800" fill="#33283a"/><circle cx="25.600" cy="-22.700" r=".6" fill="#fff"/><circle cx="22" cy="-15.500" r="2.500" fill="#f2a7a2" opacity=".6"/><circle cx="7" cy="-32" r="8.300" fill="${m.dunkel}"/><circle cx="7.500" cy="-32" r="5.300" fill="#efb9b4"/><g transform="translate(18.500 -28.500) rotate(14) scale(1.350)">${mausKrone(m.krone)}</g></g>`;
}

/* Der Pisten-Rüpel: ein eigenes, zotteliges Schneewesen */
function zotteln(cx, cy, rx, ry, n, tief, von = 0, bis = 6.2832){
  let d = ""; for (let i = 0; i <= n; i++){ const a = von + (bis - von) * i / n, b = von + (bis - von) * (i - .5) / n, c = 1 + tief * (.7 + .6 * Math.abs(Math.sin(i * 7.3)));
    if (!i) d = `M${(cx + rx * Math.cos(a)).toFixed(1)} ${(cy + ry * Math.sin(a)).toFixed(1)}`; else d += `Q${(cx + rx * c * Math.cos(b)).toFixed(1)} ${(cy + ry * c * Math.sin(b) + 2).toFixed(1)} ${(cx + rx * Math.cos(a)).toFixed(1)} ${(cy + ry * Math.sin(a)).toFixed(1)}`; }
  return d + "Z";
}
const RUEPEL = `
  <g class="armL" data-x="-23" data-y="-60" transform="translate(-23 -60) rotate(28)"><path d="${zotteln(0, 13, 7.500, 15, 12, .16)}" fill="#7d8fb6"/><ellipse cy="29" rx="7" ry="6.500" fill="#e2604f"/><g class="hand" transform="translate(0 14)"></g></g>
  <ellipse cx="-11" cy="-5" rx="9" ry="6" fill="#6f81a8"/><ellipse cx="11" cy="-5" rx="9" ry="6" fill="#6f81a8"/>
  <path d="${zotteln(0, -42, 27, 38, 34, .1)}" fill="#8fa2c8"/><path d="${zotteln(0, -34, 16, 23, 22, .12)}" fill="#c3cfe6"/>
  <path d="M-23 -64 Q0 -52 23 -64 L22 -56 Q0 -44 -22 -56Z" fill="#f0a63c"/><path d="M9 -54 L17 -36 L8 -34 L4 -51Z" fill="#dd8f24"/>
  <g class="kopf"><path d="${zotteln(0, -86, 23, 21, 28, .12)}" fill="#8fa2c8"/><path d="M-15 -86 C-16 -96 -6 -99 0 -95 C6 -99 16 -96 15 -86 C15 -74 8 -70 0 -70 C-8 -70 -15 -74 -15 -86Z" fill="#dde5f3"/>
    <g class="frisur" opacity="0"><path d="M-6 -106 q-3 -10 -9 -11 q8 -2 11 6 q0 -9 5 -12 q0 8 1 11 q4 -8 10 -7 q-6 4 -7 13Z" fill="#7d8fb6"/></g>
    <g class="augen"><circle cx="-6" cy="-86" r="4.300" fill="#fff"/><circle cx="6" cy="-86" r="4.300" fill="#fff"/><circle class="pu" cx="-5" cy="-85.500" r="1.900" fill="#33283a"/><circle class="pu" cx="5" cy="-85.500" r="1.900" fill="#33283a"/></g>
    <path class="braue" d="M-12 -94.500 L-1 -89.500 L0 -91 L1 -89.500 L12 -94.500 L11 -97.500 L0 -93.500 L-11 -97.500Z" fill="#4c5b80"/>
    <ellipse cx="0" cy="-80.500" rx="4.200" ry="3" fill="#6a7ba5"/>
    <g class="maul"><path d="M-8 -73.500 Q0 -78 8 -73.500 Q8 -69.500 0 -69.500 Q-8 -69.500 -8 -73.500Z" fill="#5a2436"/><path d="M-5.500 -70.500 l1.200 -5.500 l2.600 5.200Z M5.500 -70.500 l-1.200 -5.500 l-2.600 5.200Z" fill="#fffaf0"/></g>
    <g class="hut" transform="translate(0 -92) scale(1.750 1.550)">${HELM}</g></g>
  <g class="armR" data-x="23" data-y="-60" transform="translate(23 -60) rotate(-28)"><path d="${zotteln(0, 13, 7.500, 15, 12, .16)}" fill="#8fa2c8"/><ellipse cy="29" rx="7" ry="6.500" fill="#e2604f"/><g class="hand" transform="translate(0 14)"></g></g>`;

/* Kleine Requisiten */
const ROLLE_KLEIN = `<g><rect x="-17" y="-6" width="34" height="12" rx="2" fill="#f3e2bb"/><path d="M-12 -2.500 H12 M-12 1.500 H8" stroke="#b98f4e" stroke-width="1"/><rect x="-21" y="-8" width="5" height="16" rx="2.500" fill="#a86b34"/><rect x="16" y="-8" width="5" height="16" rx="2.500" fill="#a86b34"/><path d="M-3 -7 h6 v14 h-6Z" fill="#7a1f2e"/><circle r="4.500" fill="#b3283a"/><path d="${STERN(3)}" fill="#ffd27a"/></g>`;
const ZAUBERSTAB = `<g><line y1="2" y2="-24" stroke="#6b4a8f" stroke-width="2.600" stroke-linecap="round"/><path d="M0 -36 l2.600 6 6.400 .5 -4.900 4.200 1.600 6.300 -5.700 -3.500 -5.700 3.500 1.600 -6.300 -4.900 -4.200 6.400 -.5Z" fill="#ffd27a" stroke="#fff3c4" stroke-width=".8"/></g>`;

/* ---------- Schauspieler: Figur mit Position, Armen, Gang ---------- */
const FORM = {lotti:LOTTI_VORN, lottiHinten:LOTTI_HINTEN, pip:PIP_VORN, pipHinten:PIP_HINTEN, mausL:() => mausStehend("l"), mausP:() => mausStehend("p"), laufL:() => mausLaufend("l"), laufP:() => mausLaufend("p"), ruepel:RUEPEL};
class Figur {
  constructor(form, x, y, s = 1, eltern, schatten = true){
    this.form = form; this.x = x; this.y = y; this.s = s; this.dreh = 1; this.hoch = 0; this.rot = 0; this.dehn = 1;
    const br = /maus|lauf/.test(form) ? 20 : form === "ruepel" ? 30 : 24;
    this.g = S((schatten ? `<ellipse class="sch" cy="1" rx="${br}" ry="4" fill="#0b1130" opacity=".28"/>` : "") + `<g class="leib">${typeof FORM[form] === "function" ? FORM[form]() : FORM[form]}</g>`, eltern);
    this.leib = this.g.querySelector(".leib"); this.arme = {}; this.stell();
    const a = this.g.querySelectorAll(".augen,.auge"); if (a.length && !RUHIG) (async () => { while (true){ await warte(zuf(2200, 5200)); if (!this.g.isConnected) break; a.forEach(e => e.setAttribute("opacity", 0)); await warte(120); a.forEach(e => e.setAttribute("opacity", 1)); } })();
  }
  stell(){ setze(this.g, this.x, this.y, this.s, this.dreh); this.leib.setAttribute("transform", `translate(0 ${(-this.hoch).toFixed(2)}) rotate(${this.rot.toFixed(2)}) scale(${(2 - this.dehn).toFixed(3)} ${this.dehn.toFixed(3)})`); return this; }
  teil(k){ return this.g.querySelector("." + k); }
  arm(seite, w){ const a = this.teil("arm" + seite); this.arme[seite] = w; if (a) a.setAttribute("transform", `translate(${a.dataset.x} ${a.dataset.y}) rotate(${w.toFixed(1)})`); return this; }
  async armZu(seite, w, ms = 350, ease = io){ const v = this.arme[seite] ?? (seite === "R" ? -15 : 15); await tween(ms, e => this.arm(seite, v + (w - v) * e), ease); }
  halte(seite, html){ const h = this.g.querySelector(`.arm${seite} .hand`); if (h) h.innerHTML = html; return this; }
  hut(html){ this.teil("hut").innerHTML = html; return this; }
  async geh(x, ms = 1500, o = {}){ const v = this.x, n = o.schritte || Math.max(2, Math.round(ms / 260)); if (o.dreh !== false && /maus|lauf|ruepel/.test(this.form)) this.dreh = x < v ? -1 : 1;
    await tween(ms, (e, k) => { this.x = v + (x - v) * e; this.hoch = Math.abs(Math.sin(k * Math.PI * n)) * (o.hub ?? 3.500); this.stell(); }, o.ease || io); this.hoch = 0; this.stell(); }
  async hops(h = 16, ms = 420){ klang.hop(); await tween(ms, (e, k) => { this.hoch = 4 * h * k * (1 - k); this.stell(); }, linear); this.hoch = 0; this.stell(); }
  async drueck(ms = 300){ await tween(ms, (e, k) => { this.dehn = 1 - .28 * Math.sin(k * Math.PI); this.stell(); }, linear); this.dehn = 1; this.stell(); }
  blick(offen){ const m = this.teil("mund"); if (!m) return this; m._alt = m._alt || m.outerHTML; if (offen){ m.setAttribute("d", "M-2.2 -91 a2.200 2.600 0 1 0 4.400 0 a2.200 2.600 0 1 0 -4.400 0Z"); m.setAttribute("fill", "#a4505c"); } else { const t = S(m._alt, m.parentNode), n = t.firstChild; n._alt = m._alt; m.replaceWith(n); t.remove(); } return this; }
  pop(html){ const g = S(html, this.g); setze(g, 0, -138, 1, this.dreh); tween(260, e => setze(g, 0, -138, .3 + .7 * e, this.dreh), feder); setTimeout(() => g.remove(), 1500 / TEMPO); return g; }
  weg(){ this.g.remove(); }
}
