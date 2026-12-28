// Generates illustrated product art used by the seed catalog.
// Usage: node scripts/generate-art.mjs
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUT = join(process.cwd(), "public", "products");
mkdirSync(OUT, { recursive: true });

const clamp = (n) => Math.max(0, Math.min(255, Math.round(n)));
function shade(hex, amt) {
  const n = parseInt(hex.slice(1), 16);
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  const t = amt < 0 ? 0 : 255;
  const p = Math.abs(amt);
  return (
    "#" +
    [r, g, b]
      .map((c) => clamp((t - c) * p + c).toString(16).padStart(2, "0"))
      .join("")
  );
}

const patterns = {
  none: () => "",
  dots: (c) =>
    `<pattern id="pat" width="56" height="56" patternUnits="userSpaceOnUse"><circle cx="14" cy="14" r="7" fill="${c}"/><circle cx="42" cy="42" r="7" fill="${c}"/></pattern>`,
  stripes: (c) =>
    `<pattern id="pat" width="60" height="60" patternUnits="userSpaceOnUse"><rect width="60" height="22" fill="${c}"/></pattern>`,
  stars: (c) =>
    `<pattern id="pat" width="110" height="110" patternUnits="userSpaceOnUse"><path d="M28 12 l6 13 14 2 -10 10 2 14 -12 -7 -12 7 2 -14 -10 -10 14 -2z" fill="${c}"/><circle cx="85" cy="78" r="5" fill="${c}"/><path d="M80 30 a12 12 0 1 0 14 16 a10 10 0 1 1 -14 -16z" fill="${c}"/></pattern>`,
  hearts: (c) =>
    `<pattern id="pat" width="80" height="80" patternUnits="userSpaceOnUse"><path d="M20 30 c-8 -10 -22 -2 -14 10 l14 14 14 -14 c8 -12 -6 -20 -14 -10z" fill="${c}"/><path d="M60 70 c-5 -7 -15 -1 -10 7 l10 9 10 -9 c5 -8 -5 -14 -10 -7z" fill="${c}"/></pattern>`,
  cherries: (c) =>
    `<pattern id="pat" width="120" height="120" patternUnits="userSpaceOnUse"><path d="M30 20 q10 10 4 34 M30 20 q18 6 26 30" stroke="#5E7A4A" stroke-width="3" fill="none"/><circle cx="34" cy="58" r="10" fill="${c}"/><circle cx="57" cy="52" r="10" fill="${c}"/><path d="M30 20 q14 -8 22 0 q-12 6 -22 0z" fill="#7FA36A"/><circle cx="96" cy="96" r="4" fill="#fff" opacity=".8"/></pattern>`,
  clouds: (c) =>
    `<pattern id="pat" width="140" height="120" patternUnits="userSpaceOnUse"><path d="M20 50 a14 14 0 0 1 20 -14 a18 18 0 0 1 32 4 a12 12 0 0 1 4 24 h-50 a10 10 0 0 1 -6 -14z" fill="${c}"/><circle cx="110" cy="96" r="5" fill="${c}"/></pattern>`,
  checks: (c) =>
    `<pattern id="pat" width="70" height="70" patternUnits="userSpaceOnUse"><rect width="35" height="70" fill="${c}" opacity=".5"/><rect width="70" height="35" fill="${c}" opacity=".5"/></pattern>`,
};

const hanger = `<g opacity=".95"><path d="M400 118 c0 -26 30 -26 30 -6 c0 14 -14 18 -30 34" fill="none" stroke="#9A7B5F" stroke-width="9" stroke-linecap="round"/><path d="M400 146 L250 214 L550 214 Z" fill="none" stroke="#C49A6C" stroke-width="12" stroke-linejoin="round"/></g>`;

const shapes = {
  dress: {
    hanger: true,
    body: `M320 230 C350 258 450 258 480 230 L540 262 C560 300 548 334 515 348 L505 440 C560 560 640 690 660 790 C560 834 240 834 140 790 C160 690 240 560 295 440 L285 348 C252 334 240 300 260 262 Z`,
    extras: (c, a) => `
      <path d="M295 425 L505 425 L507 462 L293 462 Z" fill="${a}" stroke="${shade(c, -0.35)}" stroke-width="6" stroke-linejoin="round"/>
      <path d="M400 444 c-30 -34 -70 -18 -60 6 c8 18 40 8 60 -6z M400 444 c30 -34 70 -18 60 6 c-8 18 -40 8 -60 -6z" fill="${a}" stroke="${shade(a, -0.3)}" stroke-width="5"/>
      <circle cx="400" cy="444" r="11" fill="${shade(a, -0.15)}"/>
      <path d="M340 240 c10 40 50 46 60 18 c10 28 50 22 60 -18" fill="#FFFDF8" stroke="${shade(c, -0.3)}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M150 785 q32 26 64 0 q32 26 64 0 q32 26 64 0 q32 26 64 0 q32 26 64 0 q32 26 64 0 q32 26 64 0 q32 26 64 0" fill="none" stroke="#FFFDF8" stroke-width="10" stroke-linecap="round"/>`,
  },
  tee: {
    hanger: true,
    body: `M300 214 C340 244 460 244 500 214 L620 262 L684 392 L592 432 L560 372 L562 808 C460 830 340 830 238 808 L240 372 L208 432 L116 392 L180 262 Z`,
    extras: (c, a) => `
      <path d="M300 214 C340 270 460 270 500 214" fill="none" stroke="${shade(c, -0.25)}" stroke-width="14" stroke-linecap="round"/>
      <path d="M592 432 L560 372 M208 432 L240 372" stroke="${shade(c, -0.3)}" stroke-width="6"/>
      <rect x="420" y="330" width="90" height="84" rx="14" fill="${a}" stroke="${shade(c, -0.3)}" stroke-width="6"/>`,
  },
  romper: {
    hanger: true,
    body: `M312 214 C352 252 448 252 488 214 L598 252 L650 372 L570 402 L546 352 L552 640 C552 704 522 744 482 764 L466 830 L334 830 L318 764 C278 744 248 704 248 640 L254 352 L230 402 L150 372 L202 252 Z`,
    extras: (c, a) => `
      <path d="M312 214 C352 268 448 268 488 214" fill="none" stroke="${a}" stroke-width="14" stroke-linecap="round"/>
      <path d="M334 830 L466 830" stroke="${a}" stroke-width="16" stroke-linecap="round"/>
      <circle cx="370" cy="808" r="7" fill="#FFFDF8"/><circle cx="400" cy="808" r="7" fill="#FFFDF8"/><circle cx="430" cy="808" r="7" fill="#FFFDF8"/>
      <path d="M150 372 L230 402 M650 372 L570 402" stroke="${a}" stroke-width="16" stroke-linecap="round"/>`,
  },
  bearRomper: {
    hanger: true,
    body: `M312 214 C352 252 448 252 488 214 L598 252 L650 372 L570 402 L546 352 L552 640 C552 704 522 744 482 764 L466 830 L334 830 L318 764 C278 744 248 704 248 640 L254 352 L230 402 L150 372 L202 252 Z`,
    extras: (c, a) => `
      <circle cx="345" cy="420" r="28" fill="${shade(c, -0.2)}"/><circle cx="455" cy="420" r="28" fill="${shade(c, -0.2)}"/>
      <circle cx="400" cy="490" r="84" fill="${shade(c, -0.2)}"/>
      <ellipse cx="400" cy="520" rx="36" ry="26" fill="${a}"/>
      <circle cx="368" cy="476" r="9" fill="#3A1720"/><circle cx="432" cy="476" r="9" fill="#3A1720"/>
      <path d="M390 512 q10 10 20 0" stroke="#3A1720" stroke-width="5" fill="none" stroke-linecap="round"/>
      <circle cx="345" cy="510" r="12" fill="#F2A3A0" opacity=".7"/><circle cx="455" cy="510" r="12" fill="#F2A3A0" opacity=".7"/>
      <path d="M334 830 L466 830" stroke="${a}" stroke-width="16" stroke-linecap="round"/>`,
  },
  dungaree: {
    hanger: true,
    under: (c) => `
      <path d="M302 350 L262 214 M498 350 L538 214" stroke="${shade(c, -0.35)}" stroke-width="44" stroke-linecap="round"/>
      <path d="M302 350 L262 214 M498 350 L538 214" stroke="${c}" stroke-width="32" stroke-linecap="round"/>
      <path d="M302 350 L262 214 M498 350 L538 214" stroke="${shade(c, -0.35)}" stroke-width="4" stroke-dasharray="10 8" stroke-linecap="round"/>`,
    body: `M300 330 L500 330 L512 470 L556 470 L590 830 L432 830 L408 610 L392 610 L368 830 L210 830 L244 470 L288 470 Z`,
    extras: (c, a) => `
      <circle cx="306" cy="352" r="16" fill="${a}" stroke="${shade(a, -0.35)}" stroke-width="5"/>
      <circle cx="494" cy="352" r="16" fill="${a}" stroke="${shade(a, -0.35)}" stroke-width="5"/>
      <path d="M350 390 h100 v50 q-50 30 -100 0z" fill="${shade(c, -0.12)}" stroke="${shade(c, -0.35)}" stroke-width="5"/>
      <path d="M374 400 c-8 -10 -22 -2 -14 10 l14 14 14 -14 c8 -12 -6 -20 -14 -10z" fill="${a}" transform="translate(28 -2)"/>
      <path d="M244 470 L556 470" stroke="${shade(c, -0.35)}" stroke-width="6"/>
      <path d="M212 800 L370 800 M430 800 L588 800" stroke="${shade(c, -0.2)}" stroke-width="28"/>`,
  },
  hoodie: {
    hanger: false,
    under: (c) => `<path d="M286 290 C262 166 330 112 400 112 C470 112 538 166 514 290 Z" fill="${shade(c, -0.12)}" stroke="${shade(c, -0.35)}" stroke-width="6" stroke-linejoin="round"/>
      <circle cx="318" cy="140" r="34" fill="${c}" stroke="${shade(c, -0.35)}" stroke-width="6"/><circle cx="318" cy="140" r="16" fill="#F4C8C4"/>
      <circle cx="482" cy="140" r="34" fill="${c}" stroke="${shade(c, -0.35)}" stroke-width="6"/><circle cx="482" cy="140" r="16" fill="#F4C8C4"/>
      <path d="M318 286 C318 200 360 168 400 168 C440 168 482 200 482 286 Z" fill="${shade(c, -0.3)}"/>`,
    body: `M268 270 C320 310 480 310 532 270 L640 330 L704 652 L620 672 L576 440 L576 808 C470 830 330 830 224 808 L224 440 L180 672 L96 652 L160 330 Z`,
    extras: (c, a) => `
      <path d="M298 600 L502 600 L532 724 L268 724 Z" fill="${shade(c, -0.08)}" stroke="${shade(c, -0.35)}" stroke-width="6" stroke-linejoin="round"/>
      <path d="M372 300 L366 420 M428 300 L434 420" stroke="${a}" stroke-width="7" stroke-linecap="round"/>
      <circle cx="366" cy="424" r="9" fill="${a}"/><circle cx="434" cy="424" r="9" fill="${a}"/>
      <path d="M224 790 C330 812 470 812 576 790" stroke="${shade(c, -0.2)}" stroke-width="26" fill="none"/>
      <path d="M96 652 L180 672 M704 652 L620 672" stroke="${shade(c, -0.2)}" stroke-width="22" stroke-linecap="round"/>`,
  },
  kurta: {
    hanger: true,
    body: `M314 206 C352 230 448 230 486 206 L600 256 L662 530 L590 548 L556 372 L562 870 C460 884 340 884 238 870 L244 372 L210 548 L138 530 L200 256 Z`,
    extras: (c, a) => `
      <path d="M352 210 L448 210 L448 236 C430 246 370 246 352 236 Z" fill="${a}" stroke="${shade(c, -0.3)}" stroke-width="5"/>
      <path d="M400 236 L400 440" stroke="${a}" stroke-width="8"/>
      ${[280, 330, 380, 430].map((y) => `<circle cx="400" cy="${y}" r="8" fill="${a}" stroke="${shade(a, -0.3)}" stroke-width="3"/>`).join("")}
      <path d="M238 830 C340 846 460 846 562 830" stroke="${a}" stroke-width="30" fill="none"/>
      ${[262, 300, 338, 376, 414, 452, 490, 528].map((x) => `<path d="M${x} 822 l10 12 -10 12 -10 -12z" fill="${shade(c, -0.2)}"/>`).join("")}
      <path d="M138 530 L210 548 M662 530 L590 548" stroke="${a}" stroke-width="16" stroke-linecap="round"/>`,
  },
  tutu: {
    hanger: false,
    body: `M270 300 L530 300 C560 400 640 520 690 640 C640 690 590 660 545 700 C500 670 450 712 400 690 C350 712 300 670 255 700 C210 660 160 690 110 640 C160 520 240 400 270 300 Z`,
    extras: (c, a) => `
      <path d="M290 330 C320 430 300 560 320 660 M400 330 L400 670 M510 330 C480 430 500 560 480 660" stroke="#FFFDF8" stroke-width="6" opacity=".55" fill="none" stroke-linecap="round"/>
      <path d="M150 640 C200 560 250 470 280 380 L520 380 C550 470 600 560 650 640" fill="none" stroke="#FFFDF8" stroke-width="5" opacity=".5"/>
      ${[[220, 560], [560, 520], [360, 600], [470, 450], [300, 470]].map(([x, y]) => `<path d="M${x} ${y} l5 12 12 5 -12 5 -5 12 -5 -12 -12 -5 12 -5z" fill="#FFFDF8"/>`).join("")}`,
    over: (c, a) => `
      <rect x="250" y="262" width="300" height="64" rx="30" fill="${a}" stroke="${shade(a, -0.3)}" stroke-width="6"/>
      <path d="M400 294 c-34 -40 -84 -20 -70 8 c10 20 46 8 70 -8z M400 294 c34 -40 84 -20 70 8 c-10 20 -46 8 -70 -8z" fill="${shade(a, 0.2)}" stroke="${shade(a, -0.3)}" stroke-width="5"/>
      <circle cx="400" cy="294" r="13" fill="${shade(a, -0.1)}"/>`,
  },
  pj: {
    hanger: true,
    body: `M304 214 C344 236 456 236 496 214 L612 262 L690 640 L604 660 L562 420 L562 808 C460 830 340 830 238 808 L238 420 L196 660 L110 640 L188 262 Z`,
    extras: (c, a) => `
      <path d="M304 214 L360 330 L400 268 L440 330 L496 214" fill="${shade(c, 0.12)}" stroke="${a}" stroke-width="7" stroke-linejoin="round"/>
      <path d="M400 268 L400 812" stroke="${a}" stroke-width="7"/>
      ${[380, 470, 560, 650, 740].map((y) => `<circle cx="420" cy="${y}" r="9" fill="${a}"/>`).join("")}
      <rect x="276" y="400" width="84" height="80" rx="10" fill="none" stroke="${a}" stroke-width="7"/>
      <path d="M110 640 L196 660 M690 640 L604 660" stroke="${a}" stroke-width="12" stroke-linecap="round"/>
      <path d="M238 800 C340 822 460 822 562 800" stroke="${a}" stroke-width="7" fill="none"/>`,
  },
  beanie: {
    hanger: false,
    under: (c, a) => `
      <path d="M318 330 C230 170 300 110 360 300 Z M482 330 C570 170 500 110 440 300 Z" fill="${c}" stroke="${shade(c, -0.35)}" stroke-width="7" stroke-linejoin="round"/>
      <path d="M322 300 C276 200 304 176 338 290 Z M478 300 C524 200 496 176 462 290 Z" fill="${a}"/>`,
    body: `M214 640 C210 420 300 286 400 286 C500 286 590 420 586 640 Z`,
    extras: (c, a) => `
      ${[250, 300, 350, 400, 450, 500, 550].map((x) => `<path d="M${x} 300 Q${x + 10} 460 ${x} 640" stroke="${shade(c, -0.12)}" stroke-width="5" fill="none" opacity=".7"/>`).join("")}
      <circle cx="355" cy="470" r="11" fill="#3A1720"/><circle cx="445" cy="470" r="11" fill="#3A1720"/>
      <path d="M385 506 q15 14 30 0" stroke="#3A1720" stroke-width="6" fill="none" stroke-linecap="round"/>
      <circle cx="322" cy="510" r="16" fill="${a}" opacity=".8"/><circle cx="478" cy="510" r="16" fill="${a}" opacity=".8"/>`,
    over: (c, a) => `
      <rect x="190" y="610" width="420" height="120" rx="40" fill="${shade(c, -0.08)}" stroke="${shade(c, -0.35)}" stroke-width="7"/>
      ${[230, 270, 310, 350, 390, 430, 470, 510, 550].map((x) => `<path d="M${x} 630 L${x} 710" stroke="${shade(c, -0.3)}" stroke-width="6" stroke-linecap="round" opacity=".55"/>`).join("")}
      <circle cx="400" cy="262" r="50" fill="${a}" stroke="${shade(a, -0.3)}" stroke-width="7"/>
      <circle cx="384" cy="248" r="14" fill="#fff" opacity=".45"/>`,
  },
  jacket: {
    hanger: true,
    body: `M300 214 C340 236 460 236 500 214 L616 262 L696 650 L610 672 L566 430 L566 812 L234 812 L234 430 L190 672 L104 650 L184 262 Z`,
    extras: (c, a) => `
      <path d="M300 214 L352 320 L400 250 L448 320 L500 214 L470 200 L400 236 L330 200 Z" fill="${shade(c, -0.15)}" stroke="${shade(c, -0.4)}" stroke-width="6" stroke-linejoin="round"/>
      <path d="M400 250 L400 812" stroke="${shade(c, -0.4)}" stroke-width="6"/>
      <path d="M400 250 L400 812" stroke="${a}" stroke-width="3" stroke-dasharray="10 8" transform="translate(-14 0)"/>
      ${[360, 460, 560, 660].map((y) => `<circle cx="424" cy="${y}" r="10" fill="${a}" stroke="${shade(a, -0.3)}" stroke-width="3"/>`).join("")}
      <rect x="272" y="380" width="90" height="80" rx="10" fill="${shade(c, -0.08)}" stroke="${shade(c, -0.4)}" stroke-width="5"/>
      <rect x="438" y="380" width="90" height="80" rx="10" fill="${shade(c, -0.08)}" stroke="${shade(c, -0.4)}" stroke-width="5"/>
      <path d="M272 402 h90 M438 402 h90" stroke="${a}" stroke-width="3" stroke-dasharray="8 6"/>
      <path d="M234 772 L566 772" stroke="${shade(c, -0.4)}" stroke-width="5"/>
      <path d="M104 650 L190 672 M696 650 L610 672" stroke="${shade(c, -0.2)}" stroke-width="20" stroke-linecap="round"/>`,
  },
  shorts: {
    hanger: false,
    body: `M234 300 L566 300 L612 690 L436 712 L404 470 L396 470 L364 712 L188 690 Z`,
    extras: (c, a) => `
      <path d="M380 332 q-10 50 -36 80 M420 332 q10 50 36 80" stroke="${a}" stroke-width="7" fill="none" stroke-linecap="round"/>
      <circle cx="344" cy="414" r="10" fill="${a}"/><circle cx="456" cy="414" r="10" fill="${a}"/>
      <path d="M196 660 L364 682 M436 682 L604 660" stroke="${shade(c, -0.15)}" stroke-width="24"/>
      <path d="M520 370 q30 40 26 110" stroke="${shade(c, -0.35)}" stroke-width="5" fill="none"/>`,
    over: (c) => `
      <rect x="226" y="262" width="348" height="70" rx="22" fill="${shade(c, -0.1)}" stroke="${shade(c, -0.35)}" stroke-width="6"/>`,
  },
};

function art({ shape, color, accent, pattern = "none", patternColor, bg, variant = 0 }) {
  const s = shapes[shape];
  const stroke = shade(color, -0.35);
  const pc = patternColor ?? shade(color, 0.55);
  const bgLight = shade(bg, 0.45);
  const rot = variant === 1 ? -7 : 0;
  const scale = variant === 1 ? 1.06 : 1;
  const confetti =
    variant === 1
      ? [[120, 160, "#F4C95D"], [690, 220, "#812D40"], [110, 820, "#9DBE9A"], [700, 860, "#E9BDB9"], [640, 120, "#B9D4E8"]]
      : [[110, 130, "#812D40"], [700, 170, "#F4C95D"], [90, 880, "#B9D4E8"], [720, 900, "#9DBE9A"]];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 1000" width="800" height="1000">
  <defs>
    ${patterns[pattern](pc)}
    <radialGradient id="bg" cx="50%" cy="42%" r="70%"><stop offset="0" stop-color="${bgLight}"/><stop offset="1" stop-color="${bg}"/></radialGradient>
    <linearGradient id="shade" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".12"/></linearGradient>
    <clipPath id="clip"><path d="${s.body}"/></clipPath>
  </defs>
  <rect width="800" height="1000" fill="url(#bg)"/>
  <path d="M400 150 C590 150 720 300 700 520 C680 760 560 900 380 890 C200 880 90 740 100 520 C110 300 220 150 400 150 Z" fill="#FFFDF8" opacity=".45"/>
  ${confetti.map(([x, y, c], i) => (i % 2 ? `<circle cx="${x}" cy="${y}" r="12" fill="${c}" opacity=".8"/>` : `<path d="M${x} ${y} l7 16 16 7 -16 7 -7 16 -7 -16 -16 -7 16 -7z" fill="${c}" opacity=".85"/>`)).join("")}
  <ellipse cx="400" cy="920" rx="230" ry="26" fill="#3A1720" opacity=".08"/>
  <g transform="rotate(${rot} 400 520) translate(400 520) scale(${scale}) translate(-400 -520)">
    ${s.hanger ? hanger : ""}
    ${s.under ? s.under(color, accent) : ""}
    <path d="${s.body}" fill="${color}" stroke="${stroke}" stroke-width="7" stroke-linejoin="round"/>
    ${pattern !== "none" ? `<path d="${s.body}" fill="url(#pat)"/>` : ""}
    <g clip-path="url(#clip)">${s.extras(color, accent)}</g>
    <path d="${s.body}" fill="url(#shade)"/>
    <path d="${s.body}" fill="none" stroke="${stroke}" stroke-width="7" stroke-linejoin="round"/>
    ${s.over ? s.over(color, accent) : ""}
  </g>
</svg>`;
}

const products = [
  { slug: "cherry-blossom-frock", shape: "dress", color: "#F1C6C2", accent: "#812D40", pattern: "cherries", patternColor: "#B5394F", bg: "#F6E3DA", bg2: "#F4C95D" },
  { slug: "polka-party-dress", shape: "dress", color: "#F4C95D", accent: "#812D40", pattern: "dots", patternColor: "#FFF8E6", bg: "#FBEFD0", bg2: "#E9BDB9" },
  { slug: "sailor-stripe-tee", shape: "tee", color: "#FBF7F0", accent: "#B9D4E8", pattern: "stripes", patternColor: "#812D40", bg: "#DCE8F1", bg2: "#F6E3DA" },
  { slug: "cloudy-day-tee", shape: "tee", color: "#B9D4E8", accent: "#F4C95D", pattern: "clouds", patternColor: "#FFFFFF", bg: "#E6EFF6", bg2: "#FBEFD0" },
  { slug: "cloud-nine-romper", shape: "romper", color: "#CFE1EE", accent: "#812D40", pattern: "clouds", patternColor: "#FFFFFF", bg: "#EAF2F7", bg2: "#F6E3DA" },
  { slug: "little-bear-romper", shape: "bearRomper", color: "#F3C6A5", accent: "#FBF2EA", pattern: "none", bg: "#FAEADF", bg2: "#DDEBDA" },
  { slug: "sunny-days-dungaree", shape: "dungaree", color: "#E8B44A", accent: "#812D40", pattern: "none", bg: "#FBEFD0", bg2: "#DCE8F1" },
  { slug: "teddy-ears-hoodie", shape: "hoodie", color: "#E9BDB9", accent: "#FBF7F0", pattern: "none", bg: "#F6E3DA", bg2: "#EAF2F7" },
  { slug: "festive-mini-kurta", shape: "kurta", color: "#812D40", accent: "#E8B44A", pattern: "none", bg: "#F5EDDF", bg2: "#F6E3DA" },
  { slug: "twirl-tutu-skirt", shape: "tutu", color: "#D9C6EA", accent: "#E9BDB9", pattern: "none", bg: "#F0E8F6", bg2: "#FBEFD0" },
  { slug: "starry-night-pj-set", shape: "pj", color: "#3F4C78", accent: "#F4C95D", pattern: "stars", patternColor: "#F4C95D", bg: "#DFE3F0", bg2: "#F0E8F6" },
  { slug: "bunny-knit-beanie", shape: "beanie", color: "#FBF7F0", accent: "#E9BDB9", pattern: "none", bg: "#F6E3DA", bg2: "#DDEBDA" },
  { slug: "denim-buddy-jacket", shape: "jacket", color: "#7FA2C9", accent: "#E8B44A", pattern: "none", bg: "#E1EAF3", bg2: "#FBEFD0" },
  { slug: "mint-play-shorts", shape: "shorts", color: "#A9C9A4", accent: "#FBF7F0", pattern: "checks", patternColor: "#FFFFFF", bg: "#E4EFE2", bg2: "#F6E3DA" },
];

for (const p of products) {
  writeFileSync(join(OUT, `${p.slug}-1.svg`), art({ ...p, variant: 0 }));
  writeFileSync(join(OUT, `${p.slug}-2.svg`), art({ ...p, bg: p.bg2, variant: 1 }));
}
console.log(`Generated ${products.length * 2} images in ${OUT}`);
