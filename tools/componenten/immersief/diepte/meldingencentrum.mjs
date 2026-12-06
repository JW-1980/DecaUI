// Twee varianten met diepte voor Meldingenbel en -centrum (kandidaat-component, ontwerpverkenning, geen implementatie in packages/ui).
// 1 Zwevend paneel: het meldingenpaneel ligt op niveau 3 boven de pagina (niveau 1); meldingen zijn kaarten die bij aanwijzen of focus oppakken.
// 2 Onderblad met sluier: op de telefoon schuift het centrum als niveau-4-blad over een getinte sluier; nieuwe meldingen liggen verhoogd, eerdere in een verzonken goot.
import { diepte } from "../runtime.mjs";

const D = "im-d-meldingencentrum-";

const BEL = `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>`;
const ERNST = { blokkerend: ["kritiek", "✕", "Blokkerend"], actie: ["aandacht", "!", "Actie nodig"], aandacht: ["info", "i", "Aandacht"], info: ["neutraal", "•", "Info"] };

const belLabel = (n, b) => (n ? `Meldingen: ${n} ongelezen${b ? `, waarvan ${b} blokkerend` : ""}` : "Meldingen: geen ongelezen meldingen");
const bel = (id, ctl, n, b) =>
  `<button type="button" class="${D}bel" data-dmc-bel aria-label="${belLabel(n, b)}" aria-haspopup="dialog" aria-expanded="true" aria-controls="${ctl}" id="${id}">${BEL}<span class="${D}teller${b ? ` ${D}kritiek` : ""}" data-dmc-teller aria-hidden="true">${n}</span></button>`;

const item = (e, titel, ctx, tijd, nieuw, extra = "") => {
  const [toon, sym, label] = ERNST[e];
  return `<li class="${D}it${nieuw ? ` ${D}nw` : ""}" data-dmc-it><div class="${D}tx"><p class="${D}rg"><span class="badge badge-${toon}"><span aria-hidden="true">${sym}</span>${label}</span><strong>${titel}</strong></p><p class="${D}cx">${ctx}</p></div><span class="${D}mt"><time>${tijd}</time>${
    nieuw ? `<span class="${D}dot" data-dmc-dot><span class="sr-only">ongelezen</span></span>` : ""
  }</span>${nieuw ? `<div class="${D}ac"><button type="button" class="btn btn-secondary ${D}kn" data-dmc-gelezen>Gelezen<span class="sr-only">: ${titel}</span></button>${extra}</div>` : ""}</li>`;
};

const BTW = item("actie", "Btw-aangifte oktober 2026 indienen", "Uiterlijk 30-11-2026 · te betalen €&nbsp;4.812,40", "09:12", true);
const BANK = item("aandacht", "3 bankmutaties wachten op een boeking", "Zakelijke rekening ··4821", "08:40", true);
const ICP = item("blokkerend", "Opgaaf ICP wijkt af van rubriek 3b", "Verschil €&nbsp;312,00 · indienen geblokkeerd tot het klopt", "16:20", true);
const BETAALD = item("info", "Factuur 2026-0142 is betaald", "Bakkerij De Molen · €&nbsp;1.234,56", "07:55", false);
const BACKUP = item("info", "Back-up voltooid", "Lokaal en versleuteld · 48&nbsp;MB", "23:00", false);

export const css = `
.${D}scene {
  --d-pagina: light-dark(var(--surface-low), var(--surface-lowest));
  --d-hoog: light-dark(var(--surface-lowest), var(--surface-high));
  --d-kaart: light-dark(var(--surface-lowest), var(--surface-container));
  --d-goot: light-dark(var(--surface), var(--surface-lowest));
  --d-rand: light-dark(var(--outline-variant), var(--outline));
  box-sizing: border-box; width: 100%; min-width: 0; padding: 10px 6px 16px;
}
.${D}bel { position: relative; display: inline-grid; place-items: center; flex: none; width: 44px; height: 44px; padding: 0; border: 0; border-radius: 8px; background: transparent; color: var(--on-surface-variant); cursor: pointer; }
.${D}bel:hover { background: var(--surface-low); color: var(--on-surface); }
.${D}bel[aria-expanded="true"] { background: var(--surface-container); color: var(--primary); }
.${D}bel:focus-visible, .${D}kn:focus-visible, .${D}sluit:focus-visible, .${D}voet:focus-visible, .${D}it:focus-visible { outline: 3px solid var(--secondary); outline-offset: 2px; }
.${D}teller { position: absolute; top: 3px; right: 2px; min-width: 20px; height: 20px; padding: 0 5px; border: 2px solid var(--d-kaart); border-radius: 999px; background: var(--primary); color: #fff; font-size: .68rem; font-weight: 700; line-height: 16px; text-align: center; font-variant-numeric: tabular-nums; }
.${D}teller.${D}kritiek { background: var(--kritiek-tekst); }
.${D}teller[hidden] { display: none; }
.${D}balk { display: flex; align-items: center; justify-content: space-between; gap: 8px; min-width: 0; min-height: 52px; padding: 4px 6px 4px 12px; border-bottom: 1px solid var(--outline-variant); background: var(--d-kaart); box-shadow: 0 1px 2px rgba(15,42,92,.08), 0 1px 3px rgba(15,42,92,.06); position: relative; z-index: 1; }
.${D}merk { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-weight: 600; font-size: .86rem; }
.${D}lijst { list-style: none; margin: 0; padding: 0; }
.${D}it { position: relative; box-sizing: border-box; display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 6px 10px; padding: 10px 12px; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--d-kaart); box-shadow: 0 1px 2px rgba(15,42,92,.10), 0 1px 3px rgba(15,42,92,.08); transition: transform .25s cubic-bezier(.2,.8,.2,1); }
.${D}it::after { content: ""; position: absolute; inset: -1px; border-radius: inherit; box-shadow: 0 2px 4px rgba(15,42,92,.10), 0 4px 12px rgba(15,42,92,.14); opacity: 0; transition: opacity .25s ease; pointer-events: none; }
.${D}it:hover, .${D}it:focus-within { transform: translateY(-2px); border-color: var(--d-rand); }
.${D}it:hover::after, .${D}it:focus-within::after { opacity: 1; }
.${D}it:not(.${D}nw) { background: var(--d-pagina); box-shadow: none; }
.${D}tx { min-width: 0; }
.${D}rg { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 8px; margin: 0; }
.${D}rg strong { font-size: .85rem; font-weight: 700; overflow-wrap: normal; hyphens: none; }
.${D}it:not(.${D}nw) .${D}rg strong { font-weight: 500; }
.${D}cx { margin: 2px 0 0; color: var(--on-surface-variant); font-size: .77rem; overflow-wrap: normal; hyphens: none; }
.${D}mt { display: flex; flex-direction: column; align-items: flex-end; gap: 6px; color: var(--on-surface-variant); font-size: .74rem; white-space: nowrap; }
.${D}dot { width: 8px; height: 8px; border-radius: 50%; background: var(--primary); }
.${D}ac { grid-column: 1 / -1; display: flex; flex-wrap: wrap; gap: 6px; }
.${D}kn { min-height: 44px; padding: 0 12px; font-size: .82rem; }
.${D}scroll .${D}it.${D}gelezen, .${D}it.${D}gelezen { background: var(--d-pagina); box-shadow: none; }
.${D}it.${D}gelezen .${D}rg strong { font-weight: 500; }
.${D}kop { display: flex; align-items: center; justify-content: space-between; gap: 4px 8px; padding: 4px 4px 4px 14px; border-bottom: 1px solid var(--outline-variant); }
.${D}kop h4 { margin: 0; min-width: 0; font-size: .95rem; display: flex; flex-wrap: wrap; align-items: baseline; gap: 0 8px; }
.${D}aantal { color: var(--on-surface-variant); font-size: .78rem; font-weight: 500; }
.${D}sluit { display: grid; place-items: center; flex: none; width: 44px; height: 44px; padding: 0; border: 0; border-radius: 8px; background: transparent; color: var(--on-surface-variant); font: inherit; font-size: 1.4rem; line-height: 1; cursor: pointer; }
.${D}sluit:hover { background: var(--surface-low); color: var(--on-surface); }
.${D}voet { display: flex; align-items: center; justify-content: center; gap: 6px; min-height: 44px; border-top: 1px solid var(--outline-variant); font-weight: 600; font-size: .85rem; text-decoration: none; }
.${D}voet:hover { background: var(--surface-low); }

/* ---- Variant 1: zwevend paneel ---- */
.${D}app { position: relative; box-sizing: border-box; width: 100%; max-width: 440px; min-height: 440px; margin: 0 auto; border: 1px solid var(--outline-variant); border-radius: 12px; background: var(--d-pagina); overflow: hidden; }
.${D}pagina { display: grid; gap: 10px; padding: 12px; }
.${D}blok { padding: 12px; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--d-kaart); box-shadow: 0 1px 2px rgba(15,42,92,.10), 0 1px 3px rgba(15,42,92,.08); }
.${D}blok h5 { margin: 0 0 4px; font-size: .8rem; color: var(--on-surface-variant); }
.${D}blok p { margin: 0; font-size: 1.05rem; font-weight: 700; white-space: nowrap; font-variant-numeric: tabular-nums; }
.${D}paneel { position: absolute; z-index: 5; top: 58px; right: 8px; box-sizing: border-box; width: min(calc(100% - 56px), 300px); border: 1px solid var(--d-rand); border-radius: 12px; background: var(--d-hoog); text-align: left; transform-origin: calc(100% - 28px) 0; transition: opacity .22s ease, transform .35s cubic-bezier(.2,.8,.2,1), visibility 0s; }
.${D}paneel::before { content: ""; position: absolute; inset: -1px; border-radius: inherit; box-shadow: 0 4px 8px rgba(15,42,92,.10), 0 12px 28px rgba(15,42,92,.16); pointer-events: none; z-index: -1; }
.${D}paneel[data-dicht] { visibility: hidden; opacity: 0; transform: translateY(-8px) scale(.97); transition: opacity .2s ease, transform .3s cubic-bezier(.2,.8,.2,1), visibility 0s linear .3s; }
.${D}paneel .${D}lijst { display: grid; gap: 8px; max-height: 250px; padding: 10px; overflow: auto; overscroll-behavior: contain; }
.${D}paneel .${D}voet { border-radius: 0 0 12px 12px; }

/* ---- Variant 2: onderblad met sluier ---- */
.${D}tel { position: relative; box-sizing: border-box; width: 100%; max-width: 320px; height: 620px; margin: 0 auto; border: 1px solid var(--outline-variant); border-radius: 24px; background: var(--d-pagina); box-shadow: 0 4px 8px rgba(15,42,92,.08), 0 12px 28px rgba(15,42,92,.12); overflow: hidden; }
.${D}tel .${D}balk { border-radius: 0; }
.${D}tel .${D}pagina { padding: 10px; }
.${D}sluier { position: absolute; inset: 0; z-index: 4; background: color-mix(in srgb, var(--color-overlay) 40%, transparent); opacity: 1; transition: opacity .3s ease, visibility 0s; }
.${D}blad { position: absolute; z-index: 5; left: 0; right: 0; bottom: 0; box-sizing: border-box; display: flex; flex-direction: column; max-height: 92%; border: 1px solid var(--d-rand); border-bottom: 0; border-radius: 20px 20px 0 0; background: var(--d-hoog); box-shadow: 0 -2px 6px rgba(15,42,92,.10), 0 8px 24px rgba(15,42,92,.16); transition: transform .45s cubic-bezier(.2,.8,.2,1), visibility 0s; }
.${D}tel[data-dicht] .${D}sluier { opacity: 0; visibility: hidden; transition: opacity .25s ease, visibility 0s linear .25s; }
.${D}tel[data-dicht] .${D}blad { transform: translateY(105%); visibility: hidden; transition: transform .35s cubic-bezier(.4,0,.6,1), visibility 0s linear .35s; }
.${D}greep { align-self: center; width: 40px; height: 4px; margin: 8px 0 0; border-radius: 2px; background: var(--outline-variant); flex: none; }
.${D}kop2 { flex: none; }
.${D}scroll { flex: 1 1 auto; min-height: 0; padding: 10px; overflow: auto; overscroll-behavior: contain; display: grid; gap: 10px; align-content: start; }
.${D}scroll .${D}lijst { display: grid; gap: 8px; }
.${D}scroll .${D}nw:not(.${D}gelezen):first-child { box-shadow: 0 2px 4px rgba(15,42,92,.10), 0 4px 12px rgba(15,42,92,.12); }
.${D}sec { margin: 0; color: var(--on-surface-variant); font-size: .7rem; font-weight: 700; letter-spacing: .06em; text-transform: uppercase; }
.${D}goot { display: grid; gap: 6px; padding: 8px; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--d-goot); box-shadow: inset 0 2px 4px rgba(15,42,92,.10), inset 0 1px 1px rgba(15,42,92,.06); list-style: none; margin: 0; }
.${D}goot .${D}it { box-shadow: none; background: transparent; border-color: transparent; }
.${D}goot .${D}it::after { display: none; }
.${D}goot .${D}it:hover { transform: none; }
.${D}tel .${D}voet { flex: none; }
.${D}tel .${D}voet:focus-visible { outline-offset: -3px; }
.${D}tel .${D}it { padding: 10px 8px; gap: 6px 6px; }
.${D}tel .${D}cx { font-size: .74rem; hyphens: none; overflow-wrap: normal; }
.${D}tel .${D}rg strong { hyphens: none; overflow-wrap: normal; }
.${D}tel .${D}scroll { padding: 8px; }
.${D}tel .${D}goot { padding: 6px; }
@media (max-width: 380px) { .${D}scene { padding: 8px 0 12px; } }
@media (prefers-reduced-motion: reduce) { .${D}it, .${D}it::after, .${D}paneel, .${D}paneel[data-dicht], .${D}sluier, .${D}blad, .${D}tel[data-dicht] .${D}sluier, .${D}tel[data-dicht] .${D}blad { transition: none; } .${D}it:hover, .${D}it:focus-within { transform: none; } }
`;

export const js = `(() => {
  const S = ".${D}scene";
  const root = (el) => (el && el.closest ? el.closest("[data-dmc]") : null);
  const paneel = (r) => r.querySelector("[data-dmc-paneel]");
  const open = (r) => (r.dataset.dmc === "1" ? !paneel(r).hasAttribute("data-dicht") : !r.hasAttribute("data-dicht"));
  const toon = (r, aan, focus) => {
    const bel = r.querySelector("[data-dmc-bel]");
    const doel = r.dataset.dmc === "1" ? paneel(r) : r;
    doel.toggleAttribute("data-dicht", !aan);
    bel.setAttribute("aria-expanded", String(aan));
    if (r.dataset.dmc === "2") {
      r.querySelectorAll("[data-dmc-achter]").forEach((e) => e.toggleAttribute("inert", aan));
      r.querySelector("[data-dmc-blad]").inert = !aan;
    } else paneel(r).inert = !aan;
    if (aan && focus) { const s = r.querySelector("[data-dmc-sluit]"); if (s) s.focus({ preventScroll: true }); }
    if (!aan && focus) bel.focus({ preventScroll: true });
  };
  const tel = (r) => {
    const n = r.querySelectorAll("[data-dmc-it].${D}nw:not(.${D}gelezen)").length;
    const b = r.querySelectorAll("[data-dmc-it].${D}nw:not(.${D}gelezen) .badge-kritiek").length;
    const t = r.querySelector("[data-dmc-teller]");
    t.textContent = String(n); t.hidden = n === 0; t.classList.toggle("${D}kritiek", b > 0);
    r.querySelector("[data-dmc-bel]").setAttribute("aria-label", n ? "Meldingen: " + n + " ongelezen" + (b ? ", waarvan " + b + " blokkerend" : "") : "Meldingen: geen ongelezen meldingen");
    r.querySelectorAll("[data-dmc-aantal]").forEach((a) => { a.textContent = n ? n + " ongelezen" : "alles gelezen"; });
  };
  document.addEventListener("click", (e) => {
    const r = root(e.target);
    if (!r) return;
    if (e.target.closest("[data-dmc-bel]")) toon(r, !open(r), true);
    else if (e.target.closest("[data-dmc-sluit]") || e.target.closest("[data-dmc-sluier]")) toon(r, false, true);
    else if (e.target.closest("[data-dmc-gelezen]")) {
      const li = e.target.closest("[data-dmc-it]");
      li.classList.add("${D}gelezen");
      const dot = li.querySelector("[data-dmc-dot]"); if (dot) dot.remove();
      const ac = li.querySelector(".${D}ac"); const bel = r.querySelector("[data-dmc-bel]");
      tel(r);
      if (ac) { ac.remove(); li.tabIndex = -1; li.focus({ preventScroll: true }); }
    } else if (r.dataset.dmc === "1" && open(r) && !e.target.closest("[data-dmc-paneel]")) toon(r, false, false);
  });
  document.addEventListener("keydown", (e) => {
    const r = root(e.target);
    if (!r || !open(r)) return;
    if (e.key === "Escape") { e.preventDefault(); toon(r, false, true); return; }
    if (e.key === "Tab" && r.dataset.dmc === "2") {
      const f = [...r.querySelector("[data-dmc-blad]").querySelectorAll("button, a[href], [tabindex='0']")].filter((x) => !x.hidden && !x.closest("[inert]"));
      if (!f.length) return;
      const eerst = f[0], laatst = f[f.length - 1];
      if (!r.querySelector("[data-dmc-blad]").contains(document.activeElement)) { e.preventDefault(); eerst.focus(); }
      else if (e.shiftKey && document.activeElement === eerst) { e.preventDefault(); laatst.focus(); }
      else if (!e.shiftKey && document.activeElement === laatst) { e.preventDefault(); eerst.focus(); }
    }
  });
  document.addEventListener("focusout", (e) => {
    const r = root(e.target);
    if (!r || r.dataset.dmc !== "1" || !open(r) || !e.relatedTarget) return;
    if (!paneel(r).contains(e.relatedTarget) && !r.querySelector("[data-dmc-bel]").contains(e.relatedTarget)) toon(r, false, false);
  });
  document.addEventListener("im-herspeel", (e) => {
    const r = e.target.querySelector ? e.target.querySelector("[data-dmc]") : null;
    if (!r) return;
    toon(r, false, false);
    void r.offsetWidth;
    setTimeout(() => toon(r, true, false), 120);
  });
  document.querySelectorAll("[data-dmc]").forEach((r) => { tel(r); toon(r, true, false); });
})();`;

const PAGINA = `<div class="${D}pagina" data-dmc-achter><div class="${D}blok"><h5>Omzet oktober</h5><p>€&nbsp;48.920,00</p></div><div class="${D}blok"><h5>Te ontvangen</h5><p>€&nbsp;7.315,25</p></div></div>`;

export const varianten = [
  diepte(
    "Zwevend meldingenpaneel",
    `<div class="${D}scene"><div class="${D}app" data-dmc="1"><div class="${D}balk"><span class="${D}merk">Studio Veld B.V.</span>${bel("im-d-meldingencentrum-b1", "im-d-meldingencentrum-p1", 2, 0)}</div>${PAGINA}<section class="${D}paneel" id="im-d-meldingencentrum-p1" data-dmc-paneel role="dialog" aria-labelledby="im-d-meldingencentrum-t1"><div class="${D}kop"><h4 id="im-d-meldingencentrum-t1">Meldingen <span class="${D}aantal" data-dmc-aantal>2 ongelezen</span></h4><button type="button" class="${D}sluit" data-dmc-sluit aria-label="Meldingen sluiten">×</button></div><ul class="${D}lijst">${BTW}${BANK}${BETAALD}</ul><a class="${D}voet" href="#meldingencentrum">Alle meldingen bekijken <span aria-hidden="true">→</span></a></section></div></div>`,
    "Het paneel zweeft op niveau 3 naast en boven de pagina op niveau 1: de blokken blijven links ervan zichtbaar, zodat de laagrelatie in rust te zien is. In het donkere thema zit de hoogte in een lichtere toon en een lichtere rand, omdat een schaduw daar wegvalt. De meldingen zijn kaarten die bij aanwijzen of focus een niveau omhoog komen. Gebruik dit op het bureaublad voor de bel in de kopbalk. Bel, Sluiten of Escape sluit het paneel en zet de focus terug op de bel; Gelezen markeert één melding en verlaagt de teller.",
  ),
  diepte(
    "Onderblad met sluier",
    `<div class="${D}scene"><div class="${D}tel" data-dmc="2"><div class="${D}balk" data-dmc-achter><span class="${D}merk">Studio Veld B.V.</span>${bel("im-d-meldingencentrum-b2", "im-d-meldingencentrum-p2", 2, 1)}</div>${PAGINA}<div class="${D}sluier" data-dmc-sluier aria-hidden="true"></div><section class="${D}blad" id="im-d-meldingencentrum-p2" data-dmc-blad role="dialog" aria-modal="true" aria-labelledby="im-d-meldingencentrum-t2"><span class="${D}greep" aria-hidden="true"></span><div class="${D}kop ${D}kop2"><h4 id="im-d-meldingencentrum-t2">Meldingen <span class="${D}aantal" data-dmc-aantal>2 ongelezen</span></h4><button type="button" class="${D}sluit" data-dmc-sluit aria-label="Meldingen sluiten">×</button></div><div class="${D}scroll"><p class="${D}sec">Nieuw</p><ul class="${D}lijst">${ICP}${BTW}</ul><p class="${D}sec">Eerder</p><ul class="${D}goot">${BETAALD}</ul></div><a class="${D}voet" href="#meldingencentrum">Alle meldingen bekijken <span aria-hidden="true">→</span></a></section></div></div>`,
    "Anders dan de lade zonder diepte werkt dit blad met drie lagen: een getinte sluier over de pagina, het blad op niveau 4 en daarin ongelezen meldingen verhoogd en gelezen of eerdere meldingen in een verzonken goot. De teller wordt kritiek bij een ongelezen blokkerende melding. De schaduw van het blad valt omhoog klein en omlaag breed (lichtbron boven); de sluier en de lichtere toon in donker dragen de hoogte. Wat erachter ligt is niet meer te bedienen. Escape, Sluiten of tikken op de sluier sluit het blad en zet de focus terug op de bel.",
  ),
];
