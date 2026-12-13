# Immersieve varianten in de componentcatalogus

Deze map levert de blokken *Immersieve varianten* in [`docs/componenten.html`](../../../docs/componenten.html).
Het zijn **ontwerpverkenningen** (status `ONTWERP`), behalve de varianten die in `packages/ui` zijn gebouwd (zie
*Gebouwd in `packages/ui`* hieronder). Opname in het product vraagt een geaccepteerd ontwerp (`CLAUDE.md` §4.12).

## Gebouwd in `packages/ui` (IMMERSIEF-STANDAARD-1)

Sinds besluit IMMERSIEF-STANDAARD-1 (12-12-2026) geeft `useImmersieVariant` zonder schermkeuze de **standaardvariant**
uit `keuze.json`; `immersief={false}` blijft statisch, en een accent of andere variant komt alleen via
`scherm-keuze.json` of een expliciete code. Elk effect draagt `data-im-rol` (rol uit `keuze.json`); de budgettoets
`apps/web/e2e/immersief-budget.spec.ts` (configuratie `playwright.immersief.config.ts`) telt de lopende animaties.

| Component | Standaard | Code | Status in `packages/ui` |
|---|---|---|---|
| knop | Fysieke druk | `knop·D1` | gebouwd (al eerder), nu standaard aan |
| invoerveld | Groeiende onderlijn | `invoerveld·3` | gebouwd (al eerder), nu standaard aan |
| bedragveld | Duizendtallen tijdens typen | `bedragveld·1` | gebouwd (al eerder), nu standaard aan |
| paginakop | Kop die bij scrollen loskomt | `paginakop·D1` | gebouwd (al eerder), nu standaard aan |
| tabs | Glijdende onderstreping | `tabs·1` | gebouwd (al eerder), nu standaard aan |
| datumveld | Lezing in gewone taal | `datumveld·3` | gebouwd: de uitgeschreven datum onder het veld staat in een infovak. IMMERSIEF-BATCH-3: vandaag-streepje in de kalender van `datumveld·D1`; lezingkaartje, foutkuil en kalenderknoprand van `datumveld·D2` (op aanvraag) |
| keuzelijst | Draaiende pijl | `keuzelijst·2` | gebouwd: de pijl draait in 250 ms en kleurt primair bij aanwijzen en focus |
| uitklapper | Zachte hoogte | `uitklapper·1` | code staat aan; de zachte hoogte is het basisgedrag van `Uitklapper` |
| kaart | Hoogteniveaus | `kaart·D1` | gebouwd (partij 2) |
| melding | Stil bijwerkend | `melding·8` | gebouwd (partij 2) |
| statuslabel | Statuswissel | `statuslabel·4` | gebouwd (partij 2) |
| toestanden | Skelet naar inhoud | `toestanden·4` | gebouwd (partij 2), zonder overvloeien in de inhoud (zie VOORTGANG) |
| tabel | Rij en kolom lichten op | `tabel·4` | gebouwd (partij 2) |
| dialoog | Schalen vanuit de knop | `dialoog·1` | gebouwd (partij 2), alleen het gecentreerde venster |
| werkomgevingwisselaar | Rustige reactie op aanwijzen | `werkomgevingwisselaar·1` | gebouwd (IMMERSIEF-WISSELAAR-1): bij aanwijzen kleurt het vlak iets op; bij aanwijzen of focus wordt de rand sterker en kleurt de pijl primair; indrukken zakt 1 px (kleuren direct; alleen pijl 2 px omlaag en indrukken met `transform`, `--anim-snel`); alleen op de wisselbare knop. Accent *Naam vloeit over na wisselen* (`·2`) is niet gebouwd. Harnas: `apps/web/e2e/harnas/immersief-wisselaar.html` (ook in de budgettoets); schermafbeeldingen: `design/podium-next/immersief-wisselaar-1/` |
| flyout | Ontvouwen vanuit de knop | `flyout·1` | gebouwd (FLYOUT-1; FLYOUT-CATALOGUS-1): 200 ms schaal en invagen vanuit de kant van de opener, schaduw niveau 3 (voorheen onder de code `menu·1`). Accent *Rand aan de kant van de opener* (`flyout·3`, een primaire rand ter hoogte van de opener) is gebouwd en alleen te kiezen met `immersief="flyout·3"`; ·2, ·4 en ·6 zijn `ONTWERP`, ·5, ·7 en ·8 *Niet overnemen*. Harnas: `apps/web/e2e/harnas/immersief-flyout.html` (zoals de ingeklapte hoofdnavigatie: kop met telling, schuifhint met `?lang=1`, `?plaatsing=right-start|left-start|bottom-start`; ook in de budgettoets); schermafbeeldingen: `design/podium-next/flyout-catalogus-1/` |
| knoppengroep | Glijdende pil | `knoppengroep·1` | gebouwd (IMMERSIEF-BATCH-3): pil onder de gekozen optie (hoek 9 px, schaduw `0 1px 3px` 20 %, binnenrand `--immersie-rand`) die in 380 ms naar een nieuwe keuze glijdt; plaats en maat gemeten (opties zo breed als hun tekst); meerkeuze zonder pil. Ook de pil van `tabs·2` (extra/tabs.mjs) is nu gebouwd, alleen waar een scherm of prop hem kiest (de standaard blijft `tabs·1`); de pil glijdt alleen na een klik of toets. |
| zoekkeuze | Zwevende lijst met contactschaduw | `zoekkeuze·D1` | gebouwd (IMMERSIEF-BATCH-3), variant A van `diepte/zoekkeuze.mjs`: verzonken veld dat bij focus of open 1 px oprijst, contactschaduw, lijst op niveau 3 in 260 ms, tonale actieve optie met streep, gekozen optie vet met vinkje |
| formuliervoet | Opslaan wordt bevestiging | `formuliervoet·2` | gebouwd (IMMERSIEF-BATCH-3), `deel-b.mjs` r.191–195: label schuift weg, bevestiging schuift in (250 ms) op `status-succes-tekst`, bij een `Knop` met `voltooid` in de voet |
| schakelaar | Standtekst die meeschuift | `schakelaar·4` | gebouwd (al eerder), IMMERSIEF-BATCH-4: code toegekend (`data-immersief`, prop `immersief`), curve uit `extra/schakelaar.mjs` r.13 in 200 ms (catalogus 350–450 ms) |
| selectievakje | Tekenend vinkje | `selectievakje·1` | gebouwd (al eerder), IMMERSIEF-BATCH-4: code toegekend, hoek 8 px (`nieuw/selectievakje.mjs` r.86), vinkje met `scaleX` in 200 ms met de curve van r.83 (catalogus `stroke-dashoffset` 0,38 s); aanwijzen op het hele label (r.46) |
| keuzerondjes | Tegels met vinkpunt | `keuzerondjes·8` | gebouwd (IMMERSIEF-BATCH-4), gelijkgetrokken naar een lijst: eigen cirkel 24 px en punt 12 px dat met de veer van r.119 groeit in 200 ms (`nieuw/keuzerondjes.mjs` r.24–41); alleen `Keuzerondje`/`Keuzerondjegroep` als lijst, de kaarten houden het rondje van de browser |
| paginering | Verschuivende pil | `paginering·1` | gebouwd (IMMERSIEF-BATCH-4), `deel-b.mjs` r.46–54: pil `primary` (hoek 10 px) onder de huidige pagina, glijdt in 300 ms; positiebalk 4 px; alleen met `nummers` en niet compact; smal (≤ 227 px, r.51) nummers 42 px zonder tussenruimte; de pil glijdt alleen na een handeling van de gebruiker |
| toast | Stapel met diepte | `toast·1` | gebouwd (al eerder als stapel), IMMERSIEF-BATCH-4: maat letterlijk uit `nieuw/toast.mjs` r.81–86 (−12 px en −5 % per laag, vanaf het midden onder), binnenkomst 14 px/98 % in 300 ms; compacte maat (vlak 10 px, sluitknop −8 px, r.41 en r.54) |
| voortgangsbalk | Aandacht bij bijna vol | `voortgangsbalk·7` | gebouwd (IMMERSIEF-BATCH-4), `extra/voortgangsbalk.mjs` r.21–24, r.47–49, r.93: alleen voor een capaciteitsmeter (prop `meter`, nooit taakvoortgang); vanaf 90 % vaagt een aandachtslaag in (300 ms) met de waarschuwing "▲ Bijna vol." en `aria-valuetext` "…, bijna vol"; het advies (catalogus: "ruim oude scans op of breid uit") geeft de aanroeper met `bijnaVolTekst`; nog geen scherm gebruikt `meter` (wacht op een besluit van de operator) |
| zoekveld | Aantal als pil in het veld | `zoekveld·6` | gebouwd (al eerder), IMMERSIEF-BATCH-4: code toegekend, veer 80/118/100 % uit `nieuw/zoekveld.mjs` r.166–169 in 200 ms (catalogus 0,5 s); `immersief={false}` zonder pil |
| tooltip | Uitgroeien uit de trigger | `tooltip·1` | gebouwd (IMMERSIEF-BATCH-4) in `Tip`, `nieuw/tooltip.mjs` r.140–141: onder en boven groeit de tip uit de trigger (6 px, 90 %, 300 ms) op 10 px afstand (r.115 en r.118); rechts en links houden de gewone tip; het kleurverloop `#14306f` heeft geen token en is niet overgenomen |

### Extra varianten op aanvraag (IMMERSIEF-STANDAARD-2)

Alleen te kiezen met de prop `immersief="<code>"` of via `scherm-keuze.json`, nooit standaard aan. De rol komt uit
`keuze.json` via `immersieRolVoor(code)`; de beweging is eenmalig, alleen transform en opacity, binnen 600 ms.
Harnas: `apps/web/e2e/harnas/immersief-extra.html` (ook in de budgettoets).

| Component | Variant | Code | Rol | Wat er gebouwd is |
|---|---|---|---|---|
| knop | Veerkrachtig indrukken | `knop·6` | functioneel | indrukken naar 95 % in 120 ms, terugveren in 450 ms |
| kaart | Klikbare kaart | `kaart·4` | functioneel | alleen klikbaar: 2 px optillen en primaire rand; de accentstreep vervalt (gelijktrekken) |
| melding | Inschuiven met tijdbalk | `melding·1` | functioneel | eenmalig 8 px inschuiven in 500 ms; **zonder tijdbalk** (een melding sluit niet vanzelf) |
| melding | Kritiek met accentrand | `melding·3` | functioneel | een rand in de tekstkleur van de toon groeit eenmalig van boven naar beneden |
| tabs | Paneel vervaagt in | `tabs·3` | ondersteunend | het nieuwe paneel vaagt in 200 ms in |
| paginakop | Gestaffeld binnenkomen | `paginakop·1` | ondersteunend | delen van de kop komen na elkaar binnen (300 ms, vertraging 80 ms per deel, samen ≤ 540 ms) |
| dialoog | Waarschuwing | `dialoog·3` | functioneel | kritieke bovenrand van 4 px; groeit uit de knop zoals `dialoog·1` |

Niet gebouwd (REPORTED in `VOORTGANG.md`): varianten die nieuwe props, markup of gedrag vragen (onder meer
keuzelijst *Fout die oplost*, rekensom, valuta, btw-splitsing, wisknop) hebben eerst een functioneel ontwerp nodig;
statuslabel *Ademende stip* (eindeloos), tabel-cascade (speelt opnieuw bij filteren) en de vonkjes van melding
(decoratief, vraagt extra elementen) botsen met het bewegingsbudget; effecten die de aanwijzer volgen vallen onder
budgetregel 8. Al bestaand gedrag (geen nieuwe CSS): `knop·D2`, `invoerveld·1`, `tabs·2`, `uitklapper·2`,
`keuzelijst·D1/D2`, `datumveld·D1`; basisgedrag van de component: `knop·4/·5` (props bezig/voltooid), `tabel·3`
(kleefkop), `dialoog·2/·4/·8` (prop `variant`).

Schermafbeeldingen: `design/podium-next/immersief-standaard-1/`.

## Bestanden

| Bestand | Inhoud |
|---|---|
| `runtime.mjs` | Gedeelde CSS, het gedeelde script en de helpers `variant()` en `staat()` |
| `deel-a.mjs`, `deel-b.mjs`, `deel-c.mjs` | De eerste varianten van de 39 bestaande componenten (`varianten = { id: [...] }`) |
| `extra/<id>.mjs` | Aanvullende varianten van één component (`varianten = [...]`) |
| `nieuw.mjs` | Kandidaat-componenten Tabbladen en Schakelaar |
| `nieuw/<id>.mjs` | Eén kandidaat-component per bestand (`sectie = {...}` en `varianten = [...]`) |
| `diepte/<id>.mjs` | Precies twee varianten met diepte voor een component (`varianten = [diepte(...), diepte(...)]`); de catalogus toont ze onder het kopje *Met diepte* |

Elk component heeft **acht** varianten: die uit het deelbestand plus die uit `extra/<id>.mjs`.

## Contract van `extra/<id>.mjs` en `nieuw/<id>.mjs`

```js
import { variant, staat } from "../runtime.mjs";

export const css = `...`;        // varianten: klassen .im-x-<id>-… ; keyframes im-x-<id>-… ; toestanden van een kandidaat: .nw-<id>-…
export const js = `(() => { ... })();`;   // optioneel; vanilla, geen globals, event delegation
export const varianten = [variant("Titel", `<html>`, "Nederlandse noot: wat doet het en wanneer gebruik je het."), ...];

// alleen in nieuw/<id>.mjs:
export const sectie = { titel, doel, props: [[naam, type, uitleg]], staten: [staat(...) x5], verbeterpunten: [...] };
```

De `id` is de bestandsnaam. `variant()` escapet **niet**: de HTML is vertrouwde opmaak van de auteur.

## Gedeelde haken uit `runtime.mjs`

| Attribuut | Effect |
|---|---|
| `data-im-spot` | Zet `--mx` en `--my` (procenten) op het element terwijl de aanwijzer erover beweegt |
| `data-im-tilt="6"` | 3D-kanteling tot het aantal graden (`--rx`, `--ry`) |
| `data-im-magneet="6"` | Het element schuift enkele pixels naar de aanwijzer |
| `data-im-tel="12450.00"` | Telt op tot het getal; `data-im-prefix` (standaard `€ `), `data-im-suffix`, `data-im-decimalen` |
| `data-im-rimpel` | Rimpel op de klikplek (element: `position: relative; overflow: hidden`) |
| `data-im-wissel` | Wisselt `aria-pressed` / `aria-checked` (bij `role=switch`) en de klasse `im-aan` |

**Varianten met diepte.** Op verzoek van de operator (25-11-2026) krijgen componenten waar dat zinvol is twee
extra varianten met diepte: hoogteniveaus met een tweelaagse schaduw van boven (`#0f2a5c` op lage dekking of
`var(--immersie-schaduw)`), lagen met een sluier, tonale hoogte, en optillen of indrukken bij interactie. De hogere
schaduw staat vooraf op een pseudo-element; alleen `opacity` en `transform` bewegen. Klassen `.im-d-<id>-…`, de helper
`diepte()` uit `runtime.mjs`. De test eist per component geen of precies twee.

**Draaiende verlooprand.** Gebruik voor een draaiende rand om een knop of invoerveld de helper `glansrand("--hoek")`
uit `runtime.mjs` (donkere basis met één lichte glansband van ongeveer 110 graden), zodat alle varianten dezelfde,
goed zichtbare glans hebben. Wens van de operator (25-11-2026): het verloop iets groter, het donkere deel zoals het
was en het lichte deel lichter, zodat de beweging duidelijk is zonder te veel te worden.

Elke variant krijgt automatisch een knop **↻ Opnieuw afspelen**. Die herstart alle CSS-animaties in de figuur,
telt de getallen opnieuw op en stuurt de gebeurtenis `im-herspeel` naar de figuur (voor eigen script).
Animaties staan stil zolang de figuur niet in beeld is (klasse `im-actief`) en bij `prefers-reduced-motion`.

## Thema's

Het component gaat boven het thema (besluit THEMA-IMMERSIEF-1, [`docs/THEMA-IMMERSIEF-FO.md`](../../../docs/THEMA-IMMERSIEF-FO.md)).
Een variant schrijf je zoals hij ontworpen is; de generator maakt hem geschikt voor elk thema:

- **Markering.** `variant()` zet `data-immersief` op het podium van elke variant (FO §3.1). Daardoor wijken de
  effecten van het thema en gelden *Glas uit*, *Alle animaties uit*, *Premium uit* en Hoog contrast (FO §4 en §5).
- **Tokens.** De catalogus leest de kleurtokens van elk vast thema en de immersietokens (`--immersie-*`) uit
  `packages/ui/src/tokens.css`; de catalogusnamen (`--primary`, `--surface-low` …) zijn aliassen op die tokens
  (`tools/componenten/thema-voorbeeld.mjs`).
- **Vertaling.** Bij het genereren worden de vaste kleuren in de CSS van de varianten omgezet naar tokens volgens de
  tabel in FO §3.3, per rol (tekst, lijn, vlak, schaduw, glas met `backdrop-filter`). De bronbestanden veranderen
  niet. In het lichte thema blijft alles pixelgelijk: waar het token afwijkt van de ontwerpkleur, houdt een ruwe
  variabele `--im-licht-…` alleen in licht de ontwerpkleur vast. Een kleur zonder eenduidige rol (bijvoorbeeld wit
  in een eigen variabele) blijft staan en wordt geteld; `catalogus.test.mjs` faalt als dat aantal groeit. Gebruik
  daarom bij voorkeur zelf al de tokens van FO §3.3 (`var(--immersie-accent-2)`, `var(--immersie-glas)` …).
- **Bekijken in een ander thema.** Open het voorbeeld en kies in de zijbalk onder *Thema* een thema, of zet *Glas
  uit* of *Alle animaties uit* aan. De keuze wordt niet bewaard; de pagina opent altijd licht.

## Keuzehulp: standaard en accent per component

Acht varianten per component zijn een verkenning, geen opdracht om acht keer te kiezen. `keuze.json` in deze map legt
per component vast welke variant de **standaard** is (het gedrag dat het component in het product krijgt) en hoogstens
één **accent** (voor een bijzondere plek of een bijzonder moment). De keuze volgt uit *familieregels*: gelijke
componenten krijgen hetzelfde effect. De onderbouwing, het bewegingsbudget per scherm en de beslispunten voor de
operator staan in [`docs/IMMERSIEF-BEELDTAAL.md`](../../../docs/IMMERSIEF-BEELDTAAL.md); de keuze is een voorstel
(status `ONTWERP`) tot de operator haar bevestigt.

Vorm van `keuze.json`:

- `families`: `{ id, titel, regel }`: de effectfamilies met hun regel in één zin;
- `budget`: de genummerde regels van het bewegingsbudget; `kiezen`: de drie stappen waarmee je kiest;
- `componenten.<id>`: `standaard` en `accent` (de exacte titel van een variant, of `null` voor geen accent), `reden`,
  `gelijktrekken` (wat nog moet worden aangepast om bij de familie te passen, of `null`) en `varianten.<titel>` met
  `familie`, `rol` (`functioneel`, `ondersteunend`, `decoratief`) en `sterkte` (`geen`, `subtiel`, `duidelijk`).
  Een variant die tegen een vastgelegde regel ingaat (bijvoorbeeld de animatie-inventaris in `docs/ANIMATIES-FO.md` §7.1)
  krijgt daarnaast `let_op` met de reden: de catalogus toont dan *Niet overnemen*, en zo'n variant kan geen standaard
  of accent zijn.

`tools/componenten/keuze.mjs` leest het bestand. De catalogus toont daarmee onder elke variant een etiket, boven de
varianten de gekozen standaard met de reden, bovenaan het blok *Keuzehulp* en in de zijbalk de schakelaar *Alleen de
keuze*; de handleiding noemt de keuze per component. **Een nieuw component of een hernoemde variant vraagt een regel
in `keuze.json`**: de catalogustest faalt op een component zonder keuze, op een titel die niet bestaat en op een
variant zonder familie, rol en sterkte. Zonder `keuze.json` toont de catalogus geen keuze.

### Een andere variant op één scherm

1. De standaard uit `keuze.json` geldt overal, tenzij `scherm-keuze.json` voor dat scherm iets anders zegt.
2. Elke variant heeft een vaste code: `<component-id>·<n>` (volgorde in de catalogus, 1 tot en met 8) of
   `<component-id>·D1` en `·D2` voor de varianten met diepte, bijvoorbeeld `knop·3` en `dialoog·D2`.
3. Onder de titel van elke variant staat de knop *Code kopiëren*: die zet `Gebruik variant knop·3 (<titel>) op scherm: ` op het klembord; typ erachter het scherm en plak het in de chat.
4. De agent zet de code in `scherm-keuze.json`, vorm `{"schermen": {"<schermpad of routenaam>": {"<component-id>": "<variantcode>"}}}`.
5. De catalogustest controleert dat de code en het component bestaan en dat de variant geen `let_op` heeft.

## Regels

1. **Past bij het origineel.** Een variant is dezelfde component met dezelfde maat, dichtheid en opbouw als de
   toestanden erboven; het effect is een laag erop, geen ander onderdeel. Hergebruik de catalogusklassen
   (`.btn`, `.card`, `.input`, `.group`, `.addon`, `.badge`, `.alert`, `.table` …) en de tokens (`--primary` …).
2. **Zakelijk.** Het is boekhoudsoftware: rustig, precies, geen speelgoed. Zachte kleuren; geen harde verzadigde
   vlakken; gradiënten in de blauwe familie van het ontwerp (`#00288e`, `#0051d5`, `#316bf3`, hooguit een vleug `#7c3aed`).
3. **Responsief.** Elke variant werkt van 320 px tot desktop zonder horizontaal scrollen en zonder tekst buiten
   de kaart: `min-width: 0`, `max-width: 100%`, `flex-wrap`, `overflow-wrap: anywhere`. Aanraakdoelen 44 px.
   Niets mag alleen met hover werken: ook focus, tik of de knop *Opnieuw afspelen* toont het effect.
4. **Prestaties.** Animeer alleen `transform`, `opacity`, `filter` of een `@property`-waarde. Geen eindeloze
   schaduwlussen, vervaging alleen op kleine vlakken, geen canvas of WebGL, geen externe bronnen of bibliotheken.
   Een eindeloze animatie alleen waar zij een toestand toont (bezig, live). Beweging is traag en vloeiend
   (200–600 ms voor reacties, `cubic-bezier(.2,.8,.2,1)`), nooit schokkerig.
5. **Toegankelijk.** Echte semantiek (button, label met `for`/`id`, `role`, `aria-*`), zichtbare focus, contrast AA,
   geen informatie die alleen uit beweging of kleur blijkt. Id's uniek: begin met `im-x-<id>-`.
6. **Nederlands** in alle zichtbare tekst, bedragen als `€ 1.234,56`, verzonnen voorbeeldgegevens. Geen CJK- of
   fullwidth-tekens. AI stelt alleen voor en boekt nooit zelf (`CLAUDE.md` §0.6 I5–I7).
7. **Geen inline `onclick`.** Gedrag loopt via de haken of via `js` met event delegation.

## Controleren

```sh
node tools/componenten/genereer-catalogus.mjs --alleen <id> --uit <scratch>/<id>.html   # één component bekijken
node tools/componenten/genereer-catalogus.mjs --uit <scratch>/catalogus.html            # hele catalogus, buiten docs/
node tools/componenten/genereer-catalogus.mjs --tel                                     # aantal varianten per component
node tools/componenten/genereer-catalogus.mjs && node --test tools/componenten/catalogus.test.mjs
```

Bekijk het voorbeeld met Playwright op 390 px en 1280 px breed (`require('playwright')`, `chromium.launch()`),
maak een schermafbeelding van de figuren en kijk er echt naar: tekst buiten de kaart, dubbele randen en
scheve uitlijning zie je alleen zo.
