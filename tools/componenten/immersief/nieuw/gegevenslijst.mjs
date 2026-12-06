// Gegevenslijst (sleutel-waarde met echte dl, dt en dd). Component: packages/ui/src/componenten/Gegevenslijst.tsx; de varianten hieronder zijn ontwerp.
import { variant, staat } from "../runtime.mjs";

const rij = (term, waarde, mod = "") => `<div class="nw-gl-rij${mod ? " " + mod : ""}"><dt>${term}</dt><dd>${waarde}</dd></div>`;
const leeg = `<span aria-hidden="true">—</span><span class="sr-only">niet ingevuld</span>`;
const lijst = (inhoud, mod = "") => `<div class="nw-gl-wrap"><dl class="nw-gl${mod ? " " + mod : ""}">${inhoud}</dl></div>`;
const breed = (html) => html.replace('<figure class="state">', '<figure class="state nw-gl-breed">');
const actie = (waarde, naam) => `<span class="nw-gl-w"><span>${waarde}</span><button type="button" class="btn btn-text">Wijzigen<span class="sr-only">: ${naam}</span></button></span>`;
const b = (v) => `<span class="nw-gl-bedrag">${v}</span>`;

const basis = [
  rij("Factuurnummer", "2026-0142"),
  rij("Klant", "Bakkerij De Gouden Korst B.V."),
  rij("Factuurdatum", "14 november 2026"),
  rij("Vervaldatum", "14 december 2026"),
  rij("Btw-nummer", "NL123456789B01"),
].join("");

const skRij = (a, c) => `<div class="nw-gl-rij"><div class="nw-gl-sk" style="width:${a}%"></div><div class="nw-gl-sk" style="width:${c}%"></div></div>`;

const ibanIcoon = `<svg class="ic" viewBox="0 0 20 20" width="18" height="18" aria-hidden="true" focusable="false"><g class="kp"><rect x="7" y="3" width="10" height="12" rx="2" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M4 7v8a2 2 0 0 0 2 2h7" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></g><path class="vk" d="M4.5 10.5l3.6 3.6 7.4-8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const kopie = (waarde, naam) => `<span class="im-x-gegevenslijst-kw"><button type="button" class="im-x-gegevenslijst-kopie" data-gl-kopieer="${waarde}" aria-label="Kopieer ${naam}: ${waarde}"><span>${waarde}</span>${ibanIcoon}</button><span class="im-x-gegevenslijst-melding" role="status"></span></span>`;

const balk = (p, tekst) => `<span class="im-x-gegevenslijst-balk" aria-hidden="true"><i style="--p:${p}"></i></span><small>${tekst}</small>`;

const status = (soort, icoon, tekst) => `<span class="im-x-gegevenslijst-st is-${soort}"><span class="ico" aria-hidden="true"><b>${icoon}</b></span>${tekst}</span>`;

const bewerk = (id, term, waarde) =>
  rij(term, `<div class="im-x-gegevenslijst-bew" data-gl-bew><span class="nw-gl-w" data-gl-weergave><span data-gl-waarde data-gl-start="${waarde}">${waarde}</span><button type="button" class="btn btn-text" data-gl-bewerk>Wijzigen<span class="sr-only">: ${term}</span></button></span><form class="f" data-gl-form hidden><label class="sr-only" for="im-x-gegevenslijst-${id}">${term}</label><input class="input" id="im-x-gegevenslijst-${id}" value="${waarde}" autocomplete="off"><span class="acties"><button class="btn btn-primary" type="submit">Opslaan</button><button type="button" class="btn btn-secondary" data-gl-annuleer>Annuleren</button></span></form><span class="im-x-gegevenslijst-melding" role="status"></span></div>`);

export const css = `
.nw-gl-wrap { container-type: inline-size; width: 100%; min-width: 0; }
.nw-gl { margin: 0; display: grid; }
.nw-gl-rij { display: grid; grid-template-columns: minmax(0, 1fr); gap: 2px; align-items: start; padding: 10px 0; border-bottom: 1px solid var(--outline-variant); }
.nw-gl-rij:last-child { border-bottom: 0; }
.nw-gl dt { color: var(--on-surface-variant); font-size: .82rem; font-weight: 600; }
.nw-gl dd { margin: 0; min-width: 0; overflow-wrap: break-word; color: var(--on-surface); }
.nw-gl-w { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 4px 8px; min-width: 0; }
.nw-gl-w[hidden] { display: none; }
.nw-gl-w > span { min-width: 0; overflow-wrap: break-word; }
.nw-gl-w .btn-text { min-height: 44px; }
.nw-gl-bedrag { display: block; text-align: right; font-variant-numeric: tabular-nums; font-weight: 600; white-space: nowrap; }
.nw-gl-rij.nw-gl-b { grid-template-columns: minmax(0, 1fr) auto; align-items: baseline; gap: 4px 16px; }
.nw-gl-rij.nw-gl-totaal { border-top: 2px solid var(--on-surface); border-bottom: 0; margin-top: 2px; }
.nw-gl-rij.nw-gl-totaal dt { color: var(--on-surface); }
.nw-gl-rij.nw-gl-totaal .nw-gl-bedrag { font-size: 1.05rem; }
@container (min-width: 420px) {
  .nw-gl:not(.nw-gl-onder) .nw-gl-rij:not(.nw-gl-b) { grid-template-columns: minmax(120px, 36%) minmax(0, 1fr); gap: 16px; }
  .nw-gl:not(.nw-gl-onder) .nw-gl-rij:not(.nw-gl-b) dt { padding-top: 2px; }
}
.nw-gl-breed { grid-column: 1 / -1; }
.nw-gl-smal { max-width: 280px; }
.nw-gl-sk { position: relative; overflow: hidden; height: 14px; border-radius: 6px; background: var(--surface-container); }
.nw-gl-sk::after { content: ""; position: absolute; inset: 0; background: linear-gradient(90deg, transparent, rgba(255,255,255,.75), transparent); transform: translateX(-100%); animation: nw-gl-glans 1.6s ease-in-out infinite; }
.nw-gl-sk:first-child { height: 12px; max-width: 50%; }
@keyframes nw-gl-glans { to { transform: translateX(100%); } }

/* Variant 1: spot op de rij */
.im-x-gegevenslijst-spot .nw-gl-rij { position: relative; isolation: isolate; padding-inline: 12px; border-radius: 8px; border-bottom-color: transparent; }
.im-x-gegevenslijst-spot .nw-gl-rij::before { content: ""; position: absolute; inset: 0; z-index: -1; border-radius: 8px; opacity: 0; background: radial-gradient(240px circle at var(--mx) var(--my), rgba(49,107,243,.16), rgba(49,107,243,.05) 55%, transparent); transition: opacity .35s cubic-bezier(.2,.8,.2,1); }
.im-x-gegevenslijst-spot .nw-gl-rij::after { content: ""; position: absolute; left: 0; top: 10px; bottom: 10px; width: 3px; border-radius: 3px; background: var(--secondary); transform: scaleY(0); transition: transform .35s cubic-bezier(.2,.8,.2,1); }
.im-x-gegevenslijst-spot .nw-gl-rij:hover::before, .im-x-gegevenslijst-spot .nw-gl-rij:focus-within::before, .im-x-gegevenslijst-spot .nw-gl-rij.im-aan::before { opacity: 1; }
.im-x-gegevenslijst-spot .nw-gl-rij:focus-within::after, .im-x-gegevenslijst-spot .nw-gl-rij.im-aan::after { transform: scaleY(1); }

/* Variant 2: kopieerbare waarden */
.im-x-gegevenslijst-kw { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 10px; }
.im-x-gegevenslijst-kopie { display: inline-flex; align-items: center; gap: 10px; min-height: 44px; max-width: 100%; padding: 0 12px; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface-low); color: var(--on-surface); font: inherit; font-family: var(--mono); font-size: .88rem; cursor: pointer; text-align: left; overflow-wrap: anywhere; transition: background .25s, border-color .25s; }
.im-x-gegevenslijst-kopie:hover { background: var(--surface-container); border-color: var(--secondary); }
.im-x-gegevenslijst-kopie .ic { flex: none; color: var(--primary); }
.im-x-gegevenslijst-kopie .kp, .im-x-gegevenslijst-kopie .vk { transition: transform .3s cubic-bezier(.2,.8,.2,1), opacity .25s; transform-origin: center; transform-box: fill-box; }
.im-x-gegevenslijst-kopie .vk { opacity: 0; transform: scale(.4); stroke-dasharray: 20; }
.im-x-gegevenslijst-kopie.gek { background: var(--succes-vlak); border-color: var(--succes-rand); }
.im-x-gegevenslijst-kopie.gek .ic { color: var(--succes-tekst); }
.im-x-gegevenslijst-kopie.gek .kp { opacity: 0; transform: scale(.4); }
.im-x-gegevenslijst-kopie.gek .vk { opacity: 1; transform: scale(1); }
.im-x-gegevenslijst-melding { font-size: .8rem; color: var(--on-surface-variant); min-height: 1.2em; }
.im-x-gegevenslijst-melding.fout { color: var(--kritiek-tekst); }

/* Variant 3: optellende bedragen met aandeelbalk */
.im-x-gegevenslijst-tel dd { display: grid; justify-items: end; gap: 4px; min-width: 130px; }
.im-x-gegevenslijst-balk { display: block; width: 130px; max-width: 100%; height: 6px; border-radius: 6px; background: var(--surface-container); overflow: hidden; }
.im-x-gegevenslijst-balk i { display: block; height: 100%; border-radius: 6px; background: linear-gradient(90deg, #316bf3, #00288e); transform-origin: left center; transform: scaleX(var(--p)); animation: im-x-gegevenslijst-groei 1s cubic-bezier(.2,.8,.2,1) both; }
.im-x-gegevenslijst-tel small { color: var(--on-surface-variant); font-size: .74rem; font-variant-numeric: tabular-nums; }
@keyframes im-x-gegevenslijst-groei { from { transform: scaleX(0); } }

/* Variant 4: meer tonen */
.im-x-gegevenslijst-meer { width: 100%; }
.im-x-gegevenslijst-meer .knop { display: inline-flex; align-items: center; gap: 8px; margin-top: 4px; }
.im-x-gegevenslijst-meer .knop svg { transition: transform .3s cubic-bezier(.2,.8,.2,1); }
.im-x-gegevenslijst-meer .knop[aria-expanded="true"] svg { transform: rotate(180deg); }
.im-x-gegevenslijst-extra:not([hidden]) { animation: im-x-gegevenslijst-in .4s cubic-bezier(.2,.8,.2,1) both; }
@keyframes im-x-gegevenslijst-in { from { opacity: 0; transform: translateY(-8px); } }

/* Variant 5: tijdlijn */
.im-x-gegevenslijst-tijd { position: relative; padding-left: 28px; }
.im-x-gegevenslijst-tijd::before { content: ""; position: absolute; left: 7px; top: 18px; bottom: 18px; width: 2px; border-radius: 2px; background: linear-gradient(var(--secondary), var(--outline-variant)); }
.im-x-gegevenslijst-tijd .nw-gl-rij { position: relative; grid-template-columns: minmax(0, 1fr) !important; gap: 2px !important; }
.im-x-gegevenslijst-tijd .nw-gl-rij::before { content: ""; position: absolute; left: -27px; top: 14px; width: 10px; height: 10px; border-radius: 50%; background: var(--surface-lowest); border: 2px solid var(--secondary); }
.im-x-gegevenslijst-tijd .nw-gl-rij:first-child::before { background: var(--secondary); }
.im-x-gegevenslijst-tijd .nw-gl-rij:first-child::after { content: ""; position: absolute; left: -27px; top: 14px; width: 10px; height: 10px; box-sizing: border-box; border-radius: 50%; border: 2px solid var(--secondary); animation: im-x-gegevenslijst-ring 2.6s cubic-bezier(.25,.6,.35,1) 2; pointer-events: none; }
@keyframes im-x-gegevenslijst-ring { 0% { transform: scale(1); opacity: .8; } 100% { transform: scale(2.4); opacity: 0; } }
.im-x-gegevenslijst-tijd dd strong { font-weight: 600; }

/* Variant 6: statusrijen */
.im-x-gegevenslijst-st { display: inline-flex; align-items: center; gap: 8px; min-height: 28px; padding: 2px 12px 2px 4px; border: 1px solid; border-radius: 999px; font-size: .84rem; font-weight: 600; }
.im-x-gegevenslijst-st .ico { position: relative; display: inline-grid; place-items: center; width: 20px; height: 20px; border-radius: 50%; background: currentColor; font-size: .72rem; line-height: 1; }
.im-x-gegevenslijst-st.is-ok { color: var(--succes-tekst); background: var(--succes-vlak); border-color: var(--succes-rand); }
.im-x-gegevenslijst-st.is-bezig { color: var(--info-tekst); background: var(--info-vlak); border-color: var(--info-rand); }
.im-x-gegevenslijst-st.is-let { color: var(--aandacht-tekst); background: var(--aandacht-vlak); border-color: var(--aandacht-rand); }
.im-x-gegevenslijst-st.is-neutraal { color: var(--on-surface-variant); background: var(--surface-low); border-color: var(--outline-variant); }
.im-x-gegevenslijst-st .ico > b { color: #fff; font-weight: 700; }
.im-x-gegevenslijst-st.is-bezig .ico::after { content: ""; position: absolute; inset: 0; box-sizing: border-box; border-radius: 50%; border: 2px solid currentColor; animation: im-x-gegevenslijst-ring 2.4s cubic-bezier(.25,.6,.35,1) 3; }

/* Variant 7: inline wijzigen */
.im-x-gegevenslijst-bew .f { display: grid; gap: 8px; }
.im-x-gegevenslijst-bew .f[hidden] { display: none; }
.im-x-gegevenslijst-bew .f:not([hidden]) { animation: im-x-gegevenslijst-in .3s cubic-bezier(.2,.8,.2,1) both; }
.im-x-gegevenslijst-bew .acties { display: flex; flex-wrap: wrap; gap: 8px; }
.im-x-gegevenslijst-bew .input[aria-invalid="true"] { border-color: var(--error); }

/* Variant 8: voorstel van AI */
.im-x-gegevenslijst-ai { display: grid; gap: 8px; }
.im-x-gegevenslijst-voorstel { padding: 12px; border: 1px solid var(--info-rand); border-radius: 10px; background: linear-gradient(135deg, #f3f6ff, #eef2ff); animation: im-x-gegevenslijst-in .4s cubic-bezier(.2,.8,.2,1) both; }
.im-x-gegevenslijst-voorstel[hidden] { display: none; }
.im-x-gegevenslijst-voorstel p { margin: 0 0 8px; overflow-wrap: anywhere; }
.im-x-gegevenslijst-voorstel .waarom { color: var(--on-surface-variant); font-size: .8rem; }
.im-x-gegevenslijst-voorstel .acties { display: flex; flex-wrap: wrap; gap: 8px; }
.im-x-gegevenslijst-chip { display: inline-block; padding: 2px 8px; border: 1px solid var(--info-rand); border-radius: 6px; background: var(--info-vlak); color: var(--info-tekst); font-size: .72rem; font-weight: 600; }
.im-x-gegevenslijst-chip.klaar { border-color: var(--succes-rand); background: var(--succes-vlak); color: var(--succes-tekst); }
@media (prefers-reduced-motion: reduce) {
  .nw-gl-sk::after, .im-x-gegevenslijst-tijd .nw-gl-rij:first-child::after, .im-x-gegevenslijst-st .ico::after { animation: none !important; }
}
`;

export const js = `(() => {
  const poppen = (el) => el.closest("[data-gl-bew]");
  const zeg = (wortel, tekst, fout) => { const m = wortel.querySelector(".im-x-gegevenslijst-melding"); if (m) { m.textContent = tekst; m.classList.toggle("fout", !!fout); } };
  const sluitBewerk = (w, naarKnop) => {
    const f = w.querySelector("[data-gl-form]"), s = w.querySelector("[data-gl-weergave]");
    f.hidden = true; s.hidden = false; f.querySelector("input").removeAttribute("aria-invalid");
    if (naarKnop) w.querySelector("[data-gl-bewerk]").focus({ preventScroll: true });
  };
  document.addEventListener("click", (e) => {
    const t = e.target.closest ? e.target : e.target.parentElement;
    if (!t) return;
    const kop = t.closest("[data-gl-kopieer]");
    if (kop) {
      const wortel = kop.closest(".im-x-gegevenslijst-kw"), tekst = kop.dataset.glKopieer;
      const klaar = () => { kop.classList.add("gek"); zeg(wortel, "Gekopieerd", false); clearTimeout(kop._t); kop._t = setTimeout(() => { kop.classList.remove("gek"); zeg(wortel, "", false); }, 2200); };
      const mislukt = () => { kop.classList.remove("gek"); zeg(wortel, "Kopi\\u00ebren is niet gelukt; selecteer de tekst zelf.", true);
        const r = document.createRange(); r.selectNodeContents(kop.firstElementChild); const s = getSelection(); s.removeAllRanges(); s.addRange(r); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(tekst).then(klaar, mislukt); else mislukt();
      return;
    }
    const meer = t.closest("[data-gl-meer]");
    if (meer) {
      const doel = document.getElementById(meer.getAttribute("aria-controls")), open = meer.getAttribute("aria-expanded") !== "true";
      meer.setAttribute("aria-expanded", String(open)); doel.hidden = !open;
      meer.firstChild.textContent = open ? "Minder tonen" : "Meer tonen";
      return;
    }
    const bew = t.closest("[data-gl-bewerk]");
    if (bew) {
      const w = poppen(bew), f = w.querySelector("[data-gl-form]");
      w.querySelector("[data-gl-weergave]").hidden = true; f.hidden = false; zeg(w, "", false);
      const i = f.querySelector("input"); i.focus({ preventScroll: true }); i.select(); return;
    }
    const an = t.closest("[data-gl-annuleer]");
    if (an) { const w = poppen(an), i = w.querySelector("input"); i.value = w.querySelector("[data-gl-waarde]").textContent; sluitBewerk(w, true); return; }
    const neem = t.closest("[data-gl-neem]");
    if (neem) {
      const w = neem.closest("[data-gl-ai]"), cur = w.querySelector("[data-gl-cur]");
      cur.innerHTML = "<span></span> <span class='im-x-gegevenslijst-chip klaar'>Door jou overgenomen</span>";
      cur.firstElementChild.textContent = neem.dataset.glNeem;
      w.querySelector("[data-gl-voorstel]").hidden = true; zeg(w, "Voorstel overgenomen. Er is niets geboekt.", false);
      cur.setAttribute("tabindex", "-1"); cur.focus({ preventScroll: true }); return;
    }
    const neg = t.closest("[data-gl-negeer]");
    if (neg) { const w = neg.closest("[data-gl-ai]"); w.querySelector("[data-gl-voorstel]").hidden = true; zeg(w, "Voorstel genegeerd; het veld blijft leeg.", false); const c = w.querySelector("[data-gl-cur]"); c.setAttribute("tabindex", "-1"); c.focus({ preventScroll: true }); }
  });
  document.addEventListener("submit", (e) => {
    const f = e.target.closest && e.target.closest("[data-gl-form]");
    if (!f) return;
    e.preventDefault();
    const w = poppen(f), i = f.querySelector("input"), v = i.value.trim();
    if (!v) { i.setAttribute("aria-invalid", "true"); zeg(w, "Vul een waarde in of kies Annuleren.", true); i.focus({ preventScroll: true }); return; }
    w.querySelector("[data-gl-waarde]").textContent = v; sluitBewerk(w, true); zeg(w, "Opgeslagen in dit voorbeeld.", false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    const f = e.target.closest && e.target.closest("[data-gl-form]");
    if (f) { const w = poppen(f); f.querySelector("input").value = w.querySelector("[data-gl-waarde]").textContent; sluitBewerk(w, true); }
  });
  document.addEventListener("im-herspeel", (e) => {
    const fig = e.target;
    fig.querySelectorAll("[data-gl-bew]").forEach((w) => { const wv = w.querySelector("[data-gl-waarde]"); if (wv.dataset.glStart) wv.textContent = wv.dataset.glStart; w.querySelector("input").value = wv.textContent; sluitBewerk(w, false); zeg(w, "", false); });
    fig.querySelectorAll("[data-gl-ai]").forEach((w) => { const c = w.querySelector("[data-gl-cur]"); c.innerHTML = "<span aria-hidden='true'>\\u2014</span><span class='sr-only'>niet ingevuld</span>"; w.querySelector("[data-gl-voorstel]").hidden = false; zeg(w, "", false); });
    fig.querySelectorAll("[data-gl-meer]").forEach((m) => { m.setAttribute("aria-expanded", "false"); m.firstChild.textContent = "Meer tonen"; document.getElementById(m.getAttribute("aria-controls")).hidden = true; });
  });
})();`;

export const sectie = {
  kandidaat: false,
  bronbestand: "packages/ui/src/componenten/Gegevenslijst.tsx",
  exports: ["Gegevenslijst"],
  titel: "Gegevenslijst",
  doel: "Toont samenvattende gegevens als sleutel-waardelijst met echte `<dl>`, `<dt>` en `<dd>`. Bestaat sinds 30-11-2026 als `Gegevenslijst` in packages/ui (`packages/ui/src/componenten/Gegevenslijst.tsx`, besluit VERVOLG-30-11-2); eerste gebruikers: *Wat de app las* in `apps/web/src/paginas/InkoopScanPagina.tsx` en `apps/mobiel/src/Scannen.tsx`. De overige losse `<dl>`-bouwsels (zie de inventaris) zijn nog niet overgezet. De varianten hieronder zijn ontwerpvoorstellen; het component bouwt de standaardvorm met `standaard`/`dicht`, `naast`/`onder`, status, actie, bedrag en lege waarde. Kolommen, totaalregel en een laadskelet zitten nog niet in het component.",
  props: [
    ["items", "{ sleutel?: string; term: ReactNode; waarde?: ReactNode; leeg?: boolean; bedrag?: boolean; status?: { toon; tekst; icoon? }; actie?: ReactNode | { label; onKlik } }[]", "De regels. Elke regel wordt een `<div data-veld>` met `<dt>` en `<dd>`. `status` wordt een `Statuslabel`; een lege waarde zonder status toont een streepje met spraaktekst, met status alleen het label."],
    ["variant", "'standaard' | 'dicht'", "Regelhoogte: 10px of 6px opvulling. Standaard `standaard`."],
    ["uitlijning", "'naast' | 'onder'", "Term naast of boven de waarde. Standaard `naast` (breekt af op smalle breedte)."],
    ["scheiding", "boolean", "Een 1px-lijn tussen de regels. Standaard aan."],
    ["kolommen", "1 | 2 | 3", "Aantal kolommen vanaf een brede container; standaard 1. Bij meer kolommen staat de scheidingslijn onder elke regel."],
    ["totaal", "boolean", "Markeert de laatste regel als totaalregel (lijn erboven, vetter)."],
    ["laden", "boolean", "Toont een skelet in plaats van de regels (`role=\"status\"`, `aria-busy`)."],
    ["label", "string", "Optionele toegankelijke naam van de `<dl>`."],
    ["legeTekst", "string", "Spraaktekst bij een lege waarde. Standaard *niet ingevuld*."],
    ["Toetsenbord", "Tab", "De lijst zelf is niet focusbaar; een actie per regel is een eigen `Knop`."],
  ],
  staten: [
    breed(staat("Standaard (naast elkaar)", lijst(basis), "Term links, waarde rechts zodra de container 420px breed is; de <code>&lt;dl&gt;</code> bevat per regel een <code>&lt;div&gt;</code> met <code>&lt;dt&gt;</code> en <code>&lt;dd&gt;</code>.")),
    staat("Telefoonvorm (onder elkaar)", `<div class="nw-gl-smal">${lijst(basis, "nw-gl-onder")}</div>`, "Op een telefoon staat de term boven de waarde; lange waarden breken af in plaats van buiten de kaart te lopen."),
    staat("Bedragen rechts uitgelijnd", lijst(rij("Netto", b("€ 1.250,00"), "nw-gl-b") + rij("Btw 21%", b("€ 262,50"), "nw-gl-b") + rij("Totaal", b("€ 1.512,50"), "nw-gl-b nw-gl-totaal")), "Bedragen staan rechts in tabular-nums, ook op een telefoon, zodat de cijfers onder elkaar blijven staan."),
    staat("Met actie per regel", lijst(rij("Factuurreferentie", actie("Aanbetaling najaar", "factuurreferentie")) + rij("E-mailadres", actie("administratie@<wbr>goudenkorst.example", "e-mailadres")) + rij("Betaaltermijn", actie("30 dagen", "betaaltermijn"))), "De knop <em>Wijzigen</em> is 44px hoog en noemt de term voor schermlezers."),
    staat("Lege waarde", lijst(rij("Factuurnummer", "2026-0142") + rij("Referentie", leeg) + rij("Contactpersoon", leeg) + rij("Btw-nummer", "NL123456789B01")), "Een streepje voor het oog; schermlezers horen <em>niet ingevuld</em>."),
    staat("Laden (skelet)", `<div class="nw-gl-wrap" aria-busy="true"><p class="sr-only" role="status">De gegevens worden geladen.</p><div aria-hidden="true">${skRij(40, 75)}${skRij(30, 60)}${skRij(45, 80)}${skRij(35, 55)}</div></div>`, "Het skelet vervangt de regels en bewaart de hoogte; de beweging staat uit bij verminderde beweging."),
  ],
  verbeterpunten: [
    "Eén component vervangt 137 losse `<dl>`-bouwsels met 131 klassecombinaties; de semantiek (`dl`, `div`, `dt`, `dd`) en de breekpunten staan dan op één plek.",
    "Bedragen rechts in tabular-nums, lege waarden met spraaktekst en acties met een naam die de term noemt zijn standaard, in plaats van per scherm opnieuw te bedenken.",
    "De indeling volgt de breedte van de container, niet van het venster, zodat dezelfde lijst in een zijpaneel, een kaart of een dialoog goed staat.",
  ],
};

export const varianten = [
  variant(
    "Spot op de rij",
    `<div style="width:100%" class="im-x-gegevenslijst-spot">${lijst(
      ["Factuurnummer|2026-0142", "Klant|Bakkerij De Gouden Korst B.V.", "Vervaldatum|14 december 2026"]
        .map((r) => { const [t, w] = r.split("|"); return rij(t, `<span class="nw-gl-w"><span>${w}</span><button type="button" class="btn btn-text">Openen<span class="sr-only">: ${t}</span></button></span>`).replace('class="nw-gl-rij"', 'class="nw-gl-rij" data-im-spot data-im-wissel'); })
        .join(""),
    )}</div>`,
    "Een zachte lichtvlek volgt de aanwijzer over de rij en een blauwe markering schuift in bij focus of een tik; de rij blijft dezelfde <code>dt</code> en <code>dd</code>.",
  ),
  variant(
    "Kopieerbare waarden",
    `<div style="width:100%">${lijst(rij("IBAN", kopie("NL91 ABNA 0417 1643 00", "IBAN")) + rij("KvK-nummer", kopie("12345678", "KvK-nummer")) + rij("Btw-nummer", kopie("NL123456789B01", "btw-nummer")))}</div>`,
    "De waarde is een knop: een klik kopieert, het icoon draait om in een vinkje en een melding bevestigt het. Lukt kopiëren niet, dan staat er een foutmelding en wordt de tekst geselecteerd.",
  ),
  variant(
    "Optellende bedragen",
    `<div style="width:100%" class="im-x-gegevenslijst-tel">${lijst(
      rij("Netto", `<span class="nw-gl-bedrag" data-im-tel="1250.00">€ 1.250,00</span>${balk(0.8264, "82,6% van het totaal")}`, "nw-gl-b") +
        rij("Btw 21%", `<span class="nw-gl-bedrag" data-im-tel="262.50">€ 262,50</span>${balk(0.1736, "17,4% van het totaal")}`, "nw-gl-b") +
        rij("Totaal", `<span class="nw-gl-bedrag" data-im-tel="1512.50">€ 1.512,50</span>${balk(1, "100%")}`, "nw-gl-b nw-gl-totaal"),
    )}</div>`,
    "De bedragen tellen rustig op en een balkje toont het aandeel; het aandeel staat ook als tekst. Rekenen doet de rekenkern, dit is alleen weergave.",
  ),
  variant(
    "Meer tonen",
    `<div class="im-x-gegevenslijst-meer">${lijst(rij("Factuurnummer", "2026-0142") + rij("Klant", "Bakkerij De Gouden Korst B.V.") + rij("Factuurdatum", "14 november 2026"))}<button type="button" class="btn btn-text knop" data-gl-meer aria-expanded="false" aria-controls="im-x-gegevenslijst-extra">Meer tonen<svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true" focusable="false"><path d="M5 8l5 5 5-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button><div id="im-x-gegevenslijst-extra" class="im-x-gegevenslijst-extra" hidden>${lijst(rij("Vervaldatum", "14 december 2026") + rij("Btw-nummer", "NL123456789B01") + rij("Betaaltermijn", "30 dagen"))}</div></div>`,
    "De hoofdgegevens staan altijd in beeld; een knop klapt de rest uit in een tweede <code>&lt;dl&gt;</code>, met <code>aria-expanded</code> en <code>aria-controls</code>.",
  ),
  variant(
    "Tijdlijn",
    `<div style="width:100%">${lijst(
      rij("14 november 2026, 09:12", "<strong>Factuur verstuurd</strong> naar administratie@<wbr>goudenkorst.example") +
        rij("12 november 2026, 16:40", "<strong>Concept gecontroleerd</strong> door Sanne de Boer") +
        rij("12 november 2026, 16:05", "<strong>Concept aangemaakt</strong> uit offerte 2026-0088"),
      "im-x-gegevenslijst-tijd",
    )}</div>`,
    "De gegevens als gebeurtenissen aan een lijn; het laatste punt heeft een rustige ring die toont dat dit de actuele stand is.",
  ),
  variant(
    "Statusrijen",
    `<div style="width:100%">${lijst(
      rij("Betaling", status("ok", "&#10003;", "Betaald op 20 november")) +
        rij("Bankkoppeling", status("bezig", "&#8635;", "Wordt gecontroleerd")) +
        rij("Btw-aangifte", status("let", "!", "Concept, nog niet verzonden")) +
        rij("Peppol", status("neutraal", "&ndash;", "Niet verstuurd")),
    )}</div>`,
    "Elke status heeft een eigen symbool en tekst, dus de betekenis hangt niet aan kleur; alleen de lopende controle heeft een rustige ring.",
  ),
  variant(
    "Inline wijzigen",
    `<div style="width:100%">${lijst(bewerk("ref", "Referentie", "Aanbetaling najaar") + bewerk("contact", "Contactpersoon", "Pieter van Dijk") + rij("Factuurnummer", "2026-0142"))}</div>`,
    "Een regel gaat open voor bewerking zonder de pagina te verlaten: Enter slaat op, Escape annuleert, een lege waarde geeft een foutmelding en de focus keert terug naar <em>Wijzigen</em>.",
  ),
  variant(
    "Voorstel van AI",
    `<div style="width:100%">${lijst(
      rij("Klant", "Bakkerij De Gouden Korst B.V.") +
        rij("Grootboekrekening", `<div class="im-x-gegevenslijst-ai" data-gl-ai><p style="margin:0" data-gl-cur>${leeg}</p><div class="im-x-gegevenslijst-voorstel" data-gl-voorstel><p><span class="im-x-gegevenslijst-chip">Voorstel van AI</span></p><p><strong>6200 Kantoorbehoeften</strong></p><p class="waarom">Gevonden op de bon van 12 november 2026. Jij beslist; er wordt niets geboekt.</p><div class="acties"><button type="button" class="btn btn-primary" data-gl-neem="6200 Kantoorbehoeften">Overnemen</button><button type="button" class="btn btn-secondary" data-gl-negeer>Negeren</button></div></div><span class="im-x-gegevenslijst-melding" role="status"></span></div>`),
    )}</div>`,
    "Een lege waarde krijgt een voorstel dat de gebruiker overneemt of negeert; AI vult nooit zelf in en boekt niets (I5 tot en met I7).",
  ),
];
