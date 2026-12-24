/* Kör Nokta'nın 2 numaralı vakası ("kör köşe"), oyundaki gerçek kuralla. */
(() => {
  const N = 5, S = [[4, 4], [3, 0], [0, 4], [2, 2]], V = [3, 1], H = "ABCD";
  const tahta = document.getElementById("tahta"), durum = document.getElementById("durum"), sifir = document.getElementById("sifirla");
  const kisi = (r, c) => { const i = S.findIndex(s => s[0] === r && s[1] === c); return i >= 0 ? i : r === V[0] && c === V[1] ? "v" : null; };
  const bak = (r, c) => [[1, 0], [-1, 0], [0, 1], [0, -1]].map(([dr, dc]) => {
    let y = r, x = c, k = null;
    while (k === null && y + dr >= 0 && y + dr < N && x + dc >= 0 && x + dc < N) { y += dr; x += dc; k = kisi(y, x); }
    return { y, x, k };
  });
  let ic = `<svg class="gorus" viewBox="0 0 ${N} ${N}" aria-hidden="true"></svg>`;
  for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
    const k = kisi(r, c);
    ic += k === "v" ? `<span class="hane kurban" role="img" aria-label="kurban"><i></i></span>`
      : k !== null ? `<span class="hane supheli" data-s="${k}" role="img" aria-label="şüpheli ${H[k]}"><svg viewBox="0 0 100 100"><path d="M50 9 L95 89 H5 Z"/><text x="50" y="76">${H[k]}</text></svg></span>`
      : `<button class="hane" type="button" data-r="${r}" data-c="${c}" aria-label="${r + 1}. satır, ${c + 1}. sütun"><i></i></button>`;
  }
  tahta.innerHTML = ic;
  const gorus = tahta.querySelector(".gorus");
  const ILK = "bir polis, dört şüpheli. polisi bir kareye koy.";
  function koy(btn) {
    tahta.querySelectorAll(".polis,.goruldu,.katil,.hata").forEach(e => e.classList.remove("polis", "goruldu", "katil", "hata"));
    tahta.classList.remove("cozuldu"); gorus.innerHTML = "";
    if (!btn) { durum.textContent = ILK; sifir.hidden = true; return; }
    const r = +btn.dataset.r, c = +btn.dataset.c, isin = bak(r, c);
    btn.classList.add("polis"); sifir.hidden = false;
    gorus.innerHTML = isin.map(i => `<path pathLength="1" d="M${c + .5} ${r + .5} L${i.x + .5} ${i.y + .5}"/>`).join("");
    const gor = isin.map(i => i.k).filter(k => typeof k === "number"), kurban = isin.some(i => i.k === "v");
    gor.forEach(k => tahta.querySelector(`[data-s="${k}"]`).classList.add("goruldu"));
    const kalan = S.map((_, i) => i).filter(i => !gor.includes(i));
    if (kurban) { tahta.querySelector(".kurban").classList.add("hata"); durum.textContent = "polis kurbanı görüyor. o zaman cinayet işlenemezdi."; }
    else if (kalan.length > 1) durum.textContent = `${kalan.map(i => H[i]).join(" ve ").replace(/ ve (?=.* ve )/g, ", ")} görülmedi. katil hariç herkes görülmeliydi.`;
    else {
      const k = kalan[0], yan = Math.max(Math.abs(S[k][0] - V[0]), Math.abs(S[k][1] - V[1])) === 1;
      if (yan) { tahta.querySelector(`[data-s="${k}"]`).classList.add("katil"); tahta.classList.add("cozuldu"); durum.textContent = `dosya kapandı. katil ${H[k]}: onu kimse görmedi ve kurbanın hemen yanında.`; }
      else durum.textContent = `${H[k]} görülmedi ama kurbanın yanında değil. katil o olamaz.`;
    }
  }
  tahta.addEventListener("click", e => { const b = e.target.closest("button"); if (b) koy(b.classList.contains("polis") ? null : b); });
  sifir.addEventListener("click", () => koy(null));
  koy(null);
})();
