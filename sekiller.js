/* Her işin kesme kâğıt şekli. Üç renk: --a ana, --b vurgu, --z zemin. Hepsi 600×600. */
const noktalar = () => {               // 85 milyonda 1: kalabalıkta tek bir kişi
  let s = "";
  for (let y = 0; y < 9; y++) for (let x = 0; x < 9; x++) {
    if (x >= 5 && x <= 7 && y >= 2 && y <= 4) continue;
    s += `<circle cx="${44 + x * 64}" cy="${44 + y * 64}" r="19"/>`;
  }
  return `<g fill="var(--a)">${s}</g><circle cx="428" cy="236" r="84" fill="var(--b)"/>`;
};
const SEKIL = {
  yildiz: `<g transform="translate(300 300) scale(5.9)"><polygon fill="var(--a)" points="0,-50 9,-21 35,-35 21,-9 50,0 21,9 35,35 9,21 0,50 -9,21 -35,35 -21,9 -50,0 -21,-9 -35,-35 -9,-21"/></g>`,
  kornokta: `<path d="M190 110 H470" stroke="var(--b)" stroke-width="16" stroke-dasharray="4 26" stroke-linecap="round"/>
    <rect x="20" y="20" width="200" height="200" fill="var(--a)"/>
    <path d="M465 20 L585 220 H345 Z" fill="var(--b)"/>
    <circle cx="205" cy="425" r="155" fill="var(--b)"/>
    <path d="M465 365 L585 580 H345 Z" fill="var(--a)"/>`,
  plainday: `<g fill="none" stroke-width="74"><path d="M20 90 H560 M20 230 H400" stroke="var(--b)"/>
    <path d="M20 390 H150 L280 520 L565 235" stroke="var(--a)" stroke-linejoin="miter"/></g>`,
  milyonda: noktalar(),
  fiziyoo: `<path d="M300 4 V600" stroke="var(--b)" stroke-width="8" stroke-dasharray="22 16"/>
    <circle cx="326" cy="88" r="72" fill="var(--a)"/>
    <g stroke="var(--a)" stroke-linecap="round" fill="none"><path d="M124 262 L92 432 M508 222 L530 398" stroke-width="58"/><path d="M212 452 L206 560 M396 470 L404 560" stroke-width="84"/></g>
    <path d="M168 232 L470 198 L438 470 L170 452 Z" fill="var(--a)" stroke="var(--a)" stroke-width="20" stroke-linejoin="round"/>
    <path d="M60 247 L572 189 M108 424 L506 452" stroke="var(--b)" stroke-width="15"/>
    <g fill="var(--b)"><circle cx="124" cy="240" r="25"/><circle cx="508" cy="196" r="25"/><circle cx="180" cy="429" r="25"/><circle cx="432" cy="447" r="25"/></g>`,
  katman: `<path d="M205 60 H395 L365 520 H235 Z" fill="#FFF8E0"/>
    <path d="M238 60 H362 L300 262 Z" fill="var(--b)"/>
    <g id="mont"><path d="M212 28 L118 74 C92 88 82 104 76 132 L14 430 L104 452 L150 262 L142 580 H262 L270 330 L176 176 Z" fill="var(--a)"/><path d="M212 28 L240 58 L270 330 L166 178 L196 150 L172 122 Z" fill="var(--a)" stroke="var(--z)" stroke-width="7" stroke-linejoin="round"/></g>
    <use href="#mont" transform="translate(600 0) scale(-1 1)"/>`,
  sweetspot: `<g fill="none" stroke="var(--a)" stroke-width="26">
    <path d="M300 22 C450 10 590 110 578 280 C568 440 470 585 300 578 C130 572 12 450 24 290 C36 130 150 34 300 22 Z"/>
    <path d="M318 98 C430 98 508 180 500 290 C492 410 410 500 296 498 C180 496 98 410 104 296 C110 178 206 98 318 98 Z"/>
    <path d="M336 176 C402 180 432 232 424 300 C416 372 364 420 294 418 C222 416 178 364 184 298 C190 226 262 172 336 176 Z"/></g>
    <circle cx="312" cy="296" r="62" fill="var(--b)"/>`,
  here: `<defs><clipPath id="hc"><circle cx="205" cy="300" r="190"/></clipPath></defs>
    <circle cx="205" cy="300" r="190" fill="var(--a)"/><circle cx="410" cy="300" r="170" fill="var(--b)"/>
    <circle cx="410" cy="300" r="170" fill="#111114" clip-path="url(#hc)"/>`,
  notecook: `<rect x="70" y="20" width="460" height="560" fill="var(--a)"/>
    <path d="M70 20 h72 v560 h-72 Z" fill="var(--b)"/>
    <path d="M188 400 C250 180 320 170 300 290 C282 400 236 430 262 330 C300 190 392 180 372 300 C356 400 310 430 338 330 C374 200 462 190 446 300 C434 384 446 420 492 372" fill="none" stroke="var(--z)" stroke-width="24" stroke-linecap="round"/>`,
  okwhatever: `<rect x="70" y="70" width="460" height="460" fill="var(--b)" transform="rotate(9 300 300)"/>
    <rect x="70" y="70" width="460" height="460" fill="var(--a)" transform="rotate(-4 300 300)"/>
    <text x="104" y="330" transform="rotate(-4 300 300)" fill="var(--z)" style="font:500 226px/1 Geist,sans-serif;letter-spacing:-.07em">ok.</text>`
};
const sekil = ad => `<svg class="sekil" viewBox="-6 -6 612 612" aria-hidden="true">${SEKIL[ad]}</svg>`;
