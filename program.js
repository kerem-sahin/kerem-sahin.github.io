/* Program: bütün işler tek sahnede. Her iş renkli bir kâğıt; kaydırdıkça bir sonraki alttan üstüne çekilir.
   Liste her kâğıtta aynı yerde basılıdır, kâğıdın kenarı isimlerin üstünden geçerken renk de orada değişir. */
if ("scrollRestoration" in history) history.scrollRestoration = "manual";
const AS = "https://apps.apple.com/tr/app/";
const ISLER = [
  { id: "kornokta",  ad: "KÖR NOKTA",     bas: 1, yer: "Web · iOS",  z: "#FF6A2B", m: "#111114", a: "#111114", b: "#F6E7C8", say: "polisleri yerleştir, katili mantıkla bul.", hedef: "kor-nokta", git: ["Vakayı çöz ↓", "#kor-nokta"] },
  { id: "plainday",  ad: "PLAINDAY",      bas: 1, yer: "iOS",        z: "#FFB6D0", m: "#111114", a: "#D3202F", b: "#111114", say: "düz bir cümle yaz, görev olsun.", hedef: "plainday", git: ["Bir cümle yaz ↓", "#plainday"] },
  { id: "milyonda",  ad: "85 MİLYONDA 1", bas: 1, yer: "Web",        z: "#F1E4C6", m: "#2341B5", a: "#2341B5", b: "#E0372B", say: "Türkiye'nin gerçek istatistikleriyle bir hayat yaşa.", hedef: "85-milyonda-1", git: ["Doğ ↓", "#85-milyonda-1"] },
  { id: "fiziyoo",   ad: "FİZİYOO",       bas: 1, yer: "Yapımda",    z: "#0A5B45", m: "#F6E7C8", a: "#FFB6D0", b: "#FFE600", say: "fizyoterapistler için klinik uygulaması.", hedef: "fiziyoo", git: ["Çizgileri oynat ↓", "#fiziyoo"] },
  { id: "katman",    ad: "KATMAN",                yer: "iOS",        z: "#FFE600", m: "#111114", a: "#111114", b: "#E0372B", say: "her sabah tek karar: bugün ne giyeceğin.", git: ["App Store ↗", AS + "katman-bug%C3%BCn-ne-giysem/id6835842857"] },
  { id: "sweetspot", ad: "SWEETSPOT",             yer: "iOS",        z: "#1F33D6", m: "#FFE600", a: "#FFE600", b: "#FF6A2B", say: "sakin, az bilinen yerlerin haritası.", git: ["App Store ↗", AS + "sweetspot-sakl%C4%B1-yerler/id6824031187"] },
  { id: "here",      ad: "HERE.",                 yer: "iOS",        z: "#E9E7DF", m: "#D3202F", a: "#D3202F", b: "#FFB6D0", say: "aynı mekândaki insanları gör ve tanış.", git: ["App Store ↗", AS + "here/id6767262061"] },
  { id: "notecook",  ad: "NOTECOOK",              yer: "iPad",       z: "#D3202F", m: "#FFF1D6", a: "#FFF1D6", b: "#111114", say: "iPad ve Apple Pencil için el yazısı defteri.", git: ["App Store ↗", AS + "notecook/id6811676558"] },
  { id: "okwhatever",ad: "OKWHATEVER.",           yer: "iOS",        z: "#111114", m: "#F6E7C8", a: "#F6E7C8", b: "#FFB6D0", say: "bir cümle yaz, temiz bir yazı kartına dönüşsün.", git: ["App Store ↗", AS + "okwhatever-text-cards/id6849829070"] }
];
const S = () => document.querySelector(".olcek").offsetHeight;   // 100svh, adres çubuğundan etkilenmez
const sakin = matchMedia("(prefers-reduced-motion: reduce)").matches;
const kis = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const dilim = (p, a, b) => kis((p - a) / (b - a));
const yumus = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

const sakince = t => t < .5 ? 2 * t * t : 1 - 2 * (1 - t) ** 2;   // yumus'tan yavaş: kâğıt parmağı fazla geçmesin

const satirlar = (secili, gercek) => ISLER.map((w, i) => gercek
  ? `<a class="satir${w.bas ? " bas" : ""}" href="#${w.hedef || w.id}" data-i="${i}"><b>${w.ad}</b></a>`
  : `<span class="satir${w.bas ? " bas" : ""}${i === secili ? " on" : ""}"><b>${w.ad}</b><em>${w.yer}</em></span>`).join("");
const sahne = document.getElementById("sahne"), bolum = document.getElementById("program");
const kagit = (w, i) => `
  <article class="kagit" style="--z:${w.z};--m:${w.m};--a:${w.a};--b:${w.b}">
    <div class="liste" aria-hidden="true">${satirlar(i, false)}</div>
    <div class="gorsel">${sekil(w.id)}</div>
    <div class="bilgi"><p>${w.say}</p>${w.git ? `<a class="dugme" href="${w.git[1]}"${w.git[1][0] === "#" ? "" : ' target="_blank" rel="noopener"'}>${w.git[0]}</a>` : ""}</div>
  </article>`;
const GIRIS = { id: "yildiz", z: "#FFE600", m: "#111114", a: "#1F33D6", b: "#111114", say: "dokuz iş. kaydır ya da birine bas.", git: null };
sahne.insertAdjacentHTML("afterbegin", kagit(GIRIS, -1) + ISLER.map(kagit).join(""));
document.querySelector(".gercek").innerHTML = satirlar(-1, true);
const kagitlar = [...sahne.querySelectorAll(".kagit")], sekiller = kagitlar.map(k => k.querySelector(".sekil"));
const bar = document.querySelector(".bar");
const ADIM = .85, GECIS = .55, SON = .9;            // her kâğıt .85 ekran: %55'i geçiş, kalanında durur; en sonda Kör Nokta'ya dalış .9 ekran
bolum.style.height = `calc(100lvh + ${((kagitlar.length - 1) * ADIM + SON) * 100}svh)`;

const kapak = document.querySelector(".kapak"), dalan = document.querySelector(".dalan"), yer = document.querySelector(".yildiz-yer");
let avatar = document.querySelector(".avatar");
const baslik = document.querySelector("h1"), sonen = document.querySelectorAll(".sonen");
const devler = document.querySelectorAll(".dev");
let yx = 0, yy = 0, yr = 1, hedef = 1;
function olc() {
  // kapak adı ve afiş başlığı ekranı doldursun
  baslik.style.fontSize = "100px"; const dik = innerHeight > innerWidth;
  const gen = baslik.parentElement.clientWidth - 2 * parseFloat(getComputedStyle(baslik.parentElement).paddingLeft);
  const enler = dik ? [...baslik.querySelectorAll("span")].map(s => s.offsetWidth) : [baslik.scrollWidth];
  baslik.style.fontSize = Math.min(100 * gen / Math.max(...enler), innerHeight * (dik ? .29 : .6)) + "px";
  devler.forEach(d => { d.style.fontSize = "100px"; d.style.fontSize = Math.min(100 * d.clientWidth / d.firstElementChild.offsetWidth, S() * (d.closest(".gorev") ? .36 : .5)) + "px"; });
  gecisOlc();
  const s = kapak.firstElementChild.getBoundingClientRect(), r = yer.getBoundingClientRect();
  yr = r.width; yx = r.left - s.left + yr / 2; yy = r.top - s.top + yr / 2;
  dalan.style.width = dalan.style.height = yr + "px"; dalan.style.left = yx - yr / 2 + "px"; dalan.style.top = yy - yr / 2 + "px";
  // karakter adın altındaki boşluğa sığsın; saçının üstünde %4 boşluk var
  const son = baslik.lastElementChild, o = document.createElement("i"); o.style.cssText = "display:inline-block"; son.append(o);
  const taban = o.getBoundingClientRect().bottom - s.top; o.remove();
  kapak.style.setProperty("--bosluk", Math.round((s.height - taban) / .97) + "px");
  hedef = 1.15 * Math.hypot(s.width, s.height) / (.456 * yr);
}
let barRenk = "";
function kare() {
  const vh = innerHeight, kr = kapak.getBoundingClientRect();
  if (kr.bottom > -50) {
    const p = kis(-kr.top / (kr.height - vh)), q = sakin ? +(p > .5) : dilim(p, .04, .92), s = Math.exp(Math.log(hedef) * q * q * q);
    const m = yumus(dilim(p, .04, .6));
    dalan.style.transform = `translate(${(innerWidth / 2 - yx) * m}px,${(vh / 2 - yy) * m}px) scale(${s}) rotate(${sakin ? 0 : p * 90}deg)`;
    sonen.forEach(e => e.style.opacity = 1 - dilim(p, 0, .2));
    avatar.style.transform = `translateY(${dilim(p, 0, .5) ** 2 * vh * .8}px)`;
  }
  const br = bolum.getBoundingClientRect(), x = -br.top / S() / ADIM;   // kaçıncı kâğıttayız
  let ust = 0;
  gecisKare();
  if (br.top < vh && br.bottom > 0) {
    const t = kagitlar.map((_, i) => i ? (sakin ? +(x > i - .3) : sakince(dilim(x, i - GECIS, i))) : 1);
    t.forEach((v, i) => { if (v > .5) ust = i; });
    const tam = t.lastIndexOf(1);
    kagitlar.forEach((k, i) => {
      const gor = i >= tam && t[i] > 0;
      k.style.visibility = gor ? "visible" : "hidden"; k.inert = i !== ust;
      if (!gor) return;
      k.style.clipPath = t[i] < 1 ? `inset(${((1 - t[i]) * 100).toFixed(2)}% 0 0 0)` : "none";
      sekiller[i].style.transform = sakin ? "none" : `translateY(${((1 - t[i]) * 22).toFixed(1)}%) rotate(${((1 - t[i]) * -14).toFixed(2)}deg)`;
    });
  }
  const renk = br.top > 24 ? "#F6E7C8" : gecisRenk() || (ust ? ISLER[ust - 1].m : GIRIS.m);
  if (renk !== barRenk) bar.style.color = barRenk = renk;
  bar.lastElementChild.style.color = br.top > 24 ? "" : gecisRenk(innerWidth - 60) || "";
}
let bekle = false;
addEventListener("scroll", () => { if (!bekle) { bekle = true; requestAnimationFrame(() => { bekle = false; kare(); }); } }, { passive: true });
let en = innerWidth;
addEventListener("resize", () => { if (innerWidth === en && matchMedia("(pointer: coarse)").matches) return; en = innerWidth; olc(); kare(); });

const gercek = document.querySelector(".gercek");
const vurgu = i => sahne.querySelectorAll(".kagit .liste").forEach(l => [...l.children].forEach((s, j) => s.classList.toggle("ustunde", j === i)));
gercek.addEventListener("pointerover", e => { const s = e.target.closest("[data-i]"); if (s && e.pointerType === "mouse") vurgu(+s.dataset.i); });
gercek.addEventListener("pointerleave", () => vurgu(-1));
gercek.addEventListener("focusin", e => vurgu(+e.target.dataset.i));
gercek.addEventListener("focusout", () => vurgu(-1));
