// Kandidaat-component Schermvullende kaartpagina (aanmelden, vergrendeld, foutgrens, werkwijze kiezen):
// zes toestanden en acht immersieve varianten. Ontwerp, geen implementatie in packages/ui (CLAUDE.md §2.1).
// De pagina staat in een afgebakend mini-appkader; beweging gebruikt alleen transform en opacity en de
// eindtoestand is de natuurlijke toestand (animaties lopen vanuit een beginstand met backwards/both).
// In deze bron staat "%%" voor het toestandenvoorvoegsel (nw-schermvullende-kaartpagina-) en "@@" voor het
// variantenvoorvoegsel (im-x-schermvullende-kaartpagina-); ze worden bij het laden ingevuld.
import { variant, staat } from "../runtime.mjs";

const ID = "schermvullende-kaartpagina";
const k = (s) => s.replaceAll("%%", `nw-${ID}-`).replaceAll("@@", `im-x-${ID}-`);

const PAD = {
  bank: "M3 10l9-6 9 6M5 10v8M10 10v8M14 10v8M19 10v8M3 21h18",
  slot: "M6 11h12v10H6zM12 15v2M8 11V8a4 4 0 0 1 8 0v3",
  schacht: "M8 11V8a4 4 0 0 1 8 0v3",
  ooguit: "M3 3l18 18M10.6 5.1A10 10 0 0 1 12 5c6 0 10 7 10 7a17 17 0 0 1-3.2 3.9M6.6 6.6C3.7 8.4 2 12 2 12s4 7 10 7a9.7 9.7 0 0 0 4.4-1M9.9 9.9a3 3 0 0 0 4.2 4.2",
  oog: "M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
  waarschuw: "M12 3l10 18H2zM12 10v5M12 18h.01",
  check: "M5 12l5 5 9-10",
  kopie: "M9 9h11v11H9zM5 15V4h11",
  schild: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z",
  sleutel: "M15.5 3a5.5 5.5 0 1 1-4.3 8.9L4 19.1V21H2v-3l7.1-7.1A5.5 5.5 0 0 1 15.5 3zM16.5 7.5h.01",
  monitor: "M3 4h18v12H3zM8 20h8M12 16v4",
  cloud: "M7 18a4 4 0 0 1-.5-8A6 6 0 0 1 18 9.5 4.5 4.5 0 0 1 17.5 18z",
  mensen: "M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21c0-4 3-7 7-7s7 3 7 7M16 3.5a4 4 0 0 1 0 7.5M22 21c0-3-2-5.5-4.5-6.5",
  globe: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18",
  klok: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2",
};
const ic = (n, c = "") => `<svg class="%%i${c}" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="${PAD[n]}"/></svg>`;

const merk = `<div class="%%merk"><span class="%%logo" aria-hidden="true">${ic("bank")}</span><span class="%%merknaam">Boekhouder</span></div>`;
const sla = (doel) => `<a class="%%sla" href="#${doel}">Direct naar het formulier</a>`;
const veld = (id, label, type = "text", extra = "", cls = "") => `<div class="%%veld ${cls}"><label for="${id}">${label}</label><input class="input" id="${id}" type="${type}" ${extra}></div>`;
const wachtwoord = (id, cls = "") => `<div class="%%veld ${cls}"><label for="${id}">Wachtwoord</label><div class="%%pw"><input class="input" id="${id}" type="password" autocomplete="current-password"><button type="button" class="%%oog" data-skp-toon data-skp-oog="${PAD.oog}" data-skp-ooguit="${PAD.ooguit}" aria-pressed="false" aria-controls="${id}">${ic("oog")}<span data-skp-oogtekst>Tonen</span></button></div></div>`;
const status = `<p class="%%status" role="status" data-skp-status></p>`;
const frame = (inhoud, klasse = "") => `<div class="%%app ${klasse}" data-skp-app>${inhoud}</div>`;

const aanmeldKaart = (p, o = {}) =>
  `<section class="%%kaart ${o.kl ?? ""}" aria-labelledby="${p}-t"${o.kaartAttr ?? ""}>${merk}<h4 class="%%titel" id="${p}-t">Aanmelden</h4><p class="%%tekst">Meld u aan om verder te gaan met uw administratie.</p><form class="%%form" id="${p}-form" tabindex="-1" data-skp-form action="#" novalidate>${veld(`${p}-e`, "E-mailadres", "email", 'autocomplete="username" placeholder="naam@voorbeeld.example"')}${wachtwoord(`${p}-w`)}<button type="submit" class="btn btn-primary">Aanmelden</button>${status}</form><p class="%%onder"><button type="button" class="btn btn-text">Wachtwoord vergeten?</button></p></section>`;

const code = (p, extra = "", label = "Code uit uw authenticator-app") =>
  `<div class="%%veld"><label for="${p}-c">${label}</label><input class="input %%codeveld" id="${p}-c" type="text" inputmode="numeric" maxlength="6" autocomplete="one-time-code" placeholder="000000" ${extra}></div>`;

const vergrendeld = (p) =>
  `<section class="%%kaart" aria-labelledby="${p}-t">${merk}<span class="%%slotrond" aria-hidden="true">${ic("slot", " %%slot-i")}</span><h4 class="%%titel" id="${p}-t">Boekhouder is vergrendeld</h4><p class="%%tekst">Voer de zescijferige code uit uw authenticator-app in. De code verandert elke 30 seconden.</p><form class="%%form" id="${p}-form" data-skp-form action="#" novalidate>${code(p, "", "Code")}<button type="submit" class="btn btn-primary">Ontgrendelen</button>${status}</form><p class="%%onder"><button type="button" class="btn btn-text">Herstelcode gebruiken</button></p></section>`;

const foutKaart = (p) =>
  `<section class="%%kaart %%breed" aria-labelledby="${p}-t"><div class="alert alert-kritiek" role="alert"><p class="%%alabel">Onverwachte fout</p><h4 class="%%titel %%atitel" id="${p}-t">Dit scherm kon niet worden getoond</h4><p>Er ging iets mis in het scherm zelf, niet in uw boekhouding. Uw gegevens op schijf zijn niet gewijzigd.</p><p>U kunt dit scherm opnieuw proberen. Werkt het daarna nog niet, herlaad dan het venster.</p><p>Blijft de fout terugkomen, noteer wat u deed en neem contact op met de ondersteuning. Een back-up maken kan via Instellingen - Back-up en export.</p><p class="%%code">Foutcode: Y8URDZYW</p><p class="%%status">Geef deze code door aan support. Er gaan geen persoonsgegevens mee.</p><div class="%%acties"><button type="button" class="btn btn-primary">Opnieuw proberen</button><button type="button" class="btn btn-secondary">Venster herladen</button></div></div></section>`;

const laden = (p) =>
  `<section class="%%kaart" aria-labelledby="${p}-t" aria-busy="true">${merk}<div class="%%laad" role="status"><span class="%%spin" aria-hidden="true"></span><h4 class="%%titel %%ltitel" id="${p}-t">Administratie wordt geopend</h4></div><p class="%%tekst">Even geduld. Uw gegevens worden lokaal ontgrendeld.</p><div class="%%skelet" aria-hidden="true"><i></i><i></i><i class="%%kort"></i></div></section>`;

const OPT = [
  ["lokaal", "Alleen op deze computer", "U werkt met één gebruiker op deze computer. Meerdere administraties naast elkaar mogen, bijvoorbeeld privé en uw bedrijf.", "monitor", ["Alles staat versleuteld op deze computer", "Geen account en geen internet nodig", "Privé en zakelijk gescheiden houden"], ""],
  ["cloud", "Op deze computer, met cloud", "U werkt op deze computer en houdt daarnaast een beveiligde kopie in de cloud bij, zodat u op een tweede apparaat verder kunt.", "cloud", ["Een account is nodig", "Uw gegevens blijven versleuteld", "Ook op een ander apparaat te openen"], "De cloudkoppeling is nog niet af. Kies voorlopig ‘Alleen op deze computer’."],
  ["samen", "Samenwerken op deze computer", "Meerdere mensen werken op deze computer, ieder met een eigen aanmelding en eigen rechten per administratie.", "mensen", ["Een account per persoon is nodig", "Rechten per administratie", "Geschikt voor een klein kantoor"], "Aanmeldingen met rechten voor meerdere mensen zijn nog niet af."],
  ["browser", "Alleen in de browser", "U werkt volledig in de browser, zonder programma te installeren. Iedereen meldt zich aan met een eigen account.", "globe", ["Een account per persoon is nodig", "Alleen via de browser", "Rechten per administratie"], "De browserdienst is nog niet beschikbaar."],
];
const optie = (p, [w, titel, tekst, icoon, punten, reden], { punten: toon = false } = {}) => {
  const uit = !!reden;
  return `<label class="%%optie${uit ? " %%uit" : ""}" for="${p}-${w}"><input type="radio" name="${p}-w" id="${p}-${w}" value="${w}" data-skp-optie data-skp-naam="${titel}"${w === "lokaal" ? " checked" : ""}${uit ? ` disabled aria-describedby="${p}-${w}-r"` : ""}><span class="%%oi" aria-hidden="true">${ic(icoon)}</span><span class="%%ot"><b>${titel}</b><span>${tekst}</span>${toon ? `<span class="%%punten"><span><ul>${punten.map((x) => `<li>${x}</li>`).join("")}</ul></span></span>` : ""}${uit ? `<span class="badge badge-neutraal">Nog niet beschikbaar</span><span class="%%reden" id="${p}-${w}-r">${reden}</span>` : ""}</span></label>`;
};
const werkwijze = (p, o = {}) =>
  `<section class="%%kaart %%breed ${o.kl ?? ""}" aria-labelledby="${p}-t"${o.kaartAttr ?? ""}>${merk}<h4 class="%%titel" id="${p}-t">Hoe wilt u Boekhouder gebruiken?</h4><p class="%%tekst">Kies hoe u wilt beginnen. Alleen de eerste werkwijze is nu beschikbaar; de andere drie volgen later.</p><form class="%%form" id="${p}-form" data-skp-form action="#" novalidate><fieldset class="%%set"><legend class="%%sr">Werkwijze</legend><div class="%%opties">${OPT.map((x) => optie(p, x, o)).join("")}</div></fieldset><div class="%%voet"><p class="%%gekozen" aria-live="polite">Gekozen: <b data-skp-gekozen>Alleen op deze computer</b></p><button type="submit" class="btn btn-primary">Zo beginnen</button></div>${status}</form></section>`;

const S = (t, h, n) => staat(t, k(h), n);
const V = (t, h, n) => variant(t, k(h), n);

// ---------- toestanden ----------
const staten = [
  S("Aanmelden", frame(`${sla("%%a1-form")}${aanmeldKaart("%%a1")}`), "Pagina zonder frame: één kaart, horizontaal en verticaal gecentreerd, `max-w-md`. De sla-over-link verschijnt bij focus (Tab) en springt naar het formulier. Het wachtwoordveld is het bestaande Wachtwoordveld uit `packages/ui`, met de tekstknop Tonen/Verbergen en `aria-pressed`. E-mailadres en wachtwoord is de vorm van de Hub en de cloud; de desktop meldt nu aan met een lokaal profiel plus pincode of Windows Hello, dus dit is de webvorm. Het product gebruikt hier `main` en een echte `h1`; de catalogus toont een `section` en een `h4`, omdat een pagina maar één `main` kan hebben. Verzenden doet hier niets (demonstratie)."),
  S("Vergrendeld", frame(vergrendeld("%%a2")), "Vergrendelscherm na inactiviteit, met de teksten van het product: titel ‘Boekhouder is vergrendeld’, veld ‘Code’ en tweede actie ‘Herstelcode gebruiken’. Het codeveld is een gewoon tekstveld met `inputmode=\"numeric\"` en `autocomplete=\"one-time-code\"`; de controle zelf blijft bij het bestaande codeveld uit `packages/ui`."),
  S("Foutgrens met opnieuw laden", frame(foutKaart("%%a3")), "Brede kaart (`max-w-2xl`) met een kritieke melding: wat is er gebeurd, wat betekent het, wat nu. De foutcode staat er als tekst, zonder persoonsgegevens. Nooit een witte pagina."),
  S("Laden", frame(laden("%%a4")), "Kaart met `aria-busy` en een statusregel. De spinner draait alleen omdat de toestand ‘bezig’ is; bij verminderde beweging staat hij stil en blijft de tekst staan."),
  S("Brede kaart: werkwijze kiezen", frame(werkwijze("%%a5")), "Voorstel: brede kaart (`max-w-2xl`) met één keuzegroep (`fieldset`, `legend`) en een samenvatting ‘Gekozen:’ met de knop ‘Zo beginnen’. Het product toont nu een pagina van `max-w-5xl` met vier aparte optiekaarten, elk met een eigen knop (alleen de eerste is bruikbaar); er is geen radiogroep. Wat niet kan, blijft zichtbaar uitgeschakeld mét de reden."),
  S("Telefoon (320 px): aanmelden", frame(`${sla("%%a6-form")}${aanmeldKaart("%%a6")}`, "%%tel"), "Onder de 360 px: kaart op volle breedte zonder rand en zonder schaduw, `p-4` om de pagina; de inhoud scrolt als de kaart hoger is dan het scherm."),
];

// ---------- varianten ----------
const spotKaart = aanmeldKaart("@@v1", { kl: "@@spot", kaartAttr: " data-im-spot data-vast" });

const v2 = `<div class="@@stapelwrap"><span class="@@stapel" aria-hidden="true"></span><span class="@@stapel @@stapel2" aria-hidden="true"></span><section class="%%kaart @@welkom" aria-labelledby="@@v2-t" data-im-tilt="4" data-vast>${merk}<div class="@@gebruiker"><span class="@@avatar" aria-hidden="true">SV</span><div><h4 class="%%titel @@naam" id="@@v2-t">Welkom terug, Sanne</h4><p class="%%tekst @@adm">Bakkerij De Korenbloem</p></div></div><form class="%%form" id="@@v2-form" data-skp-form action="#" novalidate>${wachtwoord("@@v2-w")}<button type="submit" class="btn btn-primary">Doorgaan als Sanne</button>${status}</form><p class="%%onder"><button type="button" class="btn btn-text">Andere gebruiker</button></p></section></div>`;

const pinnen = Array.from({ length: 6 }, () => "<span></span>").join("");
const v3 = `<section class="%%kaart" aria-labelledby="@@v3-t">${merk}<span class="%%slotrond @@sloto" data-skp-slot aria-hidden="true"><svg class="%%i %%slot-i" viewBox="0 0 24 24" focusable="false"><path class="@@schacht" d="${PAD.schacht}"/><path d="M6 11h12v10H6zM12 15v2"/></svg></span><h4 class="%%titel" id="@@v3-t">Voer uw code in</h4><p class="%%tekst">De zes cijfers uit uw authenticator-app. Het slot opent zodra de code compleet is.</p><form class="%%form" id="@@v3-form" data-skp-form action="#" novalidate><div class="@@pinnen" data-skp-pinnen aria-hidden="true">${pinnen}</div>${code("@@v3", "data-skp-code")}<button type="submit" class="btn btn-primary" data-skp-ok disabled>Ontgrendelen</button>${status}</form></section>`;

const v4 = `<section class="%%kaart" aria-labelledby="@@v4-t" data-vast>${merk}<div class="@@kop"><span class="%%slotrond" aria-hidden="true">${ic("klok", " %%slot-i")}</span><h4 class="%%titel %%ltitel" id="@@v4-t">Bent u er nog?</h4></div><p class="%%tekst">Uit veiligheid vergrendelen we de boekhouding na 15 minuten zonder activiteit.</p><div class="@@balk" aria-hidden="true"><i data-skp-balk></i></div><p class="@@tijd" aria-hidden="true"><span class="@@ta">Vergrendelt binnen een halve minuut</span><span class="@@tb">Bijna vergrendeld</span></p><p class="%%sr">Uw sessie wordt over een halve minuut vergrendeld, tenzij u aangemeld blijft.</p><div class="%%acties"><button type="button" class="btn btn-primary" data-skp-blijf>Aangemeld blijven</button><button type="button" class="btn btn-secondary">Nu vergrendelen</button></div><p class="%%status" role="status" data-skp-status></p></section>`;

const v5 = `<section class="%%kaart %%breed" aria-labelledby="@@v5-t" data-vast><div class="@@kopfout"><span class="@@fi" aria-hidden="true">${ic("waarschuw")}</span><div><p class="%%alabel @@lab">Onverwachte fout</p><h4 class="%%titel %%ltitel" id="@@v5-t">Dit scherm kon niet worden getoond</h4></div></div><p><span class="badge badge-succes">${ic("schild", " @@bi")}Uw gegevens zijn niet gewijzigd</span></p><ol class="@@stappen"><li><b>Wat gebeurde er?</b><span>Er ging iets mis in het scherm zelf, niet in uw boekhouding.</span></li><li><b>Wat betekent dat?</b><span>U kunt dit scherm opnieuw proberen. Werkt het daarna nog niet, herlaad dan het venster.</span></li><li><b>Wat kunt u nu doen?</b><span>Blijft de fout terugkomen, noteer wat u deed en neem contact op met de ondersteuning. Een back-up maken kan via Instellingen - Back-up en export.</span></li></ol><div class="@@codebalk"><span class="%%code" id="@@v5-code">Foutcode: Y8URDZYW</span><button type="button" class="btn btn-secondary" data-skp-kopie aria-describedby="@@v5-code">${ic("kopie")}Code kopiëren</button></div><p class="%%status" role="status" data-skp-status></p><div class="%%acties"><button type="button" class="btn btn-primary">Opnieuw proberen</button><button type="button" class="btn btn-secondary">Venster herladen</button></div></section>`;

const STAPPEN = ["Database ontgrendelen", "Perioden en rekeningen laden", "Grootboek op de gegevens controleren", "Instellingen en rechten ophalen"];
const v6 = `<section class="%%kaart" aria-labelledby="@@v6-t" aria-busy="false" data-vast>${merk}<div class="@@kopladen"><span class="@@ring" aria-hidden="true"><span class="@@draai"></span><span class="@@klaar">${ic("check")}</span></span><div><h4 class="%%titel %%ltitel" id="@@v6-t">Administratie geopend</h4><p class="%%tekst @@adm">Bakkerij De Korenbloem</p></div></div><ol class="@@lijst">${STAPPEN.map((x, i) => `<li style="--d:${(0.5 + i * 0.8).toFixed(1)}s"><span class="@@vink" aria-hidden="true">${ic("check")}</span><span>${x}</span></li>`).join("")}</ol><p class="%%sr" role="status">Administratie geopend. Alle stappen zijn afgerond.</p></section>`;

const v7 = werkwijze("@@v7", { punten: true, kl: "@@v7kaart", kaartAttr: " data-vast" });

const v8 = `<div class="@@sheetpagina"><div class="@@bovenkant" aria-hidden="true">${merk}<p>Uw boekhouding, op uw eigen apparaat.</p></div><section class="%%kaart @@sheet" aria-labelledby="@@v8-t" data-vast><span class="@@greep" aria-hidden="true"></span><h4 class="%%titel" id="@@v8-t">Aanmelden</h4><form class="%%form" id="@@v8-form" data-skp-form action="#" novalidate><button type="button" class="btn btn-primary">${ic("sleutel")}Passkey gebruiken</button><p class="@@of" aria-hidden="true"><span>of</span></p>${veld("@@v8-e", "E-mailadres", "email", 'autocomplete="username" placeholder="naam@voorbeeld.example"')}${wachtwoord("@@v8-w")}<button type="submit" class="btn btn-secondary">Aanmelden</button>${status}</form></section></div>`;

const varianten = [
  V("Lichtvlek volgt de aanwijzer", frame(`${sla("@@v1-form")}${spotKaart}`), "Een zachte lichtvlek volgt de aanwijzer over de kaart; bij focus in een veld licht de rand op en loopt er een lijn onder het veld. Zonder aanwijzer verschijnt de vlek in het midden bij focus."),
  V("Zwevende kaart op een stapel", frame(v2, "@@punten"), "Terugkerende gebruiker: de kaart kantelt licht mee met de aanwijzer, met twee kaarten erachter. Bij focus tilt hij 4 px op. Geen kanteling bij verminderde beweging."),
  V("Code met slot dat opent", frame(v3), "Elke ingetikt cijfer vult een vakje; bij het zesde cijfer opent het slot en wordt Ontgrendelen actief. Demonstratie: er wordt niets gecontroleerd, dat blijft bij het bestaande codeveld."),
  V("Tijdbalk voor automatisch vergrendelen", frame(v4), "Waarschuwing vlak voor het vergrendelen: een balk loopt langzaam leeg en stopt vlak voor nul, met de tekst ‘Bijna vergrendeld’. Aangemeld blijven start balk en tekst opnieuw. De balk is aanvulling; de tekst en de statusmelding zeggen hetzelfde. Ontwerpvoorstel."),
  V("Foutkaart in drie stappen", frame(v5), "Wat gebeurde er, wat betekent het, wat nu: de stappen verschijnen na elkaar. Een geruststellend label meldt dat de gegevens niet zijn gewijzigd. De foutcode is met één knop te kopiëren."),
  V("Laadstappen die afvinken", frame(v6), "Tijdens het openen vinkt de kaart de stappen één voor één af en eindigt op Administratie geopend. Speel opnieuw af met de knop rechtsboven; bij verminderde beweging staat het eindresultaat er direct."),
  V("Werkwijzekaarten met uitklappende punten", frame(v7), "De gekozen werkwijze krijgt een vinkje en klapt zijn drie punten uit; de knop en de samenvatting volgen de keuze. Uitgeschakelde keuzes tonen hun reden."),
  V("Telefoon: aanmelden als schuifblad", frame(v8, "%%tel @@tel"), "Op een telefoon schuift de kaart als blad onderin in, met een greep en passkey als eerste keuze. Passkey is hier een ontwerpvoorstel; er is nog geen Stitch-ontwerp."),
];

export const sectie = {
  titel: "Schermvullende kaartpagina",
  doel:
    "Pagina zonder frame met één gecentreerde kaart: aanmelden, vergrendeld scherm, foutgrens en werkwijze kiezen. Nog geen component in packages/ui; nu bouwt elke plek de omhulling zelf (main, min-h-screen, p-6 en een Kaart met max-w-md of max-w-2xl, zonder sla-over-link): in 8 bestanden met het patroon, onder meer apps/web/src/app/App.tsx, apps/web/src/app/Foutgrens.tsx, apps/web/src/paginas/KiesWerkwijze.tsx en apps/web/src/paginas/Gebruiksmelding.tsx. Aanmelden toont geen eigen beveiligingsgedrag: het wachtwoord- en codeveld komen uit packages/ui.",
  props: [
    ["breedte?", "'smal' | 'breed'", "Smal (max-w-md) voor aanmelden en vergrendeld; breed (max-w-2xl) voor foutgrens en werkwijze kiezen. Standaard smal."],
    ["titel", "ReactNode", "Kop van de kaart (h1 van de pagina); de kaart verwijst ernaar met aria-labelledby."],
    ["children", "ReactNode", "Inhoud van de kaart: formulier, melding of keuzegroep."],
    ["merk?", "ReactNode", "Logo en productnaam boven de titel; standaard het merk van de app."],
    ["vastThema?", "'licht' | 'donker'", "Dwingt een thema af voor schermen die vóór de voorkeur van de gebruiker getoond worden."],
    ["bezig?", "boolean", "Zet aria-busy op de kaart voor de laadtoestand."],
    ["slaOverNaar?", "string", "Id van het formulier; de sla-over-link verschijnt bij focus en springt daarheen."],
  ],
  staten,
  verbeterpunten: [
    "Eén omhulling in plaats van acht eigen: dezelfde marges, breedtes en verticale centrering op elk scherm, van 320 px tot desktop, met de inhoud scrollbaar als de kaart hoger is dan het scherm.",
    "Een sla-over-link en een echte h1 per pagina (nu ontbreekt de link overal), zodat toetsenbord- en schermlezergebruikers meteen bij het formulier komen.",
    "Aanmelden, vergrendeld en foutgrens zien er hetzelfde uit en gedragen zich hetzelfde (onder 360 px randloos en volle breedte), terwijl het beveiligingsgedrag bij het wachtwoord- en codeveld blijft.",
  ],
};

export const css = k(`
.%%sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
.%%i { width: 18px; height: 18px; flex: none; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
.states > .state:has(.%%app), .im-grid > .im-state:has(.%%app):not(:has(.@@tel)) { grid-column: 1 / -1; }
.%%app { --e: cubic-bezier(.2,.8,.2,1); container-type: inline-size; position: relative; display: flex; flex-direction: column; align-items: center; width: 100%; min-height: 380px; padding: 24px 16px; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface); overflow: hidden auto; text-align: left; }
.%%app > .%%kaart, .%%app > .@@sheetpagina { margin-block: auto; }
.%%kaart { position: relative; isolation: isolate; width: 100%; max-width: 26rem; min-width: 0; padding: 24px; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface-lowest); overflow-wrap: break-word; }
.%%kaart::before { content: ""; position: absolute; inset: 0 0 auto; height: 2px; border-radius: 10px 10px 0 0; background: linear-gradient(90deg, var(--primary), var(--secondary)); }
.%%breed { max-width: 42rem; }
@container (max-width: 359px) {
  .%%app { padding: 16px 12px; }
  .%%kaart[data-vast] { padding: 16px 12px; }
  .%%kaart:not([data-vast]) { border-color: transparent; background: transparent; padding: 4px 0; }
  .%%kaart:not([data-vast])::before { display: none; }
}
.%%tel { width: min(100%, 320px); min-height: 520px; max-height: 640px; margin-inline: auto; border-radius: 22px; border-width: 2px; }
.%%merk { display: flex; align-items: center; gap: 10px; margin-bottom: 16px; }
.%%logo { display: grid; place-items: center; width: 36px; height: 36px; border-radius: 8px; background: var(--primary-container); color: #fff; }
.%%merknaam { font-size: 1.05rem; font-weight: 700; color: var(--on-surface); }
.%%titel { margin: 0 0 6px; font-size: 1.3rem; line-height: 1.25; font-weight: 700; color: var(--on-surface); }
.%%tekst { margin: 0 0 16px; color: var(--on-surface-variant); font-size: .9rem; }
.%%form:focus { outline: none; }
.%%form { display: grid; gap: 14px; min-width: 0; }
.%%veld { position: relative; display: grid; gap: 4px; min-width: 0; }
.%%veld label { font-size: .82rem; font-weight: 600; color: var(--on-surface); }
.%%pw { position: relative; }
.%%pw .input { padding-right: 108px; }
.%%oog { position: absolute; right: 0; top: 0; min-width: 44px; min-height: 44px; display: inline-flex; align-items: center; gap: 4px; padding: 0 12px; font: inherit; font-size: .82rem; font-weight: 600; border: 0; border-radius: 6px; background: transparent; color: var(--primary); cursor: pointer; }
.%%oog:hover, .%%oog[aria-pressed="true"] { background: var(--surface-container); }
.%%oog .%%i { width: 16px; height: 16px; }
.%%oog:focus-visible { outline: 2px solid var(--secondary); outline-offset: -2px; }
.%%form .btn-primary, .%%form .btn-secondary { width: 100%; }
.%%status { min-height: 1.2em; margin: 0; font-size: .8rem; color: var(--on-surface-variant); }
.%%onder { margin: 10px 0 0; text-align: center; }
.%%sla { position: absolute; left: 8px; top: 8px; z-index: 5; display: inline-flex; align-items: center; min-height: 44px; padding: 0 14px; border-radius: 6px; background: var(--primary); color: #fff; font-size: .85rem; text-decoration: none; transform: translateY(-300%); }
.%%sla:focus { transform: none; outline: 2px solid var(--secondary); outline-offset: 2px; }
.%%slotrond { display: grid; place-items: center; width: 48px; height: 48px; margin: 0 0 12px; border-radius: 50%; background: var(--surface-container); color: var(--primary); }
.%%slot-i { width: 24px; height: 24px; }
.%%codeveld { letter-spacing: .3em; text-align: center; }
.%%acties { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 14px; }
.%%acties .btn { flex: 1 1 140px; }
.%%alabel { margin: 0 0 2px; font-size: .72rem; font-weight: 700; letter-spacing: .06em; text-transform: uppercase; }
.%%atitel { color: inherit; }
.%%code { margin: 10px 0 2px; font-family: ui-monospace, "Cascadia Mono", Consolas, monospace; font-size: .85rem; overflow-wrap: anywhere; }
.%%laad { display: flex; align-items: center; gap: 12px; margin-bottom: 4px; }
.%%ltitel { margin: 0; }
.%%spin { flex: none; width: 22px; height: 22px; border-radius: 50%; border: 3px solid var(--surface-high); border-top-color: var(--secondary); animation: %%draai 1s linear infinite; }
@keyframes %%draai { to { transform: rotate(360deg); } }
.%%skelet { display: grid; gap: 8px; }
.%%skelet i { height: 12px; border-radius: 6px; background: var(--surface-container); animation: %%puls 1.6s ease-in-out infinite; }
.%%skelet .%%kort { width: 60%; }
@keyframes %%puls { 50% { opacity: .45; } }
.%%set { min-width: 0; margin: 0; padding: 0; border: 0; }
.%%opties { display: grid; grid-template-columns: minmax(0, 1fr); gap: 10px; }
@container (min-width: 560px) { .%%opties { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
.%%optie { position: relative; display: grid; grid-template-columns: auto auto minmax(0, 1fr); align-items: start; gap: 10px; min-height: 44px; padding: 12px; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface-lowest); cursor: pointer; transition: border-color .25s, background .25s; }
.%%optie input { margin: 3px 0 0; width: 18px; height: 18px; accent-color: var(--primary); }
.%%optie:has(input:checked) { border-color: var(--primary); background: var(--surface-low); }
.%%optie:has(input:focus-visible) { outline: 2px solid var(--secondary); outline-offset: 2px; }
.%%uit { cursor: not-allowed; background: var(--surface); }
.%%uit .%%ot b, .%%uit .%%ot > span:not(.badge):not(.%%reden) { color: var(--on-disabled); }
.%%oi { display: grid; place-items: center; width: 32px; height: 32px; border-radius: 8px; background: var(--surface-container); color: var(--primary); }
.%%ot { display: grid; gap: 4px; min-width: 0; font-size: .85rem; }
.%%ot b { font-size: .92rem; color: var(--on-surface); }
.%%ot > span { color: var(--on-surface-variant); }
.%%ot .badge { justify-self: start; white-space: normal; }
.%%reden { font-size: .78rem; }
.%%voet { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; }
.%%gekozen { margin: 0; font-size: .85rem; color: var(--on-surface-variant); min-width: 0; }
.%%voet .btn-primary { width: auto; flex: 0 1 auto; }
@container (max-width: 420px) { .%%voet .btn-primary { width: 100%; } }
@media (prefers-reduced-motion: reduce) { .%%app *, .%%app *::before, .%%app *::after { animation: none !important; transition: none !important; } }

.@@spot::after { content: ""; position: absolute; inset: 0; z-index: -1; border-radius: inherit; background: radial-gradient(260px circle at var(--mx) var(--my), rgba(49, 107, 243, .13), transparent 70%); opacity: 0; transition: opacity .35s var(--e); pointer-events: none; }
.@@spot:hover::after, .@@spot:focus-within::after { opacity: 1; }
.@@spot:focus-within { border-color: rgba(49, 107, 243, .55); }
.@@spot .%%veld::after { content: ""; position: absolute; left: 0; right: 0; bottom: 0; height: 2px; border-radius: 2px; background: linear-gradient(90deg, var(--primary), var(--secondary)); transform: scaleX(0); transform-origin: left; transition: transform .4s var(--e); pointer-events: none; }
.@@spot .%%veld:focus-within::after { transform: scaleX(1); }
.@@spot .%%veld:focus-within label { color: var(--primary); }
.@@punten { background-image: radial-gradient(rgba(0, 40, 142, .12) 1px, transparent 1.2px); background-size: 18px 18px; }
.@@welkom { transition: translate .3s var(--e); }
.@@welkom:focus-within { translate: 0 -4px; }
.%%app > .@@stapelwrap { position: relative; width: 100%; max-width: 26rem; margin-block: auto; }
.@@stapelwrap > .%%kaart { z-index: 1; }
.@@stapel { position: absolute; inset: 8px -6px -8px; z-index: 0; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface-low); transform: rotate(-1.4deg); }
.@@stapel2 { inset: 14px -12px -14px; background: var(--surface-container); transform: rotate(1.6deg); }
@container (max-width: 359px) { .@@stapel { inset: 6px -3px -6px; } .@@stapel2 { inset: 10px -6px -10px; } }
.@@gebruiker { display: flex; align-items: center; gap: 12px; margin-bottom: 14px; min-width: 0; }
.@@avatar { flex: none; display: grid; place-items: center; width: 48px; height: 48px; border-radius: 50%; background: var(--surface-container); color: var(--primary); font-weight: 700; }
.@@naam { margin: 0; font-size: 1.1rem; }
.@@adm { margin: 0; font-size: .85rem; }
.@@pinnen { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 6px; }
.@@pinnen span { height: 44px; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface-low); position: relative; transition: background .25s, border-color .25s; }
.@@pinnen span::after { content: ""; position: absolute; left: 50%; top: 50%; width: 10px; height: 10px; margin: -5px; border-radius: 50%; background: var(--primary); transform: scale(0); transition: transform .3s var(--e); }
.@@pinnen span.@@vol { background: var(--surface-container); border-color: var(--secondary); }
.@@pinnen span.@@vol::after { transform: scale(1); }
.@@sloto { transition: background .4s, color .4s; }
.@@schacht { transition: transform .45s var(--e); transform-origin: 16px 11px; transform-box: view-box; }
.@@open { background: var(--succes-vlak); color: var(--succes-tekst); }
.@@open .@@schacht { transform: translateY(-3px) rotate(-18deg); }
.@@kop { display: flex; align-items: center; gap: 12px; margin-bottom: 6px; }
.@@kop .%%slotrond { margin: 0; }
.@@balk { height: 8px; border-radius: 4px; background: var(--surface-container); overflow: hidden; }
.@@balk i { display: block; height: 100%; border-radius: 4px; background: linear-gradient(90deg, var(--primary), var(--secondary)); transform-origin: left; animation: @@leeg 12s linear both; }
@keyframes @@leeg { from { transform: scaleX(1); } to { transform: scaleX(.04); } }
.@@tijd { position: relative; display: grid; margin: 6px 0 16px; font-size: .85rem; color: var(--on-surface-variant); }
.@@tijd > span { grid-area: 1 / 1; }
.@@ta { animation: @@uit 12s linear both; }
.@@tb { opacity: 0; animation: @@in 12s linear both; font-weight: 600; color: var(--primary); }
@keyframes @@uit { 0%, 94% { opacity: 1; } 100% { opacity: 0; } }
@keyframes @@in { 0%, 94% { opacity: 0; } 100% { opacity: 1; } }
.@@nieuw { animation: none !important; }
.@@kopfout { display: flex; align-items: flex-start; gap: 12px; margin-bottom: 10px; }
.@@fi { position: relative; flex: none; display: grid; place-items: center; width: 44px; height: 44px; border-radius: 50%; background: var(--kritiek-vlak); color: var(--kritiek-tekst); border: 1px solid var(--kritiek-rand); }
.@@fi::after { content: ""; position: absolute; inset: -1px; border-radius: 50%; border: 2px solid var(--kritiek-rand); animation: @@ring 1.4s ease-out 1 both; }
@keyframes @@ring { from { transform: scale(1); opacity: .9; } to { transform: scale(1.7); opacity: 0; } }
.@@lab { color: var(--kritiek-tekst); }
.@@bi { width: 14px; height: 14px; }
.@@stappen { counter-reset: s; list-style: none; margin: 12px 0 0; padding: 0; display: grid; gap: 10px; }
.@@stappen li { counter-increment: s; display: grid; grid-template-columns: 28px minmax(0, 1fr); column-gap: 10px; animation: @@stap .5s var(--e) backwards; }
.@@stappen li:nth-child(2) { animation-delay: .25s; }
.@@stappen li:nth-child(3) { animation-delay: .5s; }
.@@stappen li::before { content: counter(s); grid-row: span 2; display: grid; place-items: center; width: 28px; height: 28px; border-radius: 50%; background: var(--surface-container); color: var(--primary); font-weight: 700; font-size: .8rem; }
.@@stappen b { font-size: .9rem; color: var(--on-surface); }
.@@stappen span { font-size: .85rem; color: var(--on-surface-variant); }
@keyframes @@stap { from { opacity: 0; transform: translateY(8px); } }
.@@codebalk { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; margin-top: 14px; padding: 8px 8px 8px 12px; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface-low); }
.@@codebalk .%%code { margin: 0; min-width: 0; }
.@@kopladen { display: flex; align-items: center; gap: 12px; margin-bottom: 14px; }
.@@ring { position: relative; flex: none; width: 44px; height: 44px; }
.@@draai, .@@klaar { position: absolute; inset: 0; display: grid; place-items: center; border-radius: 50%; }
.@@draai { border: 3px solid var(--surface-high); border-top-color: var(--secondary); opacity: 0; animation: @@draaien 1s linear 4 both, @@weg .3s 3.7s both; }
@keyframes @@draaien { from { transform: rotate(0); } to { transform: rotate(360deg); } }
@keyframes @@weg { from { opacity: 1; } to { opacity: 0; } }
.@@klaar { background: var(--succes-vlak); color: var(--succes-tekst); border: 1px solid var(--succes-rand); animation: @@aan .4s var(--e) 3.8s both; }
@keyframes @@aan { from { opacity: 0; transform: scale(.6); } }
.@@lijst { list-style: none; margin: 0; padding: 0; display: grid; gap: 4px; }
.@@lijst li { display: flex; align-items: center; gap: 10px; min-height: 36px; font-size: .88rem; color: var(--on-surface); animation: @@li .4s ease-out var(--d) backwards; }
.@@vink { flex: none; display: grid; place-items: center; width: 22px; height: 22px; border-radius: 50%; background: var(--succes-vlak); color: var(--succes-tekst); border: 1px solid var(--succes-rand); animation: @@vinkin .35s var(--e) var(--d) backwards; }
@keyframes @@li { from { color: var(--on-surface-variant); transform: translateX(-4px); } }
@keyframes @@vinkin { from { transform: scale(0); } }
@container (max-width: 359px) { .%%optie { grid-template-columns: auto minmax(0, 1fr); } .%%oi { display: none; } }
.@@v7kaart .%%optie:has(input:checked) .%%oi { background: var(--primary); color: #fff; }
.@@v7kaart .%%optie::after { content: ""; position: absolute; right: 10px; top: 10px; width: 8px; height: 8px; border-radius: 50%; background: var(--secondary); transform: scale(0); transition: transform .3s var(--e); }
.@@v7kaart .%%optie:has(input:checked)::after { transform: scale(1); }
.%%punten { display: grid; grid-template-rows: 0fr; transition: grid-template-rows .35s var(--e), opacity .25s; opacity: 0; }
.%%punten > span { min-height: 0; overflow: hidden; }
.%%punten ul { margin: 6px 0 0; padding-left: 18px; }
.%%optie:has(input:checked) .%%punten { grid-template-rows: 1fr; opacity: 1; }
.@@tel { background: var(--surface); }
.@@sheetpagina { position: relative; display: flex; flex-direction: column; justify-content: space-between; align-self: stretch; flex: 1; width: 100%; min-height: 480px; margin: -8px 0 -8px; }
.@@bovenkant { padding: 20px 4px; text-align: center; }
.@@bovenkant .%%merk { justify-content: center; }
.@@bovenkant p { margin: 0; color: var(--on-surface-variant); }
.@@sheet { position: relative; max-width: none; margin: auto 0 0; padding: 12px 16px 16px; border-radius: 18px 18px 8px 8px; border-color: var(--outline-variant); box-shadow: 0 -6px 20px rgba(0, 40, 142, .08); animation: @@op .55s var(--e) backwards; }
.@@sheet::before { display: none; }
@keyframes @@op { from { transform: translateY(40px); opacity: 0; } }
.@@greep { display: block; width: 40px; height: 4px; margin: 0 auto 12px; border-radius: 2px; background: var(--outline-variant); }
.@@sheet .%%titel { text-align: center; margin-bottom: 14px; }
.@@sheet .%%form .btn svg { margin-right: 2px; }
.@@of { position: relative; margin: 0; text-align: center; font-size: .78rem; color: var(--on-surface-variant); }
.@@of::before { content: ""; position: absolute; left: 0; right: 0; top: 50%; border-top: 1px solid var(--outline-variant); }
.@@of span { position: relative; padding: 0 10px; background: var(--surface-lowest); }
`);

export const js = k(`(() => {
  const app = (el) => el.closest(".%%app");
  const melding = (a, tekst) => { const s = a && a.querySelector("[data-skp-status]"); if (s) s.textContent = tekst; };
  document.addEventListener("click", (e) => {
    const doel = e.target.closest && e.target.closest("[data-skp-toon], [data-skp-kopie], [data-skp-blijf]");
    if (!doel) return;
    const a = app(doel);
    if (!a) return;
    if (doel.hasAttribute("data-skp-toon")) {
      const veld = a.querySelector("#" + doel.getAttribute("aria-controls"));
      if (!veld) return;
      const aan = doel.getAttribute("aria-pressed") !== "true";
      veld.type = aan ? "text" : "password";
      doel.setAttribute("aria-pressed", String(aan));
      const tekst = doel.querySelector("[data-skp-oogtekst]");
      if (tekst) tekst.textContent = aan ? "Verbergen" : "Tonen";
      const pad = doel.querySelector("path");
      if (pad) pad.setAttribute("d", doel.getAttribute(aan ? "data-skp-ooguit" : "data-skp-oog"));
    } else if (doel.hasAttribute("data-skp-kopie")) {
      const tekst = (a.querySelector(".%%code") || {}).textContent || "";
      const mislukt = () => melding(a, "Kopiëren lukt hier niet; selecteer de code.");
      try {
        if (!navigator.clipboard) mislukt();
        else navigator.clipboard.writeText(tekst.replace("Foutcode: ", "")).then(() => melding(a, "Foutcode gekopieerd."), mislukt);
      } catch (_) { mislukt(); }
    } else {
      const delen = a.querySelectorAll("[data-skp-balk], .@@ta, .@@tb");
      delen.forEach((x) => x.classList.add("@@nieuw"));
      void a.offsetWidth;
      delen.forEach((x) => x.classList.remove("@@nieuw"));
      melding(a, "Sessie verlengd. De balk begint opnieuw.");
    }
  });
  document.addEventListener("input", (e) => {
    const veld = e.target.closest && e.target.closest("[data-skp-code]");
    if (!veld) return;
    const a = app(veld);
    veld.value = veld.value.replace(/\\D/g, "").slice(0, 6);
    const n = veld.value.length;
    a.querySelectorAll("[data-skp-pinnen] span").forEach((p, i) => p.classList.toggle("@@vol", i < n));
    const ok = a.querySelector("[data-skp-ok]");
    if (ok) ok.disabled = n < 6;
    const slot = a.querySelector("[data-skp-slot]");
    if (slot) slot.classList.toggle("@@open", n === 6);
    melding(a, n === 6 ? "Code compleet. Dit is een demonstratie: er wordt niets gecontroleerd." : "");
  });
  document.addEventListener("change", (e) => {
    const r = e.target.closest && e.target.closest("[data-skp-optie]");
    if (!r) return;
    const g = app(r).querySelector("[data-skp-gekozen]");
    if (g) g.textContent = r.getAttribute("data-skp-naam");
  });
  document.addEventListener("submit", (e) => {
    const f = e.target.closest && e.target.closest("[data-skp-form]");
    if (!f) return;
    e.preventDefault();
    melding(app(f), "Demonstratie: er wordt niets verzonden.");
  });
})();`);

export { varianten };
