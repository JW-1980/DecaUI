// Documentviewer met diepte: twee varianten op de opbouw van nieuw/documentviewer.mjs (kop, werkbalk, documentvlak,
// bladen met papier) met dezelfde inhoud, maat en bediening. De bediening van zoomen en draaien komt uit het script
// van die kandidaat (event delegation op de klassen nw-documentviewer-…); dit bestand voegt alleen de diepte toe en,
// het bladeren (variant 1: de doelpagina komt onder de zwevende werkbalk uit; variant 2: door de stapel). De viewer
// toont alleen: hij rekent niets en leest niets uit.
// Schaduwen: tweelaags van boven, #0f2a5c op lage dekking; de hogere schaduw staat vooraf op een pseudo-element en
// alleen opacity en transform bewegen. Tonale hoogte via light-dark(): in een donker kleurschema is de ondergrond het
// donkerst, het vel lichter en de werkbalk het lichtst. Alle voorbeeldgegevens zijn verzonnen.
import { diepte } from "../runtime.mjs";

const N = "nw-documentviewer";
const D = "im-d-documentviewer";

const PAD = {
  min: "M5 12h14",
  plus: "M12 5v14M5 12h14",
  draai: "M20 11a8 8 0 1 0-2.3 5.7M20 4v7h-7",
  links: "M15 6l-6 6 6 6",
  rechts: "M9 6l6 6-6 6",
  down: "M12 4v11M7 10l5 5 5-5M5 20h14",
};
const ic = (n) => `<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false"><path d="${PAD[n]}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const knop = (dv, label, icoon, uit = false) =>
  `<button type="button" class="${N}-k" data-dv="${dv}" aria-label="${label}" title="${label}"${uit ? " disabled" : ""}>${ic(icoon)}</button>`;

const factuur1 = () => `<div class="${N}-dkop"><div><p class="${N}-dnaam">Drukkerij Lindeboom</p><p class="${N}-dklein">Voorbeeldstraat 12, 1234 AB Voorbeeldstad</p></div><p class="${N}-dsoort">Factuur</p></div>
<dl class="${N}-dgeg"><div><dt>Factuurnummer</dt><dd>2026-118</dd></div><div><dt>Factuurdatum</dt><dd>14-11-2026</dd></div><div><dt>Aan</dt><dd>Bakkerij De Hoek</dd></div></dl>
<table class="${N}-dtab"><thead><tr><th scope="col">Omschrijving</th><th scope="col">Bedrag</th></tr></thead><tbody>
<tr><td>Visitekaartjes, 500 stuks</td><td>€&nbsp;85,00</td></tr><tr><td>Folders A5, 1.000 stuks</td><td>€&nbsp;240,00</td></tr><tr><td>Ontwerp en opmaak</td><td>€&nbsp;87,50</td></tr></tbody>
<tfoot><tr><td>Subtotaal</td><td>€&nbsp;412,50</td></tr><tr><td>Btw</td><td>€&nbsp;86,63</td></tr><tr class="${N}-dtot"><td>Totaal</td><td>€&nbsp;499,13</td></tr></tfoot></table>
<p class="${N}-dvoet">Pagina 1 van 2</p>`;
const balk = (b) => `<span class="${N}-dlijn" style="width:${b}%"></span>`;
const factuur2 = () => `<p class="${N}-dnaam">Leveringsvoorwaarden</p><div class="${N}-dtekst">${[96, 88, 92, 70, 95, 84, 60].map(balk).join("")}</div>
<p class="${N}-dklein">Op deze levering zijn de algemene voorwaarden van Drukkerij Lindeboom van toepassing.</p><div class="${N}-dtekst">${[90, 94, 76, 52].map(balk).join("")}</div><p class="${N}-dvoet">Pagina 2 van 2</p>`;

const papier = (n) => `<article class="${N}-papier" aria-label="Pagina ${n} van 2">${n === 1 ? factuur1() : factuur2()}</article>`;

/** De werkbalk van de kandidaat, met dezelfde knoppen en dezelfde volgorde. */
const werkbalk = (id, zoom, klasse = "") =>
  `<div class="${N}-bed${klasse}" role="toolbar" aria-label="Bediening van het document" aria-controls="${id}-vlak"><span class="${N}-groep">${knop("uit", "Uitzoomen", "min", zoom <= 50)}<output class="${N}-z" aria-live="polite" aria-label="Zoom">${zoom}%</output>${knop("in", "Inzoomen", "plus")}${knop("draai", "Een kwartslag draaien", "draai")}<a class="${N}-k" href="#${id}" data-dv="download" aria-label="Factuur-2026-118.pdf downloaden" title="Downloaden">${ic("down")}</a></span><span class="${N}-groep">${knop("vorige", "Vorige pagina", "links", true)}<span class="${N}-p"><span class="${N}-pw">Pagina </span><span class="${N}-pnr">1</span> van 2</span>${knop("volgende", "Volgende pagina", "rechts")}</span></div>`;
const titel = `<p class="${N}-titel"><span class="badge badge-neutraal">PDF</span><span class="${N}-naam">Factuur-2026-118.pdf</span></p>`;
const vlak = (id, inhoud) =>
  `<div class="${N}-vlak" id="${id}-vlak" role="region" tabindex="0" aria-label="Factuur 2026-118 van Drukkerij Lindeboom">${inhoud}</div>`;

// 1. Vellen op een verzonken ondergrond, met een zwevende werkbalk die hoger komt zodra de pagina eronder schuift.
const grond = () => {
  const id = `${D}-1`;
  const bladen = [1, 2].map((n) => `<div class="${N}-blad" data-pagina="${n}" style="--ar:0.7071;--z:1;--r:0deg">${papier(n)}</div>`).join("");
  return `<section class="${N} ${D}-grond" id="${id}" aria-label="Brondocument" data-zoom="100" data-draai="0" data-pagina="1"><div class="${N}-kop">${titel}</div><div class="${N}-romp ${D}-romp">${werkbalk(id, 100, ` ${D}-balk`)}${vlak(id, `<div class="${N}-stapel">${bladen}</div>`)}</div></section>`;
};

// 2. Pagina's als een stapel vellen; bladeren pakt het bovenste vel op en legt het onderop.
const pak = () => {
  const id = `${D}-2`;
  const bladen = [1, 2].map((n) => `<div class="${N}-blad ${D}-vel${n === 1 ? ` ${D}-boven` : ""}" data-vel="${n}" style="--ar:0.7071;--z:.75;--r:0deg;--diep:${n - 1};z-index:${3 - n}"${n === 1 ? "" : ' aria-hidden="true"'}>${papier(n)}</div>`).join("");
  return `<section class="${N} ${D}-pak" id="${id}" aria-label="Brondocument" data-zoom="75" data-draai="0" data-pagina="1"><div class="${N}-kop">${titel}${werkbalk(id, 75)}</div><div class="${N}-romp">${vlak(id, `<div class="${N}-stapel ${D}-hoop">${bladen}</div>`)}</div></section>`;
};

// Schaduwniveaus (lichtbron van boven): 1 rust, 2 opgetild, 3 zwevend paneel, 4 opgepakt.
const S1 = "0 1px 2px rgba(15,42,92,.10), 0 1px 3px rgba(15,42,92,.08)";
const S2 = "0 2px 4px rgba(15,42,92,.08), 0 4px 12px rgba(15,42,92,.10)";
const S3 = "0 4px 8px rgba(15,42,92,.10), 0 12px 28px rgba(15,42,92,.14)";
const S4 = "0 8px 16px rgba(15,42,92,.10), 0 24px 56px rgba(15,42,92,.16)";
const BOOG = "cubic-bezier(.2,.8,.2,1)";

export const css = `
/* 1. Vellen op een ondergrond met zwevende werkbalk */
.${D}-grond .${N}-kop { position: relative; z-index: 3; }
.${D}-romp { position: relative; container-type: inline-size; }
/* De werkbalk ligt in het vlak; het vlak is daarom zo veel hoger als de werkbalk (--balk), zodat onder de werkbalk even
   veel pagina in beeld is als in het origineel (330 px). scroll-padding houdt focus en scrollIntoView onder de balk. */
.${D}-grond .${N}-vlak { --balk: 110px; --dv-h: calc(330px + var(--balk)); padding: calc(var(--balk) + 4px) 14px 18px; scroll-padding-top: calc(var(--balk) + 8px); background: light-dark(var(--surface-container), var(--surface)); box-shadow: inset 0 2px 4px -1px rgba(15,42,92,.14), inset 0 1px 1px rgba(15,42,92,.06); }
@container (min-width: 440px) { .${D}-grond .${N}-vlak { --balk: 64px; } }
.${D}-grond .${N}-stapel { gap: 18px; }
.${D}-grond .${N}-papier { border-color: var(--outline-variant); box-shadow: ${S2}; }
/* De pagina waar de teller op staat ligt iets hoger; de hogere schaduw staat klaar op ::after. */
.${D}-grond .${N}-blad { transition: transform .4s ${BOOG}; }
.${D}-grond .${N}-blad::after { content: ""; position: absolute; inset: 0; border-radius: 2px; pointer-events: none; box-shadow: ${S3}; opacity: 0; transition: opacity .4s ${BOOG}; }
.${D}-grond[data-pagina="1"] .${N}-blad[data-pagina="1"], .${D}-grond[data-pagina="2"] .${N}-blad[data-pagina="2"] { transform: translateY(-2px); }
.${D}-grond[data-pagina="1"] .${N}-blad[data-pagina="1"]::after, .${D}-grond[data-pagina="2"] .${N}-blad[data-pagina="2"]::after { opacity: 1; }
/* De werkbalk zweeft als effen kaart boven de ondergrond (geen glas over lopende tekst). */
.${D}-balk { position: absolute; z-index: 2; top: 10px; left: 10px; right: 10px; width: fit-content; max-width: calc(100% - 20px); margin-inline: auto; justify-content: center; gap: 0 6px; padding: 2px 4px; border: 1px solid var(--outline-variant); border-radius: 12px; background: light-dark(var(--surface-lowest), var(--surface-high)); box-shadow: ${S2}; transition: transform .35s ${BOOG}; }
.${D}-balk::after { content: ""; position: absolute; inset: -1px; border-radius: inherit; pointer-events: none; box-shadow: ${S4}; opacity: 0; transition: opacity .35s ${BOOG}; }
.${D}-balk .${N}-groep + .${N}-groep { padding-left: 6px; border-left: 1px solid var(--outline-variant); }
@container (max-width: 439.98px) { .${D}-balk .${N}-groep + .${N}-groep { padding-left: 0; border-left: 0; border-top: 1px solid var(--outline-variant); } }
.${D}-grond.${D}-onder .${D}-balk { transform: translateY(-1px); }
.${D}-grond.${D}-onder .${D}-balk::after { opacity: 1; }

/* 2. Pagina's als stapel vellen */
.${D}-pak .${N}-vlak { padding: 14px 12px; background: light-dark(var(--surface-low), var(--surface)); }
.${D}-hoop { display: grid; padding: 4px 14px 18px 4px; perspective: 1200px; }
.${D}-vel { grid-area: 1 / 1; justify-self: center; transform: translate(calc(var(--diep, 0) * 8px), calc(var(--diep, 0) * 10px)) rotate(calc(var(--diep, 0) * .9deg)); transition: transform .45s ${BOOG}; }
.${D}-vel .${N}-papier { border-color: var(--outline-variant); box-shadow: ${S1}; }
.${D}-vel::before, .${D}-vel::after { content: ""; position: absolute; inset: 0; border-radius: 2px; pointer-events: none; opacity: 0; }
.${D}-vel::before { box-shadow: ${S2}; transition: opacity .45s ${BOOG}; }
.${D}-vel::after { box-shadow: ${S4}; transition: opacity .25s ${BOOG}; }
.${D}-boven::before { opacity: 1; }
.${D}-vel.${D}-opgepakt::after { opacity: 1; }

/* Donker kleurschema: een hoger vlak is lichter (ondergrond --surface, vel --surface-container, werkbalk
   --surface-high), en omdat de schaduw bijna wegvalt, blijft de hoogte ook zichtbaar als lichtere rand. De
   tekstlijnen op het vel krijgen een tint boven die van het vel. */
.${D}-grond .${N}-papier, .${D}-vel .${N}-papier { background: light-dark(var(--surface-lowest), var(--surface-container)); }
.${D}-grond .${N}-dlijn, .${D}-vel .${N}-dlijn { background: light-dark(var(--surface-container), var(--surface-high)); }
.${D}-balk, .${D}-grond .${N}-papier, .${D}-vel .${N}-papier { border-color: light-dark(var(--outline-variant), var(--outline)); }
.${D}-boven .${N}-papier, .${D}-grond.${D}-onder .${D}-balk { border-color: light-dark(var(--outline-variant), var(--on-surface-variant)); }

@media (prefers-reduced-motion: reduce) {
  .${D}-grond .${N}-blad, .${D}-grond .${N}-blad::after, .${D}-balk, .${D}-balk::after, .${D}-vel, .${D}-vel::before, .${D}-vel::after { transition: none !important; }
}
`;

export const js = `(() => {
  const N = "${N}", D = "${D}";
  const rustig = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const BOOG = "cubic-bezier(.2,.8,.2,1)";

  // 1. De werkbalk komt een niveau hoger (alleen schaduw en transform) zodra de pagina eronder schuift.
  document.addEventListener("scroll", (e) => {
    const vlak = e.target;
    if (!vlak.classList || !vlak.classList.contains(N + "-vlak")) return;
    const v = vlak.closest("." + D + "-grond");
    if (v) v.classList.toggle(D + "-onder", vlak.scrollTop > 4);
  }, true);

  // 2. Bladeren door de stapel: het bovenste vel gaat opzij en onderop, het volgende komt boven.
  const rust = (diep) => "translate(" + diep * 8 + "px," + diep * 10 + "px) rotate(" + diep * 0.9 + "deg)";
  const orden = (v, n) => {
    v.querySelectorAll("." + D + "-vel").forEach((b) => {
      const boven = Number(b.dataset.vel) === n;
      b.style.setProperty("--diep", boven ? "0" : "1");
      b.style.zIndex = boven ? "2" : "1";
      b.classList.toggle(D + "-boven", boven);
      if (boven) b.removeAttribute("aria-hidden"); else b.setAttribute("aria-hidden", "true");
    });
  };
  const teller = (v, n, max) => {
    const t = v.querySelector("." + N + "-pnr"); if (t) t.textContent = n;
    const vorige = v.querySelector('[data-dv="vorige"]'), volgende = v.querySelector('[data-dv="volgende"]');
    const zet = (k, uit, ander) => {
      if (!k) return;
      if (uit && document.activeElement === k && ander) ander.focus({ preventScroll: true });
      k.disabled = uit;
    };
    zet(vorige, false); zet(volgende, false);
    zet(vorige, n <= 1, volgende); zet(volgende, n >= max, vorige);
  };
  async function blader(v, n) {
    const vellen = [...v.querySelectorAll("." + D + "-vel")];
    const oud = Number(v.dataset.pagina || 1);
    if (n === oud || n < 1 || n > vellen.length || v._dBezig) return;
    v.dataset.pagina = n;
    teller(v, n, vellen.length);
    const weg = vellen.find((b) => Number(b.dataset.vel) === oud);
    if (rustig || !weg || !weg.animate) { orden(v, n); return; }
    v._dBezig = true;
    const opzij = "translate(" + (n > oud ? "-14%" : "14%") + ",-10px) rotate(" + (n > oud ? -2.5 : 2.5) + "deg)";
    weg.style.zIndex = "3";
    weg.classList.add(D + "-opgepakt");
    const uit = weg.animate([{ transform: rust(0) }, { transform: opzij }], { duration: 280, easing: BOOG, fill: "forwards" });
    try { await uit.finished; } catch (_) {}
    orden(v, n);
    weg.classList.remove(D + "-opgepakt");
    const terug = weg.animate([{ transform: opzij }, { transform: rust(1) }], { duration: 380, easing: BOOG });
    uit.cancel();
    try { await terug.finished; } catch (_) {}
    v._dBezig = false;
  }
  document.addEventListener("click", (e) => {
    const k = e.target.closest && e.target.closest('[data-dv="vorige"],[data-dv="volgende"]');
    const v = k && k.closest("." + D + "-pak");
    if (!v || k.disabled) return;
    const nu = Number(v.dataset.pagina || 1);
    blader(v, k.dataset.dv === "volgende" ? nu + 1 : nu - 1);
  });

  // 1. Vorige en Volgende pagina: de werkbalk ligt in het vlak, dus de doelpagina schuift tot net onder de werkbalk
  // (het script van de kandidaat rekent zonder werkbalk). In de vangfase, zodat alleen deze afhandeling loopt.
  document.addEventListener("click", (e) => {
    const k = e.target.closest && e.target.closest('[data-dv="vorige"],[data-dv="volgende"]');
    const v = k && k.closest("." + D + "-grond");
    if (!v) return;
    e.stopPropagation();
    if (k.disabled) return;
    const vlak = v.querySelector("." + N + "-vlak"), balk = v.querySelector("." + D + "-balk");
    const bladen = [...vlak.querySelectorAll("." + N + "-blad[data-pagina]")];
    const nu = Number(v.dataset.pagina || 1);
    const n = Math.min(bladen.length, Math.max(1, k.dataset.dv === "volgende" ? nu + 1 : nu - 1));
    const b = bladen.find((x) => Number(x.dataset.pagina) === n);
    if (!b) return;
    vlak.scrollTo({ top: Math.max(0, b.offsetTop - ((balk ? balk.offsetHeight : 0) + 10 + 12)), behavior: rustig ? "auto" : "smooth" });
    v.dataset.pagina = n;
    teller(v, n, bladen.length);
  }, true);

  // Opnieuw afspelen: variant 1 schuift de pagina even onder de werkbalk door; variant 2 tilt het bovenste vel op.
  document.addEventListener("im-herspeel", (e) => {
    const fig = e.target;
    if (rustig || !fig.querySelector) return;
    const grond = fig.querySelector("." + D + "-grond");
    if (grond) {
      const vlak = grond.querySelector("." + N + "-vlak");
      clearTimeout(grond._dT);
      vlak.scrollTo({ top: 120, behavior: "smooth" });
      grond._dT = setTimeout(() => vlak.scrollTo({ top: 0, behavior: "smooth" }), 1300);
    }
    const stapel = fig.querySelector("." + D + "-pak");
    const boven = stapel && stapel.querySelector("." + D + "-boven");
    if (boven && !stapel._dBezig && boven.animate) {
      boven.classList.add(D + "-opgepakt");
      const a = boven.animate([{ transform: rust(0) }, { transform: "translateY(-8px) scale(1.02)", offset: .35 }, { transform: "translateY(-8px) scale(1.02)", offset: .65 }, { transform: rust(0) }], { duration: 1500, easing: BOOG });
      setTimeout(() => boven.classList.remove(D + "-opgepakt"), 900);
      a.finished.catch(() => {});
    }
  });
})();`;

export const varianten = [
  diepte("Vellen op een ondergrond", grond(), "De pagina's liggen als vellen papier met een zachte schaduw op een verzonken ondergrond; de pagina waar de teller op staat ligt iets hoger. De werkbalk is een losse kaart die boven het vlak zweeft en komt een niveau hoger zodra de pagina eronder doorschuift; *Vorige* en *Volgende pagina* leggen de kop van de pagina net onder de werkbalk, en de paginateller zegt waar je bent. Het vlak is zo veel hoger als de werkbalk, zodat er evenveel pagina in beeld is als in het origineel. In een donker kleurschema is het vel lichter dan de ondergrond. Gebruik dit waar lang in een document wordt gelezen en de bediening steeds binnen bereik moet blijven."),
  diepte("Stapel vellen", pak(), "Een document met meer pagina's ligt als een stapel: het volgende vel steekt rechtsonder iets uit. *Volgende pagina* pakt het bovenste vel op (hogere schaduw), schuift het opzij en legt het onderop; het andere vel komt boven en de teller zegt welke pagina het is. Alleen het bovenste vel is voor een schermlezer zichtbaar. Gebruik dit voor korte documenten van twee of drie pagina's, zoals een factuur met voorwaarden."),
];
