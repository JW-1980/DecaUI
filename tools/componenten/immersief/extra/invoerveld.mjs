// Invoerveld: vijf aanvullende varianten op de standaard opbouw (.field, .label, .input, .hint).
import { variant } from "../runtime.mjs";

export const css = `
.im-x-invoerveld-v { width: 100%; max-width: 340px; min-width: 0; }
.im-x-invoerveld-v .hint, .im-x-invoerveld-v .error { overflow-wrap: anywhere; }
.im-x-invoerveld-v .input { min-width: 0; }
.im-x-invoerveld-in { animation: im-x-invoerveld-in .4s cubic-bezier(.2,.8,.2,1) both; }
@keyframes im-x-invoerveld-in { from { opacity: 0; transform: translateY(-4px); } }
.im-x-invoerveld-plek { position: relative; }
.im-x-invoerveld-plek .input { padding-right: 44px; text-overflow: clip; }
.im-x-invoerveld-plek input[type="search"]::-webkit-search-cancel-button { -webkit-appearance: none; display: none; }
.im-x-invoerveld-ikoon { position: absolute; top: 0; right: 0; width: 44px; height: 44px; display: grid; place-items: center; border: 0; border-radius: 6px; background: none; color: var(--primary); font: inherit; cursor: pointer; }
.im-x-invoerveld-ikoon:focus-visible { outline: 2px solid var(--secondary); outline-offset: -4px; }
/* 1. Tekenteller */
.im-x-invoerveld-teller { display: flex; justify-content: space-between; gap: 8px; font-size: .78rem; color: var(--on-surface-variant); font-variant-numeric: tabular-nums; }
.im-x-invoerveld-balk { height: 3px; border-radius: 2px; background: var(--surface-container); overflow: hidden; }
.im-x-invoerveld-balk i { display: block; height: 100%; background: linear-gradient(90deg, #316bf3, #7c3aed); transform-origin: left; transform: scaleX(var(--im-x-invoerveld-v, 0)); transition: transform .35s cubic-bezier(.2,.8,.2,1); }
.im-x-invoerveld-bijna .im-x-invoerveld-balk i { background: linear-gradient(90deg, #d39b5a, var(--aandacht-tekst)); }
.im-x-invoerveld-bijna .im-x-invoerveld-teller { color: var(--aandacht-tekst); }
/* 2. Wisknop */
.im-x-invoerveld-wis { opacity: 0; visibility: hidden; transform: scale(.6); pointer-events: none; transition: opacity .3s, transform .35s cubic-bezier(.3,1.4,.5,1), visibility 0s .35s; color: var(--on-surface-variant); }
.im-x-invoerveld-gevuld .im-x-invoerveld-wis { opacity: 1; visibility: visible; transform: none; pointer-events: auto; transition-delay: 0s; }
/* 3. Tonen en verbergen */
.im-x-invoerveld-oog svg { transition: transform .35s cubic-bezier(.2,.8,.2,1); }
.im-x-invoerveld-oog line { stroke-dasharray: 22; stroke-dashoffset: 0; transition: stroke-dashoffset .35s cubic-bezier(.2,.8,.2,1); }
.im-x-invoerveld-oog[aria-pressed="true"] line { stroke-dashoffset: 22; }
.im-x-invoerveld-geheim { font-family: var(--mono); letter-spacing: .02em; }
/* 4. Kopiëren */
.im-x-invoerveld-kopie .input[readonly] { background: var(--surface-lowest); font-variant-numeric: tabular-nums; font-size: .76rem; letter-spacing: -.01em; }
.im-x-invoerveld-kopie .im-x-invoerveld-ikoon svg { transition: opacity .25s, transform .3s cubic-bezier(.3,1.4,.5,1); }
.im-x-invoerveld-kopie .im-x-invoerveld-vink { position: absolute; opacity: 0; transform: scale(.5); color: var(--succes-tekst); }
.im-x-invoerveld-kopie.im-aan .im-x-invoerveld-vink { opacity: 1; transform: none; }
.im-x-invoerveld-kopie.im-aan .im-x-invoerveld-blad { opacity: 0; transform: scale(.5); }
/* 5. Geldig-vinkje */
.im-x-invoerveld-goed { position: absolute; right: 12px; top: 50%; translate: 0 -50%; pointer-events: none; color: var(--succes-tekst); }
.im-x-invoerveld-goed circle { opacity: 0; transition: opacity .3s; }
.im-x-invoerveld-goed path { stroke-dasharray: 16; stroke-dashoffset: 16; transition: stroke-dashoffset .45s cubic-bezier(.2,.8,.2,1) .1s; }
.im-x-invoerveld-ok .im-x-invoerveld-goed circle { opacity: 1; }
.im-x-invoerveld-ok .im-x-invoerveld-goed path { stroke-dashoffset: 0; }
.im-x-invoerveld-ok .input { border-color: var(--succes-tekst); }
.im-x-invoerveld-v .input { transition: border-color .35s; }
@media (prefers-reduced-motion: reduce) { .im-x-invoerveld-balk i, .im-x-invoerveld-wis, .im-x-invoerveld-goed path, .im-x-invoerveld-goed circle, .im-x-invoerveld-oog svg, .im-x-invoerveld-oog line, .im-x-invoerveld-kopie .im-x-invoerveld-ikoon svg, .im-x-invoerveld-v .input { transition: none; } .im-x-invoerveld-in { animation: none; } }
`;

export const js = `
(() => {
  const flits = (el, k) => { el.classList.remove(k); void el.offsetWidth; el.classList.add(k); };
  const teller = (inp) => {
    const veld = inp.closest(".field"), max = Number(inp.maxLength), n = inp.value.length;
    veld.style.setProperty("--im-x-invoerveld-v", (n / max).toFixed(3));
    veld.classList.toggle("im-x-invoerveld-bijna", n >= max * .85);
    veld.querySelector(".im-x-invoerveld-n").textContent = n + " / " + max;
    veld.querySelector(".im-x-invoerveld-rest").textContent = n >= max ? "Maximum bereikt" : n >= max * .85 ? "Nog " + (max - n) + " tekens" : "";
  };
  const wis = (inp) => inp.closest(".im-x-invoerveld-plek").classList.toggle("im-x-invoerveld-gevuld", inp.value !== "");
  const mail = (inp) => {
    const ok = /^[^\\s@]+@[^\\s@]+\\.[a-z]{2,}$/i.test(inp.value.trim()), veld = inp.closest(".field");
    veld.classList.toggle("im-x-invoerveld-ok", ok);
    veld.querySelector(".hint").textContent = ok ? "Het adres heeft een geldige vorm." : "Bijvoorbeeld info@dekorf.example.";
  };
  document.addEventListener("input", (e) => {
    const t = e.target; if (!t.matches) return;
    if (t.matches("[data-im-x-invoerveld-teller]")) teller(t);
    if (t.matches("[data-im-x-invoerveld-wis]")) wis(t);
    if (t.matches("[data-im-x-invoerveld-mail]")) mail(t);
  });
  document.addEventListener("click", (e) => {
    const t = e.target.closest ? e.target : null; if (!t) return;
    const w = t.closest(".im-x-invoerveld-wis");
    if (w) { const inp = w.parentElement.querySelector("input"); inp.value = ""; wis(inp); inp.focus(); }
    const o = t.closest(".im-x-invoerveld-oog");
    if (o) { const inp = o.parentElement.querySelector("input"), tonen = o.getAttribute("aria-pressed") !== "true"; inp.type = tonen ? "text" : "password"; o.setAttribute("aria-pressed", String(tonen)); o.setAttribute("aria-label", tonen ? "Sleutel verbergen" : "Sleutel tonen"); }
    const k = t.closest("[data-im-x-invoerveld-kopie]");
    if (k) {
      const veld = k.closest(".im-x-invoerveld-kopie"), inp = veld.querySelector("input"), st = veld.closest(".field").querySelector(".hint");
      const klaar = (ok) => { veld.classList.toggle("im-aan", ok); st.textContent = ok ? "IBAN gekopieerd zonder spaties." : "Kopiëren lukte niet; selecteer de tekst en kopieer zelf."; flits(st, "im-x-invoerveld-in"); clearTimeout(veld._t); veld._t = setTimeout(() => veld.classList.remove("im-aan"), 2000); };
      try { navigator.clipboard.writeText(inp.value.replace(/\\s/g, "")).then(() => klaar(true), () => klaar(false)); } catch { klaar(false); }
    }
  });
  const start = (w) => { w.querySelectorAll("[data-im-x-invoerveld-teller]").forEach(teller); w.querySelectorAll("[data-im-x-invoerveld-wis]").forEach(wis); w.querySelectorAll("[data-im-x-invoerveld-mail]").forEach(mail); };
  start(document);
  document.addEventListener("im-herspeel", (e) => {
    e.target.querySelectorAll("[data-im-x-invoerveld-mail]").forEach((i) => { i.closest(".field").classList.remove("im-x-invoerveld-ok"); requestAnimationFrame(() => requestAnimationFrame(() => mail(i))); });
    e.target.querySelectorAll("[data-im-x-invoerveld-teller]").forEach((i) => { i.closest(".field").style.setProperty("--im-x-invoerveld-v", 0); requestAnimationFrame(() => requestAnimationFrame(() => teller(i))); });
  });
})();
`;

const blad = `<svg class="im-x-invoerveld-blad" width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><rect x="6" y="6" width="9" height="10" rx="2" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M3.5 11.5V4a1.5 1.5 0 0 1 1.5-1.5h6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>`;
const vink = `<svg class="im-x-invoerveld-vink" width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M4 9.5l3.2 3.2L14 5.8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const oog = `<svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path d="M1.5 10S4.5 4.5 10 4.5 18.5 10 18.5 10 15.5 15.5 10 15.5 1.5 10 1.5 10z" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="10" cy="10" r="2.6" fill="none" stroke="currentColor" stroke-width="1.5"/><line x1="3.5" y1="3.5" x2="16.5" y2="16.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>`;

export const varianten = [
  variant("Tekenteller", `<div class="field im-x-invoerveld-v"><label class="label" for="im-x-invoerveld-1">Omschrijving op de factuur</label><input class="input" id="im-x-invoerveld-1" maxlength="40" value="Brood en banket, week 46" data-im-x-invoerveld-teller aria-describedby="im-x-invoerveld-1t"><div class="im-x-invoerveld-balk" aria-hidden="true"><i></i></div><div class="im-x-invoerveld-teller" id="im-x-invoerveld-1t"><span class="im-x-invoerveld-rest" aria-live="polite"></span><span class="im-x-invoerveld-n"></span></div></div>`,
    "Een dunne verloopbalk en een teller tonen hoeveel ruimte er nog is; vanaf 85% worden ze amber en zegt de tekst hoeveel tekens resten."),
  variant("Wisknop", `<div class="field im-x-invoerveld-v"><label class="label" for="im-x-invoerveld-2">Zoek relatie</label><div class="im-x-invoerveld-plek"><input class="input" id="im-x-invoerveld-2" type="search" value="De Korf" data-im-x-invoerveld-wis><button type="button" class="im-x-invoerveld-ikoon im-x-invoerveld-wis" aria-label="Zoekterm wissen"><svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 3.5l9 9M12.5 3.5l-9 9" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></button></div></div>`,
    "Een wisknop van 44 px veert in zodra er tekst staat en verdwijnt bij een leeg veld. Na wissen staat de focus weer in het veld."),
  variant("Sleutel tonen", `<div class="field im-x-invoerveld-v"><label class="label" for="im-x-invoerveld-3">API-sleutel van uw bank</label><div class="im-x-invoerveld-plek"><input class="input im-x-invoerveld-geheim" id="im-x-invoerveld-3" type="password" autocomplete="off" value="sk-7f3a91c2"><button type="button" class="im-x-invoerveld-ikoon im-x-invoerveld-oog" aria-pressed="false" aria-label="Sleutel tonen">${oog}</button></div><p class="hint">De sleutel wordt in Referentiebeheer bewaard.</p></div>`,
    "Het oog wisselt tussen tonen en verbergen; de streep door het oog tekent zich weg of terug. De knop draagt aria-pressed en een passend label."),
  variant("Kopiëren uit veld", `<div class="field im-x-invoerveld-v"><label class="label" for="im-x-invoerveld-4">IBAN administratie</label><div class="im-x-invoerveld-plek im-x-invoerveld-kopie"><input class="input" id="im-x-invoerveld-4" readonly value="NL91 ABNA 0417 1643 00"><button type="button" class="im-x-invoerveld-ikoon" data-im-x-invoerveld-kopie aria-label="IBAN kopiëren">${blad}${vink}</button></div><p class="hint" aria-live="polite">Kopieert zonder spaties.</p></div>`,
    "Een alleen-lezen veld met kopieerknop; het pictogram verandert veerkrachtig in een groen vinkje en de hulptekst bevestigt het. Bij een fout zegt de tekst wat te doen."),
  variant("Geldig-vinkje", `<div class="field im-x-invoerveld-v"><label class="label" for="im-x-invoerveld-5">E-mailadres voor facturen</label><div class="im-x-invoerveld-plek"><input class="input" id="im-x-invoerveld-5" type="email" value="facturen@dekorf.example" data-im-x-invoerveld-mail aria-describedby="im-x-invoerveld-5h"><svg class="im-x-invoerveld-goed" width="22" height="22" viewBox="0 0 22 22" aria-hidden="true"><circle cx="11" cy="11" r="10" fill="var(--succes-vlak)" stroke="var(--succes-rand)"/><path d="M6.5 11.5l3 3 6-6.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></div><p class="hint" id="im-x-invoerveld-5h" aria-live="polite"></p></div>`,
    "Zodra de invoer een geldige vorm heeft, tekent zich een vinkje in het veld en wordt de rand groen; de hulptekst zegt het ook in woorden."),
];
