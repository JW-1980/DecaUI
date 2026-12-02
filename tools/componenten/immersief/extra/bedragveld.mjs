// Bedragveld: acht varianten op de standaard invoergroep (.field + .group + .addon + .input).
// Eén buitenrand om de groep en één scheidingslijn (de rand van .addon); het verloop zit in de
// buitenrand van de groep en vloeit in bij focus via @property-kleuren.
import { variant } from "../runtime.mjs";

export const css = `
@property --im-x-bedragveld-a { syntax: "<color>"; inherits: false; initial-value: #757684; }
@property --im-x-bedragveld-b { syntax: "<color>"; inherits: false; initial-value: #757684; }
.im-x-bedragveld-veld { width: 100%; max-width: 300px; min-width: 0; }
.im-x-bedragveld-veld .hint, .im-x-bedragveld-veld .error { overflow-wrap: anywhere; }
.im-x-bedragveld-g { border: 1px solid transparent; background: linear-gradient(var(--surface-low), var(--surface-low)) padding-box, linear-gradient(90deg, var(--im-x-bedragveld-a), var(--im-x-bedragveld-b)) border-box; transition: --im-x-bedragveld-a .45s cubic-bezier(.2,.8,.2,1), --im-x-bedragveld-b .45s cubic-bezier(.2,.8,.2,1), box-shadow .45s cubic-bezier(.2,.8,.2,1); }
.im-x-bedragveld-g:focus-within { --im-x-bedragveld-a: #00288e; --im-x-bedragveld-b: #7c3aed; box-shadow: 0 0 0 3px rgba(0, 81, 213, .16); }
.im-x-bedragveld-g .input:focus-visible { outline: 0; }
.im-x-bedragveld-g .input { min-width: 0; text-align: right; font-variant-numeric: tabular-nums; }
.im-x-bedragveld-g .addon { flex: none; }
.im-x-bedragveld-hint { display: flex; flex-wrap: wrap; gap: 4px 10px; margin: 0; font-size: .78rem; color: var(--on-surface-variant); min-height: 1.2em; }
.im-x-bedragveld-hint b { white-space: nowrap; font-variant-numeric: tabular-nums; color: var(--on-surface); font-weight: 600; }
.im-x-bedragveld-in { animation: im-x-bedragveld-in .4s cubic-bezier(.2,.8,.2,1); }
@keyframes im-x-bedragveld-in { from { opacity: 0; transform: translateY(-4px); } }
/* 1. Duizendtallen: nieuw gezette punt licht kort op via een veeg over het veld */
.im-x-bedragveld-veeg { position: relative; }
.im-x-bedragveld-veeg::after { content: ""; position: absolute; inset: 0; pointer-events: none; background: linear-gradient(100deg, transparent 35%, rgba(49, 107, 243, .16) 50%, transparent 65%); opacity: 0; transform: translateX(-60%); }
.im-x-bedragveld-veeg.im-x-bedragveld-flits::after { animation: im-x-bedragveld-veeg .6s cubic-bezier(.2,.8,.2,1); }
@keyframes im-x-bedragveld-veeg { 0% { opacity: 1; transform: translateX(-60%); } 100% { opacity: 0; transform: translateX(60%); } }
/* 2. Rekensom */
.im-x-bedragveld-som { font-family: var(--mono); }
/* 3. Btw-uitsplitsing */
.im-x-bedragveld-split { display: flex; height: 6px; border-radius: 3px; overflow: hidden; background: var(--surface-container); }
.im-x-bedragveld-split i { display: block; height: 100%; transform-origin: left; transition: transform .45s cubic-bezier(.2,.8,.2,1); }
.im-x-bedragveld-split .im-x-bedragveld-netto { flex: 1 1 auto; background: linear-gradient(90deg, #316bf3, #7d9cf2); }
.im-x-bedragveld-split .im-x-bedragveld-btw { flex: 0 0 17.36%; background: linear-gradient(90deg, #a9bdf5, #c9b8f0); }
/* 4. Valuta */
.im-x-bedragveld-valuta { appearance: none; border: 0; border-right: 1px solid var(--outline); border-radius: 0; background: var(--surface-container); color: var(--on-surface-variant); font: inherit; font-weight: 600; padding: 0 26px 0 12px; min-height: 44px; cursor: pointer; background-image: linear-gradient(45deg, transparent 50%, var(--primary) 50%), linear-gradient(135deg, var(--primary) 50%, transparent 50%); background-position: right 13px center, right 9px center; background-size: 4px 4px; background-repeat: no-repeat; }
.im-x-bedragveld-valuta:focus-visible { outline: 2px solid var(--secondary); outline-offset: -2px; }
.im-x-bedragveld-draai { animation: im-x-bedragveld-draai .45s cubic-bezier(.2,.8,.2,1); }
@keyframes im-x-bedragveld-draai { from { opacity: 0; transform: rotateX(80deg); } }
/* 5. Debet / credit */
.im-x-bedragveld-dc { display: flex; flex: none; border-left: 1px solid var(--outline); background: var(--surface-container); }
.im-x-bedragveld-dc button { min-width: 44px; min-height: 44px; padding: 0 10px; border: 0; background: transparent; color: var(--on-surface-variant); font: inherit; font-size: .78rem; font-weight: 600; cursor: pointer; position: relative; }
.im-x-bedragveld-dc button[aria-pressed="true"] { color: var(--primary); }
.im-x-bedragveld-dc button[aria-pressed="true"]::after { content: ""; position: absolute; left: 8px; right: 8px; bottom: 6px; height: 2px; border-radius: 1px; background: linear-gradient(90deg, #00288e, #7c3aed); animation: im-x-bedragveld-streep .35s cubic-bezier(.2,.8,.2,1); }
@keyframes im-x-bedragveld-streep { from { transform: scaleX(0); } }
.im-x-bedragveld-dc button:focus-visible { outline: 2px solid var(--secondary); outline-offset: -2px; }
.im-x-bedragveld-veld { container-type: inline-size; }
.im-x-bedragveld-a5 { position: relative; }
.im-x-bedragveld-a5 .im-x-bedragveld-teken { position: absolute; left: 3px; top: 50%; margin-top: -.6em; line-height: 1.2; font-size: .85em; }
/* Smal: de schakelaar Debet/Credit komt onder het veld, zodat het bedrag volledig zichtbaar blijft. */
.im-x-bedragveld-g5 .input { flex: 1 1 7em; min-width: 7em; }
@container (max-width: 260px) {
  .im-x-bedragveld-g5 { flex-wrap: wrap; }
  .im-x-bedragveld-g5 .im-x-bedragveld-dc { flex: 1 0 100%; border-left: 0; border-top: 1px solid var(--outline); }
  .im-x-bedragveld-g5 .im-x-bedragveld-dc button { flex: 1; }
}
.im-x-bedragveld-teken { display: inline-block; width: .9em; color: var(--kritiek-tekst); font-weight: 700; opacity: 0; transform: translateX(6px); transition: opacity .35s, transform .35s cubic-bezier(.2,.8,.2,1); }
.im-x-bedragveld-credit .im-x-bedragveld-teken { opacity: 1; transform: none; }
.im-x-bedragveld-credit .input { color: var(--kritiek-tekst); }
/* 7. Snelle bedragen */
.im-x-bedragveld-chips { display: flex; flex-wrap: wrap; gap: 6px; }
.im-x-bedragveld-chip { min-height: 44px; padding: 4px 12px; white-space: nowrap; border: 1px solid var(--outline-variant); border-radius: 999px; background: var(--surface-lowest); color: var(--primary); font: inherit; font-size: .78rem; font-weight: 600; cursor: pointer; position: relative; transition: border-color .3s; }
.im-x-bedragveld-chip::before { content: ""; position: absolute; left: 12px; right: 12px; bottom: 6px; height: 2px; border-radius: 1px; background: linear-gradient(90deg, #00288e, #7c3aed); transform: scaleX(0); transition: transform .4s cubic-bezier(.2,.8,.2,1); }
.im-x-bedragveld-chip[aria-pressed="true"] { border-color: var(--secondary); }
.im-x-bedragveld-chip[aria-pressed="true"]::before { transform: scaleX(1); }
.im-x-bedragveld-chip:focus-visible { outline: 2px solid var(--secondary); outline-offset: 2px; }
/* 8. Grensmeter */
.im-x-bedragveld-meter { height: 4px; border-radius: 2px; background: var(--surface-container); overflow: hidden; }
.im-x-bedragveld-meter i { display: block; height: 100%; background: linear-gradient(90deg, #00288e, #316bf3, #7c3aed); transform-origin: left; transition: transform .5s cubic-bezier(.2,.8,.2,1); }
.im-x-bedragveld-over .im-x-bedragveld-meter i { background: linear-gradient(90deg, #d39b5a, var(--aandacht-tekst)); }
.im-x-bedragveld-over .im-x-bedragveld-g { --im-x-bedragveld-a: #b45309; --im-x-bedragveld-b: #d39b5a; }
.im-x-bedragveld-plak { align-self: flex-start; min-height: 44px; }
@media (prefers-reduced-motion: reduce) { .im-x-bedragveld-g { transition: none; } }
`;

export const js = `
(() => {
  // Exacte decimale rekenhulp op centen (BigInt), HALF_UP; alleen voor weergave in de catalogus.
  const naarCent = (t) => {
    const s = String(t).replace(/\\s|€/g, "").replace(/\\./g, "").replace(",", ".");
    if (!/^-?\\d*(\\.\\d{0,2})?$/.test(s) || s === "" || s === "-") return null;
    const [h, d = ""] = s.replace("-", "").split(".");
    const c = BigInt(h || "0") * 100n + BigInt((d + "00").slice(0, 2));
    return s.startsWith("-") ? -c : c;
  };
  const opmaak = (c) => {
    const neg = c < 0n; if (neg) c = -c;
    const h = (c / 100n).toString().replace(/\\B(?=(\\d{3})+(?!\\d))/g, ".");
    return (neg ? "−" : "") + h + "," + (c % 100n).toString().padStart(2, "0");
  };
  const deel = (a, b) => { const q = a / b, r = a % b; return r * 2n >= b ? q + 1n : q; }; // HALF_UP voor a, b >= 0
  const eur = (c) => "€\\u00a0" + opmaak(c);
  const flits = (el, k) => { el.classList.remove(k); void el.offsetWidth; el.classList.add(k); };

  // 1. Duizendtallen tijdens typen.
  document.addEventListener("input", (e) => {
    const inp = e.target.closest && e.target.closest("[data-im-x-bedragveld-dzd]");
    if (!inp) return;
    const oud = inp.value, rechts = oud.length - inp.selectionEnd;
    let [h, d] = oud.replace(/[^\\d,]/g, "").split(",");
    h = (h || "").replace(/^0+(?=\\d)/, "");
    const nieuw = h.replace(/\\B(?=(\\d{3})+(?!\\d))/g, ".") + (d !== undefined ? "," + d.slice(0, 2) : "");
    const hint = inp.closest(".field").querySelector(".hint"), te = d !== undefined && d.length > 2;
    hint.textContent = te ? "Een bedrag heeft hoogstens twee decimalen: de derde decimaal is niet overgenomen en er is niet afgerond." : "Punten verschijnen terwijl u typt; de komma is het decimaalteken.";
    hint.classList.toggle("error", te);
    if (nieuw !== oud) {
      const punten = (oud.match(/\\./g) || []).length !== (nieuw.match(/\\./g) || []).length;
      inp.value = nieuw;
      const p = Math.max(0, nieuw.length - rechts); inp.setSelectionRange(p, p);
      if (punten) flits(inp.closest(".im-x-bedragveld-veeg"), "im-x-bedragveld-flits");
    }
  });

  // 2. Rekensom: + − × / met NL-decimalen, uitgerekend bij Enter of verlaten.
  // Zelfde regels als packages/ui/src/rekenmachine.ts: exacte breuken van BigInt, pas aan het eind HALF_UP op centen.
  // Een komma is het decimaalteken (punten ervoor zijn duizendtallen); zonder komma is een punt met precies
  // drie cijfers erachter een duizendtal, anders een decimaalteken.
  const ggd = (a, b) => { a = a < 0n ? -a : a; b = b < 0n ? -b : b; while (b) { [a, b] = [b, a % b]; } return a || 1n; };
  const breuk = (n, d) => { if (d === 0n) throw 0; if (d < 0n) { n = -n; d = -d; } const g = ggd(n, d); return [n / g, d / g]; };
  const leesGetal = (s) => {
    let geheel, fractie = "";
    if (s.includes(",")) { [geheel, fractie] = s.split(","); if (!/^\\d{1,3}(\\.\\d{3})*$|^\\d+$/.test(geheel)) throw 0; }
    else if (/^\\d{1,3}(\\.\\d{3})+$/.test(s)) geheel = s;
    else if (s.includes(".")) { const p = s.lastIndexOf("."); geheel = s.slice(0, p); fractie = s.slice(p + 1); }
    else geheel = s;
    geheel = geheel.replace(/\\./g, "");
    if (!/^\\d*$/.test(fractie) || (geheel + fractie).length > 30 || (geheel === "" && fractie === "")) throw 0;
    return breuk(BigInt((geheel || "0") + fractie), 10n ** BigInt(fractie.length));
  };
  const reken = (t) => {
    const schoon = t.replace(/x|×/gi, "*").replace(/−/g, "-").replace(/\\s/g, "");
    const tokens = schoon.match(/\\d[\\d.]*(?:,\\d+)?|[-+*/()]/g);
    if (schoon.length > 200 || !tokens || tokens.join("") !== schoon) return null;
    let i = 0;
    const factor = () => { const k = tokens[i++]; if (k === "(") { const v = som(); if (tokens[i++] !== ")") throw 0; return v; } if (k === "-") { const v = factor(); return [-v[0], v[1]]; } if (!/\\d/.test(k ?? "")) throw 0; return leesGetal(k); };
    const term = () => { let v = factor(); while (tokens[i] === "*" || tokens[i] === "/") { const op = tokens[i++], w = factor(); v = op === "*" ? breuk(v[0] * w[0], v[1] * w[1]) : breuk(v[0] * w[1], v[1] * w[0]); } return v; };
    const som = () => { let v = term(); while (tokens[i] === "+" || tokens[i] === "-") { const op = tokens[i++], w = term(), z = op === "+" ? 1n : -1n; v = breuk(v[0] * w[1] + z * w[0] * v[1], v[1] * w[1]); } return v; };
    try {
      const v = som(); if (i !== tokens.length) return null;
      const neg = v[0] < 0n, a = neg ? -v[0] : v[0], c = (2n * a * 100n + v[1]) / (2n * v[1]); // HALF_UP, één keer, aan het eind
      return neg ? -c : c;
    } catch { return null; }
  };
  const verwerkSom = (inp) => {
    const hint = inp.closest(".field").querySelector(".im-x-bedragveld-hint");
    if (!/[-+*/x×()−]/i.test(inp.value.replace(/^-/, ""))) return;
    const c = reken(inp.value);
    if (c === null) { hint.innerHTML = "Deze som kan niet worden uitgerekend. Gebruik + − × of /."; flits(hint, "im-x-bedragveld-in"); return; }
    const som = inp.value; inp.value = opmaak(c);
    hint.innerHTML = "<span class='im-x-bedragveld-som'></span>"; hint.firstChild.textContent = som + " = " + opmaak(c);
    flits(hint, "im-x-bedragveld-in");
  };
  document.addEventListener("keydown", (e) => { const inp = e.target.closest && e.target.closest("[data-im-x-bedragveld-som]"); if (inp && e.key === "Enter") { e.preventDefault(); verwerkSom(inp); } });
  document.addEventListener("focusout", (e) => { const inp = e.target.closest && e.target.closest("[data-im-x-bedragveld-som]"); if (inp) verwerkSom(inp); });

  // 3. Btw-uitsplitsing bij een bedrag inclusief 21% btw.
  const splits = (inp) => {
    const veld = inp.closest(".field"), c = naarCent(inp.value), hint = veld.querySelector(".im-x-bedragveld-hint");
    if (c === null || c < 0n) { hint.textContent = "Vul een bedrag in, bijvoorbeeld 1.234,56."; return; }
    const btw = deel(c * 21n, 121n), netto = c - btw;
    hint.innerHTML = "<span>Netto <b></b></span><span>Btw\\u00a021% <b></b></span>";
    const b = hint.querySelectorAll("b"); b[0].textContent = eur(netto); b[1].textContent = eur(btw);
    const n = veld.querySelector(".im-x-bedragveld-netto"); n.style.transform = c === 0n ? "scaleX(0)" : "scaleX(1)";
  };
  document.addEventListener("input", (e) => { const inp = e.target.closest && e.target.closest("[data-im-x-bedragveld-btw]"); if (inp) splits(inp); });

  // 4. Valuta: het teken draait mee bij een andere keuze.
  document.addEventListener("change", (e) => {
    const sel = e.target.closest && e.target.closest(".im-x-bedragveld-valuta");
    if (!sel) return;
    const veld = sel.closest(".field"), hint = veld.querySelector(".im-x-bedragveld-hint"), inp = veld.querySelector("input");
    inp.setAttribute("aria-label", "Bedrag in " + sel.value);
    hint.textContent = sel.value === "EUR" ? "Bedrag in euro." : "Bedrag in " + sel.value + ". De app vraagt bij het boeken de koers van de boekdatum.";
    flits(sel, "im-x-bedragveld-draai"); flits(hint, "im-x-bedragveld-in");
  });

  // 5. Debet of credit.
  document.addEventListener("click", (e) => {
    const k = e.target.closest && e.target.closest(".im-x-bedragveld-dc button");
    if (!k) return;
    const groep = k.closest(".group"), credit = k.dataset.kant === "credit";
    k.parentElement.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(b === k)));
    groep.classList.toggle("im-x-bedragveld-credit", credit);
    const hint = groep.closest(".field").querySelector(".im-x-bedragveld-hint");
    hint.textContent = credit ? "Creditbedrag: wordt als −\\u00a0€ geboekt." : "Debetbedrag.";
    flits(hint, "im-x-bedragveld-in");
  });

  // 6. Plakken: een geplakt bedrag in een andere notatie wordt Nederlandse notatie, behalve bij twijfel.
  const normaliseer = (ruw) => {
    let s = ruw.replace(/EUR|€|\\s/gi, "");
    const neg = /^[-−]/.test(s); s = s.replace(/^[-−]/, "");
    const p = s.lastIndexOf("."), k = s.lastIndexOf(",");
    let h, d = "";
    if (p >= 0 && k >= 0) { const dec = p > k ? "." : ","; const dl = s.split(dec); if (dl.length !== 2 || !/^(\\d+|\\d{1,3}([.,]\\d{3})+)$/.test(dl[0])) return null; h = dl[0].replace(/[.,]/g, ""); d = dl[1]; }
    else if (p >= 0 || k >= 0) { const t = p >= 0 ? "." : ","; const delen = s.split(t), laatste = delen[delen.length - 1];
      // Eén scheidingsteken met precies drie cijfers erachter (1.234 of 1,234): duizendtal of drie decimalen? Een bedrag
      // heeft hoogstens twee decimalen, dus nooit stil gokken: eerst vragen.
      if (delen.length === 2 && laatste.length === 3 && /^\\d+$/.test(delen[0])) return { twijfel: true, als: opmaak(BigInt(delen.join("")) * 100n) };
      if (delen.length > 2) { if (!/^\\d{1,3}$/.test(delen[0]) || !delen.slice(1).every((g) => /^\\d{3}$/.test(g))) return null; h = delen.join(""); } else { h = delen[0]; d = laatste; } }
    else h = s;
    if (!/^\\d+$/.test(h) || !/^\\d{0,2}$/.test(d)) return null;
    return { waarde: (neg ? "-" : "") + h + "," + (d + "00").slice(0, 2) };
  };
  const plak = (inp, ruw) => {
    const hint = inp.closest(".field").querySelector(".im-x-bedragveld-hint"), u = normaliseer(ruw);
    if (u && u.waarde) { const c = naarCent(u.waarde); inp.value = opmaak(c); hint.textContent = "Geplakt als " + (c < 0n ? "−\\u00a0" + eur(-c) : eur(c)) + " (was:\\u00a0" + ruw + ")."; flits(inp.closest(".im-x-bedragveld-veeg"), "im-x-bedragveld-flits"); }
    else { inp.value = ruw; hint.textContent = u && u.twijfel ? "Bedoelt u " + u.als + "? Een bedrag heeft hoogstens twee decimalen, dus " + ruw + " kan geen bedrag met drie decimalen zijn. Typ het bedrag met een komma voor de decimalen." : "‘" + ruw + "’ is geen bedrag."; }
    flits(hint, "im-x-bedragveld-in");
  };
  document.addEventListener("paste", (e) => { const inp = e.target.closest && e.target.closest("[data-im-x-bedragveld-plak]"); if (!inp) return; e.preventDefault(); plak(inp, (e.clipboardData || window.clipboardData).getData("text").trim()); });
  const voorbeelden = ["EUR 1,234.56", "€ 1.234,56", "-845.10", "1.234", "1,234"]; let vb = 0;
  document.addEventListener("click", (e) => { const k = e.target.closest && e.target.closest("[data-im-x-bedragveld-plakvb]"); if (!k) return; plak(k.closest(".field").querySelector("input"), voorbeelden[vb++ % voorbeelden.length]); });

  // 7. Snelle bedragen: een tik vult het veld.
  document.addEventListener("click", (e) => {
    const k = e.target.closest && e.target.closest(".im-x-bedragveld-chip");
    if (!k) return;
    const veld = k.closest(".field");
    veld.querySelectorAll(".im-x-bedragveld-chip").forEach((c) => c.setAttribute("aria-pressed", String(c === k)));
    const inp = veld.querySelector("input"); inp.value = k.dataset.waarde;
    flits(inp.closest(".im-x-bedragveld-veeg"), "im-x-bedragveld-flits");
  });

  // 8. Grens: betaling niet hoger dan het openstaande bedrag.
  const grens = (inp) => {
    const veld = inp.closest(".field"), max = naarCent(inp.dataset.max), c = naarCent(inp.value);
    const hint = veld.querySelector(".im-x-bedragveld-hint"), meter = veld.querySelector(".im-x-bedragveld-meter i");
    if (c === null) { hint.textContent = "Vul een bedrag in, bijvoorbeeld 600,00."; return; }
    if (c < 0n) { veld.classList.remove("im-x-bedragveld-over"); inp.setAttribute("aria-invalid", "true"); meter.style.transform = "scaleX(0)"; hint.textContent = "Een betaling kan niet negatief zijn. Vul een bedrag van € 0,00 of meer in."; return; }
    const over = c > max; veld.classList.toggle("im-x-bedragveld-over", over);
    inp.setAttribute("aria-invalid", String(over));
    meter.style.transform = "scaleX(" + (max === 0n ? 1 : Math.min(1, Number(c * 1000n / max) / 1000)).toFixed(3) + ")";
    hint.textContent = over ? eur(c - max) + " meer dan openstaand. Een betaling is hoogstens " + eur(max) + "." : "Nog open na deze betaling: " + eur(max - c) + ".";
  };
  document.addEventListener("input", (e) => { const inp = e.target.closest && e.target.closest("[data-im-x-bedragveld-grens]"); if (inp) grens(inp); });

  // Opnieuw afspelen: zet de begintoestand terug.
  document.addEventListener("im-herspeel", (e) => {
    e.target.querySelectorAll("[data-im-x-bedragveld-btw]").forEach((i) => { i.value = "1.234,56"; splits(i); });
    e.target.querySelectorAll("[data-im-x-bedragveld-grens]").forEach((i) => { i.value = "600,00"; grens(i); });
    e.target.querySelectorAll(".im-x-bedragveld-veeg").forEach((v) => flits(v, "im-x-bedragveld-flits"));
  });
  document.querySelectorAll("[data-im-x-bedragveld-btw]").forEach(splits);
  document.querySelectorAll("[data-im-x-bedragveld-grens]").forEach(grens);
})();
`;

const groep = (id, binnen, extra = "") =>
  `<div class="group im-x-bedragveld-g im-x-bedragveld-veeg${id === 5 ? " im-x-bedragveld-g5" : ""}"${extra}>${binnen}</div>`;
const eur = `<span class="addon" aria-hidden="true">€</span>`;

export const varianten = [
  variant(
    "Duizendtallen tijdens typen",
    `<div class="field im-x-bedragveld-veld"><label class="label" for="im-x-bedragveld-1">Bedrag</label>${groep(1, `${eur}<input class="input" id="im-x-bedragveld-1" inputmode="decimal" autocomplete="off" value="1.234.567,80" data-im-x-bedragveld-dzd>`)}<p class="hint" aria-live="polite">Punten verschijnen terwijl u typt; de komma is het decimaalteken.</p></div>`,
    "De punten voor duizendtallen worden tijdens het typen gezet en een zachte veeg toont dat het veld meeschuift. De groep heeft één rand met een verloop bij focus.",
  ),
  variant(
    "Rekensom in het veld",
    `<div class="field im-x-bedragveld-veld"><label class="label" for="im-x-bedragveld-2">Bedrag</label>${groep(2, `${eur}<input class="input" id="im-x-bedragveld-2" inputmode="decimal" autocomplete="off" value="120 + 35,50 × 2" data-im-x-bedragveld-som>`)}<p class="im-x-bedragveld-hint" aria-live="polite">Typ een som en druk op Enter.</p></div>`,
    "Een som zoals 120 + 35,50 × 2 wordt bij Enter of verlaten exact uitgerekend (op centen, HALF_UP); de som blijft eronder zichtbaar. De rekenkern controleert het bedrag bij het boeken.",
  ),
  variant(
    "Btw-uitsplitsing",
    `<div class="field im-x-bedragveld-veld"><label class="label" for="im-x-bedragveld-3">Bedrag inclusief btw</label>${groep(3, `${eur}<input class="input" id="im-x-bedragveld-3" inputmode="decimal" autocomplete="off" value="1.234,56" data-im-x-bedragveld-btw>`)}<div class="im-x-bedragveld-split" aria-hidden="true"><i class="im-x-bedragveld-netto"></i><i class="im-x-bedragveld-btw"></i></div><p class="im-x-bedragveld-hint" aria-live="polite"></p></div>`,
    "Onder het veld staan netto en btw (21%) met een tweekleurige balk in de blauwe familie. Alleen weergave; de rekenkern bepaalt de definitieve bedragen.",
  ),
  variant(
    "Valuta kiezen",
    `<div class="field im-x-bedragveld-veld"><label class="label" for="im-x-bedragveld-4">Bedrag</label>${groep(4, `<select class="im-x-bedragveld-valuta" aria-label="Valuta"><option value="EUR">€</option><option value="USD">USD</option><option value="GBP">GBP</option><option value="CHF">CHF</option></select><input class="input" id="im-x-bedragveld-4" inputmode="decimal" aria-label="Bedrag in EUR" value="1.234,56">`)}<p class="im-x-bedragveld-hint" aria-live="polite">Bedrag in euro.</p></div>`,
    "Het voorvoegsel is een keuzelijst in dezelfde groep (één scheidingslijn); het teken kantelt zacht bij wisselen. De koers wordt niet verzonnen: die vraagt de app bij het boeken.",
  ),
  variant(
    "Debet of credit",
    `<div class="field im-x-bedragveld-veld"><label class="label" for="im-x-bedragveld-5">Bedrag</label>${groep(5, `<span class="addon im-x-bedragveld-a5" aria-hidden="true"><span class="im-x-bedragveld-teken">−</span>€</span><input class="input" id="im-x-bedragveld-5" inputmode="decimal" value="845,10"><span class="im-x-bedragveld-dc" role="group" aria-label="Soort bedrag"><button type="button" data-kant="debet" aria-pressed="true">Debet</button><button type="button" data-kant="credit" aria-pressed="false">Credit</button></span>`)}<p class="im-x-bedragveld-hint" aria-live="polite">Debetbedrag.</p></div>`,
    "Een tweestandenschakelaar rechts in de groep (op een smalle kaart eronder); bij credit schuift het minteken in en kleurt het bedrag. De betekenis staat ook in tekst onder het veld.",
  ),
  variant(
    "Plakken van een bedrag",
    `<div class="field im-x-bedragveld-veld"><label class="label" for="im-x-bedragveld-6">Bedrag</label>${groep(6, `${eur}<input class="input" id="im-x-bedragveld-6" inputmode="decimal" autocomplete="off" placeholder="0,00" data-im-x-bedragveld-plak>`)}<p class="im-x-bedragveld-hint" aria-live="polite">Plak bijvoorbeeld EUR 1,234.56.</p><button type="button" class="btn btn-text im-x-bedragveld-plak" data-im-x-bedragveld-plakvb>Voorbeeld plakken</button></div>`,
    "Een geplakt bedrag in Engelse of andere notatie wordt Nederlandse notatie. Bij twijfel (1.234 of 1,234: duizendtal of drie decimalen?) blijft de tekst staan met een vraag; er wordt nooit gegokt.",
  ),
  variant(
    "Snelle bedragen",
    `<div class="field im-x-bedragveld-veld"><label class="label" for="im-x-bedragveld-7">Betaling</label>${groep(7, `${eur}<input class="input" id="im-x-bedragveld-7" inputmode="decimal" placeholder="0,00">`)}<div class="im-x-bedragveld-chips" role="group" aria-label="Snel invullen"><button type="button" class="im-x-bedragveld-chip" aria-pressed="false" data-waarde="1.210,00">Volledig € 1.210,00</button><button type="button" class="im-x-bedragveld-chip" aria-pressed="false" data-waarde="845,10">Restant € 845,10</button></div></div>`,
    "Knoppen onder het veld vullen een bekend bedrag in; de gekozen knop krijgt een verlooplijn. Handig bij het registreren van een betaling.",
  ),
  variant(
    "Grens met meter",
    `<div class="field im-x-bedragveld-veld"><label class="label" for="im-x-bedragveld-8">Betaling (openstaand € 1.210,00)</label>${groep(8, `${eur}<input class="input" id="im-x-bedragveld-8" inputmode="decimal" value="600,00" data-max="1.210,00" data-im-x-bedragveld-grens aria-describedby="im-x-bedragveld-8h">`)}<div class="im-x-bedragveld-meter" aria-hidden="true"><i></i></div><p class="im-x-bedragveld-hint" id="im-x-bedragveld-8h" aria-live="polite"></p></div>`,
    "Een dunne verloopmeter toont welk deel van het openstaande bedrag wordt betaald. Boven het maximum worden rand en meter amber en zegt de tekst hoeveel te veel.",
  ),
];
