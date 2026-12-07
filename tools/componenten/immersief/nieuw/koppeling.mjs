import { variant, staat } from "../runtime.mjs";

// Kandidaat-component Koppeling (tekstlink). Ontwerp, geen implementatie in packages/ui (CLAUDE.md §2.1).
const ext = `<svg class="nw-kp-ico" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" focusable="false"><path d="M6 3H3.5A1.5 1.5 0 0 0 2 4.5v8A1.5 1.5 0 0 0 3.5 14h8a1.5 1.5 0 0 0 1.5-1.5V10M9 2h5v5M14 2 7.5 8.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const pijl = `<svg class="nw-kp-pijl" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" focusable="false"><path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const vink = `<svg class="nw-kp-vink" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" focusable="false"><path d="m3 8.5 3.2 3.2L13 4.8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const nieuwVenster = `<span class="nw-kp-vh"> (opent in een nieuw venster)</span>`;

export const css = `
.nw-kp { color: var(--primary); text-decoration: underline; text-decoration-thickness: 1px; text-underline-offset: 3px; border-radius: 3px; overflow-wrap: anywhere; cursor: pointer; }
.nw-kp:hover { color: var(--secondary); text-decoration-thickness: 2px; }
.nw-kp:focus-visible, .nw-kp.nw-focus { outline: 3px solid var(--secondary); outline-offset: 2px; }
.nw-kp.nw-bezocht { color: #5a3d9a; }
.nw-kp-tekst { margin: 0; line-height: 1.65; overflow-wrap: anywhere; }
.nw-kp-los { display: inline-flex; align-items: center; gap: 6px; min-height: 44px; font-weight: 600; text-decoration: none; }
.nw-kp-los:hover { text-decoration: underline; }
.nw-kp-ico, .nw-kp-pijl, .nw-kp-vink { flex: none; display: inline-block; vertical-align: -2px; }
.nw-kp-ext { position: relative; display: inline; white-space: normal; }
.nw-kp-ext .nw-kp-ico { margin-left: 3px; }
.nw-kp-vh { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
.nw-kp-knop { display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 44px; max-width: 100%; padding: 0 16px; border-radius: 6px; border: 1px solid var(--outline); background: var(--surface-lowest); font-weight: 600; text-decoration: none; text-align: center; }
.nw-kp-knop:hover { background: var(--surface-low); text-decoration: none; }
.nw-kp-knop.nw-kp-vol { background: var(--primary); border-color: transparent; color: #fff; }
.nw-kp-knop.nw-kp-vol:hover { background: var(--primary-container); color: #fff; }
.nw-kp-uit { color: var(--on-surface-variant); text-decoration: underline dotted; text-underline-offset: 3px; cursor: not-allowed; }
.nw-kp-reden { display: block; margin-top: 2px; color: var(--on-surface-variant); font-size: .8rem; }
.nw-kp-smal { max-width: 240px; padding: 8px 10px; border: 1px dashed var(--outline-variant); border-radius: 8px; }
.nw-kp-kolom { display: grid; gap: 10px; justify-items: start; min-width: 0; max-width: 100%; }

/* Varianten */
.im-x-koppeling-groei { position: relative; display: inline-block; color: var(--primary); font-weight: 600; text-decoration: none; padding-bottom: 2px; border-radius: 3px; overflow-wrap: anywhere; }
.im-x-koppeling-groei::before, .im-x-koppeling-groei::after { content: ""; position: absolute; left: 0; right: 0; bottom: 0; height: 2px; border-radius: 2px; }
.im-x-koppeling-groei::before { background: #b9c8f5; }
.im-x-koppeling-groei::after { background: linear-gradient(90deg, #00288e, #316bf3); transform: scaleX(.35); transform-origin: left; transition: transform .45s cubic-bezier(.2,.8,.2,1); }
.im-x-koppeling-groei:hover::after, .im-x-koppeling-groei:focus-visible::after, .im-x-koppeling-groei.im-aan::after { transform: scaleX(1); }
.im-x-koppeling-groei:focus-visible { outline: 3px solid var(--secondary); outline-offset: 3px; }
.im-x-koppeling-groei.im-herspeelt::after { animation: im-x-koppeling-teken 1.4s cubic-bezier(.2,.8,.2,1) both; }
@keyframes im-x-koppeling-teken { from { transform: scaleX(0); } to { transform: scaleX(1); } }

.im-x-koppeling-pijl { display: inline-flex; align-items: center; gap: 8px; min-height: 44px; font-weight: 600; text-decoration: none; color: var(--primary); }
.im-x-koppeling-pijl .nw-kp-pijl { animation: im-x-koppeling-duw 2.2s cubic-bezier(.4,0,.2,1) 2; }
.im-x-koppeling-pijl:focus-visible { outline: 3px solid var(--secondary); outline-offset: 2px; border-radius: 4px; }
@keyframes im-x-koppeling-duw { 0%, 55%, 100% { transform: translateX(0); } 75% { transform: translateX(5px); } }

.im-x-koppeling-ext { position: relative; display: inline-flex; align-items: center; gap: 8px; min-height: 44px; padding: 0 12px 0 10px; border-radius: 999px; background: #eef2ff; color: var(--primary); font-weight: 600; text-decoration: none; max-width: 100%; }
.im-x-koppeling-ext .nw-kp-ico { animation: im-x-koppeling-uit 2.4s cubic-bezier(.4,0,.2,1) 2; transform-origin: center; }
.im-x-koppeling-ext:focus-visible { outline: 3px solid var(--secondary); outline-offset: 2px; }
.im-x-koppeling-ext small { color: var(--on-surface-variant); font-weight: 500; }
@keyframes im-x-koppeling-uit { 0%, 60%, 100% { transform: translate(0, 0); } 78% { transform: translate(2px, -2px); } }

.im-x-koppeling-stift { position: relative; display: inline-block; padding: 0 3px; color: var(--primary); text-decoration: none; font-weight: 600; background: linear-gradient(transparent 58%, #dbe6ff 58%); border-radius: 2px; overflow: hidden; vertical-align: bottom; line-height: 1.5; }
.im-x-koppeling-stift::after { content: ""; position: absolute; inset: 0; background: linear-gradient(100deg, transparent 30%, rgba(255,255,255,.75) 50%, transparent 70%); transform: translateX(-120%); animation: im-x-koppeling-veeg 2.4s ease-in-out 2; pointer-events: none; }
.im-x-koppeling-stift:focus-visible { outline: 3px solid var(--secondary); outline-offset: 2px; }
@keyframes im-x-koppeling-veeg { 0%, 55% { transform: translateX(-120%); } 85%, 100% { transform: translateX(120%); } }

.im-x-koppeling-knop { position: relative; overflow: hidden; isolation: isolate; color: var(--primary); }
.im-x-koppeling-knop.nw-kp-knop { border-color: #9db4ee; background: linear-gradient(180deg, #fff, #f1f5ff); }
.im-x-koppeling-knop:focus-visible { outline: 3px solid var(--secondary); outline-offset: 2px; }
.im-x-koppeling-magneetvak { display: inline-block; max-width: 100%; padding: 6px; }

.im-x-koppeling-gelezen { display: inline-flex; align-items: center; gap: 8px; min-height: 44px; color: var(--primary); font-weight: 600; text-decoration: underline; text-underline-offset: 3px; max-width: 100%; }
.im-x-koppeling-gelezen .nw-kp-vink { opacity: 0; transform: scale(.4); transition: opacity .3s, transform .4s cubic-bezier(.2,.8,.2,1); }
.im-x-koppeling-gelezen[data-gelezen="true"] { color: #5a3d9a; }
.im-x-koppeling-gelezen[data-gelezen="true"] .nw-kp-vink { opacity: 1; transform: scale(1); }
.im-x-koppeling-gelezen:focus-visible { outline: 3px solid var(--secondary); outline-offset: 2px; border-radius: 4px; }
.im-x-koppeling-status { margin: 0; color: var(--on-surface-variant); font-size: .8rem; }

.im-x-koppeling-voorbeeld { position: relative; max-width: 100%; }
.im-x-koppeling-kaart { margin-top: 8px; padding: 10px 12px; max-width: 280px; border: 1px solid var(--outline-variant); border-radius: 10px; background: #fff; font-size: .85rem; opacity: 0; transform: translateY(-4px); pointer-events: none; transition: opacity .25s, transform .3s cubic-bezier(.2,.8,.2,1); }
.im-x-koppeling-voorbeeld:focus-within .im-x-koppeling-kaart, .im-x-koppeling-voorbeeld.im-aan .im-x-koppeling-kaart { opacity: 1; transform: none; }
.im-x-koppeling-bedrag { white-space: nowrap; }
.im-x-koppeling-kaart b { display: block; color: var(--on-surface); }
.im-x-koppeling-kaart span { color: var(--on-surface-variant); }
.im-x-koppeling-voorbeeld a.nw-kp { position: relative; display: inline-block; }
.im-x-koppeling-voorbeeld a.nw-kp::after { content: ""; position: absolute; inset: -13px 0; }
.im-x-koppeling-voorbeeld button.nw-kp { border: 0; background: transparent; font: inherit; padding: 0; text-align: left; }

.im-x-koppeling-tegel { position: relative; display: flex; align-items: center; gap: 12px; width: 100%; max-width: 340px; min-height: 64px; padding: 12px 14px; border: 1px solid var(--outline-variant); border-radius: 12px; background: #fff; color: var(--on-surface); text-decoration: none; overflow: hidden; }
.im-x-koppeling-tegel:hover, .im-x-koppeling-tegel:focus-visible { border-color: #9db4ee; background: radial-gradient(circle 120px at var(--mx, 50%) var(--my, 50%), rgba(49,107,243,.14), transparent 70%), #fff; }
.im-x-koppeling-tegel:focus-visible { outline: 3px solid var(--secondary); outline-offset: 2px; }
.im-x-koppeling-tegel > span:first-child { flex: 1; min-width: 0; overflow-wrap: anywhere; }
.im-x-koppeling-tegel b { display: block; color: var(--primary); }
.im-x-koppeling-tegel small { color: var(--on-surface-variant); }
.im-x-koppeling-tegel .nw-kp-pijl { color: var(--primary); transition: transform .35s cubic-bezier(.2,.8,.2,1); }
.im-x-koppeling-tegel:hover .nw-kp-pijl, .im-x-koppeling-tegel:focus-visible .nw-kp-pijl { transform: translateX(4px); }

@media (prefers-reduced-motion: reduce) { .im-x-koppeling-pijl .nw-kp-pijl, .im-x-koppeling-ext .nw-kp-ico, .im-x-koppeling-stift::after { animation: none !important; } }
`;

export const js = `(() => {
  // Demolinks navigeren niet weg van de catalogus.
  document.addEventListener("click", (e) => {
    const a = e.target.closest && e.target.closest("[data-nw-demo]");
    if (!a) return;
    e.preventDefault();
    if (a.hasAttribute("data-nw-gelezen")) {
      a.dataset.gelezen = "true";
      const st = a.closest("figure") && a.closest("figure").querySelector(".im-x-koppeling-status");
      if (st) st.textContent = "Gelezen: de link is bezocht gemarkeerd (vinkje en paarse kleur, niet alleen kleur).";
    }
    if (a.classList.contains("im-x-koppeling-groei")) a.classList.toggle("im-aan");
    const vb = a.closest(".im-x-koppeling-voorbeeld");
    if (vb) vb.classList.toggle("im-aan");
  });
  document.addEventListener("im-herspeel", (e) => {
    const fig = e.target;
    fig.querySelectorAll(".im-x-koppeling-groei").forEach((a) => { a.classList.remove("im-aan", "im-herspeelt"); void a.offsetWidth; a.classList.add("im-herspeelt"); });
    fig.querySelectorAll("[data-nw-gelezen]").forEach((a) => { a.dataset.gelezen = "false"; });
    fig.querySelectorAll(".im-x-koppeling-voorbeeld").forEach((v) => v.classList.remove("im-aan"));
    const st = fig.querySelector(".im-x-koppeling-status");
    if (st) st.textContent = "Nog niet gelezen.";
  });
})();`;

const a = (tekst, extra = "") => `<a class="nw-kp ${extra}" href="#nw-koppeling-demo" data-nw-demo>${tekst}</a>`;

export const sectie = {
  titel: "Koppeling",
  doel: "Tekstlink naar een andere pagina, een onderdeel of een extern adres: in lopende tekst, los, extern met aanduiding of als knop gestileerd. Nog geen component in packages/ui; nu los gebouwd als losse `<a href>` in 130 bestanden (o.a. apps/web/src/paginas/AiCloudWizard.tsx, apps/web/src/paginas/btwHulp.tsx, apps/web/src/app/IkWil.tsx).",
  props: [
    ["href", "string", "Verplicht adres; een hash-route (`#/instellingen/ai`) blijft in de app, een volledig adres is extern."],
    ["children", "ReactNode", "Linktekst; beschrijft de bestemming, nooit alleen *hier* of *klik*."],
    ["variant", "'inline' | 'los' | 'knop' | 'terug'", "Inline: onderstreept in lopende tekst. Los: eigen regel met pijl, 44px hoog. Knop: gestileerd als `Knop`, maar blijft een link. Terug: pijl naar links."],
    ["extern", "boolean", "Zet `rel=\"noopener noreferrer\"`, `target=\"_blank\"`, het icoon en de verborgen tekst *opent in een nieuw venster*."],
    ["download", "boolean | string", "Download in plaats van navigatie; toont de bestandsnaam en grootte in de tekst."],
    ["uitgeschakeld", "boolean", "Wordt een `span` met `aria-disabled=\"true\"` (een `<a>` zonder `href`); de reden staat zichtbaar in tekst."],
    ["Toetsenbord", "Tab, Enter", "Enter volgt de link; zichtbare focusring van 3px; bezochte inline-link krijgt een tweede signaal naast kleur."],
  ],
  staten: [
    staat("In lopende tekst", `<p class="nw-kp-tekst">U heeft nog twee conceptfacturen. Open het overzicht ${a("openstaande posten")} of ga naar de ${a("AI-instellingen")} om de aanbieder te wijzigen.</p>`, "Onderstreept met 1px lijn, 3px afstand; aanraakdoel is vrijgesteld omdat de link in een zin staat."),
    staat("Los (eigen regel)", `<div class="nw-kp-kolom"><a class="nw-kp nw-kp-los" href="#nw-koppeling-demo" data-nw-demo>Alle facturen bekijken ${pijl}</a><a class="nw-kp nw-kp-los" href="#nw-koppeling-demo" data-nw-demo><svg class="nw-kp-pijl" style="transform:scaleX(-1)" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" focusable="false"><path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg> Terug naar relaties</a></div>`, "Zelfstandige link: 44px hoog, vet, onderstreping pas bij hover en focus; richtingspijl is decoratief."),
    staat("Extern met aanduiding", `<p class="nw-kp-tekst">Lees de toelichting op <a class="nw-kp nw-kp-ext" href="https://www.belastingdienst.nl" target="_blank" rel="noopener noreferrer">belastingdienst.nl${ext}${nieuwVenster}</a> voordat u de aangifte indient.</p>`, "Pijlicoon plus verborgen tekst *opent in een nieuw venster*; `rel=noopener noreferrer` is vast."),
    staat("Als knop gestileerd", `<div class="nw-kp-kolom"><a class="nw-kp nw-kp-knop nw-kp-vol" href="#nw-koppeling-demo" data-nw-demo>Naar de btw-aangifte</a><a class="nw-kp nw-kp-knop" href="#nw-koppeling-demo" data-nw-demo>Bekijk bankkoppeling</a></div>`, "Navigatie blijft een link (rechtsklik, nieuw tabblad, middelste muisknop); alleen een actie is een `Knop`."),
    staat("Bezocht", `<p class="nw-kp-tekst">U las de ${a("handleiding Btw-aangifte", "nw-bezocht")} al; de kleur verschuift naar paars en de pagina vermeldt het ook in tekst: <span class="muted">gelezen op 12 november 2026</span>.</p>`, "Alleen bij `inline`; kleurverschil is niet het enige signaal."),
    staat("Uitgeschakeld (met reden)", `<p class="nw-kp-tekst"><span class="nw-kp-uit" role="link" aria-disabled="true">Peppol-bezorging openen</span><span class="nw-kp-reden">Beschikbaar zodra een toegangspunt is gekoppeld.</span></p>`, "Geen `href`, niet focusbaar; de reden staat zichtbaar, niet alleen in een tooltip."),
    staat("Focus (toetsenbord)", `<p class="nw-kp-tekst">Volgende stap: ${a("bankrekening koppelen", "nw-focus")}.</p>`, "Focusring van 3px in `--secondary`, 2px afstand."),
    staat("Smal scherm (320px)", `<div class="nw-kp-smal"><p class="nw-kp-tekst">Zie ${a("https://voorbeeld.example/een/heel/lange/documentatie/adres-dat-afbreekt")} voor de toelichting.</p></div>`, "Lange adressen breken af (`overflow-wrap: anywhere`); geen horizontale scroll."),
  ],
  verbeterpunten: [
    "Eén component vervangt 130 losse `<a>`-bouwsels met uiteenlopende focusring, onderstreping en 44px-raakzone.",
    "Regels voor externe links (`rel`, nieuw venster, verborgen tekst, icoon) staan op één plek en kunnen niet meer worden vergeten.",
    "Een uitgeschakelde link krijgt altijd een zichtbare reden en bezocht-markering heeft een tweede signaal naast kleur.",
  ],
};

export const varianten = [
  variant("Uitgroeiende streep", `<p class="nw-kp-tekst">Bekijk de <a class="im-x-koppeling-groei" href="#nw-koppeling-demo" data-nw-demo>openstaande posten</a> van deze maand.</p>`, "Een tweede streep groeit van links naar rechts bij hover, focus of tik; de ruststand (korte streep) is altijd zichtbaar. Alleen transform."),
  variant("Duwende pijl", `<a class="im-x-koppeling-pijl" href="#nw-koppeling-demo" data-nw-demo>Naar het dashboard ${pijl}</a>`, "De pijl geeft twee keer een kleine duw naar rechts als wenk dat dit doorloopt en blijft daarna rustig; Opnieuw afspelen herhaalt het."),
  variant("Externe link", `<a class="im-x-koppeling-ext" href="https://www.kvk.nl" target="_blank" rel="noopener noreferrer"><span>kvk.nl <small>Handelsregister</small></span>${ext}${nieuwVenster}</a>`, "Pilvorm met zacht blauw vlak; het icoon schuift twee keer schuin omhoog en blijft daarna stil. De aanduiding staat ook in verborgen tekst."),
  variant("Markeerstift", `<p class="nw-kp-tekst">Controleer de <a class="im-x-koppeling-stift" href="#nw-koppeling-demo" data-nw-demo>btw-instellingen</a> voor u verder gaat.</p>`, "Onderliggende markeerstift in de blauwe familie met een lichtveld dat twee keer langsglijdt; goed voor één belangrijke link in een zin."),
  variant("Magneetknop", `<span class="im-x-koppeling-magneetvak" data-im-magneet="8" data-im-rimpel style="position:relative;overflow:hidden;border-radius:10px"><a class="nw-kp nw-kp-knop im-x-koppeling-knop" href="#nw-koppeling-demo" data-nw-demo>Open de aangifte</a></span>`, "Knop-link trekt licht mee met de aanwijzer en geeft een rimpel bij klikken; op touch werkt alleen de rimpel."),
  variant("Gelezen-markering", `<div class="nw-kp-kolom"><a class="im-x-koppeling-gelezen" href="#nw-koppeling-demo" data-nw-demo data-nw-gelezen data-gelezen="false">Handleiding Kruisposten ${vink}</a><p class="im-x-koppeling-status" role="status">Nog niet gelezen.</p></div>`, "Na klikken schuift een vinkje in en wordt de link paars; de statustekst meldt het ook. Opnieuw afspelen zet terug."),
  variant("Voorbeeldkaart", `<div class="im-x-koppeling-voorbeeld"><a class="nw-kp" href="#nw-koppeling-demo" data-nw-demo aria-describedby="im-x-koppeling-vb">Factuur 2026-0142</a><div class="im-x-koppeling-kaart" id="im-x-koppeling-vb" role="note"><b>Factuur 2026-0142</b><span>Bakkerij De Hoek B.V. &middot; <span class="im-x-koppeling-bedrag">€&nbsp;1.234,56</span> &middot; vervalt 3 december 2026</span></div></div>`, "Een kaartje met de bestemming schuift in bij focus of tik, niet alleen bij hover; de kaart is alleen een voorbeeld van de bestemming."),
  variant("Linktegel", `<a class="im-x-koppeling-tegel" data-im-spot href="#nw-koppeling-demo" data-nw-demo><span><b>Bankkoppeling instellen</b><small>Importeer afschriften automatisch</small></span>${pijl}</a>`, "Hele tegel is de link; een zacht lichtveld volgt de aanwijzer en de pijl schuift op. Zonder aanwijzer blijft de tegel rustig."),
];
