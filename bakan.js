/* Kapaktaki ve en alttaki Kerem: başı imleci takip eder. assets/kerem-*.webp içinde iki videodan seçilmiş 160 kare var (iki dosya), üç parça halinde:
   0–62 ön → sol → sol üst → yukarı, 63–154 ön → sağ → sağ üst → yukarı → ön, 155–159 iki "yukarı" arasındaki ara kareler. Parçalar neredeyse
   aynı karelerden bağlanır (BAG); baş hedefe hep bu yollardan, gerçek hareketle gider. Resim yüklenmezse ilk kare (kerem-on.webp) kalır.
   Çizimi ekran kartı yapar (WebGL); komşu kareler karıştırılır ki yavaşlarken basamak basamak görünmesin. */
(() => {
  const N = 160, PARCA = [[0, 62], [63, 154], [155, 159]], SOL = 30, SOLUST = 51, UST = 62, SAGON = 63, SAG = 92, SAGUST = 119, USTSAG = 137;
  const BAG = [[0, 63], [0, 154], [63, 154], [UST, 155], [159, USTSAG]].flatMap(([a, b]) => [[a, b], [b, a]]);
  const eski = avatar, tuval = document.createElement("canvas"), gl = tuval.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: false });
  const kucuk = Math.min(innerWidth, innerHeight) < 600;
  if (!gl) return;
  const pr = gl.createProgram();
  for (const [tur, kod] of [[gl.VERTEX_SHADER, "attribute vec2 p;varying vec2 u;void main(){u=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}"],
    [gl.FRAGMENT_SHADER, `precision highp float;varying vec2 u;uniform sampler2D d1,d2;uniform vec3 k;uniform vec2 px;
      vec4 al(float i){float j=mod(i,80.);vec2 h=(vec2(mod(j,10.),floor(j/10.))+clamp(u,px,1.-px))/vec2(10.,8.);return i<80.?texture2D(d1,h):texture2D(d2,h);}
      void main(){vec4 t=al(k.x);if(k.z>0.)t=mix(t,al(k.y),k.z);gl_FragColor=t;}`]]) {
    const s = gl.createShader(tur); gl.shaderSource(s, kod); gl.compileShader(s); gl.attachShader(pr, s);
  }
  gl.bindAttribLocation(pr, 0, "p"); gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return;
  gl.useProgram(pr); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const U = ad => gl.getUniformLocation(pr, ad), uk = U("k"), upx = U("px"); gl.uniform1i(U("d1"), 0); gl.uniform1i(U("d2"), 1);

  let yerim = 0, hedefim = 0, hiz = 0, son = 0, calisiyor = false, gorunur = true, dokundu = 0;
  const parca = k => PARCA.findIndex(([, b]) => k <= b), icinde = (a, b) => parca(a) === parca(b) ? Math.abs(a - b) : Infinity;
  // bağ uçları arasındaki en kısa yollar (baştan bir kez hesaplanır)
  const uc = [...new Set(BAG.flat())], D = uc.map(a => uc.map(b => Math.min(icinde(a, b), BAG.some(([x, y]) => x === a && y === b) ? 1 : Infinity)));
  uc.forEach((_, k) => uc.forEach((_, i) => uc.forEach((_, j) => { D[i][j] = Math.min(D[i][j], D[i][k] + D[k][j]); })));
  const uzak = (a, b) => Math.min(icinde(uc[a], b), ...uc.map((u, j) => D[a][j] + icinde(u, b)));
  function ciz() {
    const i = Math.floor(yerim), ara = yerim - Math.floor(yerim);     // iki karenin arasında dururken ikisini karıştır
    gl.uniform3f(uk, i, Math.min(i + 1, N - 1), ara); gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  function boy() {
    const o = Math.min(devicePixelRatio || 1, 2), w = Math.round(tuval.clientWidth * o), h = Math.round(tuval.clientHeight * o);
    if (w !== tuval.width || h !== tuval.height) { tuval.width = w; tuval.height = h; gl.viewport(0, 0, w, h); }
    ciz();
  }
  // en kısa yol: ya aynı parçanın içinden ya bir bağdan
  function yol() {
    let en = { d: hedefim - yerim, kalan: icinde(yerim, hedefim) };
    for (const [a, b] of BAG) {
      const k = icinde(yerim, a) + 1 + uzak(uc.indexOf(b), hedefim);
      if (k < en.kalan) en = { d: a - yerim, kalan: k, atla: [a, b] };
    }
    return en;
  }
  function adim(z) {
    const dt = Math.min(50, son ? z - son : 16); son = z;
    const y = yol();
    if (sakin) { yerim = hedefim; hiz = 0; }
    else {
      // hız yumuşak artar, hedefe yaklaşırken yumuşak azalır (kare/ms)
      hiz += (Math.sign(y.d || 1) * Math.min(y.kalan / 130, .17) - hiz) * (1 - Math.exp(-dt / 55));
      const s = hiz * dt, ayni = s * y.d >= 0;
      if (y.atla && ayni && Math.abs(y.d) <= Math.max(Math.abs(s), .5)) { yerim = y.atla[1]; hiz = Math.abs(hiz) * Math.sign(yol().d); }
      else if (!y.atla && ayni && y.kalan <= Math.max(Math.abs(s), .05)) { yerim = hedefim; hiz = 0; }
      else { const [a, b] = PARCA[parca(yerim)]; yerim = Math.min(b, Math.max(a, yerim + s)); }
    }
    ciz();
    calisiyor = gorunur && yerim !== hedefim;
    if (calisiyor) requestAnimationFrame(adim);
  }
  function bak(k) {
    hedefim = Math.round(k);
    if (!calisiyor && gorunur && hedefim !== yerim) { calisiyor = true; son = 0; requestAnimationFrame(adim); }
  }
  const ara = (x, a, b, p, q) => p + (q - p) * kis((x - a) / (b - a));
  function yone(x, y) {
    const r = tuval.getBoundingClientRect(), bx = r.left + r.width / 2, by = r.top + r.height * .47, dx = x - bx, dy = by - y, yari = r.width * .3;
    if (Math.hypot(dx, dy) < yari) return bak(0);
    const aci = Math.atan2(dy, Math.abs(dx)) * 180 / Math.PI;          // 90 = tam yukarı
    if (aci < 20) {
      const pay = kis((Math.abs(dx) - yari * .5) / Math.max(yari, (dx < 0 ? bx : innerWidth - bx) * .6 - yari * .5));
      return bak(dx < 0 ? SOL * pay : SAGON + (SAG - SAGON) * pay);
    }
    if (dx < 0) bak(aci < 60 ? ara(aci, 20, 60, SOL, SOLUST) : ara(aci, 60, 90, SOLUST, UST));
    else bak(aci < 45 ? ara(aci, 20, 45, SAG, SAGUST) : aci < 70 ? ara(aci, 45, 70, SAGUST, 130) : ara(aci, 70, 90, 130, USTSAG));
  }
  // tek tuval var; kapak ile alt bölümden hangisi görünüyorsa oradaki sabit resmin yerine geçer
  const yerler = [eski, document.querySelector(".son .bakan")], bolumler = [kapak, document.querySelector(".son")], acik = [true, false];
  let surada = -1;
  function tasi(n) {
    if (n === surada) return;
    if (surada >= 0) tuval.replaceWith(yerler[surada]);
    yerler[n].replaceWith(tuval); surada = n; tuval.style.transform = ""; avatar = n ? eski : tuval;
    boy(); kare();
  }
  function basla() {
    tuval.className = "bakan"; tuval.setAttribute("role", "img"); tuval.setAttribute("aria-label", "Kerem'in çizgi film karakteri, imlece bakıyor");
    tasi(0); new ResizeObserver(boy).observe(tuval);
    const gozcu = new IntersectionObserver(l => {
      l.forEach(e => { acik[+(e.target === bolumler[1])] = e.isIntersecting; });
      gorunur = acik[0] || acik[1]; if (!gorunur) return;
      tasi(acik[0] ? 0 : 1); bak(hedefim);
    });
    bolumler.forEach(b => gozcu.observe(b));
    const izle = e => { dokundu = Date.now(); yone(e.clientX, e.clientY); };
    addEventListener("pointermove", izle, { passive: true }); addEventListener("pointerdown", izle, { passive: true });
    document.documentElement.addEventListener("pointerleave", () => bak(0));
    // imleç yoksa (telefon) ara sıra kendi kendine etrafa bakar
    if (!sakin && matchMedia("(hover: none)").matches) { const sira = [SOL, 0, SOLUST, UST, 0, SAG, SAGUST, 0]; let i = 0; setInterval(() => { if (gorunur && Date.now() - dokundu > 2500) bak(sira[i++ % sira.length]); }, 1800); }
  }
  let yuklu = 0;
  [1, 2].forEach(async no => {
    try {
      // çözme arka planda yapılsın, sayfa donmasın
      const im = await createImageBitmap(await (await fetch(`assets/kerem-${kucuk ? "kucuk" : "buyuk"}-${no}.webp?v=3`)).blob(), { premultiplyAlpha: "premultiply" });
      gl.activeTexture(gl.TEXTURE0 + no - 1); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im);
      for (const [a, b] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, a, b);
      gl.uniform2f(upx, 10 / im.width, 8 / im.height); im.close();
      if (!gl.getError() && ++yuklu === 2) basla();
    } catch {}                                                     // olmazsa ilk kare yerinde kalır
  });
  tuval.addEventListener("webglcontextlost", () => { if (surada >= 0) tuval.replaceWith(yerler[surada]); avatar = eski; gorunur = false; kare(); });
})();
