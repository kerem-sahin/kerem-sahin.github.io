/* Afişten afişe: eldeki afiş durur, sıradaki afiş Kör Nokta'nın şekillerinden birinin içinden büyüyerek açılır.
   .afis > .tut > .poster iki kat yapışkandır: afiş önce şekil açılırken üstte, sonra sıradaki açılırken altta sabit kalır. */
const SUREC = .9;                                     // geçiş, ekranın bu kadarı
const afisler = [...document.querySelectorAll(".afis")].map(el => ({ el, tut: el.firstElementChild, poster: el.querySelector(".poster"), sekil: el.dataset.sekil, m: el.dataset.m }));
let L = 1, D = 1;
function gecisOlc() {
  L = sahne.offsetHeight; D = S() * SUREC;
  afisler.forEach((a, i) => {
    a.el.style.marginTop = -(L + D) + "px"; a.el.style.setProperty("--d", D + "px"); a.el.style.setProperty("--dur", S() * .5 + "px");   // --dur: afişte kısa duraklama
    a.tut.style.top = i < afisler.length - 1 ? Math.min(0, L - a.tut.offsetHeight) + "px" : "auto";
  });
}
const kose = (n, f) => Array.from({ length: n }, (_, i) => f(i));
const BICIM = {
  daire: (x, y, r) => `circle(${r}px at ${x}px ${y}px)`,
  ucgen: (x, y, r) => `polygon(${[[0, -2.3], [2, 1.15], [-2, 1.15]].map(p => `${x + p[0] * r}px ${y + p[1] * r}px`)})`,
  kare: (x, y, r) => `polygon(${[[-1, -1], [1, -1], [1, 1], [-1, 1]].map(p => `${x + p[0] * r}px ${y + p[1] * r}px`)})`,
  yildiz: (x, y, r) => `polygon(${kose(16, i => { const a = i * Math.PI / 8, k = i % 2 ? 1.05 : 2.3; return `${x + Math.sin(a) * k * r}px ${y - Math.cos(a) * k * r}px`; })})`
};
function gecisKare() {
  afisler.forEach((a, i) => {
    const r = a.el.getBoundingClientRect(), p = kis(-r.top / D); a.p = p;
    a.gor = p > 0 && r.bottom > 0;
    a.poster.style.visibility = a.gor ? "visible" : "hidden";
    if (!a.gor) return;
    const q = sakin ? +(p > .5) : p;
    if (q >= 1) { a.poster.style.clipPath = "none"; return; }
    const dik = innerHeight > innerWidth, w = innerWidth;
    const x = i || dik ? w / 2 : w * .73, y = i ? L * .5 : dik ? L * .26 : L * .42;
    a.poster.style.clipPath = BICIM[a.sekil](x, y, Math.hypot(Math.max(x, w - x), Math.max(y, L - y)) * 1.02 * q ** 2.1);
  });
}
const altindaki = (x, sec) => [...document.querySelectorAll(sec)].find(k => { const r = k.getBoundingClientRect(); return r.top <= 24 && r.bottom > 24 && r.left <= x && r.right > x; });
const duzler = [...document.querySelectorAll("section[data-m], footer[data-m]")];
function gecisRenk(x = 30) {
  for (const d of duzler) { const r = d.getBoundingClientRect(); if (r.top <= 24 && r.bottom > 24) return d.dataset.m; }
  for (let i = afisler.length - 1; i >= 0; i--) if (afisler[i].p > .72) {
    if (afisler[i].el.id === "digerleri") { const k = altindaki(x, ".kart"); return k ? k.style.getPropertyValue("--m") : afisler[i].m; }
    return afisler[i].m;
  }
  return null;
}
/* Sayfa içi bağlantılar: uzun yolu kaydırmak yerine renk dolar, hedef altında açılır. */
const atla = document.querySelector(".atla");
function hedefY(id) {
  const a = afisler.find(a => a.el.id === id); if (a) return a.el.offsetTop + D + 1;
  const e = document.getElementById(id); if (!e) return null;
  if (e.classList.contains("kart")) { const g = afisler[afisler.length - 1]; return g.el.offsetTop + D + e.offsetTop + 1; }
  return e.getBoundingClientRect().top + scrollY + (id === "program" ? 1 : 0);
}
let atlaNo = 0;
async function atlaGit(id, x = innerWidth / 2, y = innerHeight / 2) {
  const top = hedefY(id); if (top === null) return;
  const w = ISLER.find(w => (w.hedef || w.id) === id), z = w ? w.z : id === "yaz" || id === "top" ? "#1F33D6" : id === "program" ? "#FFE600" : "#E9E7DF";
  const kaydir = () => { scrollTo({ top, behavior: "instant" }); kare(); };
  const no = ++atlaNo;                                 // yeni bir tıklama öncekinin yerini alır
  atla.getAnimations().forEach(a => a.cancel());
  history.replaceState(null, "", id === "top" ? location.pathname : "#" + id);
  if (sakin || !atla.animate) return kaydir();
  const bitsin = (kareler, sure, easing) => { atla.animate(kareler, { duration: sure, easing, fill: "forwards" }); return new Promise(r => setTimeout(r, sure + 20)); };
  atla.style.background = z; atla.style.visibility = "visible";
  await bitsin([{ clipPath: `circle(0 at ${x}px ${y}px)` }, { clipPath: `circle(${Math.hypot(innerWidth, innerHeight)}px at ${x}px ${y}px)` }], 400, "cubic-bezier(.6,0,.3,1)");
  if (no !== atlaNo) return;
  kaydir();
  await bitsin([{ opacity: 1 }, { opacity: 0 }], 220, "ease-out");
  if (no !== atlaNo) return;
  atla.getAnimations().forEach(a => a.cancel()); atla.style.visibility = "hidden";
}
document.addEventListener("click", e => {
  const a = e.target.closest('a[href^="#"]'); if (!a || e.metaKey || e.ctrlKey) return;
  e.preventDefault(); atlaGit(decodeURIComponent(a.hash.slice(1)), e.clientX || undefined, e.clientY || undefined);
});
const acilis = decodeURIComponent(location.hash.slice(1));
document.fonts.ready.then(() => {
  olc(); const y = acilis && hedefY(acilis); if (y) scrollTo({ top: y, behavior: "instant" }); kare();
  addEventListener("load", () => { olc(); kare(); });
});
