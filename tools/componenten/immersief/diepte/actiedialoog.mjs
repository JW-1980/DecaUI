// Actiedialoog: twee varianten met diepte (verzoek operator 25-11-2026). Ontwerpverkenning (status ONTWERP).
// 1 Venster uit zijn knop: een modaal venster (niveau 4, tweelaagse schaduw van boven) groeit uit de knop die het opende,
//   de pagina eronder (niveau 1) wordt gedimd en kan niet worden bediend; bezig blokkeert sluiten, een fout schudt niet maar
//   blijft staan, na gelukt zakt het venster terug en verandert de pagina van uitkomst.
// 2 Vel uit de rij: de rij in de lijst tilt boven de sluier uit en er komt een verhoogd vel onder uit, met gevolgen als kaartjes
//   die uitwaaieren; de gevaar-knop zakt in bij indrukken.
// Alleen transform en opacity bewegen; schaduwen staan vast of vooraf op ::after. De demo voert niets uit en verzendt niets (I7).
import { diepte } from "../runtime.mjs";

const X = "im-d-actiedialoog-";

export const css = `
.${X}raam {
  --${X}grond: light-dark(var(--surface-low), var(--surface-lowest));
  --${X}vel: light-dark(var(--surface-lowest), var(--surface-low));
  --${X}venster: light-dark(var(--surface-lowest), var(--surface-high));
  --${X}rand: light-dark(transparent, color-mix(in srgb, var(--on-surface) 12%, transparent));
  position: relative; display: grid; grid-template: 1fr / minmax(0, 1fr); width: 100%; min-height: 340px; box-sizing: border-box;
  padding: 14px; border: 1px solid var(--outline-variant); border-radius: 12px; overflow: hidden; isolation: isolate;
  background: var(--${X}grond); font-size: .86rem; text-align: left;
}
.${X}raam > * { grid-area: 1 / 1; min-width: 0; }
.${X}raam p { margin: 0; }
.${X}raam :focus-visible { outline: 3px solid var(--secondary); outline-offset: 2px; }
.${X}raam .btn, .${X}raam .icon-btn { min-height: 44px; }
.${X}raam .icon-btn { min-width: 44px; }
/* Niveau 1: het vel van de pagina. */
.${X}vel { position: relative; z-index: 0; align-self: start; box-sizing: border-box; padding: 12px; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--${X}vel); box-shadow: inset 0 1px 0 var(--${X}rand), 0 1px 2px #0f2a5c15, 0 1px 3px #0f2a5c1a; transform-origin: 50% 0; transition: transform .5s cubic-bezier(.2,.8,.2,1); }
.${X}vel-kop { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 6px 10px; margin-bottom: 8px; }
.${X}vel-kop strong { font-size: .95rem; }
.${X}regels { margin: 0 0 12px; padding: 0; list-style: none; display: grid; }
.${X}regels li { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 2px 10px; padding: 6px 0; border-bottom: 1px solid var(--outline-variant); }
.${X}bedrag { white-space: nowrap; font-variant-numeric: tabular-nums; }
.${X}uitkomst { margin-top: 10px; color: var(--on-surface-variant); font-size: .8rem; }
.${X}raam .${X}uitkomst-nieuw { display: none; }
.${X}raam[data-uitkomst="gelukt"] .${X}uitkomst-oud { display: none; }
.${X}raam[data-uitkomst="gelukt"] .${X}uitkomst-nieuw { display: inline-flex; }
.${X}raam [data-ads-open][aria-disabled="true"] { color: var(--on-disabled); cursor: not-allowed; }
/* Optillen bij aanwijzen of focus, indrukken bij klikken: de hogere schaduw staat vooraf op ::after. */
.${X}til { position: relative; transition: transform .25s cubic-bezier(.2,.8,.2,1); }
.${X}til::after { content: ""; position: absolute; inset: -1px; border-radius: inherit; box-shadow: 0 2px 4px #0f2a5c15, 0 4px 12px #0f2a5c1f; opacity: 0; transition: opacity .25s ease; pointer-events: none; }
.${X}til:hover:not(:disabled):not([aria-disabled="true"]), .${X}til:focus-visible { transform: translateY(-2px); }
.${X}til:hover:not(:disabled):not([aria-disabled="true"])::after, .${X}til:focus-visible::after { opacity: 1; }
.${X}til:active:not(:disabled):not([aria-disabled="true"]) { transform: translateY(1px) scale(.98); }
.${X}til:active:not(:disabled):not([aria-disabled="true"])::after { opacity: 0; }
.${X}til:disabled { cursor: not-allowed; }
/* Sluier achter het venster. */
.${X}sluier { position: absolute; inset: 0; margin: -14px; z-index: 1; background: color-mix(in srgb, var(--color-overlay) 26%, transparent); opacity: 0; visibility: hidden; transition: opacity .4s ease, visibility 0s .4s; }
.${X}raam:not([data-stand="dicht"]) .${X}sluier { opacity: 1; visibility: visible; transition: opacity .4s ease, visibility 0s; }
.${X}raam[data-stand="bezig"] .${X}sluier { cursor: progress; }
/* Niveau 4: het venster. */
.${X}raam .dialog.${X}venster { position: relative; z-index: 2; align-self: center; justify-self: center; width: 100%; max-width: 30rem; box-sizing: border-box; background: var(--${X}venster); box-shadow: inset 0 1px 0 var(--${X}rand), 0 8px 16px #0f2a5c1a, 0 24px 56px #0f2a5c26; opacity: 0; visibility: hidden; transform: translateY(10px) scale(.92); transform-origin: var(--${X}ox, 50%) var(--${X}oy, 100%); transition: transform .5s cubic-bezier(.2,.8,.2,1), opacity .35s ease, visibility 0s .5s; }
.${X}raam:not([data-stand="dicht"]) .dialog.${X}venster { opacity: 1; visibility: visible; transform: none; transition: transform .5s cubic-bezier(.2,.8,.2,1), opacity .35s ease, visibility 0s; }
.${X}raam .dialog-head { padding: 10px 6px 10px 14px; align-items: flex-start; }
.${X}raam .dialog-head > div { min-width: 0; }
.${X}raam .dialog-head h4 { font-size: .95rem; overflow-wrap: break-word; }
.${X}raam .dialog-head .muted { margin-top: 4px; font-size: .82rem; }
.${X}raam .dialog-body { display: grid; gap: 10px; padding: 0 14px; }
.${X}raam .dialog-body:empty { display: none; }
.${X}raam .dialog-foot { flex-wrap: wrap; padding: 12px 14px; }
.${X}raam .dialog-foot .btn { flex: 1 1 8rem; min-width: 0; }
.${X}raam .dialog-foot .btn { position: relative; }
/* Verzonken meldingsvlak: fijne binnenschaduw bovenaan. */
.${X}raam .alert { font-size: .84rem; box-shadow: inset 0 1px 2px #0f2a5c1a; }
.${X}fout, .${X}klaar { display: none; }
.${X}raam[data-stand="fout"] .${X}fout { display: block; animation: ${X}op .4s cubic-bezier(.2,.8,.2,1) both; }
.${X}raam[data-stand="gelukt"] .${X}klaar { display: flex; animation: ${X}op .4s cubic-bezier(.2,.8,.2,1) both; }
@keyframes ${X}op { from { opacity: 0; transform: translateY(6px); } }
.${X}klaar { align-items: center; gap: 8px; color: var(--succes-tekst); font-weight: 600; }
.${X}vink { position: relative; flex: none; width: 24px; height: 24px; border: 1px solid var(--succes-rand); border-radius: 50%; background: var(--succes-vlak); }
.${X}vink::after { content: ""; position: absolute; left: 8px; top: 4px; width: 5px; height: 10px; border: solid var(--succes-tekst); border-width: 0 2px 2px 0; transform: rotate(45deg); }
.${X}status { color: var(--on-surface-variant); font-size: .8rem; }
.${X}status:empty { display: none; }
.${X}spin { display: none; flex: none; width: 16px; height: 16px; margin-right: 8px; border: 2px solid currentColor; border-right-color: transparent; border-radius: 50%; opacity: .8; }
.${X}raam[data-stand="bezig"] .${X}spin { display: inline-block; animation: ${X}draai .8s linear infinite; }
@keyframes ${X}draai { to { transform: rotate(360deg); } }
.${X}raam[data-stand="gelukt"] [data-ads-bevestig] { display: none; }
.${X}a-klaar, .${X}raam[data-stand="gelukt"] .${X}a-std { display: none; }
.${X}raam[data-stand="gelukt"] .${X}a-klaar { display: inline; }
.${X}raam .icon-btn:disabled { color: var(--on-disabled); cursor: not-allowed; background: transparent; }

/* Variant 2: vel uit de rij. De rij tilt boven de sluier uit (niveau 3), het vel komt eronder uit (niveau 3 popover), de gevolgen waaieren uit. */
.${X}lijst { min-height: 600px; --${X}kaart: light-dark(var(--surface-low), var(--surface-lowest)); }
.${X}lijst .${X}vel { z-index: auto; }
.${X}rijen { margin: 0; padding: 0; list-style: none; display: grid; gap: 8px; }
.${X}rij { position: relative; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 6px 10px; padding: 8px 10px; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--${X}vel); }
.${X}rij > div { min-width: 0; display: grid; gap: 2px; }
.${X}rij-act { z-index: 2; transition: transform .35s cubic-bezier(.2,.8,.2,1); }
.${X}rij-act::after { content: ""; position: absolute; inset: -1px; border-radius: inherit; box-shadow: 0 4px 8px #0f2a5c1a, 0 12px 28px #0f2a5c26; opacity: 0; transition: opacity .35s ease; pointer-events: none; }
.${X}raam:not([data-stand="dicht"]) .${X}rij-act { transform: translateY(-2px); }
.${X}raam:not([data-stand="dicht"]) .${X}rij-act::after { opacity: 1; }
.${X}raam.${X}lijst .dialog.${X}venster { position: absolute; grid-area: auto; z-index: 3; left: 14px; right: 14px; top: var(--${X}top, 120px); width: auto; max-width: 30rem; margin-inline: auto; transform: translateY(-12px) scale(.96); transform-origin: 50% 0; box-shadow: inset 0 1px 0 var(--${X}rand), 0 4px 8px #0f2a5c1a, 0 12px 28px #0f2a5c26; }
.${X}raam.${X}lijst:not([data-stand="dicht"]) .dialog.${X}venster { transform: none; }
.${X}gevolgen { margin: 0; padding: 0; list-style: none; display: grid; gap: 8px; }
.${X}gevolg { position: relative; display: flex; flex-wrap: wrap; align-items: baseline; gap: 0 8px; padding: 6px 10px; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--${X}kaart); box-shadow: 0 1px 2px #0f2a5c15, 0 1px 3px #0f2a5c1a; transform: translateY(calc(var(--i) * -44px)) scale(.94); opacity: 0; transition: transform .5s cubic-bezier(.2,.8,.2,1) calc(var(--i) * 70ms), opacity .3s ease calc(var(--i) * 70ms); }
.${X}gevolg:nth-child(1) { z-index: 3; } .${X}gevolg:nth-child(2) { z-index: 2; } .${X}gevolg:nth-child(3) { z-index: 1; }
.${X}raam:not([data-stand="dicht"]) .${X}gevolg { transform: none; opacity: 1; }
.${X}gevolg span { color: var(--on-surface-variant); font-size: .8rem; }
/* De gevaar-knop zakt in bij indrukken: een fijne binnenschaduw bovenaan in plaats van een hoge schaduw. */
.${X}diep:active:not(:disabled) { box-shadow: inset 0 2px 4px #0f2a5c33; }

@media (prefers-reduced-motion: reduce) {
  .${X}raam *, .${X}raam *::before, .${X}raam *::after { transition-duration: 0s !important; animation-duration: 0s !important; transition-delay: 0s !important; }
}
`;

export const js = `
(() => {
  const X = "${X}";
  const rustig = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const zetStand = (raam, s) => {
    raam.dataset.stand = s;
    const d = raam.querySelector("." + X + "venster");
    const bezig = s === "bezig";
    d.setAttribute("aria-busy", bezig ? "true" : "false");
    for (const b of raam.querySelectorAll("[data-ads-annuleer], [data-ads-sluit]")) b.disabled = bezig;
    const bev = raam.querySelector("[data-ads-bevestig]");
    bev.disabled = bezig;
    raam.querySelector("[data-ads-label]").textContent = bezig ? raam.dataset.bezigknop : s === "fout" ? "Opnieuw proberen" : raam.dataset.knop;
    raam.querySelector("[data-ads-status]").textContent = bezig ? raam.dataset.bezig : "";
    const opener = raam.querySelector("[data-ads-open]");
    // De focusval en het modale gedrag gelden pas nadat de gebruiker het venster heeft geopend; in rust blijft de catalogus bedienbaar.
    const actief = raam.dataset.actief === "1" && s !== "dicht";
    raam.querySelector("." + X + "vel").inert = actief;
    d.setAttribute("aria-modal", actief ? "true" : "false");
    opener.setAttribute("aria-expanded", s !== "dicht" ? "true" : "false");
    const gedaan = raam.dataset.uitkomst === "gelukt";
    if (gedaan) opener.setAttribute("aria-disabled", "true"); else opener.removeAttribute("aria-disabled");
    opener.querySelector("[data-ads-openlabel]").textContent = gedaan ? raam.dataset.gedaan : raam.dataset.opener;
    plaats(raam);
  };
  // Variant 2: het vel komt direct onder de rij die de handeling opende.
  const plaats = (raam) => {
    const rij = raam.querySelector("[data-ads-rij]");
    if (!rij) return;
    const r = rij.getBoundingClientRect(), k = raam.getBoundingClientRect();
    if (!r.height) return;
    raam.style.setProperty("--" + X + "top", Math.round(r.bottom - k.top - raam.clientTop + 8 + (raam.dataset.stand === "dicht" ? 0 : 2)) + "px");
  };
  const open = (raam) => {
    if (raam.dataset.uitkomst === "gelukt") return;
    const d = raam.querySelector("." + X + "venster"), o = raam.querySelector("[data-ads-open]");
    // Eerst meten, dan schrijven: het venster groeit uit het midden van de knop die het opende.
    const r = o.getBoundingClientRect(), b = d.getBoundingClientRect();
    const ox = b.width ? Math.min(Math.max((r.left + r.width / 2 - b.left) / b.width * 100, 0), 100) : 50;
    const oy = b.height ? Math.min(Math.max((r.top + r.height / 2 - b.top) / b.height * 100, 0), 100) : 100;
    d.style.setProperty("--" + X + "ox", ox + "%");
    d.style.setProperty("--" + X + "oy", oy + "%");
    delete raam.dataset.gefaald;
    raam.dataset.actief = "1";
    zetStand(raam, "klaar");
    const f = raam.querySelector("[data-ads-begin]");
    setTimeout(() => f.focus({ preventScroll: true }), rustig ? 0 : 60);
  };
  const sluit = (raam) => {
    if (raam.dataset.stand === "bezig") { raam.querySelector("[data-ads-status]").textContent = "Even geduld: sluiten kan pas als de handeling klaar is."; return; }
    if (raam.dataset.stand === "dicht") return;
    delete raam.dataset.actief;
    zetStand(raam, "dicht");
    raam.querySelector("[data-ads-open]").focus({ preventScroll: true });
  };
  const start = (raam) => {
    if (raam.dataset.stand === "bezig") return;
    raam.dataset.actief = "1";
    zetStand(raam, "bezig");
    raam.querySelector("." + X + "venster").focus({ preventScroll: true });
    clearTimeout(raam._t);
    raam._t = setTimeout(() => {
      if (!raam.dataset.gefaald && raam.dataset.fouteerst) {
        raam.dataset.gefaald = "1";
        zetStand(raam, "fout");
        raam.querySelector("[data-ads-bevestig]").focus({ preventScroll: true });
      } else {
        raam.dataset.uitkomst = "gelukt";
        zetStand(raam, "gelukt");
        raam.querySelector("[data-ads-annuleer]").focus({ preventScroll: true });
      }
    }, rustig ? 200 : 1500);
  };
  const focusbaar = (d) => [...d.querySelectorAll("button, input, a[href]")].filter((x) => !x.disabled && getComputedStyle(x).display !== "none");
  for (const raam of document.querySelectorAll("." + X + "raam")) {
    raam.addEventListener("click", (e) => {
      const t = e.target;
      if (t.closest("[data-ads-open]")) { open(raam); return; }
      if (t.closest("[data-ads-annuleer], [data-ads-sluit]") || t.classList.contains(X + "sluier")) { sluit(raam); return; }
      if (t.closest("[data-ads-bevestig]")) start(raam);
    });
    raam.addEventListener("keydown", (e) => {
      if (raam.dataset.stand === "dicht") return;
      if (e.key === "Escape") { e.preventDefault(); sluit(raam); return; }
      if (e.key !== "Tab" || raam.dataset.actief !== "1") return;
      const d = raam.querySelector("." + X + "venster"), f = focusbaar(d);
      if (!f.length) { e.preventDefault(); d.focus({ preventScroll: true }); return; }
      if (!d.contains(document.activeElement)) { e.preventDefault(); f[0].focus({ preventScroll: true }); }
      else if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus({ preventScroll: true }); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus({ preventScroll: true }); }
    });
    const fig = raam.closest("figure");
    if (fig) fig.addEventListener("im-herspeel", () => {
      clearTimeout(raam._t);
      delete raam.dataset.uitkomst;
      delete raam.dataset.actief;
      zetStand(raam, "dicht");
      setTimeout(() => { if (fig.classList.contains("im-actief") || rustig) open(raam); else zetStand(raam, "klaar"); }, rustig ? 0 : 450);
    });
    zetStand(raam, "klaar");
    addEventListener("resize", () => plaats(raam));
  }
})();
`;

const venster = ({ id, titel, tekst, knop, label, gevaar = false, gevolgen = "", klaar }) =>
  `<div class="dialog ${X}venster" role="dialog" aria-modal="true" tabindex="-1" aria-labelledby="${id}-t" aria-describedby="${id}-o" aria-busy="false">
<div class="dialog-head"><div><h4 id="${id}-t">${titel}</h4><p class="muted" id="${id}-o">${tekst}</p></div><button type="button" class="icon-btn" aria-label="Sluiten" data-ads-sluit>×</button></div>
<div class="dialog-body">${gevolgen}<div class="alert alert-kritiek ${X}fout" role="alert"><strong>De actie is niet gelukt.</strong><p>De cloud is niet bereikbaar. Er is niets gewijzigd; probeer het zo opnieuw.</p></div><p class="${X}klaar"><span class="${X}vink" aria-hidden="true"></span><span>${klaar}</span></p><p class="${X}status" role="status" data-ads-status></p></div>
<div class="dialog-foot"><button type="button" class="btn btn-secondary ${X}til" data-ads-annuleer${gevaar ? " data-ads-begin" : ""}><span class="${X}a-std">Annuleren</span><span class="${X}a-klaar">Sluiten</span></button><button type="button" class="btn ${gevaar ? `btn-danger ${X}diep` : "btn-primary"} ${X}til" data-ads-bevestig${gevaar ? "" : " data-ads-begin"}><span class="${X}spin" aria-hidden="true"></span><span data-ads-label>${label}</span></button></div></div>`;

const venster1 = `<div class="${X}raam" data-stand="klaar" data-knop="Aanzetten" data-bezigknop="Bezig met aanzetten…" data-bezig="Het dossier wordt aangezet…" data-fouteerst="1" data-opener="Dossier aanzetten…" data-gedaan="Dossier staat aan">
<div class="${X}vel"><div class="${X}vel-kop"><strong>Bakkerij De Molen</strong><span class="badge badge-neutraal ${X}uitkomst-oud">Dossier uit</span><span class="badge badge-succes ${X}uitkomst-nieuw">Dossier aan</span></div><ul class="${X}regels"><li><span>Openstaand</span><span class="${X}bedrag">€&nbsp;1.234,56</span></li><li><span>Laatst bijgewerkt</span><span>12-11-2026</span></li></ul><button type="button" class="btn btn-secondary ${X}til" data-ads-open aria-haspopup="dialog" aria-expanded="true"><span data-ads-openlabel>Dossier aanzetten…</span></button><p class="${X}uitkomst"><span class="${X}uitkomst-oud">Het dossier is nog niet gedeeld met de klant.</span><span class="${X}uitkomst-nieuw">De klant kan het dossier nu openen.</span></p></div>
<div class="${X}sluier" aria-hidden="true"></div>
${venster({ id: `${X}v1`, titel: "Dossier van Bakkerij De Molen aanzetten?", tekst: "De klant kan het dossier daarna openen.", knop: "Aanzetten", label: "Aanzetten", klaar: "Het dossier staat aan." })}
</div>`;

const gevolgen2 = `<ul class="${X}gevolgen" aria-label="Gevolgen"><li class="${X}gevolg" style="--i:0"><strong>Contract</strong><span>Wordt alleen-lezen.</span></li><li class="${X}gevolg" style="--i:1"><strong>Voorwaarden en schema</strong><span>Blijven bewaard.</span></li><li class="${X}gevolg" style="--i:2"><strong>Terugdraaien</strong><span>Is niet mogelijk.</span></li></ul>`;

const venster2 = `<div class="${X}raam ${X}lijst" data-stand="klaar" data-knop="Vervallen verklaren" data-bezigknop="Bezig…" data-bezig="Het contract wordt vervallen verklaard…" data-opener="Vervallen verklaren…" data-gedaan="Contract vervallen">
<div class="${X}vel"><div class="${X}vel-kop"><strong>Leasecontracten</strong></div><ul class="${X}rijen"><li class="${X}rij ${X}rij-act" data-ads-rij><div><strong>Lease personenauto</strong><span class="${X}bedrag">€&nbsp;489,00 per maand</span></div><span class="badge badge-neutraal ${X}uitkomst-oud">Actief</span><span class="badge badge-aandacht ${X}uitkomst-nieuw">Vervallen</span><button type="button" class="btn btn-secondary ${X}til" data-ads-open aria-haspopup="dialog" aria-expanded="true"><span data-ads-openlabel>Vervallen verklaren…</span></button></li><li class="${X}rij"><div><strong>Printer lease</strong><span class="${X}bedrag">€&nbsp;59,00 per maand</span></div><span class="badge badge-neutraal">Actief</span></li><li class="${X}rij"><div><strong>Kantoorpand huur</strong><span class="${X}bedrag">€&nbsp;2.250,00 per maand</span></div><span class="badge badge-neutraal">Actief</span></li></ul></div>
<div class="${X}sluier" aria-hidden="true"></div>
${venster({ id: `${X}v2`, titel: "Lease vervallen verklaren?", tekst: "Dit kan niet worden teruggedraaid.", knop: "Vervallen verklaren", label: "Vervallen verklaren", gevaar: true, gevolgen: gevolgen2, klaar: "Het contract is vervallen." })}
</div>`;

export const varianten = [
  diepte(
    "Venster uit zijn knop",
    venster1,
    "Het venster is het hoogste niveau: een scherpe contactschaduw en een brede, zachte schaduw. Het groeit uit de knop die het opende, terwijl de pagina eronder achter een sluier komt en niet meer te bedienen is. Tijdens de handeling zijn Annuleren, Sluiten, Esc en de sluier uitgezet; een foutregel blijft staan met Opnieuw proberen, en na gelukt toont de pagina de uitkomst met tekst. Gebruik dit voor een bevestiging op een brede pagina.",
  ),
  diepte(
    "Vel uit de rij",
    venster2,
    "De rij van het contract tilt boven de sluier uit (hoogte 3) en een verhoogd vel komt eronder uit, zodat duidelijk blijft over welke regel het gaat. De gevolgen waaieren als kaartjes uit; de gevaar-knop tilt op bij aanwijzen en zakt in bij indrukken. Annuleren krijgt de beginfocus. Na gelukt toont de rij de uitkomst met tekst en is de actie niet opnieuw aan te bieden. De schaduw valt naar beneden, met de lichtbron van boven. Het venster verandert niets: de demo toont alleen de uitkomst, verzenden of boeken doet de gebruiker zelf.",
  ),
];
