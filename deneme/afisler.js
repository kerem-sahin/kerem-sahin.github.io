/* plainday: yazılan cümle anında göreve dönüşür */
(() => {
  const giris = document.getElementById("cumle"), fis = document.getElementById("fis"), ad = fis.querySelector(".fis-ad"), alt = fis.querySelector(".fis-alt"), tik = fis.querySelector(".tik");
  const gunAdi = d => { const b = new Date(); b.setHours(0, 0, 0, 0); const n = Math.round((d - b) / 864e5); return n === 0 ? "bugün" : n === 1 ? "yarın" : d.toLocaleDateString("tr-TR", { weekday: "long", day: "numeric", month: "long" }); };
  function yaz() {
    const o = cumleCoz(giris.value); tik.setAttribute("aria-pressed", "false"); fis.classList.remove("bitti");
    ad.textContent = o.ad || "ne yapacaksın?";
    alt.textContent = [o.tekrar || (o.gun && gunAdi(o.gun)), o.dk !== null && `${String(o.dk / 60 | 0).padStart(2, "0")}:${String(o.dk % 60).padStart(2, "0")}`, o.alarm && "alarmlı"].filter(Boolean).join(" · ") || "tarihsiz";
  }
  giris.addEventListener("input", yaz); giris.addEventListener("keydown", e => { if (e.key === "Enter") giris.blur(); });
  document.querySelector(".ornek").addEventListener("click", e => { if (e.target.tagName !== "BUTTON") return; giris.value = e.target.textContent; yaz(); });
  tik.addEventListener("click", () => { const b = tik.getAttribute("aria-pressed") !== "true"; tik.setAttribute("aria-pressed", b); fis.classList.toggle("bitti", b); });
  yaz();
})();

/* 85 Milyonda 1: 81 il, 9×9 nokta. Doğum, illerin 2025'teki gerçek doğum sayısına göre çekilir. */
(() => {
  const iller = document.getElementById("iller"), il = document.querySelector(".kader-il"), alt = document.querySelector(".kader-alt"), dog = document.getElementById("dog");
  const n = d => d[1] + d[2], TOPLAM = DOGUM.reduce((t, d) => t + n(d), 0), ENB = Math.max(...DOGUM.map(n));
  iller.innerHTML = DOGUM.map(d => `<i style="--b:${(.16 + .84 * Math.sqrt(n(d) / ENB)).toFixed(3)}"></i>`).join("");
  const noktalar = [...iller.children], yaz = x => x.toLocaleString("tr-TR");
  const de = ad => { const u = ad.toLocaleLowerCase("tr").match(/[aıoueiöü]/g).pop(); return `${ad}'${/[fstkçşhp]$/.test(ad) ? "t" : "d"}${/[aıou]/.test(u) ? "a" : "e"}`; };
  let sayac = 0, zaman = null;
  function sec(i, kiz) {
    noktalar.forEach((e, j) => e.classList.toggle("sen", j === i)); const d = DOGUM[i];
    il.textContent = `${de(d[0])} doğdun.`; alt.textContent = `${kiz ? "kız" : "erkek"}. 2025'te burada ${yaz(n(d))} bebek doğdu, Türkiye'deki her ${yaz(Math.round(TOPLAM / n(d)))} bebekten biri.`;
    dog.textContent = "Yeniden doğ";
  }
  dog.addEventListener("click", () => {
    clearInterval(zaman); let r = Math.random() * TOPLAM, i = 0; while ((r -= n(DOGUM[i])) >= 0) i++;
    const kiz = Math.random() * n(DOGUM[i]) < DOGUM[i][1]; if (sakin) return sec(i, kiz);
    let k = 0; zaman = setInterval(() => { if (++k > 9) { clearInterval(zaman); return sec(i, kiz); } const g = Math.random() * 81 | 0; noktalar.forEach((e, j) => e.classList.toggle("sen", j === g)); }, 55);
  });
  noktalar[33].classList.add("sen"); il.textContent = "nerede doğacaksın?"; alt.textContent = "2025'te Türkiye'de 895.374 bebek doğdu. biri sensin.";
})();

/* Fiziyoo: omuz ve kalça noktaları tutulup oynatılır */
(() => {
  const svg = document.getElementById("beden"), N = [{ x: 214, y: 232, ad: "sol omuz" }, { x: 486, y: 206, ad: "sağ omuz" }, { x: 268, y: 424, ad: "sol kalça" }, { x: 432, y: 436, ad: "sağ kalça" }], ILK = N.map(p => p.y);
  svg.innerHTML = `<path class="sakul" d="M350 8 V632"/><g class="govde"></g><g class="cizgi"><path/><path/></g><text class="aci" x="664" text-anchor="end"></text><text class="aci" x="664" text-anchor="end"></text>` + N.map((p, i) => `<g class="tut-nokta" data-i="${i}" tabindex="0" role="slider" aria-orientation="vertical" aria-label="${p.ad}" aria-valuemin="-45" aria-valuemax="45"><circle r="46" fill="transparent"/><circle r="17"/></g>`).join("");
  const govde = svg.querySelector(".govde"), cizgi = svg.querySelectorAll(".cizgi path"), aci = svg.querySelectorAll(".aci"), tut = [...svg.querySelectorAll(".tut-nokta")];
  function ciz() {
    const [a, b, c, d] = N, eg = (b.y - a.y) / 6;
    govde.innerHTML = `<circle cx="${350 - eg * 1.4}" cy="${(a.y + b.y) / 2 - 134}" r="66"/><path class="gov" d="M${a.x + 38} ${a.y} L${b.x - 38} ${b.y} L${d.x} ${d.y + 18} L${c.x} ${c.y + 18} Z"/>
      <path class="kol" d="M${a.x} ${a.y + 22} L${a.x - 34} ${a.y + 196} M${b.x} ${b.y + 22} L${b.x + 30} ${b.y + 196}"/><path class="bacak" d="M${c.x + 38} ${c.y + 40} L304 596 M${d.x - 38} ${d.y + 40} L396 596"/>`;
    [[a, b], [c, d]].forEach(([p, q], i) => {
      const m = (q.y - p.y) / (q.x - p.x), y = x => (p.y + m * (x - p.x)).toFixed(1);
      cizgi[i].setAttribute("d", `M${i ? 170 : 110} ${y(i ? 170 : 110)} L${i ? 530 : 590} ${y(i ? 530 : 590)}`);
      aci[i].textContent = `${i ? "kalça" : "omuz"} ${(Math.abs(Math.atan(m)) * 180 / Math.PI).toFixed(1).replace(".", ",")}°`; aci[i].setAttribute("y", i ? 540 : 130);
    });
    tut.forEach((t, i) => { t.setAttribute("transform", `translate(${N[i].x} ${N[i].y})`); t.setAttribute("aria-valuenow", Math.round(ILK[i] - N[i].y)); });
  }
  const oyna = (i, y) => { N[i].y = kis(y, ILK[i] - 45, ILK[i] + 45); ciz(); };
  tut.forEach((t, i) => {
    let fark = null; const yer = e => new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM().inverse()).y;
    t.addEventListener("pointerdown", e => { t.setPointerCapture(e.pointerId); fark = N[i].y - yer(e); });
    t.addEventListener("pointermove", e => { if (fark !== null) oyna(i, yer(e) + fark); });
    ["pointerup", "pointercancel"].forEach(o => t.addEventListener(o, () => { fark = null; }));
    t.addEventListener("keydown", e => { const k = { ArrowUp: -4, ArrowDown: 4 }[e.key]; if (k) { e.preventDefault(); oyna(i, N[i].y + k); } });
  });
  ciz();
})();
