// Kandidaat-component Gebruikersmenu: het menu achter de initiaal rechts in de bovenbalk (wie is aangemeld, waar,
// naar instellingen en beveiliging, vergrendelen of uitloggen). Ontwerp, geen implementatie in packages/ui (§2.1).
// Elk menu staat in een afgebakend mini-appkader; een container query toont het verankerde paneel (breed) of
// een onderblad met grote rijen (smal, telefoon). Beweging: transform en opacity, 200 tot 300 ms.
import { variant, staat, glansrand } from "../runtime.mjs";

const P = "nw-gebruikersmenu";
const V = "im-x-gebruikersmenu";

const PAD = {
  instellingen: "M4 7h10M18 7h2M4 17h2M10 17h10M14 4v6M6 14v6",
  schild: "M12 3l8 3v6c0 5-3.5 8-8 9c-4.5-1-8-4-8-9V6z",
  slot: "M6 11h12v10H6zM8 11V8a4 4 0 0 1 8 0v3",
  uit: "M9 4H5v16h4M16 8l4 4l-4 4M20 12H9",
  computer: "M3 5h18v11H3zM8 20h8M12 16v4",
  wolk: "M7 18h10a4 4 0 0 0 .5-8A6 6 0 0 0 6 9.5 4.3 4.3 0 0 0 7 18z",
};
const ico = (n, k = "") =>
  `<svg class="${P}-ico${k ? " " + k : ""}" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="${PAD[n]}"/></svg>`;
const code = (n) => n.replace(/`([^`]+)`/g, "<code>$1</code>");
const st = (t, h, n) => staat(t, h, code(n));
const va = (t, h, n) => variant(t, h, code(n));

const NAAM = "Sanne de Vries";
const PLAATS = {
  desktop: { ico: "computer", tekst: "Aangemeld op deze computer. Uw gegevens staan op dit apparaat." },
  cloud: { ico: "wolk", tekst: "Aangemeld bij de clouddienst. U gebruikt de browserversie." },
};
const VOET_DESKTOP = `<p class="${P}-voet">Vergrendelt vanzelf na 15 minuten zonder invoer. De tijd stelt u in bij Beveiliging.</p>`;

/** Eén rij van het menu: een koppeling (`href`) of een knop (`actie`). */
const item = (pre, sleutel, label, o = {}) => {
  const id = `${pre}-i-${sleutel}`;
  const klas = [`${P}-item`, o.hl ? `${P}-hl` : "", o.klas ?? ""].filter(Boolean).join(" ");
  const tag = o.href ? "a" : "button";
  const attr = o.href ? `href="${o.href}"` : `type="button"${o.actie ? ` data-actie="${o.actie}"` : ""}`;
  const inner = `${o.icoHtml ?? ico(o.ico)}<span class="${P}-tekst"><span class="${P}-label">${label}</span>${o.hint ? `<span class="${P}-hint">${o.hint}</span>` : ""}${o.extra ?? ""}</span>${o.badge ?? ""}`;
  return `<li role="none"><${tag} role="menuitem" tabindex="-1" id="${id}" class="${klas}" ${attr}${o.afmeld ? " data-afmeld" : ""}${o.attr ?? ""}>${inner}</${tag}></li>`;
};
const scheid = `<li role="separator" class="${P}-scheid"></li>`;

const vergrendelItem = (pre, o = {}) => item(pre, "vergrendelen", "Vergrendelen", { ico: "slot", actie: "vergrendel", ...o });
const afmeldItem = (pre, o = {}) => item(pre, "afmelden", "Uitloggen", { ico: "uit", actie: "afmeld", afmeld: true, ...o });

/**
 * Het mini-appkader: bovenbalk met de initiaal, een achtergrond en het paneel. `o`: pre, soort, open, vast, klas, tel,
 * hl, staart (html van de laatste rij), beveiliging (opties van die rij), voet, fout, na, glijder, knopBinnen,
 * knopLabel, plaatsHtml, demo, hoog, data.
 */
const app = (o) => {
  const { pre, soort = "desktop", open = false, vast = false, tel = false } = o;
  const pl = PLAATS[soort];
  const knop = `<button type="button" class="${P}-knop" id="${pre}-k" aria-haspopup="menu" aria-expanded="${open}" aria-controls="${pre}-m" aria-label="${o.knopLabel ?? `Gebruikersmenu, ${NAAM}`}"><span class="${P}-init" aria-hidden="true">S</span>${o.knopBinnen ?? ""}</button>`;
  const plaats = o.plaatsHtml ?? `<p class="${P}-plaats">${ico(pl.ico)}<span>${pl.tekst}</span></p>`;
  const staart = o.staart ?? (soort === "cloud" ? afmeldItem(pre, { hl: o.hl === "afmelden" }) : vergrendelItem(pre, { hl: o.hl === "vergrendelen" }));
  const voet = o.voet ?? (soort === "cloud" ? "" : VOET_DESKTOP);
  const lijst =
    (o.glijder ? `<li role="none" class="${V}-glijder" aria-hidden="true"></li>` : "") +
    item(pre, "instellingen", "Instellingen", { ico: "instellingen", href: "#/instellingen", hl: o.hl === "instellingen" }) +
    item(pre, "beveiliging", "Beveiliging", { ico: "schild", href: "#/beveiliging", ...(o.beveiliging ?? {}) }) +
    scheid +
    staart;
  const klassen = [`${P}-app`, tel ? `${P}-tel` : "", o.hoog ? `${P}-hoog` : "", o.klas ?? ""].filter(Boolean).join(" ");
  return `<div class="${P}-wrap"><div class="${klassen}" data-${P}${vast ? " data-vast" : ""} data-soort="${soort}"${o.data ?? ""}>
<div class="${P}-balk"><span class="${P}-merk">Boekhouder</span><span class="${P}-adm">Bakkerij De Korenschoof B.V.</span>${knop}</div>
<div class="${P}-vlak"><div class="${P}-achter" aria-hidden="true"><i></i><i></i><i></i><i></i></div></div>
<div class="${P}-paneel"${open ? "" : " hidden"}><div class="${P}-scrim" data-sluit aria-hidden="true"></div><div class="${P}-kaart"><span class="${P}-greep" aria-hidden="true"></span>
<div class="${P}-kop"><span class="${P}-init ${P}-groot" aria-hidden="true">S</span><span class="${P}-wie"><b>${NAAM}</b><small>Rol: Eigenaar</small></span></div>
${plaats}
<ul role="menu" id="${pre}-m" aria-labelledby="${pre}-k" class="${P}-lijst">${lijst}</ul>${o.na ?? ""}${o.fout ?? ""}${voet}</div></div>
<p class="${P}-status" role="status"></p></div>${o.demo ?? ""}</div>`;
};

const spin = `<span class="${P}-spin" aria-hidden="true"></span>`;

// ---------- Toestanden ----------
const staten = [
  st(
    "Dicht, met de initiaal",
    app({ pre: "nw-gebruikersmenu-s1" }),
    "In rust is er alleen de initiaal van de aangemelde gebruiker, een knop van 44 px met `aria-haspopup=menu` en `aria-expanded=false`. De naam zit in de toegankelijke naam, zodat een schermlezer hem hoort. Klik, Enter, spatie of pijl omlaag opent het menu.",
  ),
  st(
    "Open: wie en waar",
    app({ pre: "nw-gebruikersmenu-s2", open: true, vast: true, hl: "instellingen" }),
    "Bovenaan staat wie is aangemeld (naam en rol), daaronder waar de gegevens staan (hier: op deze computer). Daarna de rijen. Het paneel hangt verankerd onder de initiaal; Esc sluit en zet de focus terug op de knop.",
  ),
  st(
    "Cloud: met uitloggen, op de telefoon",
    app({ pre: "nw-gebruikersmenu-s3", soort: "cloud", open: true, vast: true, tel: true, hl: "afmelden" }),
    "In de browserversie staat onderaan *Uitloggen* (nu de knop *Uitloggen*, `cloudpoort.uitloggen`, in de statusbalk). Op een smal scherm opent het menu als blad van onderen met rijen van 52 px en een gedimde achtergrond; een tik ernaast of Esc sluit het.",
  ),
  st(
    "Desktop: met vergrendelen (voorstel)",
    app({ pre: "nw-gebruikersmenu-s4", open: true, vast: true, hl: "vergrendelen" }),
    "Op de computer is er geen aanmeldsessie om te beëindigen. De rij *Vergrendelen* is een voorstel: het product vergrendelt nu alleen automatisch na inactiviteit (LOCK-2) en kent geen knop om direct te vergrendelen. De regel onderaan noemt de automatische tijd (standaard 15 minuten). Uitloggen staat hier niet; er is ook geen accountwissel.",
  ),
  st(
    "Uitloggen bezig",
    app({
      pre: "nw-gebruikersmenu-s5",
      soort: "cloud",
      open: true,
      vast: true,
      staart: item("nw-gebruikersmenu-s5", "afmelden", "Uitloggen…", { icoHtml: spin, afmeld: true, klas: `${P}-bezig`, attr: ' aria-busy="true" aria-disabled="true"' }),
    }),
    "Zolang het uitloggen loopt, toont de rij een draaiende ring en de tekst *Uitloggen…* op dezelfde plek, met `aria-busy`. De rij kan niet nog eens worden gekozen. Daarna verdwijnt het menu en volgt het aanmeldscherm.",
  ),
  st(
    "Uitloggen: server niet bereikt (voorstel)",
    app({
      pre: "nw-gebruikersmenu-s6",
      soort: "cloud",
      open: true,
      vast: true,
      hoog: true,
      staart: item("nw-gebruikersmenu-s6", "inlog", "Naar het inlogscherm", { ico: "uit", href: "#/inloggen", hl: true }),
      fout: `<p class="${P}-fout" role="status">U bent op dit apparaat uitgelogd. De server kon de sessie niet beëindigen; controleer de verbinding.</p>`,
    }),
    "Naar de code: `cloud-client.ts` wist het token in `finally`, ook als de server niet antwoordt, en `App.tsx` gaat daarna toch naar het inlogscherm. Het menu mag dus niet doen alsof de sessie nog loopt. Voorstel: de melding zelf bestaat nog niet (nu volgt het inlogscherm zonder uitleg) en vraagt een kleine wijziging in de cloudpoort; de rij leidt dan naar het inlogscherm.",
  ),
];

// ---------- Varianten ----------
const pv = (n) => `${V}-v${n}`;

const demoKnop = `<div class="${P}-demo"><button type="button" class="btn btn-secondary" data-wissel-soort aria-pressed="false">Bekijk als cloudversie</button></div>`;
const stapel = (a, b) => `<span class="${V}-stapel"><span class="${V}-desktop">${a}</span><span class="${V}-cloud">${b}</span></span>`;

const v4 = (() => {
  const pre = pv(4);
  const na = `<div class="${V}-zeker" role="group" aria-labelledby="${pre}-zt" data-gm-zeker data-open-start><p id="${pre}-zt"><b>2 formulieren hebben onbewaarde wijzigingen.</b> Als u nu uitlogt, gaan die wijzigingen verloren.</p><div class="${V}-acties"><button type="button" class="btn btn-primary" data-actie="terug">Terug en bewaren</button><button type="button" class="btn btn-secondary" data-actie="afmeld">Toch uitloggen</button></div></div>`;
  return app({
    pre,
    soort: "cloud",
    open: true,
    vast: true,
    hoog: true,
    tel: true,
    klas: `${V}-gevaar2`,
    na,
    staart: afmeldItem(pre, { actie: "afmeld-onbewaard", attr: ` aria-expanded="true" aria-controls="${pre}-zt"` }),
  });
})();

const v5 = (() => {
  const pre = pv(5);
  const icoStapel = `<span class="${V}-stapel ${P}-ico">${ico("slot", V + "-desktop")}${ico("uit", V + "-cloud")}</span>`;
  const plaatsHtml = `<p class="${P}-plaats ${V}-plek">${stapel(`${ico("computer")}<span>${PLAATS.desktop.tekst}</span>`, `${ico("wolk")}<span>${PLAATS.cloud.tekst}</span>`)}</p>`;
  const staart = item(pre, "wissel", stapel("Vergrendelen", "Uitloggen"), { icoHtml: icoStapel, actie: "vergrendel", attr: " data-wissel-item" });
  const knopBinnen = `<span class="${V}-badge" aria-hidden="true">${stapel(ico("computer"), ico("wolk"))}</span>`;
  return app({ pre, open: true, vast: true, klas: `${V}-wissel`, staart, plaatsHtml, knopBinnen, demo: demoKnop });
})();

const v6 = (() => {
  const pre = pv(6);
  const staart = vergrendelItem(pre, {
    hint: "Vergrendelt vanzelf na 15 minuten zonder invoer. Instelbaar van 1 tot 60 minuten bij Beveiliging.",
    extra: `<span class="${V}-balkje" aria-hidden="true"><i></i></span><span class="${V}-schaal">15 van maximaal 60 minuten</span>`,
  });
  return app({ pre, open: true, vast: true, hoog: true, staart, voet: `<p class="${P}-voet">Voorstel: de ingestelde tijd en de rij Vergrendelen in het menu tonen. Nu staat de tijd alleen bij Beveiliging en bestaat alleen het automatisch vergrendelen.</p>` });
})();

const v8 = (() => {
  const pre = pv(8);
  return app({
    pre,
    open: true,
    vast: true,
    klas: `${V}-aandacht`,
    knopLabel: `Gebruikersmenu, ${NAAM}, 1 aandachtspunt`,
    knopBinnen: `<span class="${V}-stip" aria-hidden="true"></span>`,
    beveiliging: { extra: `<span class="${V}-label"><span class="badge badge-aandacht">Grendel staat uit</span></span>` },
  });
})();

export const varianten = [
  va(
    "Ontvouwen vanuit de initiaal",
    app({ pre: pv(1), open: true, vast: true, klas: `${V}-ontvouw` }),
    "Het paneel groeit uit de hoek van de initiaal (kleine schaal en doorzichtigheid, 200 ms) en de rijen komen 30 ms na elkaar op; op de telefoon komt het blad 24 px omhoog. Sluit en open het menu met de initiaal om het opnieuw te zien. Dit volgt de regel van alle menu's.",
  ),
  va(
    "Telefoon: blad dat u wegveegt",
    app({ pre: pv(2), soort: "cloud", open: true, vast: true, tel: true, klas: `${V}-sleep` }),
    "Het blad schuift van onderen omhoog (280 ms, alleen `transform`) en volgt de handgreep als u hem omlaag sleept: voorbij 80 px sluit het blad, anders veert het terug. Esc en een tik naast het blad sluiten ook; de rijen zijn 52 px hoog. Beweging alleen tijdens het slepen, op het blad zelf.",
  ),
  va(
    "Glijdende markering",
    app({ pre: pv(3), open: true, vast: true, glijder: true, klas: `${V}-glij` }),
    "Eén zachte markering glijdt naar de rij met de focus of onder de aanwijzer (alleen `transform`), zodat de plek bij pijltjestoetsen leesbaar blijft. Zonder beweging blijft de rand links als aanwijzing.",
  ),
  va(
    "Uitloggen met onbewaarde wijzigingen",
    v4,
    "Alleen als er onbewaarde wijzigingen zijn (een voorstel; nu vraagt het product dit niet), vraagt *Uitloggen* een tweede stap op dezelfde plek: wat er verloren gaat en de veilige keuze *Terug en bewaren* vooraan. Zonder onbewaard werk meldt de knop meteen af. Esc of *Terug* sluit de vraag.",
  ),
  va(
    "Desktop en cloud vloeien over",
    v5,
    "De knop *Bekijk als cloudversie* wisselt het voorbeeld. Badge op de initiaal, plaatsregel en rij (Vergrendelen, een voorstel, of Uitloggen) vloeien in 200 ms over op dezelfde plek in plaats van te verdwijnen en terug te komen.",
  ),
  va(
    "Vergrendeltijd als vulling",
    v6,
    "De rij *Vergrendelen* toont de ingestelde tijd als vulling: een dunne balk groeit eenmaal tot 15 van de 60 minuten van de ruimste keuze en staat dan stil, met dezelfde informatie in tekst en een verwijzing naar Beveiliging. De rest van de tijd telt niet mee: openen van het menu is invoer en zet de inactiviteitstimer terug. Een voorstel; het is geen bestaand gedrag.",
  ),
  va(
    "Glansrand rond het paneel",
    app({ pre: pv(7), open: true, vast: true, klas: `${V}-glans` }),
    "Decoratief: bij het openen loopt eenmaal een lichte glans langs de rand van het paneel (1,6 s) en dooft dan. Geen eindeloze beweging; gebruik het hooguit voor een bijzonder moment, niet voor elk menu.",
  ),
  va(
    "Aandachtspunt bij beveiliging",
    v8,
    "Een stip op de initiaal en een label bij *Beveiliging* wijzen op een aandachtspunt, hier op de computer: de grendel met tweede factor (optioneel op de computer) staat uit. Een voorstel; nu toont de bovenbalk dit niet. De stip pulseert twee keer en staat dan stil; de toegankelijke naam noemt het aandachtspunt ook. In de cloud is de tweede factor verplicht, daar bestaat dit punt niet.",
  ),
];

export const sectie = {
  titel: "Gebruikersmenu",
  doel: "Het menu achter de initiaal rechts in de bovenbalk: wie is aangemeld, waar de gegevens staan (computer of cloud), naar instellingen en beveiliging, en in de cloud uitloggen. Komt in onze software nog niet voor als menu; `apps/web/src/app/frame/Bovenbalk.tsx` toont nu alleen een niet-klikbare initiaal met een verborgen naam, en *Uitloggen* (`cloudpoort.uitloggen`) staat in de cloud als knop in de statusbalk (`apps/web/src/app/App.tsx`, 1 bestand). Opgenomen als nieuw patroon uit de markt (Bootstrap Dropdowns, Material Menus, Tailwind Plus Navbars). Voorstellen die het product nog niet kent staan er zo bij: de rij *Vergrendelen* (nu alleen automatisch, LOCK-2), de vraag bij onbewaarde wijzigingen en de melding als de server de sessie niet kan beëindigen. Het toont verder geen functies die er niet zijn (geen profielfoto, geen accountwissel)",
  props: [
    ["naam", "string", "Naam van de aangemelde gebruiker; staat in de kop van het paneel en in de toegankelijke naam van de knop."],
    ["rol", "string", "Rol in de administratie, bijvoorbeeld Eigenaar."],
    ["plaats", "'computer' | 'cloud'", "Waar de gegevens staan; bepaalt de regel onder de naam en welke laatste rij er is (Vergrendelen, een voorstel, of Uitloggen)."],
    ["onVergrendelen", "() => void", "Voorstel, alleen op de computer: zet de app direct op slot. Nu bestaat alleen het automatisch vergrendelen na inactiviteit (LOCK-2); een knop om direct te vergrendelen is nieuw gedrag."],
    ["onUitloggen", "() => Promise<void>", "Alleen in de cloud. Zolang de belofte loopt, toont de rij *Uitloggen…*. Nu wist `cloud-client.ts` het token altijd (`finally`) en gaat de app daarna naar het inlogscherm; de melding bij een onbereikbare server is een voorstel."],
    ["onbewaardWerk", "number", "Voorstel: aantal formulieren met onbewaarde wijzigingen. Boven nul vraagt Uitloggen een tweede stap; bij nul geen bevestiging."],
    ["aandachtspunt", "string | undefined", "Korte tekst bij Beveiliging; zet een stip op de initiaal en noemt het aandachtspunt in de toegankelijke naam."],
    ["telefoon", "'blad' | 'popover'", "Onder 480 px breedte standaard een blad van onderen met rijen van 52 px; daarboven een verankerd paneel."],
    ["Toetsenbord", "Enter, spatie, ↑ ↓ Home End, Esc, Tab", "Roving focus op `role=menuitem`; Esc sluit en zet de focus terug op de initiaal; Tab sluit."],
  ],
  staten,
  verbeterpunten: [
    "Nu is de gebruiker een initiaal zonder bediening en staat Uitloggen los in de statusbalk; één gebruikersmenu geeft elke plek waar iemand zijn sessie zoekt dezelfde rij, met dezelfde toetsenbordbediening.",
    "Uitloggen en vergrendelen horen bij de persoon, niet bij de statusbalk; bij onbewaarde wijzigingen vraagt de rij één bewuste stap, en anders niets extra.",
    "De telefoonvorm (blad van onderen, rijen van 52 px) komt één keer goed in plaats van een popover die op een smal scherm buiten beeld valt.",
  ],
};

export const css = `
.im-podium > .${P}-wrap { flex: 1 1 100%; min-width: 0; display: flex; flex-direction: column; gap: 10px; }
.states > .state:has(.${P}-app), .im-grid > .im-state:has(.${P}-app:not(.${P}-tel)) { grid-column: 1 / -1; }
.${P}-ico { width: 18px; height: 18px; flex: none; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
.${P}-app { container: nwgm / inline-size; position: relative; width: 100%; min-width: 0; border: 1px solid var(--outline-variant); border-radius: 12px; background: var(--surface); text-align: left; overflow: hidden; }
.${P}-tel { max-width: 340px; margin-inline: auto; border-radius: 26px; }
.${P}-balk { display: flex; align-items: center; justify-content: space-between; gap: 8px; min-height: 56px; padding: 6px 8px 6px 14px; border-bottom: 1px solid var(--outline-variant); background: var(--surface-lowest); }
.${P}-merk { min-width: 0; margin-right: auto; font-weight: 700; font-size: .9rem; color: var(--primary); }
.${P}-adm { min-width: 0; color: var(--on-surface-variant); font-size: .82rem; text-align: right; overflow-wrap: break-word; }
.${P}-vlak { position: relative; min-height: 360px; padding: 14px; }
.${P}-achter { display: grid; gap: 12px; }
.${P}-achter i { display: block; height: 14px; border-radius: 4px; background: var(--surface-high); }
.${P}-achter i:nth-child(1) { width: 40%; height: 22px; } .${P}-achter i:nth-child(3) { width: 70%; }
.${P}-knop { position: relative; display: grid; place-items: center; flex: none; width: 44px; height: 44px; padding: 0; border: 1px solid transparent; border-radius: 50%; background: transparent; cursor: pointer; }
.${P}-knop:focus-visible { outline: 2px solid var(--secondary); outline-offset: 1px; }
.${P}-init { display: grid; place-items: center; width: 36px; height: 36px; border-radius: 50%; background: var(--secondary); color: var(--on-secondary, #fff); font-weight: 700; font-size: 1rem; transition: box-shadow .2s cubic-bezier(.2,.8,.2,1); }
.${P}-knop:hover .${P}-init { box-shadow: 0 0 0 3px var(--surface-high); }
.${P}-knop[aria-expanded="true"] .${P}-init { box-shadow: 0 0 0 3px var(--surface-high), 0 0 0 4px var(--secondary); }
.${P}-groot { width: 44px; height: 44px; font-size: 1.15rem; flex: none; }
.${P}-paneel { position: absolute; inset: 0; z-index: 5; pointer-events: none; }
.${P}-paneel[hidden] { display: none; }
.${P}-scrim { display: none; position: absolute; inset: 0; background: rgba(11,28,48,.3); pointer-events: auto; }
.${P}-kaart { position: absolute; top: 60px; right: 8px; width: min(310px, calc(100cqw - 16px)); padding: 4px; border: 1px solid var(--outline-variant); border-radius: 12px; background: var(--surface-lowest); box-shadow: 0 12px 28px rgba(12,25,56,.14); pointer-events: auto; }
.${P}-greep { display: none; width: 40px; height: 4px; margin: 4px auto 6px; border-radius: 2px; background: var(--outline-variant); }
.${P}-kop { display: flex; align-items: center; gap: 12px; padding: 10px 10px 8px; }
.${P}-wie { min-width: 0; display: flex; flex-direction: column; }
.${P}-wie b { overflow-wrap: break-word; }
.${P}-wie small { color: var(--on-surface-variant); font-size: .8rem; }
.${P}-plaats { display: flex; align-items: flex-start; gap: 8px; margin: 0 6px 4px; padding: 8px 10px; border-radius: 8px; background: var(--surface-low); color: var(--on-surface-variant); font-size: .8rem; overflow-wrap: break-word; }
.${P}-plaats .${P}-ico { width: 16px; height: 16px; margin-top: 1px; }
.${P}-lijst { position: relative; margin: 0; padding: 4px; list-style: none; }
.${P}-item { position: relative; display: flex; align-items: center; gap: 10px; width: 100%; min-height: 44px; padding: 6px 10px; border: 0; border-radius: 6px; background: transparent; color: var(--on-surface); font: inherit; font-size: .9rem; text-align: left; text-decoration: none; cursor: pointer; }
.${P}-item .${P}-ico { color: var(--on-surface-variant); }
.${P}-item:hover, .${P}-item:focus, .${P}-item.${P}-hl { background: var(--surface-low); outline: none; }
.${P}-item:focus-visible { box-shadow: inset 0 0 0 2px var(--secondary); }
.${V}-label { display: block; margin-top: 2px; }
.${P}-tekst { flex: 1; min-width: 0; display: flex; flex-direction: column; }
.${P}-label, .${P}-hint { overflow-wrap: break-word; hyphens: manual; }
.${P}-hint { font-size: .76rem; color: var(--on-surface-variant); }
.${P}-scheid { height: 1px; margin: 4px 6px; background: var(--outline-variant); }
.${P}-voet { margin: 4px -4px -4px; padding: 8px 12px; border-top: 1px solid var(--outline-variant); border-radius: 0 0 11px 11px; background: var(--surface-low); color: var(--on-surface-variant); font-size: .76rem; overflow-wrap: break-word; }
.${P}-fout { margin: 4px 6px 6px; padding: 8px 10px; border: 1px solid var(--kritiek-rand); border-radius: 8px; background: var(--kritiek-vlak); color: var(--kritiek-tekst); font-size: .8rem; overflow-wrap: break-word; }
.${P}-bezig { color: var(--on-surface-variant); cursor: progress; }
.${P}-spin { width: 18px; height: 18px; flex: none; border: 2px solid var(--outline-variant); border-top-color: var(--secondary); border-radius: 50%; animation: ${P}-draai .8s linear infinite; }
@keyframes ${P}-draai { to { transform: rotate(360deg); } }
.${P}-status { margin: 0; padding: 0 14px; color: var(--primary); font-size: .8rem; font-weight: 600; overflow-wrap: break-word; }
.${P}-status:not(:empty) { padding: 8px 14px; border-top: 1px solid var(--outline-variant); background: var(--surface-lowest); }
.${P}-demo { display: flex; justify-content: center; }
.${P}-demo .btn { min-height: 44px; }
.${P}-hoog .${P}-vlak { min-height: 500px; }
@container nwgm (max-width: 460px) { .${P}-adm { display: none; } }
@container nwgm (max-width: 479px) {
  .${P}-vlak { min-height: 440px; }
  .${P}-hoog .${P}-vlak { min-height: 620px; }
  .${P}-scrim { display: block; }
  .${P}-paneel { pointer-events: auto; }
  .${P}-kaart { top: auto; right: 0; bottom: 0; left: 0; width: auto; max-height: calc(100% - 56px); overflow-y: auto; padding: 6px 10px 12px; border-width: 1px 0 0; border-radius: 18px 18px 0 0; box-shadow: 0 -10px 30px rgba(12,25,56,.16); }
  .${P}-greep { display: block; }
  .${P}-item { min-height: 52px; font-size: .95rem; }
  .${P}-voet { margin: 4px -10px -12px; }
}
/* 1 Ontvouwen vanuit de initiaal (standaard, familie overlay) */
.${V}-ontvouw .${P}-kaart { transform-origin: top right; animation: ${V}-ontvouw .2s cubic-bezier(.2,.8,.2,1) both; }
.${V}-ontvouw .${P}-lijst > li { animation: ${V}-op .2s cubic-bezier(.2,.8,.2,1) both; }
.${V}-ontvouw .${P}-lijst > li:nth-child(2) { animation-delay: 30ms; }
.${V}-ontvouw .${P}-lijst > li:nth-child(3) { animation-delay: 60ms; }
.${V}-ontvouw .${P}-lijst > li:nth-child(4) { animation-delay: 90ms; }
@container nwgm (max-width: 479px) { .${V}-ontvouw .${P}-kaart { animation-name: ${V}-omhoog; } }
@keyframes ${V}-ontvouw { from { opacity: 0; transform: scale(.96) translateY(-4px); } }
@keyframes ${V}-omhoog { from { opacity: 0; transform: translateY(24px); } }
@keyframes ${V}-op { from { opacity: 0; transform: translateY(-3px); } }
/* 2 Blad dat u wegveegt */
.${V}-sleep .${P}-kaart { animation: ${V}-veer .28s cubic-bezier(.2,.8,.2,1) both; }
.${V}-sleep .${P}-scrim { animation: ${V}-dim .25s ease-out both; }
.${V}-sleep .${P}-greep { width: 56px; height: 32px; margin: 0 auto; padding: 14px 0; background: var(--outline-variant); background-clip: content-box; border-radius: 10px; touch-action: none; cursor: grab; }
.${V}-sleep .${P}-greep:focus-visible { outline: 2px solid var(--secondary); outline-offset: 2px; }
.${V}-sleep .${P}-kaart.${V}-terug { transition: transform .28s cubic-bezier(.34,1.3,.64,1); }
@keyframes ${V}-veer { from { transform: translateY(100%); } }
@keyframes ${V}-dim { from { opacity: 0; } }
/* 3 Glijdende markering */
.${V}-glij .${P}-item { z-index: 1; }
.${V}-glij .${P}-item:hover, .${V}-glij .${P}-item:focus { background: transparent; }
.${V}-glijder { position: absolute; top: 0; left: 4px; right: 4px; height: 44px; border-radius: 6px; background: linear-gradient(90deg, var(--surface-high), var(--surface-low)); box-shadow: inset 3px 0 0 var(--primary); transform: translateY(4px); transition: transform .22s cubic-bezier(.2,.8,.2,1), height .22s cubic-bezier(.2,.8,.2,1); pointer-events: none; }
@container nwgm (max-width: 479px) { .${V}-glijder { height: 52px; } }
/* 4 Uitloggen met onbewaarde wijzigingen */
.${V}-zeker { margin: 4px 6px 6px; padding: 10px; border: 1px solid var(--aandacht-rand); border-radius: 8px; background: var(--aandacht-vlak); color: var(--on-surface); }
.${V}-zeker[hidden] { display: none; }
.${V}-zeker:not([hidden]) { animation: ${V}-op .2s cubic-bezier(.2,.8,.2,1) both; }
.${V}-zeker p { margin: 0 0 8px; font-size: .84rem; overflow-wrap: break-word; }
.${V}-acties { display: flex; flex-wrap: wrap; gap: 8px; }
.${V}-acties .btn { min-height: 44px; }
.${V}-gevaar2 [aria-expanded="true"] { background: var(--aandacht-vlak); }
/* 5 Desktop en cloud vloeien over */
.${V}-stapel { display: grid; min-width: 0; }
.${V}-stapel > * { grid-area: 1 / 1; min-width: 0; transition: opacity .2s cubic-bezier(.2,.8,.2,1), visibility 0s; }
.${V}-plek .${V}-stapel > * { display: flex; align-items: flex-start; gap: 8px; }
.${V}-wissel[data-soort="desktop"] .${V}-cloud { opacity: 0; visibility: hidden; transition: opacity .2s cubic-bezier(.2,.8,.2,1), visibility 0s .2s; }
.${V}-wissel[data-soort="cloud"] .${V}-desktop { opacity: 0; visibility: hidden; transition: opacity .2s cubic-bezier(.2,.8,.2,1), visibility 0s .2s; }
.${V}-badge { position: absolute; right: -2px; bottom: -2px; display: grid; width: 18px; height: 18px; place-items: center; border: 2px solid var(--surface-lowest); border-radius: 50%; background: var(--surface-high); color: var(--primary); transition: background-color .2s, color .2s; }
.${V}-badge .${V}-stapel > * { display: grid; place-items: center; }
.${V}-badge .${P}-ico { width: 10px; height: 10px; stroke-width: 2.2; }
.${V}-wissel[data-soort="cloud"] .${V}-badge { background: var(--primary); color: var(--on-primary, #fff); }
/* 6 Vergrendeltijd als vulling */
.${V}-balkje { display: block; height: 6px; margin-top: 6px; border-radius: 3px; background: var(--surface-high); overflow: hidden; }
.${V}-balkje i { display: block; width: 100%; height: 100%; border-radius: 3px; background: var(--aandacht-tekst); transform-origin: left; transform: scaleX(.25); animation: ${V}-vul .6s cubic-bezier(.2,.8,.2,1) both; }
@keyframes ${V}-vul { from { transform: scaleX(0); } }
/* 6b schaal */
.${V}-schaal { display: block; margin-top: 4px; font-size: .76rem; color: var(--on-surface-variant); }
/* 7 Glansrand (decoratief, eenmalig) */
@property --${V}-hoek { syntax: "<angle>"; inherits: false; initial-value: 0deg; }
.${V}-glans .${P}-kaart::before { content: ""; position: absolute; inset: -1px; padding: 1.5px; border-radius: inherit; background: ${glansrand(`--${V}-hoek`)}; -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0); -webkit-mask-composite: xor; mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0); mask-composite: exclude; opacity: 0; pointer-events: none; animation: ${V}-rond 1.6s cubic-bezier(.2,.8,.2,1) both; }
@keyframes ${V}-rond { 0% { --${V}-hoek: 0deg; opacity: 0; } 15% { opacity: .85; } 80% { opacity: .85; } 100% { --${V}-hoek: 360deg; opacity: 0; } }
/* 8 Aandachtspunt */
.${V}-stip { position: absolute; top: 3px; right: 3px; width: 12px; height: 12px; border: 2px solid var(--surface-lowest); border-radius: 50%; background: var(--aandacht-tekst); }
.${V}-stip::after { content: ""; position: absolute; inset: -2px; border: 2px solid var(--aandacht-tekst); border-radius: 50%; opacity: 0; animation: ${V}-puls 1.2s ease-out 2 both; }
@keyframes ${V}-puls { 0% { opacity: .6; transform: scale(1); } 100% { opacity: 0; transform: scale(2.2); } }
@media (prefers-reduced-motion: reduce) { .${V}-glijder, .${V}-badge { transition: none; } }
`;

/* Gedrag van alle gebruikersmenu's in de catalogus: gedelegeerde handlers, geen globals. */
function motor(P, V) {
  const R = "[data-" + P + "]";
  const knopVan = (r) => r.querySelector("." + P + "-knop");
  const paneelVan = (r) => r.querySelector("." + P + "-paneel");
  const zekerVan = (r) => r.querySelector("[data-gm-zeker]");
  const items = (r) => [...r.querySelectorAll("[role=menuitem]:not([aria-disabled=true])")];
  const isOpen = (r) => knopVan(r).getAttribute("aria-expanded") === "true";
  let huidig = null; // het ene geopende, niet-vaste menu: een klik elders sluit alleen dat
  const meld = (r, t) => { const s = r.querySelector("." + P + "-status"); if (s) s.textContent = t; };

  function open(r, focus) {
    paneelVan(r).hidden = false;
    knopVan(r).setAttribute("aria-expanded", "true");
    if (!r.hasAttribute("data-vast")) huidig = r;
    if (focus) { const l = items(r); const i = focus === "laatste" ? l[l.length - 1] : l[0]; if (i) i.focus({ preventScroll: true }); }
  }
  function sluit(r, terug) {
    paneelVan(r).hidden = true;
    knopVan(r).setAttribute("aria-expanded", "false");
    if (huidig === r) huidig = null;
    const k = r.querySelector("." + P + "-kaart"); if (k) { k.style.transform = ""; k.classList.remove(V + "-terug"); }
    const z = zekerVan(r);
    if (z) { z.hidden = true; const a = r.querySelector("[data-actie=afmeld-onbewaard]"); if (a) a.setAttribute("aria-expanded", "false"); }
    if (terug) knopVan(r).focus({ preventScroll: true });
  }
  function bezig(r) {
    const a = r.querySelector("[data-afmeld]");
    if (!a || a.getAttribute("aria-busy") === "true") return;
    const lab = a.querySelector("." + V + "-cloud") || a.querySelector("." + P + "-label");
    const oud = lab.textContent;
    const had = () => r.contains(document.activeElement) || document.activeElement === document.body;
    lab.textContent = "Uitloggen…";
    a.setAttribute("aria-busy", "true");
    a.setAttribute("aria-disabled", "true");
    meld(r, "Uitloggen…");
    const z = zekerVan(r); if (z) z.hidden = true;
    setTimeout(() => {
      lab.textContent = oud;
      a.removeAttribute("aria-busy");
      a.removeAttribute("aria-disabled");
      sluit(r, had());
      meld(r, "Uitgelogd (voorbeeld). In het product ziet u nu het inlogscherm.");
    }, 900);
  }
  function actie(r, a) {
    const w = a.dataset.actie;
    if (w === "vergrendel") { sluit(r, true); meld(r, "Vergrendeld (voorbeeld). In het product verschijnt nu het vergrendelscherm."); }
    else if (w === "afmeld") bezig(r);
    else if (w === "afmeld-onbewaard") {
      const z = zekerVan(r);
      if (!z) { bezig(r); return; }
      z.hidden = false;
      a.setAttribute("aria-expanded", "true");
      const b = z.querySelector("button"); if (b) b.focus({ preventScroll: true });
    } else if (w === "terug") {
      const z = zekerVan(r); if (z) z.hidden = true;
      const i = r.querySelector("[data-actie=afmeld-onbewaard]");
      if (i) { i.setAttribute("aria-expanded", "false"); i.focus({ preventScroll: true }); }
      meld(r, "Terug naar uw werk (voorbeeld).");
    }
  }

  document.addEventListener("click", (e) => {
    const root = e.target.closest(R);
    if (huidig && huidig !== root) sluit(huidig, false);
    if (!root) return;
    const knop = e.target.closest("." + P + "-knop");
    if (knop && root.contains(knop)) {
      if (isOpen(root)) sluit(root, false); else open(root, e.detail === 0 ? "eerste" : false);
      return;
    }
    if (e.target.closest("[data-sluit]")) { sluit(root, true); return; }
    const a = e.target.closest("[data-actie]");
    if (a && root.contains(a)) { actie(root, a); return; }
    const l = e.target.closest("a[href^='#/']");
    if (l && root.contains(l)) {
      e.preventDefault();
      const t = (l.querySelector("." + P + "-label") || l).textContent.trim();
      sluit(root, true);
      meld(root, t + " geopend (voorbeeld: in het product opent dit scherm).");
    }
  });

  // De wisselknop staat naast het kader, niet erin.
  document.addEventListener("click", (e) => {
    const w = e.target.closest("[data-wissel-soort]");
    if (!w) return;
    const wrap = w.closest("." + P + "-wrap");
    const app = wrap && wrap.querySelector(R);
    if (!app) return;
    const cloud = app.dataset.soort !== "cloud";
    app.dataset.soort = cloud ? "cloud" : "desktop";
    w.setAttribute("aria-pressed", String(cloud));
    const it = app.querySelector("[data-wissel-item]");
    if (it) {
      it.dataset.actie = cloud ? "afmeld" : "vergrendel";
      if (cloud) it.setAttribute("data-afmeld", ""); else it.removeAttribute("data-afmeld");
    }
    meld(app, cloud ? "Nu weergegeven als cloudversie: Uitloggen." : "Nu weergegeven als computerversie: Vergrendelen.");
  });

  document.addEventListener("keydown", (e) => {
    const root = e.target.closest(R);
    if (!root) return;
    if (e.target.closest("." + P + "-knop")) {
      if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); open(root, e.key === "ArrowUp" ? "laatste" : "eerste"); }
      return;
    }
    if (e.key === "Escape" && isOpen(root)) {
      const z = zekerVan(root);
      if (z && !z.hidden && z.contains(e.target)) { e.preventDefault(); actie(root, { dataset: { actie: "terug" } }); return; }
      e.preventDefault();
      sluit(root, true);
      return;
    }
    const it = e.target.closest("[role=menuitem]");
    if (!it) return;
    const l = items(root);
    const i = l.indexOf(it);
    let n = null;
    if (e.key === "ArrowDown") n = l[(i + 1) % l.length];
    else if (e.key === "ArrowUp") n = l[(i - 1 + l.length) % l.length];
    else if (e.key === "Home") n = l[0];
    else if (e.key === "End") n = l[l.length - 1];
    else if (e.key === "Tab") { sluit(root, false); return; }
    if (n) { e.preventDefault(); n.focus({ preventScroll: true }); }
  });

  // Variant 2: het blad volgt de handgreep omlaag; voorbij 80 px sluit het, anders veert het terug.
  let sleep = null;
  document.addEventListener("pointerdown", (e) => {
    const g = e.target.closest && e.target.closest("." + V + "-sleep ." + P + "-greep");
    if (!g) return;
    const k = g.closest("." + P + "-kaart");
    sleep = { k, y: e.clientY, d: 0, id: e.pointerId, g };
    k.classList.remove(V + "-terug");
    try { g.setPointerCapture(e.pointerId); } catch (_) { /* ontbreekt in sommige omgevingen */ }
  });
  document.addEventListener("pointermove", (e) => {
    if (!sleep || e.pointerId !== sleep.id) return;
    sleep.d = Math.max(0, e.clientY - sleep.y);
    sleep.k.style.transform = "translateY(" + sleep.d + "px)";
  }, { passive: true });
  const eind = (e) => {
    if (!sleep || e.pointerId !== sleep.id) return;
    const { k, d } = sleep; sleep = null;
    const r = k.closest(R);
    if (d > 80) sluit(r, true);
    else { k.classList.add(V + "-terug"); k.style.transform = "translateY(0)"; setTimeout(() => { k.style.transform = ""; k.classList.remove(V + "-terug"); }, 300); }
  };
  document.addEventListener("pointerup", eind);
  document.addEventListener("pointercancel", eind);

  document.addEventListener("pointerover", (e) => {
    if (e.pointerType !== "mouse") return;
    const b = e.target.closest && e.target.closest("." + V + "-glij [role=menuitem]");
    if (b && document.activeElement !== b) b.focus({ preventScroll: true });
  }, { passive: true });

  document.addEventListener("focusin", (e) => {
    const b = e.target.closest && e.target.closest("." + V + "-glij [role=menuitem]");
    if (!b) return;
    const g = b.closest("[role=menu]").querySelector(":scope > ." + V + "-glijder");
    if (g) { g.style.height = b.offsetHeight + "px"; g.style.transform = "translateY(" + b.parentElement.offsetTop + "px)"; }
  });

  document.addEventListener("im-herspeel", (e) => {
    e.target.querySelectorAll(R).forEach((r) => {
      const g = r.querySelector("." + V + "-glijder");
      if (g) { g.style.height = ""; g.style.transform = ""; }
      const z = zekerVan(r);
      if (z) z.hidden = !z.hasAttribute("data-open-start");
      meld(r, "");
      if (r.hasAttribute("data-vast") || isOpen(r)) {
        const p = paneelVan(r);
        p.hidden = true;
        void p.offsetWidth;
        p.hidden = false;
        knopVan(r).setAttribute("aria-expanded", "true");
      }
    });
  });
}

export const js = `(${motor.toString()})(${JSON.stringify(P)}, ${JSON.stringify(V)});`;
