/* PlainParse'ın Türkçe tarafının küçük bir tarayıcı kopyası: gün, tarih, saat, tekrar, alarm. */
const GUN = ["pazar", "pazartesi", "salı", "çarşamba", "perşembe", "cuma", "cumartesi"], AY = ["ocak", "şubat", "mart", "nisan", "mayıs", "haziran", "temmuz", "ağustos", "eylül", "ekim", "kasım", "aralık"];
function cumleCoz(ham, simdi = new Date()) {
  let s = " " + ham.trim() + " "; const o = { gun: null, dk: null, tekrar: null, alarm: false };
  const G = "pazartesi|salı|çarşamba|perşembe|cumartesi|cuma|pazar";
  const al = (kal, fn) => { const m = s.toLocaleLowerCase("tr").match(new RegExp(`(?<![\\p{L}\\d])(?:${kal})(?![\\p{L}\\d])`, "u")); if (!m) return false; if (fn(m) === false) return false; s = s.slice(0, m.index) + " " + s.slice(m.index + m[0].length); return true; };
  const gun = n => { const d = new Date(simdi); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() + n); return d; };
  let dilim = null;
  al("hafta içi(?: her gün)?", () => { o.tekrar = "hafta içi her gün"; }) || al("(?:her )?hafta sonu", () => { o.tekrar = "her hafta sonu"; }) ||
  al(`her ((?:${G})(?:(?:,| ve) (?:${G}))*)`, m => { o.tekrar = "her " + m[1]; }) || al("her gün", () => { o.tekrar = "her gün"; }) ||
  al("her (sabah|akşam|gece)", m => { o.tekrar = "her gün"; dilim = m[1]; }) || al("her ay", () => { o.tekrar = "her ay"; });
  al("bu (akşam|gece|sabah)", m => { o.gun = gun(0); dilim = m[1]; }) || al("öbür gün", () => { o.gun = gun(2); }) || al("yarın", () => { o.gun = gun(1); }) || al("bugün", () => { o.gun = gun(0); }) ||
  al(`(\\d{1,2}) (${AY.join("|")})`, m => { if (+m[1] < 1 || +m[1] > 31) return false; const d = new Date(simdi.getFullYear(), AY.indexOf(m[2]), +m[1]); if (d < gun(0)) d.setFullYear(d.getFullYear() + 1); o.gun = d; }) ||
  (!o.tekrar && al(`(${G})(?: günü)?`, m => { o.gun = gun((GUN.indexOf(m[1]) - simdi.getDay() + 7) % 7 || 7); }));
  if (!dilim) al("(?:sabah|akşam)(?! yeme)(?! kahvalt)", m => { dilim = m[0]; });
  const saat = (h, d) => { if (h > 23 || d > 59) return false; if (/akşam|gece/.test(dilim || "") && h > 4 && h < 12) h += 12; o.dk = h * 60 + d; };
  al("(?:saat )?(\\d{1,2})[:.](\\d{2})(?:['’]?[dt][ea])?", m => saat(+m[1], +m[2])) ||
  al("saat (\\d{1,2})(?:['’]?[dt][ea])?", m => saat(+m[1] >= 1 && +m[1] <= 6 && dilim !== "sabah" ? +m[1] + 12 : +m[1], 0)) || al("(\\d{1,2})['’]?[dt][ea]", m => saat(+m[1], 0)) || (dilim && al("(\\d{1,2})", m => saat(+m[1], 0)));
  if (o.dk === null && dilim) o.dk = { sabah: 9 * 60, akşam: 19 * 60, gece: null }[dilim];
  if (o.dk !== null) { al("alarmlı|alarm", () => { o.alarm = true; }); if (!o.gun && !o.tekrar) o.gun = gun(0); }
  s = s.replace(/\s+/g, " ").trim(); o.ad = s ? s[0].toLocaleUpperCase("tr") + s.slice(1) : "";
  return o;
}
