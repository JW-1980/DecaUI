// Kandidaat-component Kop en tekst (typografie). Ontwerp, geen implementatie in packages/ui (§2.1).
import { variant, staat } from "../runtime.mjs";

// Zet een zin om in woorden met een volgnummer (--i) voor een gespreide intrede.
const woorden = (tekst) =>
  tekst.split(" ").map((w, i) => `<span class="im-x-kop-w" style="--i:${i}">${w}</span>`).join(" ");

const icoon = `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 13h7M9 17h5"/></svg>`;
const hekje = `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M9 4 7 20M17 4l-2 16M4 9h16M3 15h16"/></svg>`;

export const css = `
/* Toestanden: typografie op de tokens text-headline-* en text-title-* uit packages/ui. */
.state .nw-kop-k1, .state .nw-kop-k2, .state .nw-kop-k3, .state .nw-kop-k4 { margin: 0; color: var(--on-surface); font-family: var(--font); font-weight: 600; overflow-wrap: anywhere; }
.state .nw-kop-k1 { font-size: 1.5rem; line-height: 2rem; letter-spacing: -.015em; }
.state .nw-kop-k2 { font-size: 1.25rem; line-height: 1.75rem; letter-spacing: -.01em; }
.state .nw-kop-k3 { font-size: 1rem; line-height: 1.5rem; letter-spacing: -.005em; }
.state .nw-kop-k4 { font-size: .875rem; line-height: 1.25rem; }
.nw-kop-stapel { display: grid; gap: 12px; min-width: 0; }
.nw-kop-rij { display: flex; align-items: baseline; gap: 10px; min-width: 0; }
.nw-kop-rij code { flex: none; min-width: 5.5rem; color: var(--on-surface-variant); font-family: var(--mono); font-size: .72rem; }
.nw-kop-icoon { display: flex; align-items: center; gap: 12px; min-width: 0; }
.nw-kop-icoon > span { display: inline-flex; flex: none; align-items: center; justify-content: center; width: 40px; height: 40px; border-radius: 10px; background: var(--surface-container); color: var(--primary); }
.nw-kop-icoon > div { min-width: 0; }
.state .nw-kop-lead { margin: 0; color: var(--on-surface); font-size: 1.125rem; line-height: 1.75rem; }
.state .nw-kop-p { margin: 0; color: var(--on-surface); font-size: .9375rem; line-height: 1.375rem; }
.state .nw-kop-klein { margin: 0; color: var(--on-surface-variant); font-size: .8125rem; line-height: 1.125rem; }
.state .nw-kop-gedempt { margin: 0; color: var(--on-surface-variant); font-size: .9375rem; line-height: 1.375rem; }
.state .nw-kop-cit { margin: 0; padding: 4px 0 4px 14px; border-left: 3px solid var(--primary); color: var(--on-surface); font-size: 1.0625rem; line-height: 1.6rem; font-style: italic; }
.state .nw-kop-cit footer { margin-top: 6px; color: var(--on-surface-variant); font-size: .8125rem; font-style: normal; }
.nw-kop-lees { max-width: 65ch; }
.nw-kop-meet { margin-top: 6px; border-top: 1px dashed var(--outline-variant); }
.nw-kop-smal { max-width: 280px; }
@media (max-width: 480px) {
  .state .nw-kop-k1 { font-size: 1.25rem; line-height: 1.75rem; }
  .state .nw-kop-k2 { font-size: 1.125rem; line-height: 1.5rem; }
}
.nw-kop-smal .nw-kop-k1 { font-size: 1.25rem; line-height: 1.75rem; }
.nw-kop-smal .nw-kop-k2 { font-size: 1.125rem; line-height: 1.5rem; }

/* Varianten */
.im-state .im-x-kop-h { margin: 0; color: var(--on-surface); font-family: var(--font); font-size: 1.5rem; line-height: 2rem; font-weight: 600; letter-spacing: -.015em; overflow-wrap: anywhere; min-width: 0; max-width: 100%; }
@media (max-width: 480px) { .im-state .im-x-kop-h { font-size: 1.25rem; line-height: 1.75rem; } }
.im-state .im-x-kop-vak { width: 100%; min-width: 0; }
.im-state .im-x-kop-p { margin: 8px 0 0; color: var(--on-surface-variant); font-size: .9375rem; line-height: 1.375rem; max-width: 65ch; }

/* 1 woord voor woord */
.im-x-kop-w { display: inline-block; animation: im-x-kop-woord .7s cubic-bezier(.2,.8,.2,1) both; animation-delay: calc(var(--i) * 90ms); }
@keyframes im-x-kop-woord { from { opacity: 0; transform: translateY(.45em); filter: blur(5px); } to { opacity: 1; transform: none; filter: blur(0); } }

/* 2 onderstreping die zich tekent */
.im-x-kop-u { position: relative; display: inline-block; }
.im-x-kop-u i { position: absolute; left: 0; right: 0; bottom: -.28em; height: .32em; transform-origin: left center; animation: im-x-kop-teken 1s .35s cubic-bezier(.2,.8,.2,1) both; }
.im-x-kop-u svg { display: block; width: 100%; height: 100%; }
@keyframes im-x-kop-teken { from { transform: scaleX(0); } to { transform: scaleX(1); } }

/* 3 verloop in de tekst: stil verloop van donkerblauw naar blauw (groot, AA); geen animatie */
.im-x-kop-verloop { color: #00288e; background: linear-gradient(90deg, #00288e 15%, #0051d5 55%, #1e40af 90%); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent; }
@media (forced-colors: active) { .im-x-kop-verloop { background: none; -webkit-text-fill-color: currentColor; color: CanvasText; } }

/* 4 markering die inschuift */
.im-x-kop-mark { position: relative; display: inline-block; background: none; color: inherit; z-index: 0; }
.im-x-kop-mark::before { content: ""; position: absolute; z-index: -1; left: -.2em; right: -.2em; top: 48%; bottom: 0; border-radius: 3px; background: #cfe0ff; transform-origin: left center; animation: im-x-kop-schuif .8s .3s cubic-bezier(.2,.8,.2,1) both; }
@keyframes im-x-kop-schuif { from { transform: scaleX(0); } to { transform: scaleX(1); } }
@media (forced-colors: active) { .im-x-kop-mark { background: Mark; color: MarkText; } .im-x-kop-mark::before { display: none; } }

/* 5 regel voor regel onthuld */
.im-x-kop-ln { display: block; overflow: hidden; padding-bottom: .12em; margin-bottom: -.12em; }
.im-x-kop-ln > span { display: block; animation: im-x-kop-op .8s cubic-bezier(.2,.8,.2,1) both; animation-delay: calc(var(--i) * 160ms); }
@keyframes im-x-kop-op { from { transform: translateY(105%); } to { transform: none; } }

/* 6 accentbalk groeit naast de kop */
.im-x-kop-balk { position: relative; padding-left: 16px; }
.im-x-kop-balk::before { content: ""; position: absolute; left: 0; top: 2px; bottom: 2px; width: 4px; border-radius: 2px; background: linear-gradient(180deg, #00288e, #316bf3); transform-origin: top center; animation: im-x-kop-groei .9s cubic-bezier(.2,.8,.2,1) both; }
@keyframes im-x-kop-groei { from { transform: scaleY(0); } to { transform: scaleY(1); } }
.im-x-kop-voor { display: block; margin-bottom: 4px; color: var(--primary); font-size: .72rem; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; animation: im-x-kop-vaag .6s .4s ease-out both; }
.im-x-kop-balk .im-x-kop-h, .im-x-kop-balk .im-x-kop-p { animation: im-x-kop-vaag .6s .55s ease-out both; }
@keyframes im-x-kop-vaag { from { opacity: 0; transform: translateX(-8px); } to { opacity: 1; transform: none; } }

/* 7 ankerlink */
.im-x-kop-ankerkop { display: flex; align-items: center; gap: 4px; flex-wrap: wrap; }
.im-x-kop-ank { display: inline-flex; align-items: center; justify-content: center; width: 44px; height: 44px; padding: 0; border: 0; border-radius: 8px; background: transparent; color: var(--primary); cursor: pointer; opacity: .55; transition: opacity .2s, transform .25s cubic-bezier(.2,.8,.2,1), background-color .2s; }
.im-x-kop-ankerkop:hover .im-x-kop-ank, .im-x-kop-ank:focus-visible, .im-x-kop-ank:active, .im-x-kop-klaar .im-x-kop-ank { opacity: 1; background: var(--surface-container); }
.im-x-kop-ank:focus-visible { outline: 2px solid var(--secondary); outline-offset: 2px; }
.im-x-kop-klaar .im-x-kop-ank { transform: rotate(-12deg) scale(1.08); }
.im-x-kop-status { min-height: 1.25rem; margin: 2px 0 0; color: var(--primary); font-size: .8125rem; font-weight: 600; opacity: 0; transform: translateY(-4px); transition: opacity .25s, transform .25s; }
.im-x-kop-klaar .im-x-kop-status { opacity: 1; transform: none; }

/* 8 kerncijfer in de kop */
.im-x-kop-cijfer { display: block; color: var(--primary); font-variant-numeric: tabular-nums; }
.im-x-kop-spoor { height: 4px; margin-top: 10px; border-radius: 2px; background: var(--surface-container); overflow: hidden; }
.im-x-kop-spoor i { display: block; height: 100%; width: 100%; border-radius: 2px; background: linear-gradient(90deg, #00288e, #316bf3); transform-origin: left center; transform: scaleX(.72); animation: im-x-kop-vul 1.1s cubic-bezier(.2,.8,.2,1) both; }
@keyframes im-x-kop-vul { from { transform: scaleX(0); } to { transform: scaleX(.72); } }
.im-x-kop-meta { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 10px; margin-top: 8px; color: var(--on-surface-variant); font-size: .8125rem; }

@media (prefers-reduced-motion: reduce) {
  .im-x-kop-w, .im-x-kop-u i, .im-x-kop-mark::before, .im-x-kop-ln > span, .im-x-kop-balk::before, .im-x-kop-voor, .im-x-kop-balk .im-x-kop-h, .im-x-kop-balk .im-x-kop-p, .im-x-kop-spoor i { animation: none !important; }
  .im-x-kop-ank, .im-x-kop-status { transition: none; }
}
`;

export const js = `(() => {
  // Ankerlink: kopieert de link naar de kop en meldt het resultaat in een statusregel (aria-live).
  let timer = 0;
  document.addEventListener("click", (e) => {
    const knop = e.target.closest && e.target.closest(".im-x-kop-ank");
    if (!knop) return;
    const vak = knop.closest(".im-x-kop-ankerkop");
    const status = vak && vak.querySelector(".im-x-kop-status");
    const link = location.href.split("#")[0] + "#" + knop.dataset.anker;
    const meld = (tekst) => {
      if (!status) return;
      status.textContent = tekst; vak.classList.add("im-x-kop-klaar");
      clearTimeout(timer); timer = setTimeout(() => vak.classList.remove("im-x-kop-klaar"), 2400);
    };
    try {
      navigator.clipboard.writeText(link).then(() => meld("Link naar deze kop gekopieerd."), () => meld("Kopiëren is niet gelukt. Kopieer de link uit de adresbalk."));
    } catch (fout) { meld("Kopiëren is niet gelukt. Kopieer de link uit de adresbalk."); }
  });
})();`;

export const sectie = {
  titel: "Kop en tekst",
  doel: "De typografie van de app: koppen (niveau en visuele grootte los van elkaar), inleiding, alinea, kleine en gedempte tekst en het citaat, op de tokens `text-headline-*`, `text-title-*` en `text-body-*`. Nog geen component in packages/ui; nu los gebouwd in 298 bestanden met losse `<h1>` tot `<h6>`, met 33 klassencombinaties op `<h2>` en 59 op `<h3>` (o.a. apps/web/src/paginas/BtwXbrlKaart.tsx, apps/web/src/paginas/TransitoriaPagina.tsx).",
  props: [
    ["Kop · niveau", "1 | 2 | 3 | 4 | 5 | 6", "Het echte koppenniveau voor de documentstructuur (`h1` tot `h6`). Bepaalt niets aan het uiterlijk."],
    ["Kop · grootte", "'headline-lg' | 'headline-md' | 'headline-sm' | 'title-lg' | 'title-md'", "De visuele grootte, los van het niveau. Standaard volgt zij het niveau: 1 = lg, 2 = md, 3 = sm, 4 = title-lg, 5 en 6 = title-md."],
    ["Kop · icoon", "ReactNode", "Optioneel icoon links van de kop in een vak van 40px; decoratief (`aria-hidden`)."],
    ["Kop · as", "ElementType", "Wisselt het element zonder het uiterlijk te wijzigen, bijvoorbeeld `p` in een kaart zonder eigen kopniveau."],
    ["Tekst · variant", "'inleiding' | 'body' | 'klein' | 'label'", "Inleiding (18/28), alinea (15/22), kleine tekst (13/18) of label."],
    ["Tekst · gedempt", "boolean", "Gebruikt `on-surface-variant`; contrast blijft minstens 4,5:1."],
    ["Tekst · regellengte", "'smal' | 'leesbaar' | 'vrij'", "Beperkt een alinea tot ongeveer 65 tekens (`65ch`); standaard `leesbaar` voor lopende tekst."],
    ["Citaat", "{ bron?: string }", "`blockquote` met een balk links; de bron staat in een `footer`."],
    ["Responsief", "automatisch", "Op een telefoon (tot 480px) worden `headline-lg` en `headline-md` één stap kleiner; tekstgrootte van de gebruiker (rem) blijft leidend."],
  ],
  staten: [
    staat("Kopniveaus", `<div class="nw-kop-stapel"><div class="nw-kop-rij"><code>headline-lg</code><h4 class="nw-kop-k1">Jaarafsluiting 2026</h4></div><div class="nw-kop-rij"><code>headline-md</code><h5 class="nw-kop-k2">Openstaande posten</h5></div><div class="nw-kop-rij"><code>headline-sm</code><h6 class="nw-kop-k3">Debiteuren ouder dan 60 dagen</h6></div><div class="nw-kop-rij"><code>title-md</code><h6 class="nw-kop-k4">Toelichting bij de saldi</h6></div></div>`, "De vier groottes met echte koppen; niveau en grootte zijn los van elkaar: de grootte volgt het ontwerp, het niveau de structuur."),
    staat("Kop met icoon", `<div class="nw-kop-icoon"><span>${icoon}</span><div><h4 class="nw-kop-k2">Btw-aangifte vierde kwartaal</h4><p class="nw-kop-klein">Tijdvak 1 oktober tot en met 31 december 2026</p></div></div>`, "Het icoon is decoratief; de kop draagt de betekenis. Kop en ondertitel blijven bij elkaar."),
    staat("Lange kop breekt af", `<h4 class="nw-kop-k2">Correctie van de voorbelasting op representatiekosten en relatiegeschenken van het derde kwartaal</h4>`, "Een lange kop breekt af in plaats van buiten de kaart te lopen (`overflow-wrap: anywhere`); geen afkapping met puntjes."),
    staat("Inleiding, alinea, klein en gedempt", `<div class="nw-kop-stapel"><p class="nw-kop-lead">Hier ziet u in één oogopslag wat er voor de aangifte nog moet gebeuren.</p><p class="nw-kop-p">De rekenkern bepaalt de bedragen. Een voorstel van de assistent wordt pas een boeking nadat u akkoord geeft.</p><p class="nw-kop-gedempt">Laatst bijgewerkt op 25 november 2026, 09:14.</p><p class="nw-kop-klein">Bedragen zijn in euro&#39;s, exclusief btw, tenzij anders vermeld.</p></div>`, "Vier tekstvarianten: inleiding 18/28, alinea 15/22, gedempt en klein 13/18. Gedempte tekst haalt minstens 4,5:1."),
    staat("Citaat en maximale regellengte", `<div class="nw-kop-stapel"><blockquote class="nw-kop-cit">Een administratie is pas af als iemand anders haar kan volgen.<footer>Uit de werkwijze van de afdeling Financiën</footer></blockquote><p class="nw-kop-p nw-kop-lees">Lopende tekst blijft binnen ongeveer vijfenzestig tekens per regel, zodat grote schermen geen lange, vermoeiende regels tonen. Op een telefoon vult de tekst de breedte.</p></div>`, "Het citaat is een `blockquote` met bron in een `footer`; alinea&#39;s krijgen `max-width: 65ch`."),
    staat("Smal scherm (een stap kleiner)", `<div class="nw-kop-smal nw-kop-stapel"><h4 class="nw-kop-k1">Resultaat boekjaar 2026</h4><p class="nw-kop-p">Op 320 tot 480px worden de grote koppen een stap kleiner.</p></div>`, "Hier op 280px breed: `headline-lg` wordt 20px; woorden breken af en de pagina scrolt niet horizontaal."),
  ],
  verbeterpunten: [
    "Eén `Kop` met `niveau` en `grootte` los van elkaar vervangt de 33 klassencombinaties op `<h2>` en de 59 op `<h3>`; zo wisselt de grootte niet per scherm en blijft de documentstructuur juist.",
    "`Tekst` met drie varianten en `gedempt` vervangt de 515 klassencombinaties op `<p>`; contrast en regellengte (65ch) zitten er standaard in.",
    "Groottes schalen met de tekstgrootte van de gebruiker (rem) en met het scherm: op een telefoon één stap kleiner voor `display` en `headline`, zonder extra klassen per scherm.",
  ],
};

export const varianten = [
  variant("Woord voor woord", `<div class="im-x-kop-vak"><h4 class="im-x-kop-h">${woorden("Elke boeking heeft een bron")}</h4><p class="im-x-kop-p">De woorden komen één voor één in beeld; de kop is direct volledig leesbaar na een halve seconde.</p></div>`, "Woorden lichten gespreid op (opacity, transform, kleine vervaging). Speelt opnieuw met de knop; bij verminderde beweging staat alles direct."),
  variant("Onderstreping die zich tekent", `<div class="im-x-kop-vak"><h4 class="im-x-kop-h">Cijfers die <span class="im-x-kop-u">kloppen<i aria-hidden="true"><svg viewBox="0 0 120 10" preserveAspectRatio="none"><path d="M1 5 H119" fill="none" stroke="#316bf3" stroke-width="2.4" stroke-linecap="round"/></svg></i></span></h4><p class="im-x-kop-p">Een rechte lijn onder het sleutelwoord wordt in één beweging getrokken.</p></div>`, "De lijn onthult zich met scaleX van links naar rechts; de tekst staat er al en verandert niet."),
  variant("Verloop in de tekst", `<div class="im-x-kop-vak"><h4 class="im-x-kop-h"><span class="im-x-kop-verloop">Jaarrekening 2026 in zicht</span></h4><p class="im-x-kop-p">De kleur loopt rustig van donkerblauw naar blauw; het verloop staat stil.</p></div>`, "Stil verloop binnen de blauwe familie, zonder animatie; groot en vet, dus ruim boven 3:1. Bij geforceerde kleuren effen tekst."),
  variant("Markering schuift in", `<div class="im-x-kop-vak"><h4 class="im-x-kop-h">Controleer vóór u de <mark class="im-x-kop-mark">aangifte</mark> verstuurt</h4><p class="im-x-kop-p">Een lichtblauwe marker schuift achter het woord, zoals een stift op papier.</p></div>`, "Echt `mark`-element; de marker is een achtergrondlaag, de tekst blijft donker (contrast boven 14:1)."),
  variant("Regel voor regel onthuld", `<div class="im-x-kop-vak"><h4 class="im-x-kop-h"><span class="im-x-kop-ln"><span style="--i:0">Rustig boeken,</span></span><span class="im-x-kop-ln"><span style="--i:1">zonder verrassingen.</span></span></h4><p class="im-x-kop-p">Elke regel schuift omhoog uit een onzichtbaar masker.</p></div>`, "Maskerreveal per regel met transform; regels breken af op smalle schermen en blijven binnen de kaart."),
  variant("Accentbalk groeit", `<div class="im-x-kop-vak im-x-kop-balk"><span class="im-x-kop-voor">Btw-aangifte</span><h4 class="im-x-kop-h">Vierde kwartaal 2026</h4><p class="im-x-kop-p">Nog 3 punten te controleren voordat u kunt versturen.</p></div>`, "Voorkop, kop en tekst glijden in naast een balk die van boven naar beneden groeit; geeft hiërarchie aan een sectiekop."),
  variant("Ankerlink bij de kop", `<div class="im-x-kop-vak im-x-kop-ankerkop"><h4 class="im-x-kop-h" id="im-x-kop-a1">Btw-tarieven</h4><button type="button" class="im-x-kop-ank" data-anker="im-x-kop-a1" aria-label="Kopieer de link naar de kop Btw-tarieven">${hekje}</button><p class="im-x-kop-status" role="status"></p></div>`, "Altijd zichtbare, gedempte knop van 44px: kopieert de link naar deze kop en meldt het resultaat; werkt met toetsenbord, tik en muis."),
  variant("Kerncijfer in de kop", `<div class="im-x-kop-vak"><h4 class="im-x-kop-h">Omzet dit kwartaal <span class="im-x-kop-cijfer" data-im-tel="128450.00">€&nbsp;128.450,00</span></h4><div class="im-x-kop-spoor" aria-hidden="true"><i></i></div><p class="im-x-kop-meta"><span>72% van het kwartaaldoel</span></p></div>`, "Het bedrag telt rustig op; de eindwaarde staat ook zonder script in de tekst. De balk vult zich naar de verhouding."),
];
