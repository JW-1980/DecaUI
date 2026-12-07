# Immersieve varianten: van catalogus naar product

> **Gegenereerd** door `tools/componenten/genereer-handleiding.mjs` uit de catalogusbronnen,
> `tools/componenten/handleiding-tekst.md`, `tools/componenten/component-koppeling.mjs`,
> `tools/componenten/standaardisatie-kandidaten.json` en de broncode. Niet met de hand wijzigen.
> Status van de varianten: `ONTWERP`.

## 1. Wat de immersieve varianten zijn

De catalogus [`componenten.html`](componenten.html) toont per component eerst de props en vijf toestanden van het
**sobere** component. Daaronder staat het blok *Immersieve varianten*: per component acht ontwerpverkenningen die
hetzelfde component rijker laten aanvoelen (een lichtvlek die de aanwijzer volgt, een optellend bedrag, een rustige
bevestiging, een kanteling, een rimpel bij klikken).

- **Status `ONTWERP`.** Een variant is HTML, CSS en een klein script in `tools/componenten/immersief/`. Hij is
  **geen** onderdeel van `packages/ui` en geen implementatie: een ontwerp is geen implementatie (`CLAUDE.md` §2.1).
  Niets in een variant werkt al in de app.
- **Geaccepteerd zonder Stitch** (besluit operator 25-11-2026, STITCH-CATALOGUS-1). De elementen in de catalogus
  gelden als geaccepteerd ontwerp en mogen zonder Stitch-ontwerp in `packages/ui` worden gebouwd. Kies de variant met
  de keuzehulp ([`IMMERSIEF-BEELDTAAL.md`](IMMERSIEF-BEELDTAAL.md)); een variant met *Niet overnemen* wordt niet gebouwd.
  Een nieuw scherm vraagt nog steeds Stitch.
- **Bestaand of kandidaat.** Een *bestaand* component staat al in `packages/ui`; een variant is daar een extra prop
  of toestand. Een *kandidaat-component* bestaat nog niet in `packages/ui`: de app bouwt het element nu los op
  meerdere plekken (inventaris: [`COMPONENTEN-STANDAARDISATIE.md`](COMPONENTEN-STANDAARDISATIE.md)).
- **De bronnen.** De varianten komen uit `immersief/deel-a.mjs`, `deel-b.mjs`, `deel-c.mjs` en `nieuw.mjs`
  (de eerste varianten) en uit `immersief/extra/<id>.mjs` (bestaand) of `immersief/nieuw/<id>.mjs` (kandidaat).
  Het contract van die bestanden en de gedeelde haken staan in
  [`tools/componenten/immersief/README.md`](../tools/componenten/immersief/README.md).

Dit document is **gegenereerd** door `tools/componenten/genereer-handleiding.mjs`. Wijzig de generator, deze
bron (`tools/componenten/handleiding-tekst.md`) of de koppeling (`tools/componenten/component-koppeling.mjs`), niet
het gegenereerde bestand. `pnpm componenten:handleiding` controleert dat het document actueel is.

## 2. De catalogus bekijken

1. **Lokaal openen.** Open `docs/componenten.html` in een browser (dubbelklik of `file://`). De pagina is statisch
   en laadt geen externe bronnen. Bouw hem niet zelf opnieuw in een gedeelde tak: de regisseur genereert hem.
2. **Eén component apart bekijken.** Dat schrijft niet naar `docs/`:

   ```sh
   node tools/componenten/genereer-catalogus.mjs --alleen <id> --uit <scratchmap>/<id>.html
   node tools/componenten/genereer-catalogus.mjs --uit <scratchmap>/catalogus.html   # hele catalogus, buiten docs/
   node tools/componenten/genereer-catalogus.mjs --tel     # aantal varianten per component
   ```

   Met `--uit` wordt een module die niet laadt overgeslagen met een waarschuwing; zonder `--uit` (de bouw van
   `docs/componenten.html`) is een laadfout fataal. `--uit` schrijft nooit in `docs/`.
3. **Een ander thema.** Onder *Thema* in de zijbalk kiest u een vast thema en zet u *Glas uit* of *Alle animaties
   uit* aan. De catalogus opent altijd licht en bewaart de keuze niet. De kleuren komen uit
   `packages/ui/src/tokens.css`; de vaste kleuren van de varianten vertaalt de generator naar tokens (zie stap 5 van
   §3), zonder de bronbestanden te wijzigen.
4. **Opnieuw afspelen.** Elke variant heeft de knop **↻ Opnieuw afspelen**. Die herstart de CSS-animaties in de
   figuur, telt de getallen opnieuw op en stuurt de gebeurtenis `im-herspeel` naar de figuur. Animaties lopen alleen
   terwijl de figuur in beeld is (klasse `im-actief`) en staan stil bij `prefers-reduced-motion`.
5. **Telefoonbreedte.** Elke variant moet werken van 320 px tot desktop. Bekijk hem met de ontwikkelhulpmiddelen
   van de browser op ongeveer 390 px, of met Playwright op 390 px en 1280 px breed, en kijk echt naar de
   schermafbeelding: tekst buiten de kaart, dubbele randen en scheve uitlijning zie je alleen zo.

## 3. Van variant naar product: een bestaand component

Volg deze stappen in deze volgorde. Een stap overslaan maakt de oplevering onvolledig (`CLAUDE.md` §4.2).

1. **Variant kiezen.** Kies in de catalogus de variant en noteer het component-id en de titel. Het gegenereerde
   deel hieronder zegt per variant in welk bronbestand hij staat en wat overnemen vraagt (alleen CSS, een gedeelde
   haak of een eigen script). Kies één variant per behoefte; een tweede effect op hetzelfde component is een nieuw
   besluit, geen bonus.
2. **Ontwerp laten accepteren** (`CLAUDE.md` §4.12, besluit ONTWERP-REGIE-1). Claude maakt het ontwerp op het
   ontwerpsysteem, toont de operator schermafbeeldingen (licht, donker, telefoonbreedte) en legt het verdict van de
   operator (`ACCEPTED`, `ACCEPTED WITH NOTES` of `REJECTED`) vast in `design/REVIEW.md` (boekhouderv3: ../design/REVIEW.md).
   Stitch is niet meer verplicht; wordt het als hulpmiddel gebruikt, dan geldt
   `STITCH_POLICY.md` (boekhouderv3: ../STITCH_POLICY.md). Zonder geaccepteerd ontwerp wordt niets gebouwd.
3. **Besluit vastleggen waar nodig.** Raakt de variant een productbrede keuze (beweging, glas, kleur, de rol van
   AI), leg dan een besluit vast in `BESLUITEN.md` (boekhouderv3: BESLUITEN.md) met de plaatshouder `## NIEUW.` (§0.7 D4,
   §0.10). Een variant mag geen bestaand besluit stil omzeilen.
4. **Het bestaande component uitbreiden, geen kopie.** Voeg een prop of variant toe aan het bronbestand dat
   hieronder per component staat (`packages/ui/src/componenten/…`, `packages/ui/src/tabel/…` of
   `packages/ui/src/grafiek/…`). Geen `KnopGlans`, geen tweede bestand met bijna dezelfde knop: de standaardwaarde
   van de nieuwe prop houdt het huidige gedrag gelijk.
5. **CSS omzetten naar de tokens en de bewegingslaag.**
   - Kleuren, maten en randen komen uit `packages/ui/src/tokens.css`; de catalogusvariabelen (`--primary`,
     `--surface-low` …) zijn **niet** dezelfde namen als de producttokens. Zoek per waarde het token op in plaats van
     de hexwaarde over te nemen.
   - **Vaste kleuren worden immersietokens** volgens de tabel in [`THEMA-IMMERSIEF-FO.md`](THEMA-IMMERSIEF-FO.md)
     §3.3: de stops `#00288e`, `#316bf3` en `#7c3aed` worden `--immersie-accent-1`, `-2` en `-3`, wit op een accent
     `--immersie-op-accent`, wit als vlak `--color-surface-container-lowest`, een doorschijnend glasvlak
     `--immersie-glas` (altijd met `backdrop-filter`), gloed `--immersie-gloed`, schaduw `--immersie-schaduw` en een
     decoratieve rand `--immersie-rand`. Zet `data-immersief` op de wortel van het component (§3.1): dan wijken de
     effecten van het thema en gelden *Glas uit*, Hoog contrast en *Alle animaties uit* (§4 en §5). De catalogus
     past dezelfde tabel al toe bij het genereren (`tools/componenten/thema-voorbeeld.mjs`); bekijk de variant met de
     themakiezer in een donker thema en in Hoog contrast voordat u hem overneemt. Een kleur die de tabel niet dekt
     (bijvoorbeeld `#4c1d95`) is een open punt, geen eigen nieuwe tokenwaarde.
   - Beweging hoort in `packages/ui/src/animaties.css`. Die laag bestaat al, met de tijden `--anim-snel` (120 ms),
     `--anim-normaal` (180 ms) en `--anim-traag` (220 ms), de curves `--anim-uit` en `--anim-in` en klassen als
     `.anim-druk`, `.anim-focus`, `.anim-skelet`, `.anim-toast`, `.anim-tabs` en `.anim-schakelaar-bol`. Hergebruik
     een bestaande klasse waar zij volstaat.
   - **De bewegingsvoorkeur in het product is de eigen instelling, niet `prefers-reduced-motion`** (besluit operator
     09-11-2026, `ANIMATIES-FO.md` (boekhouderv3: ANIMATIES-FO.md)). Het contract: `<html class="animaties-uit">` zet alles uit
     (de basisregel staat in `tokens.css`), `<html data-anim-<categorie>="uit">` zet één categorie uit
     (`micro`, `pagina`, `grafieken`, `tips`, `premium`). In React geeft `useAnimatieVoorkeur(categorie)` uit
     `packages/ui/src/animaties/voorkeur.ts` aan of een categorie mag bewegen; `useMinderBeweging()` dient alleen
     voor de hint in de instelling. Een overgenomen effect krijgt dus een categorie (meestal `micro`, een opvallend
     effect `premium`) en een regel onder `html[data-anim-<categorie>="uit"]` in `animaties.css`. De catalogus volgt
     wel `prefers-reduced-motion`; dat gedrag gaat bij overnemen naar dit contract over.
   - Telanimaties en in- en uitgaan bestaan al als haken in `packages/ui/src/animaties/hooks.tsx`:
     `useTelAnimatie`, `TelCijfer`, `useInUit`, `useVerdwijnendeRijen`, `uitRijProps` en `SuccesVinkje`. Gebruik die
     in plaats van de catalogushaak `data-im-tel`.
   - Glas (vervaging achter een paneel) bestaat als `.glas-paneel` en `.glas-deklaag` in `tokens.css`, met de
     voorkeur in `packages/ui/src/glas/voorkeur.ts` (`useGlasAan`, attribuut `data-glas="uit"`). Een variant met
     `backdrop-filter` sluit daarop aan en volgt dezelfde uitzonderingen (hoog contrast,
     `prefers-reduced-transparency`, geforceerde kleuren).
6. **Gedrag uit het demoscript omzetten naar React.** De haken `data-im-spot`, `data-im-tilt`, `data-im-magneet`,
   `data-im-rimpel` en `data-im-wissel` en de eigen scripts van een module zijn vanilla JavaScript met event
   delegation op `document`. In het product wordt dat React-state en gebeurtenissen op het element zelf
   (`onPointerMove`, `onClick`, `onKeyDown`), opgeruimd bij het ontkoppelen; geen inline handlers in HTML-strings, geen
   globale luisteraars per instantie en geen `querySelector` op klassen. `data-im-wissel` wordt een beheerde prop
   (`aria-pressed` of `aria-checked` uit de state).
7. **Tests.** Vitest in `packages/ui` (bestaande voorbeelden: `componenten.test.tsx`, `animaties.test.tsx`,
   `verfijningen-componenten.test.tsx`). Bewijs minstens: de nieuwe prop verandert de uitvoer en zonder de prop blijft
   alles gelijk; toetsenbord en focus werken; `controleerToegankelijkheid` uit `@boekhouder/ui/test-hulp` (axe,
   WCAG 2.1 A en AA) geeft geen schendingen; met `animaties-uit` of de categorie uit is het eindbeeld direct
   zichtbaar en hangt geen informatie aan beweging. Kleurcontrast meet axe in jsdom niet: dat gaat via Playwright.
8. **Catalogus en index bijwerken.** Voeg de gebouwde toestand toe aan de catalogus (in overleg met de eigenaar van
   `genereer-catalogus.mjs`) en aan [`COMPONENTEN.md`](COMPONENTEN.md). Haal de variant pas uit het immersieve
   blok als een besluit dat zegt; anders noemt de catalogus hem "gebouwd" in de noot.
9. **Poorten.** Draai en rapporteer met de uitvoer (`CLAUDE.md` §6.2):
   `pnpm componenten:controleer`, `pnpm componenten:gebruik`,
   `pnpm --filter @boekhouder/ui typecheck`, `lint` en `test`, en dezelfde drie voor elk geraakt app-pakket
   (`@boekhouder/web`, `@boekhouder/mobiel`). Raakt het een scherm, dan ook Playwright. Een deelrun heet
   **gedeeltelijk**.

## 4. Van variant naar product: een kandidaat-component

Een kandidaat bestaat nog niet in `packages/ui`. Een immersieve variant komt pas aan de beurt **nadat** het sobere
component bestaat en gebruikt wordt.

1. **Stitch-ontwerp van het sobere component** laten accepteren (zie stap 2 hierboven); de vijf toestanden in de
   catalogus zijn het voorstel.
2. **Het sobere component bouwen in `packages/ui`**: één bestand in `packages/ui/src/componenten/`, uitgevoerd via
   `packages/ui/src/index.ts`, met tokens, toegankelijke semantiek en tests. Neem het gedrag van het beste bestaande
   bouwsel over in plaats van iets nieuws te verzinnen.
3. **De losse bouwsels vervangen, in deze volgorde:**
   1. het bestaande eenmalige bouwsel (veld *Bestaand bouwsel* hieronder): verhuis of vervang het eerst, want het
      bevat meestal het meest uitgewerkte gedrag;
   2. de voorbeelden uit de inventaris, in de volgorde waarin het gegenereerde deel ze noemt;
   3. de overige bestanden uit `node tools/componenten/controleer-gebruik.mjs --overzicht` (de telling per regel),
      per scherm of map in kleine, losse commits.
   Vervang per bestand het hele bouwsel, niet de helft; een scherm dat twee vormen naast elkaar toont, is
   inconsistent.
4. **De basislijn laten krimpen.** Draai na het opruimen `node tools/componenten/controleer-gebruik.mjs
   --bijwerken`; de basislijn `tools/componenten/gebruik-basislijn.json` (aantal voorkomens per bestand) kan daardoor
   alleen krimpen: het commando laat haar nooit groeien.
5. **De regel van "meldt" naar "blokkeert" zetten.** Zodra het component bestaat en gebruikt wordt, hoort de regel
   in `BLOKKERENDE_REGELS` van `tools/componenten/controleer-gebruik.mjs` met de naam van het nieuwe component; dan
   laat een nieuw los bouwsel de controle falen. Werk ook de inventaris
   ([`COMPONENTEN-STANDAARDISATIE.md`](COMPONENTEN-STANDAARDISATIE.md) en
   `tools/componenten/standaardisatie-kandidaten.json`) en [`COMPONENTEN.md`](COMPONENTEN.md) bij, en voeg het id
   toe aan `tools/componenten/component-koppeling.mjs` zodat dit document de bron noemt.
6. **Daarna pas een immersieve variant**, volgens het stappenplan van hoofdstuk 3.

## 5. Standaardcomponenten vinden en verplicht gebruiken

Dit geldt voor elke agent en elke ontwikkelaar (`CLAUDE.md` §4.13: "Werk zoveel mogelijk met de gestandaardiseerde
componenten").

**Zoekvolgorde vóór je een element bouwt:**

1. [`COMPONENTEN.md`](COMPONENTEN.md): de geschreven index met props en de plaats in het product, en de tabel met
   kandidaten.
2. [`componenten.html`](componenten.html): hoe het component eruitziet in vijf toestanden, plus de varianten.
3. `packages/ui/src` (begin bij `packages/ui/src/index.ts`): de code en de tests zijn de bron van waarheid. Zoek op
   de exportnaam, bijvoorbeeld `grep -rn "export function Knop" packages/ui/src`.
4. Dit document: welke schermen het component al gebruiken. Kijk daar hoe het in de praktijk wordt ingezet.

**Importeer altijd uit `@boekhouder/ui`**, niet via een relatief pad naar `packages/ui/src`. De telling van het
gebruik hieronder kijkt alleen naar imports uit `@boekhouder/ui`.

**De gebruikscontrole** (`pnpm componenten:gebruik`, bron `tools/componenten/controleer-gebruik.mjs`) kent drie
niveaus:

- *blokkeert*: er bestaat al een gedeeld component (nu `<table>` → Tabel of DataTabel, `<select>` → Keuzelijst,
  `<textarea>` → Tekstvak). Een **nieuw** bestand in `apps/web/src` dat het element zelf bouwt, laat de controle
  falen;
- *meldt*: een kandidaat die nog niet bestaat; een nieuw los bouwsel geeft een melding;
- *telt*: kandidaten met een te breed patroon; alleen zichtbaar in `--overzicht`.

**Faalt de controle**, vervang dan het eigen element door het genoemde component. Kan dat niet omdat het component
iets mist, breid het component uit (hoofdstuk 3, stap 4) in plaats van het element zelf te bouwen. Werk de basislijn
niet bij om een fout weg te krijgen: `--bijwerken` laat haar alleen krimpen. Is een eigen element echt terecht
(bijvoorbeeld HTML in een tekenreeks voor de afdruk of een e-mail), leg het dan vast in
`tools/componenten/gebruik-uitzonderingen.json` als `{ "regel", "pad", "aantal", "reden" }`; zonder reden telt de
uitzondering niet, en de reviewer ziet haar in de pull request.

**Een nieuw component is alleen gerechtvaardigd** als aantoonbaar geen bestaand component voldoet, ook niet na een
uitbreiding met een prop of toestand. Het komt dan in `packages/ui`, in de catalogusgenerator, in
[`COMPONENTEN.md`](COMPONENTEN.md) en in `component-koppeling.mjs`, met een geaccepteerd ontwerp (de catalogus, STITCH-CATALOGUS-1, of anders Stitch). Afwijken
van de standaardcomponenten vraagt een reden in de pull request.

## 6. Grenzen voor prestaties en toegankelijkheid bij overnemen

Deze grenzen komen uit [`tools/componenten/immersief/README.md`](../tools/componenten/immersief/README.md) en
gelden ook in het product.

- **Past bij het origineel.** Dezelfde maat, dichtheid en opbouw als het sobere component; het effect is een laag
  erop, geen ander onderdeel.
- **Zakelijk.** Rustig en precies; zachte kleuren, gradiënten alleen in de blauwe familie van het ontwerp.
- **Responsief.** Werkt van 320 px tot desktop zonder horizontaal scrollen; aanraakdoelen 44 px. Niets mag alleen
  met hover werken: ook focus en tik tonen het effect.
- **Prestaties.** Animeer alleen `transform`, `opacity`, `filter` of een `@property`-waarde. Geen eindeloze
  schaduwlussen, vervaging alleen op kleine vlakken, geen canvas of WebGL, geen externe bronnen of bibliotheken. Een
  eindeloze animatie alleen waar zij een toestand toont (bezig, live). Reacties duren 200–600 ms met
  `cubic-bezier(.2,.8,.2,1)`; in het product gelden daarbovenop de tijden van `animaties.css`.
- **Toegankelijk.** Echte semantiek (`button`, `label` met `for`, `role`, `aria-*`), zichtbare focus, contrast AA,
  geen informatie die alleen uit beweging of kleur blijkt, unieke id's.
- **Nederlands** in alle zichtbare tekst, bedragen als `€ 1.234,56`; AI stelt alleen voor en boekt nooit zelf
  (`CLAUDE.md` §0.6 I5–I7).
- **Geen inline handlers**; gedrag via React (hoofdstuk 3, stap 6).

## 7. Per component: waar het staat, waar het wordt gebruikt en wat overnemen vraagt

De catalogus telt 165 componenten (94 bestaand, 71 kandidaat) en 1320 immersieve varianten.

**Hoe dit deel is afgeleid.**

- *Componenten en volgorde*: de `sectie({ id, titel })`-aanroepen in `tools/componenten/genereer-catalogus.mjs` (bestaand), daarna `immersief/nieuw.mjs` en `immersief/nieuw/<id>.mjs` (kandidaat).
- *Varianten*: in dezelfde volgorde als de catalogus (eerst `deel-a`, `deel-b`, `deel-c`, `nieuw.mjs`, daarna `extra/<id>.mjs` of `nieuw/<id>.mjs`); de titel komt uit de `<figcaption>`, de uitleg uit de noot onder de variant.
- *Bron*: de koppeling in `tools/componenten/component-koppeling.mjs`, bij elke generatie gecontroleerd op het bestand, de exportnaam en de heruitvoer in `packages/ui/src/index.ts`.
- *Gebruik*: niet-testbestanden (`.ts`, `.tsx`) in `apps/web/src`, `apps/mobiel/src` en `packages/*/src` (zonder `packages/ui`) die de exportnaam met een waarde-import uit `@boekhouder/ui` halen. Een doorgeefbestand in de app (`export { Naam } from "@boekhouder/ui"`) telt mee: wie de naam daaruit importeert, gebruikt het component. *Treffers* = JSX-tags plus aanroepen van die naam in het bestand. Een eigen omhulsel (de app importeert de naam onder een alias en voert zelf dezelfde naam uit) staat apart vermeld en telt niet mee.
- *Overnemen vraagt* (heuristiek): *alleen CSS* als de variant geen gedeelde haak en geen eigen script gebruikt; *CSS + gedeelde haak* als hij een `data-im-*`-haak uit `immersief/runtime.mjs` gebruikt; *eigen script* als het script van zijn module een klasse (`im-…`, `nw-…`), een id of een eigen data-attribuut van de variant noemt. Een script dat op rol of element selecteert, ziet de heuristiek niet; controleer daarom altijd de module.

### Overzicht

| Id | Naam | Soort | Bron | Gebruikende bestanden | Varianten | Standaard (voorstel) | Accent (voorstel) |
|---|---|---|---|---|---|---|---|
| [`knop`](#knop) | Knop | bestaand | [`componenten/Knop.tsx`](../packages/ui/src/componenten/Knop.tsx) | 540 | 8 | Fysieke druk | Zwevende primaire actie |
| [`kaart`](#kaart) | Kaart | bestaand | [`componenten/Kaart.tsx`](../packages/ui/src/componenten/Kaart.tsx) | 406 | 8 | Hoogteniveaus | geen |
| [`invoerveld`](#invoerveld) | Invoerveld | bestaand | [`componenten/Invoer.tsx`](../packages/ui/src/componenten/Invoer.tsx) | 327 | 8 | Groeiende onderlijn | Verloopring bij focus |
| [`keuzelijst`](#keuzelijst) | Keuzelijst | bestaand | [`componenten/Invoer.tsx`](../packages/ui/src/componenten/Invoer.tsx) | 271 | 8 | Draaiende pijl | geen |
| [`veldfout`](#veldfout) | VeldFout | bestaand | [`componenten/VeldFout.tsx`](../packages/ui/src/componenten/VeldFout.tsx) | 2 | 8 | Rustig controleren | geen |
| [`bedragveld`](#bedragveld) | Bedragveld | bestaand | [`componenten/Bedragveld.tsx`](../packages/ui/src/componenten/Bedragveld.tsx) | 6 | 8 | Duizendtallen tijdens typen | geen |
| [`getalveld`](#getalveld) | Getalveld | bestaand | [`componenten/Bedragveld.tsx`](../packages/ui/src/componenten/Bedragveld.tsx) | 2 | 8 | Pijltoetsen met tik | geen |
| [`bedrag`](#bedrag) | Bedrag | bestaand | [`componenten/Bedrag.tsx`](../packages/ui/src/componenten/Bedrag.tsx) | 63 | 8 | Oplichten bij wijziging | geen |
| [`aantal`](#aantal) | Aantal | bestaand | [`componenten/Getal.tsx`](../packages/ui/src/componenten/Getal.tsx) | 0 | 8 | Plus één | geen |
| [`percentage`](#percentage) | Percentage | bestaand | [`componenten/Getal.tsx`](../packages/ui/src/componenten/Getal.tsx) | 1 | 8 | Met minibalk | geen |
| [`statuslabel`](#statuslabel) | Statuslabel | bestaand | [`componenten/Status.tsx`](../packages/ui/src/componenten/Status.tsx) | 273 | 8 | Statuswissel | geen |
| [`melding`](#melding) | Melding | bestaand | [`componenten/Status.tsx`](../packages/ui/src/componenten/Status.tsx) | 490 | 8 | Stil bijwerkend | Succes met vonkjes |
| [`toestanden`](#toestanden) | LegeToestand, Skelet, Laden en LaadSkelet | bestaand | [`componenten/Toestanden.tsx`](../packages/ui/src/componenten/Toestanden.tsx), [`componenten/LaadSkelet.tsx`](../packages/ui/src/componenten/LaadSkelet.tsx) | 160 (+168 via omhulsel) | 8 | Skelet naar inhoud | Gelukt |
| [`paginakop`](#paginakop) | Paginakop | bestaand | [`componenten/Paginakop.tsx`](../packages/ui/src/componenten/Paginakop.tsx) | 0 (+137 via omhulsel) | 8 | Kop die bij scrollen loskomt | geen |
| [`tabel`](#tabel) | Tabel, TabelKop, TabelRij, TabelCel, TabelScroller, TabelSkelet | bestaand | [`componenten/Tabel.tsx`](../packages/ui/src/componenten/Tabel.tsx) | 227 | 8 | Rij en kolom lichten op | geen |
| [`regeltabel`](#regeltabel) | Regeltabel, regelLabel | bestaand | [`componenten/Regeltabel.tsx`](../packages/ui/src/componenten/Regeltabel.tsx) | 9 | 8 | Nieuwe regel schuift in | geen |
| [`tabelhulp`](#tabelhulp) | SorteerKop, TabelWerkbalk, TabelGeenResultaat | bestaand | [`componenten/Tabelhulp.tsx`](../packages/ui/src/componenten/Tabelhulp.tsx) | 14 | 8 | Sorteerkop in drie standen | geen |
| [`paginering`](#paginering) | Paginering | bestaand | [`componenten/Paginering.tsx`](../packages/ui/src/componenten/Paginering.tsx) | 3 | 8 | Verschuivende pil | geen |
| [`sorteerbaar`](#sorteerbaar) | Sorteerbaar | bestaand | [`componenten/Tabelhulp.tsx`](../packages/ui/src/componenten/Tabelhulp.tsx) | 90 | 8 | FLIP-sortering | geen |
| [`datatabel`](#datatabel) | DataTabel | bestaand | [`tabel/DataTabel.tsx`](../packages/ui/src/tabel/DataTabel.tsx) | 1 | 8 | Selectie met lopende som | geen |
| [`takenlijst`](#takenlijst) | Takenlijst en Taak | bestaand | [`componenten/Takenlijst.tsx`](../packages/ui/src/componenten/Takenlijst.tsx) | 3 | 8 | Afvinken met getekend vinkje | geen |
| [`revisiehistorie`](#revisiehistorie) | Revisiehistorie | bestaand | [`componenten/Revisiehistorie.tsx`](../packages/ui/src/componenten/Revisiehistorie.tsx) | 1 | 8 | Tijdlijn met uitklapbare versies | geen |
| [`wizard`](#wizard) | Wizard, WizardVenster en FormulierVoet | bestaand | [`componenten/Wizard.tsx`](../packages/ui/src/componenten/Wizard.tsx) | 1 | 8 | Panelen schuiven met de richting | Voltooien met bevestiging |
| [`stapper`](#stapper) | Stapper | bestaand | [`componenten/Stapper.tsx`](../packages/ui/src/componenten/Stapper.tsx) | 19 | 8 | Vloeiende verbindingslijn | geen |
| [`voortgangsbalk`](#voortgangsbalk) | Voortgangsbalk | bestaand | [`componenten/Voortgangsbalk.tsx`](../packages/ui/src/componenten/Voortgangsbalk.tsx) | 26 | 8 | Aandacht bij bijna vol | geen |
| [`kerncijfer`](#kerncijfer) | Kerncijfer | bestaand | [`componenten/Kerncijfer.tsx`](../packages/ui/src/componenten/Kerncijfer.tsx) | 4 | 8 | Tegels die optillen | Uitgelichte tegel |
| [`vingerafdruk`](#vingerafdruk) | Vingerafdruk | bestaand | [`componenten/Vingerafdruk.tsx`](../packages/ui/src/componenten/Vingerafdruk.tsx) | 4 | 8 | Rustig met focusrand | Groep onder de aanwijzer |
| [`herstelsleutel`](#herstelsleutel) | Herstelsleutel | bestaand | [`componenten/Herstelsleutel.tsx`](../packages/ui/src/componenten/Herstelsleutel.tsx) | 1 | 8 | Rustig met focusrand | Groep onder de aanwijzer |
| [`trendlijn`](#trendlijn) | Trendlijn | bestaand | [`componenten/Trendlijn.tsx`](../packages/ui/src/componenten/Trendlijn.tsx) | 1 | 8 | Rustig met focusrand | Lijn die zichzelf tekent |
| [`formuliervoet`](#formuliervoet) | FormulierVoet | bestaand | [`componenten/Wizard.tsx`](../packages/ui/src/componenten/Wizard.tsx) | 1 | 8 | Opslaan wordt bevestiging | geen |
| [`formulierwerkvlak`](#formulierwerkvlak) | Formulierwerkvlak en FormulierSectie | bestaand | [`componenten/Formulierwerkvlak.tsx`](../packages/ui/src/componenten/Formulierwerkvlak.tsx) | 9 | 8 | Sectie met focus tint zacht | geen |
| [`dialoog`](#dialoog) | Dialoog | bestaand | [`componenten/Dialoog.tsx`](../packages/ui/src/componenten/Dialoog.tsx) | 122 | 8 | Schalen vanuit de knop | Gestapelde vensters |
| [`zoekkeuze`](#zoekkeuze) | Zoekkeuze | bestaand | [`componenten/Zoekkeuze.tsx`](../packages/ui/src/componenten/Zoekkeuze.tsx) | 12 | 8 | Zwevende lijst met contactschaduw | geen |
| [`keuzekaarten`](#keuzekaarten) | Keuzekaarten | bestaand | [`componenten/Keuzekaarten.tsx`](../packages/ui/src/componenten/Keuzekaarten.tsx) | 16 | 8 | Vinkje dat zich tekent | Gekozen kaart naar voren |
| [`ai-knoppen`](#ai-knoppen) | AiKnop en AiToverknop | bestaand | [`componenten/AiKnop.tsx`](../packages/ui/src/componenten/AiKnop.tsx), [`componenten/AiToverknop.tsx`](../packages/ui/src/componenten/AiToverknop.tsx) | 12 | 8 | Glinsterend pictogram | Voorstel klaar met teller |
| [`tipprompt`](#tipprompt) | TipPromptKaart | bestaand | [`componenten/TipPromptKaart.tsx`](../packages/ui/src/componenten/TipPromptKaart.tsx) | 1 | 8 | Waarom zie ik dit, vloeiend | geen |
| [`bannerkaart`](#bannerkaart) | BannerKaart | bestaand | [`componenten/BannerKaart.tsx`](../packages/ui/src/componenten/BannerKaart.tsx) | 1 | 8 | Uitleg die openvouwt | geen |
| [`hulp`](#hulp) | HulpPaneel en Schermhulp | bestaand | [`componenten/HulpPaneel.tsx`](../packages/ui/src/componenten/HulpPaneel.tsx), [`componenten/Schermhulp.tsx`](../packages/ui/src/componenten/Schermhulp.tsx) | 231 | 8 | Paneel dat inschuift | geen |
| [`hulpknop`](#hulpknop) | HulpKnop | bestaand | [`componenten/HulpKnop.tsx`](../packages/ui/src/componenten/HulpKnop.tsx) | 1 (+1 via omhulsel) | 8 | Vraagteken wordt sluitkruis | geen |
| [`velduitleg`](#velduitleg) | VeldUitleg | bestaand | [`componenten/VeldUitleg.tsx`](../packages/ui/src/componenten/VeldUitleg.tsx) | 1 | 8 | Rustig met focusrand | Zachte opkomst |
| [`rapportcontainer`](#rapportcontainer) | RapportContainer | bestaand | [`componenten/RapportContainer.tsx`](../packages/ui/src/componenten/RapportContainer.tsx) | 1 | 8 | Leesliniaal | geen |
| [`watermerk`](#watermerk) | Watermerk | bestaand | [`componenten/Watermerk.tsx`](../packages/ui/src/componenten/Watermerk.tsx) | 5 | 8 | Conceptwatermerk | Van concept naar vastgesteld |
| [`briefdocument`](#briefdocument) | BriefDocument | bestaand | [`componenten/BriefDocument.tsx`](../packages/ui/src/componenten/BriefDocument.tsx) | 4 | 8 | Verzenden vraagt bevestiging | geen |
| [`grafiek`](#grafiek) | Grafiek | bestaand | [`grafiek/Grafiek.tsx`](../packages/ui/src/grafiek/Grafiek.tsx) | 3 (+2 via omhulsel) | 8 | Groeiende staven | geen |
| [`kleurkiezer`](#kleurkiezer) | KleurKiezer | bestaand | [`grafiek/KleurKiezer.tsx`](../packages/ui/src/grafiek/KleurKiezer.tsx) | 1 | 8 | Contrast dat meerekent | geen |
| [`sleepzones`](#sleepzones) | SleepZones | bestaand | [`componenten/SleepZones.tsx`](../packages/ui/src/componenten/SleepZones.tsx) | 3 | 8 | Oppakken en verzinken | geen |
| [`knop-varianten`](#knop-varianten) | Knop: link, alleen-icoon, gedrukt en rij | bestaand | [`componenten/Knop.tsx`](../packages/ui/src/componenten/Knop.tsx) | 540 | 8 | Fysieke druk | geen |
| [`uitklapkop`](#uitklapkop) | Uitklapkop | bestaand | [`componenten/Uitklapkop.tsx`](../packages/ui/src/componenten/Uitklapkop.tsx) | 9 | 8 | Zachte hoogte | geen |
| [`keuzevelden`](#keuzevelden) | Selectievakje, Keuzerondje en Schakelaar | bestaand | [`componenten/Selectievakje.tsx`](../packages/ui/src/componenten/Selectievakje.tsx), [`componenten/Keuzevelden.tsx`](../packages/ui/src/componenten/Keuzevelden.tsx), [`componenten/Schakelaar.tsx`](../packages/ui/src/componenten/Schakelaar.tsx) | 242 | 8 | Vinkje, punt en standtekst | geen |
| [`tabs`](#tabs) | Tabs | bestaand | [`componenten/Tabs.tsx`](../packages/ui/src/componenten/Tabs.tsx) | 33 | 8 | Glijdende onderstreping | geen |
| [`kbd`](#kbd) | Kbd | bestaand | [`componenten/Kbd.tsx`](../packages/ui/src/componenten/Kbd.tsx) | 4 | 8 | Rustige toets | geen |
| [`uitbreidingen-ronde2`](#uitbreidingen-ronde2) | Kleinere uitbreidingen (ronde 2) | bestaand | [`componenten/Status.tsx`](../packages/ui/src/componenten/Status.tsx), [`componenten/Tabel.tsx`](../packages/ui/src/componenten/Tabel.tsx), [`componenten/Invoer.tsx`](../packages/ui/src/componenten/Invoer.tsx) | 532 | 8 | Wisknop verschijnt bij tekst | geen |
| [`kleurveld`](#kleurveld) | Kleurveld | bestaand | [`componenten/Kleurveld.tsx`](../packages/ui/src/componenten/Kleurveld.tsx) | 2 | 8 | Rustig kiezer en code | Met vaste keuzes |
| [`uitbreidingen-ronde4`](#uitbreidingen-ronde4) | Uitbreidingen (ronde 4) | bestaand | [`componenten/Invoer.tsx`](../packages/ui/src/componenten/Invoer.tsx), [`componenten/Tabs.tsx`](../packages/ui/src/componenten/Tabs.tsx), [`componenten/MeerUitleg.tsx`](../packages/ui/src/componenten/MeerUitleg.tsx), [`componenten/Uitklapper.tsx`](../packages/ui/src/componenten/Uitklapper.tsx), [`componenten/Keuzevelden.tsx`](../packages/ui/src/componenten/Keuzevelden.tsx), [`componenten/Selectievakje.tsx`](../packages/ui/src/componenten/Selectievakje.tsx), [`componenten/Schakelaar.tsx`](../packages/ui/src/componenten/Schakelaar.tsx), [`componenten/Gegevenslijst.tsx`](../packages/ui/src/componenten/Gegevenslijst.tsx), [`componenten/Wachtwoordveld.tsx`](../packages/ui/src/componenten/Wachtwoordveld.tsx), [`componenten/Paginakop.tsx`](../packages/ui/src/componenten/Paginakop.tsx), [`componenten/Knop.tsx`](../packages/ui/src/componenten/Knop.tsx), [`componenten/Documentviewer.tsx`](../packages/ui/src/componenten/Documentviewer.tsx) | 314 (+137 via omhulsel) | 8 | Keuzerondjes horizontaal | geen |
| [`uitbreidingen-ronde5`](#uitbreidingen-ronde5) | Uitbreidingen (ronde 5) | bestaand | [`componenten/Keuzevelden.tsx`](../packages/ui/src/componenten/Keuzevelden.tsx), [`componenten/Keuzekaarten.tsx`](../packages/ui/src/componenten/Keuzekaarten.tsx), [`componenten/Tabs.tsx`](../packages/ui/src/componenten/Tabs.tsx), [`componenten/Gegevenslijst.tsx`](../packages/ui/src/componenten/Gegevenslijst.tsx), [`componenten/Invoer.tsx`](../packages/ui/src/componenten/Invoer.tsx), [`componenten/Afbeelding.tsx`](../packages/ui/src/componenten/Afbeelding.tsx), [`componenten/Veldgroep.tsx`](../packages/ui/src/componenten/Veldgroep.tsx), [`componenten/Bestandskiezer.tsx`](../packages/ui/src/componenten/Bestandskiezer.tsx), [`componenten/Zoekveld.tsx`](../packages/ui/src/componenten/Zoekveld.tsx), [`componenten/Knop.tsx`](../packages/ui/src/componenten/Knop.tsx), [`componenten/Kleurveld.tsx`](../packages/ui/src/componenten/Kleurveld.tsx), [`componenten/Dialoog.tsx`](../packages/ui/src/componenten/Dialoog.tsx) | 556 | 8 | Keuzerondjes als kaarten | geen |
| [`tabbladen`](#tabbladen) | Tabbladen | kandidaat | bestaat nog niet in packages/ui | n.v.t. | 8 | Glijdende onderstreping | geen |
| [`schakelaar`](#schakelaar) | Schakelaar | bestaand | [`componenten/Schakelaar.tsx`](../packages/ui/src/componenten/Schakelaar.tsx) | 35 | 8 | Standtekst die meeschuift | geen |
| [`actiedialoog`](#actiedialoog) | Actiedialoog | bestaand | [`componenten/Actiedialoog.tsx`](../packages/ui/src/componenten/Actiedialoog.tsx) | 5 | 8 | Venster uit zijn knop | geen |
| [`adresveld`](#adresveld) | Adresveld | kandidaat | bestaat nog niet in packages/ui | n.v.t. | 8 | Live envelopvoorbeeld | geen |
| [`afbeelding`](#afbeelding) | Afbeelding, figuur en logo | bestaand | [`componenten/Afbeelding.tsx`](../packages/ui/src/componenten/Afbeelding.tsx) | 8 | 8 | Terugval met herstel | geen |
| [`aftelling`](#aftelling) | Aftelling | bestaand | [`componenten/Aftelling.tsx`](../packages/ui/src/componenten/Aftelling.tsx) | 0 | 8 | Laatste minuut in aandacht | geen |
| [`ai-geheugenvraag`](#ai-geheugenvraag) | AI-geheugenvraag (onthouden?) | kandidaat | bestaat nog niet in packages/ui | n.v.t. | 8 | Rustige vraag met herkomst | geen |
| [`ai-label`](#ai-label) | AI-herkomstlabel | kandidaat | bestaat nog niet in packages/ui | n.v.t. | 8 | Herkomst die uitklapt | geen |
| [`ai-ronde`](#ai-ronde) | AI-ronde | kandidaat | bestaat nog niet in packages/ui | n.v.t. | 8 | Herkomst en open acties herkenbaar | Tegenboeking schuift onder de boeking |
| [`ai-statusitem`](#ai-statusitem) | AI-stand in de statusbalk | bestaand | [`componenten/AiStatusitem.tsx`](../packages/ui/src/componenten/AiStatusitem.tsx) | 2 | 8 | Vullende chip | Klaar-moment |
| [`ai-taakregel`](#ai-taakregel) | AI-taakregel | kandidaat | bestaat nog niet in packages/ui | n.v.t. | 8 | Herkomst in de regel | Bevestigen wat er wordt vastgelegd |
| [`ai-voorstel`](#ai-voorstel) | AI-voorstel ter beoordeling | bestaand | [`componenten/AiToverknop.tsx`](../packages/ui/src/componenten/AiToverknop.tsx) | 2 | 8 | Verschil: nu en voorstel | geen |
| [`appschil`](#appschil) | Appschil (vaste indeling van het scherm) | kandidaat | bestaat nog niet in packages/ui | n.v.t. | 8 | Lade en paneel uit hun rand | geen |
| [`avatar`](#avatar) | Avatar | kandidaat | bestaat nog niet in packages/ui | n.v.t. | 8 | Groep in ringen | geen |
| [`beoordeling`](#beoordeling) | Beoordeling (sterren) | kandidaat | bestaat nog niet in packages/ui | n.v.t. | 8 | Woord bij de score | geen |
| [`beoordelingssamenvatting`](#beoordelingssamenvatting) | Beoordelingssamenvatting (gemiddelde met aantal) | kandidaat | bestaat nog niet in packages/ui | n.v.t. | 8 | Getal rolt bij wijziging | geen |
| [`bestandskiezer`](#bestandskiezer) | Bestandskiezer | bestaand | [`componenten/Bestandskiezer.tsx`](../packages/ui/src/componenten/Bestandskiezer.tsx) | 18 | 8 | Voortgangsring om het bestandsicoon | geen |
| [`bestandstegel`](#bestandstegel) | Bestandstegel (met miniatuur) | kandidaat | bestaat nog niet in packages/ui | n.v.t. | 8 | Voortgangsring om de miniatuur | geen |
| [`bewaarstatus`](#bewaarstatus) | Bewaarstatus | bestaand | [`componenten/Bewaarstatus.tsx`](../packages/ui/src/componenten/Bewaarstatus.tsx) | 1 | 8 | Stand vloeit over | Vinkje na opslaan |
| [`binnenvak`](#binnenvak) | Binnenvak | kandidaat | bestaat nog niet in packages/ui | n.v.t. | 8 | Titel op de rand | geen |
| [`boomtabel`](#boomtabel) | Boomtabel | kandidaat | bestaat nog niet in packages/ui | n.v.t. | 8 | Lijnen per niveau | geen |
| [`boomweergave`](#boomweergave) | Boomweergave | kandidaat | bestaat nog niet in packages/ui | n.v.t. | 8 | Hulplijnen met het pad | geen |
| [`bovenbalk`](#bovenbalk) | Bovenbalk | kandidaat | bestaat nog niet in packages/ui | n.v.t. | 8 | Glas bij scrollen | geen |
| [`bronfilter`](#bronfilter) | Bronfilter | bestaand | [`componenten/Bronfilter.tsx`](../packages/ui/src/componenten/Bronfilter.tsx) | 0 | 8 | Markering glijdt naar de bron | geen |
| [`broodkruimels`](#broodkruimels) | Broodkruimels | kandidaat | bestaat nog niet in packages/ui | n.v.t. | 8 | Groeiende lijn | geen |
| [`carrousel`](#carrousel) | Carrousel | bestaand | [`componenten/BannerKaart.tsx`](../packages/ui/src/componenten/BannerKaart.tsx) | 0 | 8 | Zacht overvloeien | geen |
| [`chatbericht`](#chatbericht) | Chatbericht en berichtinvoer | kandidaat | bestaat nog niet in packages/ui | n.v.t. | 8 | Verzendspoor | geen |
| [`chip`](#chip) | Chip en filterlabel | kandidaat | bestaat nog niet in packages/ui | n.v.t. | 8 | Vinkje dat inspringt | geen |
| [`codeblok`](#codeblok) | Codeblok | bestaand | [`componenten/Codeblok.tsx`](../packages/ui/src/componenten/Codeblok.tsx) | 3 | 8 | Rustig met focusrand | Groep onder de aanwijzer |
| [`codetekst`](#codetekst) | Codetekst en codeblok | kandidaat | bestaat nog niet in packages/ui | n.v.t. | 8 | Tikbare inline code | geen |
| [`codeveld`](#codeveld) | Codeveld | bestaand | [`componenten/Codeveld.tsx`](../packages/ui/src/componenten/Codeveld.tsx) | 23 | 8 | Controle met status | geen |
| [`commandobalk`](#commandobalk) | Commandobalk | kandidaat | bestaat nog niet in packages/ui | n.v.t. | 8 | Overlays uit hun knop | Bewaren wordt een vinkje |
| [`commandopalet`](#commandopalet) | Commandopalet | kandidaat | bestaat nog niet in packages/ui | n.v.t. | 8 | Glijdende markering | geen |
| [`contextmenu`](#contextmenu) | Contextmenu (rechtsklik) | kandidaat | bestaat nog niet in packages/ui | n.v.t. | 8 | Ontvouwen uit de aanwijzer | geen |
| [`controleoverzicht`](#controleoverzicht) | Controleoverzicht vóór verzenden | kandidaat | bestaat nog niet in packages/ui | n.v.t. | 8 | Vingerafdruk en verse code | Verzendmoment als tijdlijn |
| [`datumbereik`](#datumbereik) | Datumbereik | kandidaat | bestaat nog niet in packages/ui | n.v.t. | 8 | Dagenteller met periode in woorden | geen |
| [`datumveld`](#datumveld) | Datumveld | bestaand | [`componenten/Invoer.tsx`](../packages/ui/src/componenten/Invoer.tsx) | 165 | 8 | Lezing in gewone taal | geen |
| [`datumweergave`](#datumweergave) | Datum- en tijdweergave | kandidaat | bestaat nog niet in packages/ui | n.v.t. | 8 | Details bij aantikken | geen |
| [`detailpaneel`](#detailpaneel) | Detailpaneel (rechterpaneel) | kandidaat | bestaat nog niet in packages/ui | n.v.t. | 8 | Schuift van de rand | Skelet wordt inhoud |
| [`documentviewer`](#documentviewer) | Documentviewer (pdf en beeld) | bestaand | [`componenten/Documentviewer.tsx`](../packages/ui/src/componenten/Documentviewer.tsx) | 1 | 8 | Herkomst van de velden | geen |
| [`expertkaart`](#expertkaart) | Expertkaart (aanbod van een expert) | kandidaat | bestaat nog niet in packages/ui | n.v.t. | 8 | Optillen als geheel klikbaar | geen |
| [`expertprofiel`](#expertprofiel) | Expertprofiel (detail van een vermelding) | kandidaat | bestaat nog niet in packages/ui | n.v.t. | 8 | Skelet in de vorm van het profiel | geen |
| [`focusring`](#focusring) | Focusring | kandidaat | bestaat nog niet in packages/ui | n.v.t. | 8 | Ring met onderlijn in velden | geen |
| [`gebruikersmenu`](#gebruikersmenu) | Gebruikersmenu | kandidaat | bestaat nog niet in packages/ui | n.v.t. | 8 | Ontvouwen vanuit de initiaal | geen |
| [`gegevenslijst`](#gegevenslijst) | Gegevenslijst | bestaand | [`componenten/Gegevenslijst.tsx`](../packages/ui/src/componenten/Gegevenslijst.tsx) | 82 | 8 | Meer tonen | geen |
| [`geplande-ai-taak`](#geplande-ai-taak) | Geplande AI-taak | kandidaat | bestaat nog niet in packages/ui | n.v.t. | 8 | Voorstel dat zich aandient | geen |
| [`gidsvermelding`](#gidsvermelding) | Gidsvermelding (praktijk in de gids) | kandidaat | bestaat nog niet in packages/ui | n.v.t. | 8 | Optillen bij aanwijzen en focus | Skelet in de maat van de tegel |
| [`handelingregel`](#handelingregel) | Handelingregel | bestaand | [`componenten/Handelingregel.tsx`](../packages/ui/src/componenten/Handelingregel.tsx) | 0 | 8 | Regel die openklapt | Compensatie schuift onder de handeling |
| [`herkomstlabel`](#herkomstlabel) | Herkomstlabel | bestaand | [`componenten/Herkomstlabel.tsx`](../packages/ui/src/componenten/Herkomstlabel.tsx) | 0 | 8 | Herkomst die uitklapt | geen |
| [`hulpklassen`](#hulpklassen) | Hulpklassen voor tekst en zichtbaarheid | kandidaat | bestaat nog niet in packages/ui | n.v.t. | 8 | Meer tonen met zachte hoogte | geen |
| [`ibanveld`](#ibanveld) | IBAN-veld en IBAN-weergave | bestaand | [`componenten/IbanVeld.tsx`](../packages/ui/src/componenten/IbanVeld.tsx) | 5 (+1 via omhulsel) | 8 | Plakken en opschonen | Vergelijken met de administratie |
| [`inhoudsopgave`](#inhoudsopgave) | Inhoudsopgave (ankernavigatie) | kandidaat | bestaat nog niet in packages/ui | n.v.t. | 8 | Glijdende markering | geen |
| [`instellingenrij`](#instellingenrij) | Instellingenrij (label, uitleg en bediening) | kandidaat | bestaat nog niet in packages/ui | n.v.t. | 8 | Vinkje op de plek van de handeling | geen |
| [`invoerraster`](#invoerraster) | Invoerraster (bewerkbare regels) | kandidaat | bestaat nog niet in packages/ui | n.v.t. | 8 | Focusrij en kolomlicht | geen |
| [`kalender`](#kalender) | Kalender (maandweergave) | bestaand | [`componenten/Kalender.tsx`](../packages/ui/src/componenten/Kalender.tsx) | 0 | 8 | Gekozen dag groeit in | Maand schuift in de bladerrichting |
| [`keuzerondjes`](#keuzerondjes) | Keuzerondjes | kandidaat | bestaat nog niet in packages/ui | n.v.t. | 8 | Tegels met vinkpunt | geen |
| [`knoppengroep`](#knoppengroep) | Knoppengroep en segmentknop | bestaand | [`componenten/Knoppengroep.tsx`](../packages/ui/src/componenten/Knoppengroep.tsx) | 1 | 8 | Glijdende pil | geen |
| [`kop`](#kop) | Kop en tekst | kandidaat | bestaat nog niet in packages/ui | n.v.t. | 8 | Ankerlink bij de kop | Verloop in de tekst |
| [`kopieerknop`](#kopieerknop) | Kopieerknop | bestaand | [`componenten/Knop.tsx`](../packages/ui/src/componenten/Knop.tsx) | 540 | 8 | Vinkje tekenen | geen |
| [`koppeling`](#koppeling) | Koppeling | kandidaat | bestaat nog niet in packages/ui | n.v.t. | 8 | Uitgroeiende streep | geen |
| [`laadindicator`](#laadindicator) | Laadindicator | bestaand | [`componenten/Laadindicator.tsx`](../packages/ui/src/componenten/Laadindicator.tsx) | 20 | 8 | Zachte staart | geen |
| [`lijst-detail`](#lijst-detail) | Lijst-detailweergave | kandidaat | bestaat nog niet in packages/ui | n.v.t. | 8 | Glijdende markering | geen |
| [`lijst`](#lijst) | Lijst | kandidaat | bestaat nog niet in packages/ui | n.v.t. | 8 | Gestaffeld inschuiven | geen |
| [`maskerveld`](#maskerveld) | Maskerveld (nummerveld met vaste notatie) | bestaand | [`componenten/Maskerveld.tsx`](../packages/ui/src/componenten/Maskerveld.tsx) | 2 | 8 | Spookmasker met resterende tekens | geen |
| [`meer-uitleg`](#meer-uitleg) | Korte uitleg met ‘meer…’ | bestaand | [`componenten/MeerUitleg.tsx`](../packages/ui/src/componenten/MeerUitleg.tsx) | 20 | 8 | Pijltje dat meedraait | geen |
| [`meldingencentrum`](#meldingencentrum) | Meldingenbel en -centrum | kandidaat | bestaat nog niet in packages/ui | n.v.t. | 8 | Rollende teller | geen |
| [`menu`](#menu) | Menu (dropdown) | kandidaat | bestaat nog niet in packages/ui | n.v.t. | 8 | Ontvouwen vanuit de knop | geen |
| [`onbekend-waarde`](#onbekend-waarde) | Onbekende waarde | kandidaat | bestaat nog niet in packages/ui | n.v.t. | 8 | Waarom-uitklap | geen |
| [`ontwerpschaal`](#ontwerpschaal) | Ontwerpschalen (schaduw, afronding, ruimte, lagen) | kandidaat | bestaat nog niet in packages/ui | n.v.t. | 8 | Niveaukiezer | geen |
| [`opgemaakte-tekst`](#opgemaakte-tekst) | Opgemaakte leestekst | kandidaat | bestaat nog niet in packages/ui | n.v.t. | 8 | Kopanker met kopieerlink | geen |
| [`periodekiezer`](#periodekiezer) | Periodekiezer | kandidaat | bestaat nog niet in packages/ui | n.v.t. | 8 | Stapper met glijdend jaartal | geen |
| [`pictogram`](#pictogram) | Pictogram (maat en toegankelijkheid) | kandidaat | bestaat nog niet in packages/ui | n.v.t. | 8 | Pictogramwissel in een tekstregel | geen |
| [`pictogramknop`](#pictogramknop) | Pictogramknop | kandidaat | bestaat nog niet in packages/ui | n.v.t. | 8 | Tooltip met sneltoets | geen |
| [`privacylabel`](#privacylabel) | Privacylabel van een uitbreiding | kandidaat | bestaat nog niet in packages/ui | n.v.t. | 8 | Blokken klappen zacht uit | Gegevensstroom naar de bestemming |
| [`qr-code`](#qr-code) | QR-code met alternatieve tekst | bestaand | [`componenten/QrCode.tsx`](../packages/ui/src/componenten/QrCode.tsx) | 2 | 8 | Koppelverloop met stappen | geen |
| [`raster`](#raster) | Raster, container en stapel (layouthulpen) | kandidaat | bestaat nog niet in packages/ui | n.v.t. | 8 | Plakkende kop die bij scrollen loskomt | Tegels glijden naar de nieuwe indeling |
| [`rasterweergave`](#rasterweergave) | Rasterweergave (tegels in een raster) | kandidaat | bestaat nog niet in packages/ui | n.v.t. | 8 | Tegel tilt op | Skelet gaat over in tegels |
| [`reactiedraad`](#reactiedraad) | Reactiedraad | bestaand | [`componenten/Reactiedraad.tsx`](../packages/ui/src/componenten/Reactiedraad.tsx) | 0 | 8 | Antwoordveld klapt uit | Telefoon: draad als volgend scherm |
| [`recensie`](#recensie) | Recensie (één beoordeling met tekst) | kandidaat | bestaat nog niet in packages/ui | n.v.t. | 8 | Melden klapt open met de vaste redenen | geen |
| [`scheidingslijn`](#scheidingslijn) | Scheidingslijn | kandidaat | bestaat nog niet in packages/ui | n.v.t. | 8 | Afsluitlijnen: enkel en dubbel | geen |
| [`schermvullende-kaartpagina`](#schermvullende-kaartpagina) | Schermvullende kaartpagina | kandidaat | bestaat nog niet in packages/ui | n.v.t. | 8 | Kaart boven een getinte achtergrond | geen |
| [`schuifregelaar`](#schuifregelaar) | Schuifregelaar | kandidaat | bestaat nog niet in packages/ui | n.v.t. | 8 | Vulling volgt de greep | Waardebel boven de greep |
| [`sectiekop-met-acties`](#sectiekop-met-acties) | Sectiekop met acties of status rechts | bestaand | [`componenten/Sectiekop.tsx`](../packages/ui/src/componenten/Sectiekop.tsx) | 6 | 8 | Inklapbare sectie | geen |
| [`selectievakje`](#selectievakje) | Selectievakje | bestaand | [`componenten/Selectievakje.tsx`](../packages/ui/src/componenten/Selectievakje.tsx) | 191 | 8 | Tekenend vinkje | geen |
| [`sla-over-link`](#sla-over-link) | Sla-over-link (naar de inhoud) | kandidaat | bestaat nog niet in packages/ui | n.v.t. | 8 | Dubbele focusring | geen |
| [`statusbalk`](#statusbalk) | Statusbalk | kandidaat | bestaat nog niet in packages/ui | n.v.t. | 8 | Offline-overgang | geen |
| [`statusitem`](#statusitem) | Statusitem (onderdeel van de statusbalk) | bestaand | [`componenten/Statusitem.tsx`](../packages/ui/src/componenten/Statusitem.tsx) | 4 | 8 | Toestand vloeit over | geen |
| [`statusregel`](#statusregel) | Statusregel (inline uitkomst van een handeling) | kandidaat | bestaat nog niet in packages/ui | n.v.t. | 8 | Bezig wordt klaar | geen |
| [`syncstatus`](#syncstatus) | Syncstatus | bestaand | [`componenten/Syncstatus.tsx`](../packages/ui/src/componenten/Syncstatus.tsx) | 0 | 8 | Stand vloeit over | Aandacht, twee keer |
| [`systeembalk`](#systeembalk) | Systeembalk | kandidaat | bestaat nog niet in packages/ui | n.v.t. | 8 | Toonwissel | geen |
| [`tagveld`](#tagveld) | Tagveld (meerdere waarden als chips) | kandidaat | bestaat nog niet in packages/ui | n.v.t. | 8 | Chips glijden in en krimpen weg | geen |
| [`tekstvak`](#tekstvak) | Tekstvak | bestaand | [`componenten/Invoer.tsx`](../packages/ui/src/componenten/Invoer.tsx) | 71 | 8 | Groeiende focuslijn | geen |
| [`teller`](#teller) | Teller-badge | kandidaat | bestaat nog niet in packages/ui | n.v.t. | 8 | Rollend getal | geen |
| [`terugdraaidialoog`](#terugdraaidialoog) | Terugdraaidialoog | bestaand | [`componenten/Terugdraaibereik.tsx`](../packages/ui/src/componenten/Terugdraaibereik.tsx) | 0 | 8 | Bevestiging noemt elke handeling | geen |
| [`themakiezer`](#themakiezer) | Themakiezer (licht, donker en meer) | kandidaat | bestaat nog niet in packages/ui | n.v.t. | 8 | Stip groeit | Markering glijdt mee |
| [`tijdlijn`](#tijdlijn) | Tijdlijn | kandidaat | bestaat nog niet in packages/ui | n.v.t. | 8 | Uitklapbare details | geen |
| [`tijdveld`](#tijdveld) | Tijdveld | bestaand | [`componenten/Tijdveld.tsx`](../packages/ui/src/componenten/Tijdveld.tsx) | 7 | 8 | Uitgesproken tijd | geen |
| [`toast`](#toast) | Toast | kandidaat | bestaat nog niet in packages/ui | n.v.t. | 8 | Stapel met diepte | geen |
| [`toestemmingsblok`](#toestemmingsblok) | Toestemmingsblok | kandidaat | bestaat nog niet in packages/ui | n.v.t. | 8 | Vinkje dat zich tekent | Installeren met ring en vinkje |
| [`toets`](#toets) | Toetsaanduiding | bestaand | [`componenten/Kbd.tsx`](../packages/ui/src/componenten/Kbd.tsx) | 4 | 8 | Windows of Mac | geen |
| [`tooltip`](#tooltip) | Tooltip en uitlegpopover | kandidaat | bestaat nog niet in packages/ui | n.v.t. | 8 | Uitgroeien uit de trigger | geen |
| [`uitbreidingskop`](#uitbreidingskop) | Detailkop van een uitbreiding | kandidaat | bestaat nog niet in packages/ui | n.v.t. | 8 | Kop die bij scrollen loskomt | Slot dat opengaat |
| [`uitbreidingstegel`](#uitbreidingstegel) | Uitbreidingstegel (winkel) | kandidaat | bestaat nog niet in packages/ui | n.v.t. | 8 | Optillen bij aanwijzen en focus | geen |
| [`uitklapper`](#uitklapper) | Uitklapper | bestaand | [`componenten/Uitklapper.tsx`](../packages/ui/src/componenten/Uitklapper.tsx) | 44 | 8 | Zachte hoogte | geen |
| [`veldgroep`](#veldgroep) | Veldgroep | kandidaat | bestaat nog niet in packages/ui | n.v.t. | 8 | Inklapbare groep | geen |
| [`verbindingsstatus`](#verbindingsstatus) | Verbindingsstatus (online, offline, verbinden) | bestaand | [`componenten/Verbindingsstatus.tsx`](../packages/ui/src/componenten/Verbindingsstatus.tsx) | 1 (+3 via omhulsel) | 8 | Toestand vloeit over | geen |
| [`vergelijkcode`](#vergelijkcode) | Vergelijkcode | bestaand | [`componenten/Vergelijkcode.tsx`](../packages/ui/src/componenten/Vergelijkcode.tsx) | 0 | 8 | Rustig raster | Groep onder de aanwijzer |
| [`wachtwoordveld`](#wachtwoordveld) | Wachtwoordveld | bestaand | [`componenten/Wachtwoordveld.tsx`](../packages/ui/src/componenten/Wachtwoordveld.tsx) | 37 | 8 | Vloeiende sterktebalk | geen |
| [`zijmenu`](#zijmenu) | Zijmenu | kandidaat | bestaat nog niet in packages/ui | n.v.t. | 8 | Glijdende markering | geen |
| [`zoekveld`](#zoekveld) | Zoekveld | bestaand | [`componenten/Zoekveld.tsx`](../packages/ui/src/componenten/Zoekveld.tsx) | 9 | 8 | Aantal als pil in het veld | geen |

<a id="knop"></a>

### Knop (`knop`)

- **Soort:** bestaand component in `packages/ui`.
- **Catalogus:** [`componenten.html#knop`](componenten.html#knop).
- **Bron in `packages/ui`:**
  - [`packages/ui/src/componenten/Knop.tsx`](../packages/ui/src/componenten/Knop.tsx): `Knop`; uitgevoerd via `packages/ui/src/index.ts`.
- **Gebruik in het product:** 540 bestanden importeren het uit `@boekhouder/ui`. Meeste treffers:
  - `apps/mobiel/src/Scannen.tsx` (boekhouderv3: ../apps/mobiel/src/Scannen.tsx) (71 treffers)
  - `apps/mobiel/src/Instellingen.tsx` (boekhouderv3: ../apps/mobiel/src/Instellingen.tsx) (59 treffers)
  - `apps/mobiel/src/Gemeenschap.tsx` (boekhouderv3: ../apps/mobiel/src/Gemeenschap.tsx) (58 treffers)
  - `apps/mobiel/src/Postvak.tsx` (boekhouderv3: ../apps/mobiel/src/Postvak.tsx) (58 treffers)
  - `apps/mobiel/src/Codes.tsx` (boekhouderv3: ../apps/mobiel/src/Codes.tsx) (53 treffers)
- **Modules met eigen script:** `tools/componenten/immersief/deel-a.mjs`, `tools/componenten/immersief/extra/knop.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Fysieke druk*; accent *Zwevende primaire actie*. Indrukken met een korte contactschaduw is de rustigste terugkoppeling die bij elke knop past (familie aanwijzen). Nog gelijk te trekken: Indrukken in 120 ms zoals de bestaande .anim-druk; de toestand bezig volgt variant 'Bezig en opgeslagen' (familie bezig).

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `knop·1` | Spotlight en magneet | CSS + gedeelde haak `data-im-spot`, `data-im-magneet`, `data-im-rimpel` | `immersief/deel-a.mjs` | Een zachte lichtvlek volgt de cursor en de knop trekt licht mee. Voor de ene primaire actie op een scherm. |
| `knop·2` | Draaiende verlooprand | alleen CSS | `immersief/deel-a.mjs` | Een rand die bij in beeld komen twee keer rustig rondloopt en dan stilstaat, vraagt aandacht zonder kleurvlak. Voor een aanbevolen volgende stap. |
| `knop·3` | Glansveeg | CSS + gedeelde haak `data-im-rimpel` | `immersief/deel-a.mjs` | Een lichtstreep veegt eenmalig over de knop bij hover of focus. Geschikt voor knoppen in een kaart of kop. |
| `knop·4` | Bevestiging met vinkje | CSS + gedeelde haak `data-im-wissel` | `immersief/deel-a.mjs` | Na klikken verschijnt een vinkje en wordt de knop groen; de tekst verandert mee, dus het effect is niet alleen beweging. |
| `knop·5` | Bezig en opgeslagen | eigen script (noemt `data-im-x-knop-bezig`) | `immersief/extra/knop.mjs` | Na een klik toont de knop een spinner met tekst en aria-busy; daarna kort Opgeslagen in groen en weer de gewone tekst. Een tweede klik tijdens het bezig zijn doet niets. |
| `knop·6` | Veerkrachtig indrukken | alleen CSS | `immersief/extra/knop.mjs` | De secundaire knop veert bij indrukken licht in en terug; het plusteken draait een kwartslag bij hover of focus. Voor herhaalde acties in een formulier. |
| `knop·7` | Vasthouden om te verwijderen | eigen script (noemt `data-im-x-knop-houd`, `im-x-knop-hulp`) | `immersief/extra/knop.mjs` | Een gevaarlijke actie zonder dialoog: een zachtrode vulling loopt in 1,2 seconde vol zolang de knop wordt vastgehouden. Loslaten breekt af; de tekst zegt wat er gebeurde. |
| `knop·8` | Tekstknop met pijl | alleen CSS | `immersief/extra/knop.mjs` | Bij hover of focus groeit een verlooplijn onder de tekst en schuift de pijl een paar pixels op. Voor een rustige vervolglink naast andere knoppen. |

**Met diepte (2).** Lagen, schaduw en hoogte; dezelfde inhoud en bediening als hierboven.

| Code | Variant | Bron | Wat het doet |
|---|---|---|---|
| `knop·D1` | Fysieke druk **(standaard)** | `immersief/diepte/knop.mjs` | In rust ligt de knop op niveau 1 met een korte contactschaduw. Bij aanwijzen of focus komt hij 2 px omhoog en verschijnt de brede schaduw van niveau 2; bij klikken zakt hij 1 px in het vlak met een binnenschaduw, als een echte toets. De hogere schaduw staat vooraf op een pseudo-element, alleen transform en opacity bewegen. Het resultaat van een klik staat ook als tekst onder de knoppen. Gebruik dit voor gewone knoppen in formulieren en dialogen. |
| `knop·D2` | Zwevende primaire actie **(accent)** | `immersief/diepte/knop.mjs` | De hoofdactie zweeft op niveau 3 boven een verzonken ondergrond, met een zachte contactschaduw eronder die kleiner wordt als de knop stijgt (aanwijzen of focus) en groter als hij wordt ingedrukt. Alleen transform en opacity bewegen. Het resultaat van een klik staat als tekst onder de ondergrond en een concept wordt nooit zonder bevestiging verzonden. Gebruik dit spaarzaam, voor één hoofdactie per scherm. |

<a id="kaart"></a>

### Kaart (`kaart`)

- **Soort:** bestaand component in `packages/ui`.
- **Catalogus:** [`componenten.html#kaart`](componenten.html#kaart).
- **Bron in `packages/ui`:**
  - [`packages/ui/src/componenten/Kaart.tsx`](../packages/ui/src/componenten/Kaart.tsx): `Kaart`; uitgevoerd via `packages/ui/src/index.ts`.
- **Gebruik in het product:** 406 bestanden importeren het uit `@boekhouder/ui`. Meeste treffers:
  - `apps/mobiel/src/MeerSchermen.tsx` (boekhouderv3: ../apps/mobiel/src/MeerSchermen.tsx) (50 treffers)
  - `apps/mobiel/src/Instellingen.tsx` (boekhouderv3: ../apps/mobiel/src/Instellingen.tsx) (27 treffers)
  - `apps/mobiel/src/Overzicht.tsx` (boekhouderv3: ../apps/mobiel/src/Overzicht.tsx) (20 treffers)
  - `apps/web/src/paginas/JaarrekeningPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/JaarrekeningPagina.tsx) (15 treffers)
  - `apps/web/src/paginas/InkoopScanPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/InkoopScanPagina.tsx) (14 treffers)
- **Modules met eigen script:** `tools/componenten/immersief/deel-a.mjs`, `tools/componenten/immersief/extra/kaart.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Hoogteniveaus*; geen accent. Een kaart ligt in rust op niveau 1 en tilt alleen op als zij klikbaar is (familie optillen). Nog gelijk te trekken: Optillen alleen bij een klikbare kaart (zoals 'Klikbare kaart'); de accentrand van die variant vervalt.

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `kaart·1` | Kantelende kaart met spotlight | CSS + gedeelde haak `data-im-spot`, `data-im-tilt`, `data-im-tel` | `immersief/deel-a.mjs` | Lichte 3D-kanteling en een zachte lichtvlek onder de cursor of vinger, alleen bij aanwijzen; het bedrag telt op bij in beeld komen. Voor kerncijferkaarten op het dashboard. |
| `kaart·2` | Glas op aurora | alleen CSS | `immersief/deel-a.mjs` | Een matglazen kaart op een kleurveld dat bij in beeld komen één keer langzaam draait. Spaarzaam gebruiken, bijvoorbeeld als welkomstkaart. |
| `kaart·3` | Scannende rand met sparkline | alleen CSS | `immersief/deel-a.mjs` | Een lichtpunt loopt twee keer langs de gewone rand en dooft uit; de lijn tekent zichzelf. Voor een kaart met net bijgewerkte gegevens. |
| `kaart·4` | Klikbare kaart | eigen script (noemt `im-x-kaart-link`) | `immersief/extra/kaart.mjs` | De hele kaart is één link met één focusstaat. Bij hover of focus vult de accentrand bovenaan zich van links naar rechts, komt de kaart 2 px omhoog en schuift de pijl op. |
| `kaart·5` | Omdraaien voor toelichting | eigen script (noemt `data-im-x-kaart-draai`, `im-x-kaart-achter`, `im-x-kaart-flip`, `im-x-kaart-voor`) | `immersief/extra/kaart.mjs` | Een knop draait de kaart rustig om; op de achterkant staat hoe het kerncijfer is opgebouwd. Beide kanten zijn even hoog, dus het raster verspringt niet. De focus gaat mee naar de andere kant. |
| `kaart·6` | Vernieuwen | eigen script (noemt `data-im-x-kaart-vernieuw`, `im-x-kaart-inhoud`, `im-x-kaart-tijd`) | `immersief/extra/kaart.mjs` | Tijdens het ophalen staat een skelet op precies de plek van de inhoud (aria-busy); daarna vallen bedrag en tijd na elkaar in. De kaart verandert niet van hoogte. |
| `kaart·7` | Accent met statuschip | alleen CSS | `immersief/extra/kaart.mjs` | De accentrand is zacht amber en de statuschip springt bij in beeld komen rustig in de kop. De status staat in tekst, niet alleen in kleur. |
| `kaart·8` | Lege kaart | alleen CSS | `immersief/extra/kaart.mjs` | Een kaart zonder inhoud toont nooit een kale rand: een gestippeld vak met een plus tekent zich en er is één duidelijke actie. |

**Met diepte (2).** Lagen, schaduw en hoogte; dezelfde inhoud en bediening als hierboven.

| Code | Variant | Bron | Wat het doet |
|---|---|---|---|
| `kaart·D1` | Hoogteniveaus **(standaard)** | `immersief/diepte/kaart.mjs` | De kaart ligt in rust op niveau 1 met een korte contactschaduw en een zachte omgevingsschaduw. Bij aanwijzen of focus komt hij 3 px omhoog en verschijnt de brede schaduw van niveau 3; bij indrukken zakt hij terug. De hogere schaduw staat vooraf op een pseudo-element, alleen transform en opacity bewegen. De tekst in de kaart noemt het niveau en een selectie krijgt het label Geselecteerd, dus de diepte is nooit het enige teken. Gebruik dit voor kaarten die je kunt kiezen of openen. |
| `kaart·D2` | Verdiepte inhoudszone | `immersief/diepte/kaart.mjs` | Het blad ligt op een stapel van twee vellen en heeft niveau 2. De regels liggen in een verdiepte zone met een fijne binnenschaduw bovenaan; een gekozen regel komt eruit omhoog met een eigen schaduw en een vinkje, en de statusregel noemt de keuze in tekst. Alleen transform en opacity bewegen. Gebruik dit voor een kaart met een lijst of tabel die je wilt laten lezen als een apart vak. |

<a id="invoerveld"></a>

### Invoerveld (`invoerveld`)

- **Soort:** bestaand component in `packages/ui`.
- **Catalogus:** [`componenten.html#invoerveld`](componenten.html#invoerveld).
- **Bron in `packages/ui`:**
  - [`packages/ui/src/componenten/Invoer.tsx`](../packages/ui/src/componenten/Invoer.tsx): `Invoerveld`, `Tekstvak`, `Datumveld`; uitgevoerd via `packages/ui/src/index.ts`.
- **Gebruik in het product:** 327 bestanden importeren het uit `@boekhouder/ui`. Meeste treffers:
  - `apps/web/src/paginas/IbWizardPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/IbWizardPagina.tsx) (76 treffers)
  - `apps/web/src/paginas/SalarisPaginas.tsx` (boekhouderv3: ../apps/web/src/paginas/SalarisPaginas.tsx) (28 treffers)
  - `apps/web/src/paginas/CrmPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/CrmPagina.tsx) (25 treffers)
  - `apps/web/src/paginas/VerkoopkanalenPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/VerkoopkanalenPagina.tsx) (25 treffers)
  - `apps/web/src/paginas/VpbVoorbereidingPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/VpbVoorbereidingPagina.tsx) (25 treffers)
- **Modules met eigen script:** `tools/componenten/immersief/deel-a.mjs`, `tools/componenten/immersief/extra/invoerveld.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Groeiende onderlijn*; accent *Verloopring bij focus*. De groeiende onderlijn is de rustigste focus die naast de verplichte focusrand past; alle velden erven haar (familie focus). Nog gelijk te trekken: Naast de onderlijn blijft de zichtbare focusrand (.anim-focus) staan.

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `invoerveld·1` | Verloopring bij focus **(accent)** | alleen CSS | `immersief/deel-a.mjs` | Bij focus groeit een verlooprand om het veld die één keer meedraait. Geschikt voor het eerste veld van een formulier. |
| `invoerveld·2` | Zwevend label | alleen CSS | `immersief/deel-a.mjs` | Het label schuift bij focus of invoer naar boven en blijft leesbaar. Voor compacte formulieren. |
| `invoerveld·3` | Groeiende onderlijn **(standaard)** | alleen CSS | `immersief/deel-a.mjs` | Een onderlijn groeit vanuit links bij focus. Rustige variant voor lange formulieren. |
| `invoerveld·4` | Tekenteller | eigen script (noemt `data-im-x-invoerveld-teller`, `im-x-invoerveld-n`, `im-x-invoerveld-rest`) | `immersief/extra/invoerveld.mjs` | Een dunne verloopbalk en een teller tonen hoeveel ruimte er nog is; vanaf 85% worden ze amber en zegt de tekst hoeveel tekens resten. |
| `invoerveld·5` | Wisknop | eigen script (noemt `data-im-x-invoerveld-wis`, `im-x-invoerveld-plek`, `im-x-invoerveld-wis`) | `immersief/extra/invoerveld.mjs` | Een wisknop van 44 px veert in zodra er tekst staat en verdwijnt bij een leeg veld. Na wissen staat de focus weer in het veld. |
| `invoerveld·6` | Sleutel tonen | eigen script (noemt `im-x-invoerveld-oog`, `im-x-invoerveld-plek`) | `immersief/extra/invoerveld.mjs` | Het oog wisselt tussen tonen en verbergen; de streep door het oog tekent zich weg of terug. De knop draagt aria-pressed en een passend label. |
| `invoerveld·7` | Kopiëren uit veld | eigen script (noemt `data-im-x-invoerveld-kopie`, `im-x-invoerveld-kopie`, `im-x-invoerveld-plek`) | `immersief/extra/invoerveld.mjs` | Een alleen-lezen veld met kopieerknop; het pictogram verandert veerkrachtig in een groen vinkje en de hulptekst bevestigt het. Bij een fout zegt de tekst wat te doen. |
| `invoerveld·8` | Geldig-vinkje | eigen script (noemt `data-im-x-invoerveld-mail`, `im-x-invoerveld-plek`) | `immersief/extra/invoerveld.mjs` | Zodra de invoer een geldige vorm heeft, tekent zich een vinkje in het veld en wordt de rand groen; de hulptekst zegt het ook in woorden. |

<a id="keuzelijst"></a>

### Keuzelijst (`keuzelijst`)

- **Soort:** bestaand component in `packages/ui`.
- **Catalogus:** [`componenten.html#keuzelijst`](componenten.html#keuzelijst).
- **Bron in `packages/ui`:**
  - [`packages/ui/src/componenten/Invoer.tsx`](../packages/ui/src/componenten/Invoer.tsx): `Keuzelijst`, `MeervoudigeKeuzelijst`; uitgevoerd via `packages/ui/src/index.ts`.
- **Gebruik in het product:** 271 bestanden importeren het uit `@boekhouder/ui`. Meeste treffers:
  - `apps/web/src/paginas/VerkoopkanalenPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/VerkoopkanalenPagina.tsx) (19 treffers)
  - `apps/web/src/paginas/RapportbouwerPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/RapportbouwerPagina.tsx) (14 treffers)
  - `apps/web/src/paginas/VerplichtingenPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/VerplichtingenPagina.tsx) (12 treffers)
  - `apps/web/src/paginas/PrijslijstenPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/PrijslijstenPagina.tsx) (11 treffers)
  - `apps/web/src/paginas/wbso/WbsoUren.tsx` (boekhouderv3: ../apps/web/src/paginas/wbso/WbsoUren.tsx) (11 treffers)
- **Modules met eigen script:** `tools/componenten/immersief/deel-a.mjs`, `tools/componenten/immersief/extra/keuzelijst.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Draaiende pijl*; geen accent. Een native keuzelijst houdt alle toegankelijkheid; alleen de pijl reageert op focus. Nog gelijk te trekken: Focus erft de groeiende onderlijn van Invoerveld; een geopende eigen lijst zweeft zoals 'Zwevende lijst op een eigen laag'.

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `keuzelijst·1` | Optiekaarten met stip | eigen script (noemt `[role=radio]`, `data-im-a-radio`); haken `data-im-rimpel` | `immersief/deel-a.mjs` | Grote keuzevlakken met een verende stip en rimpel; kiezen met klik of pijltoetsen. Voor drie tot vijf opties; de keuze is ook zichtbaar aan rand en vet. |
| `keuzelijst·2` | Draaiende pijl **(standaard)** | alleen CSS | `immersief/deel-a.mjs` | Een native keuzelijst waarvan de pijl bij focus draait. Behoudt alle toegankelijkheid van select. |
| `keuzelijst·3` | Gekozen waarde licht op | eigen script (noemt `data-im-x-keuzelijst-licht`, `im-x-keuzelijst-sel`) | `immersief/extra/keuzelijst.mjs` | Een native keuzelijst; na een keuze veegt een zachte glans over het veld en bevestigt de hulptekst de keuze. Alle native toegankelijkheid blijft. |
| `keuzelijst·4` | Segmenten met glijder | alleen CSS | `immersief/extra/keuzelijst.mjs` | Voor twee tot vier korte opties: een vlak met verlooplijn glijdt naar de gekozen optie. Echte keuzerondjes, dus pijltoetsen en schermlezers werken zonder script. |
| `keuzelijst·5` | Zoekbaar met markering | eigen script (noemt `data-im-x-keuzelijst-zoek`, `im-x-keuzelijst-lijst`) | `immersief/extra/keuzelijst.mjs` | Voor lange lijsten: typ een deel van het nummer of de naam; de treffers vallen na elkaar in en het gezochte deel krijgt een zachte markering. Pijl omlaag gaat de lijst in. |
| `keuzelijst·6` | Meervoudig met chips | eigen script (noemt `data-im-x-keuzelijst-multi`, `im-x-keuzelijst-chips`, `im-x-keuzelijst-vakjes`) | `immersief/extra/keuzelijst.mjs` | Elke gekozen optie verschijnt als chip die veerkrachtig in beeld springt; het kruisje (met een raakvlak van 44 px) haalt haar weg en zet de focus op het vakje terug. |
| `keuzelijst·7` | Fout die oplost | eigen script (noemt `data-im-x-keuzelijst-verplicht`, `im-x-keuzelijst-goed`, `im-x-keuzelijst-sel`) | `immersief/extra/keuzelijst.mjs` | Een verplichte keuze met fout. Na een geldige keuze kleurt de rand rustig terug en springt een groen vinkje in beeld in plaats van de melding. |
| `keuzelijst·8` | Met AI-voorstel | eigen script (noemt `im-x-keuzelijst-ai`, `im-x-keuzelijst-sel`, `im-x-keuzelijst-voorstel`) | `immersief/extra/keuzelijst.mjs` | Een AI-voorstel staat als knop met verlooprand onder de lege keuzelijst. Het voorstel boekt niets: pas na een klik vult het de keuzelijst, en de gebruiker kan het nog wijzigen. |

**Met diepte (2).** Lagen, schaduw en hoogte; dezelfde inhoud en bediening als hierboven.

| Code | Variant | Bron | Wat het doet |
|---|---|---|---|
| `keuzelijst·D1` | Verzonken veld dat bij focus omhoog komt | `immersief/diepte/keuzelijst.mjs` | Het veld ligt in rust in een kuil: een fijne binnenschaduw bovenaan. Aanwijzen of focus tilt het veld een stap omhoog (niveau 2) en maakt het lichter; indrukken zet het terug. Alleen opacity en transform bewegen. De native keuzelijst blijft de basis; de foutmelding staat ook als tekst. |
| `keuzelijst·D2` | Zwevende lijst op een eigen laag | `immersief/diepte/keuzelijst.mjs` | De knop ligt op niveau 1 en de lijst zweeft op niveau 3 boven het volgende veld, dat dan op de achtergrond komt. Pijl omhoog en omlaag, Enter, Esc en een klik naast de lijst werken; de gekozen optie heeft een vinkje en dikgedrukte tekst. Bedoeld voor korte, vaste lijsten zoals btw-codes. |

<a id="veldfout"></a>

### VeldFout (`veldfout`)

- **Soort:** bestaand component in `packages/ui`.
- **Catalogus:** [`componenten.html#veldfout`](componenten.html#veldfout).
- **Bron in `packages/ui`:**
  - [`packages/ui/src/componenten/VeldFout.tsx`](../packages/ui/src/componenten/VeldFout.tsx): `VeldFout`, `VeldFoutBadge`; uitgevoerd via `packages/ui/src/index.ts`.
- **Gebruik in het product:** 2 bestanden importeren het uit `@boekhouder/ui`. Meeste treffers:
  - `apps/web/src/paginas/RollenPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/RollenPagina.tsx) (1 treffer)
  - `apps/web/src/paginas/dossier/OntvangerChips.tsx` (boekhouderv3: ../apps/web/src/paginas/dossier/OntvangerChips.tsx) (1 treffer)
- **Modules met eigen script:** `tools/componenten/immersief/deel-a.mjs`, `tools/componenten/immersief/extra/veldfout.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Rustig controleren*; geen accent. Geen fout tijdens het typen en een zacht invallende melding daarna is de rustigste foutbegeleiding (familie fout). Nog gelijk te trekken: De melding komt bij het verlaten van het veld (zoals 'Badge schuift in'), niet na een pauze van 0,7 s; herstel bevestigt met het vinkje van 'Opgelost'.

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `veldfout·1` | Schudden en getypte melding | eigen script (noemt `data-im-a-iban`, `im-a-ico`, `im-a-melding`, `im-a-t`, `im-a-type`) | `immersief/deel-a.mjs` | Bij verlaten van het veld schudt het kort bij een fout en wordt de melding opnieuw getypt; lange tekst breekt af binnen de kaart. Bij een geldig IBAN wordt het groen met vinkje. Probeer NL91 ABNA 0417 1643 00. |
| `veldfout·2` | Opgelost | eigen script (noemt `im-a-ico`, `im-a-opgelost`) | `immersief/deel-a.mjs` | Als de fout verholpen is, springt een groen vinkje in beeld. Bevestigt herstel zonder extra melding. |
| `veldfout·3` | Badge schuift in | eigen script (noemt `data-im-x-veldfout-badge`, `im-x-veldfout-badge`, `im-x-veldfout-fout`) | `immersief/extra/veldfout.mjs` | De badge Ongeldige invoer schuift van rechts de labelregel in; de melding valt zacht in. Bij een geldig adres verdwijnen beide bij het verlaten van het veld. |
| `veldfout·4` | Uitleg als popover | eigen script (noemt `im-x-veldfout-fout`, `im-x-veldfout-uitlegknop`) | `immersief/extra/veldfout.mjs` | De knop naast het veld klapt een uitleg open die meer zegt dan de melding. Openen met klik, Enter of hover; Escape sluit en zet de focus terug. De pijl wijst naar de knop. |
| `veldfout·5` | Invoergroep met fout | eigen script (noemt `data-im-x-veldfout-groep`, `im-x-veldfout-fout`, `im-x-veldfout-gfout`) | `immersief/extra/veldfout.mjs` | De hele groep krijgt één rode rand en een zachte tint; het €-teken houdt zijn ene scheidingslijn. Bij een geldig bedrag kleurt de rand rustig terug en verdwijnt de melding. |
| `veldfout·6` | Samenvatting met sprong | eigen script (noemt `im-x-veldfout-gloed`, `im-x-veldfout-sam`) | `immersief/extra/veldfout.mjs` | Boven een formulier staan de fouten als links. Een link zet de focus op het veld en een zachte rode ring dooft eromheen uit, zodat het oog het veld vindt. |
| `veldfout·7` | Fout deel gemarkeerd | eigen script (noemt `im-x-veldfout-deel`, `im-x-veldfout-fout`) | `immersief/extra/veldfout.mjs` | Onder de melding staat de invoer nog eens, met precies het foute teken gemarkeerd: de markering vult zich zacht. De tekst zegt wat er mis is, de markering waar. |
| `veldfout·8` | Rustig controleren **(standaard)** | eigen script (noemt `data-im-x-veldfout-rustig`, `im-x-veldfout-status`) | `immersief/extra/veldfout.mjs` | Tijdens het typen verschijnt geen fout, alleen zachte stippen. Na een pauze van 0,7 seconde valt de uitkomst in: een groen vinkje of een melding met een voorbeeld. |

<a id="bedragveld"></a>

### Bedragveld (`bedragveld`)

- **Soort:** bestaand component in `packages/ui`.
- **Catalogus:** [`componenten.html#bedragveld`](componenten.html#bedragveld).
- **Bron in `packages/ui`:**
  - [`packages/ui/src/componenten/Bedragveld.tsx`](../packages/ui/src/componenten/Bedragveld.tsx): `Bedragveld`; uitgevoerd via `packages/ui/src/index.ts`.
- **Gebruik in het product:** 6 bestanden importeren het uit `@boekhouder/ui`. Meeste treffers:
  - `apps/mobiel/src/MeerSchermen.tsx` (boekhouderv3: ../apps/mobiel/src/MeerSchermen.tsx) (2 treffers)
  - `apps/web/src/paginas/DividendPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/DividendPagina.tsx) (1 treffer)
  - `apps/web/src/paginas/InkoopPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/InkoopPagina.tsx) (1 treffer)
  - `apps/web/src/paginas/InvoerPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/InvoerPagina.tsx) (1 treffer)
  - `apps/web/src/paginas/ParticulierPaginas.tsx` (boekhouderv3: ../apps/web/src/paginas/ParticulierPaginas.tsx) (1 treffer)
- **Modules met eigen script:** `tools/componenten/immersief/extra/bedragveld.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Duizendtallen tijdens typen*; geen accent. Duizendtallen tijdens het typen helpen elke invoer van een bedrag zonder extra handeling (familie invoerhulp). Nog gelijk te trekken: De veeg vervalt in invoer- en boekschermen (budgetregel 7); focus erft Invoerveld.

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `bedragveld·1` | Duizendtallen tijdens typen **(standaard)** | eigen script (noemt `data-im-x-bedragveld-dzd`, `im-x-bedragveld-veeg`) | `immersief/extra/bedragveld.mjs` | De punten voor duizendtallen worden tijdens het typen gezet en een zachte veeg toont dat het veld meeschuift. De groep heeft één rand met een verloop bij focus. |
| `bedragveld·2` | Rekensom in het veld | eigen script (noemt `data-im-x-bedragveld-som`, `im-x-bedragveld-hint`, `im-x-bedragveld-veeg`) | `immersief/extra/bedragveld.mjs` | Een som zoals 120 + 35,50 × 2 wordt bij Enter of verlaten exact uitgerekend (op centen, HALF_UP); de som blijft eronder zichtbaar. De rekenkern controleert het bedrag bij het boeken. |
| `bedragveld·3` | Btw-uitsplitsing | eigen script (noemt `data-im-x-bedragveld-btw`, `im-x-bedragveld-hint`, `im-x-bedragveld-netto`, `im-x-bedragveld-veeg`) | `immersief/extra/bedragveld.mjs` | Onder het veld staan netto en btw (21%) met een tweekleurige balk in de blauwe familie. Alleen weergave; de rekenkern bepaalt de definitieve bedragen. |
| `bedragveld·4` | Valuta kiezen | eigen script (noemt `im-x-bedragveld-hint`, `im-x-bedragveld-valuta`, `im-x-bedragveld-veeg`) | `immersief/extra/bedragveld.mjs` | Het voorvoegsel is een keuzelijst in dezelfde groep (één scheidingslijn); het teken kantelt zacht bij wisselen. De koers wordt niet verzonnen: die vraagt de app bij het boeken. |
| `bedragveld·5` | Debet of credit | eigen script (noemt `im-x-bedragveld-dc`, `im-x-bedragveld-hint`, `im-x-bedragveld-veeg`) | `immersief/extra/bedragveld.mjs` | Een tweestandenschakelaar rechts in de groep (op een smalle kaart eronder); bij credit schuift het minteken in en kleurt het bedrag. De betekenis staat ook in tekst onder het veld. |
| `bedragveld·6` | Plakken van een bedrag | eigen script (noemt `data-im-x-bedragveld-plak`, `data-im-x-bedragveld-plakvb`, `im-x-bedragveld-hint`, `im-x-bedragveld-veeg`) | `immersief/extra/bedragveld.mjs` | Een geplakt bedrag in Engelse of andere notatie wordt Nederlandse notatie. Bij twijfel (1.234 of 1,234: duizendtal of drie decimalen?) blijft de tekst staan met een vraag; er wordt nooit gegokt. |
| `bedragveld·7` | Snelle bedragen | eigen script (noemt `im-x-bedragveld-chip`, `im-x-bedragveld-veeg`) | `immersief/extra/bedragveld.mjs` | Knoppen onder het veld vullen een bekend bedrag in; de gekozen knop krijgt een verlooplijn. Handig bij het registreren van een betaling. |
| `bedragveld·8` | Grens met meter | eigen script (noemt `data-im-x-bedragveld-grens`, `im-x-bedragveld-hint`, `im-x-bedragveld-meter`, `im-x-bedragveld-veeg`) | `immersief/extra/bedragveld.mjs` | Een dunne verloopmeter toont welk deel van het openstaande bedrag wordt betaald. Boven het maximum worden rand en meter amber en zegt de tekst hoeveel te veel. |

<a id="getalveld"></a>

### Getalveld (`getalveld`)

- **Soort:** bestaand component in `packages/ui`.
- **Catalogus:** [`componenten.html#getalveld`](componenten.html#getalveld).
- **Bron in `packages/ui`:**
  - [`packages/ui/src/componenten/Bedragveld.tsx`](../packages/ui/src/componenten/Bedragveld.tsx): `Getalveld`; uitgevoerd via `packages/ui/src/index.ts`.
- **Gebruik in het product:** 2 bestanden importeren het uit `@boekhouder/ui`. Meeste treffers:
  - `apps/mobiel/src/Werkbonplanning.tsx` (boekhouderv3: ../apps/mobiel/src/Werkbonplanning.tsx) (1 treffer)
  - `apps/web/src/paginas/ValutaPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/ValutaPagina.tsx) (1 treffer)
- **Modules met eigen script:** `tools/componenten/immersief/extra/getalveld.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Pijltoetsen met tik*; geen accent. De korte tik in de richting van de wijziging laat zien wat de pijltoetsen deden (familie getal). Nog gelijk te trekken: Verschuiving hoogstens 2 px zonder kleur; een afgeleide waarde licht op zoals Bedrag 'Oplichten bij wijziging'.

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `getalveld·1` | Percentage met vulling | eigen script (noemt `data-im-x-getalveld-vul`) | `immersief/extra/getalveld.mjs` | Het standaard percentageveld; achter de waarde vult een zacht verloop zich tot het percentage. Typ een ander getal en de vulling schuift rustig mee. |
| `getalveld·2` | Pijltoetsen met tik **(standaard)** | eigen script (noemt `data-im-x-getalveld-pijl`) | `immersief/extra/getalveld.mjs` | Met de pijltoetsen verandert het getal en tikt het een paar pixels omhoog of omlaag, in de richting van de wijziging. Geen extra knoppen; het veld blijft het standaardveld. |
| `getalveld·3` | Decimalen-hulp | eigen script (noemt `data-im-x-getalveld-decimalen`, `im-x-getalveld-schaduw-achter`) | `immersief/extra/getalveld.mjs` | Lichte schaduwnullen achter de invoer laten zien hoeveel decimalen nog kunnen (hier zes, voor koersen). Te veel decimalen geeft een fout; er wordt nooit afgerond. |
| `getalveld·4` | Minimum en maximum | eigen script (noemt `data-im-x-getalveld-spoor`, `im-x-getalveld-spoor`) | `immersief/extra/getalveld.mjs` | Onder het veld glijdt een stip over een lijn van minimum naar maximum. Buiten het bereik wordt de stip rood en zegt een melding welk bereik geldt. |
| `getalveld·5` | Uren en minuten | eigen script (noemt `data-im-x-getalveld-uren`, `im-x-getalveld-uitleg`) | `immersief/extra/getalveld.mjs` | Decimale uren worden onder het veld als uren en minuten uitgeschreven en schuiven zacht in. Zo ziet de gebruiker dat 1,75 uur 1 uur en 45 minuten is. |
| `getalveld·6` | Gekoppelde schuif | eigen script (noemt `data-im-x-getalveld-koppel`, `im-x-getalveld-schuif`) | `immersief/extra/getalveld.mjs` | Het getalveld met een schuif eronder; beide blijven gelijk. Het gevulde deel van de schuif is blauw. Voor een ruwe schatting; het exacte getal typt u in het veld. |
| `getalveld·7` | Vorige waarde | eigen script (noemt `data-im-x-getalveld-was`, `im-x-getalveld-was`) | `immersief/extra/getalveld.mjs` | Na een wijziging verschijnt de oude waarde doorgestreept met het verschil in een zacht label. Handig bij het aanpassen van instellingen die al in gebruik zijn. |
| `getalveld·8` | Berekend en alleen-lezen | eigen script (noemt `data-im-x-getalveld-herbereken`, `im-x-getalveld-ber`) | `immersief/extra/getalveld.mjs` | Een afgeleide waarde die niet te typen is. Als zij opnieuw wordt berekend, veegt een zachte glans over het veld; de uitleg zegt waar het getal vandaan komt. |

<a id="bedrag"></a>

### Bedrag (`bedrag`)

- **Soort:** bestaand component in `packages/ui`.
- **Catalogus:** [`componenten.html#bedrag`](componenten.html#bedrag).
- **Bron in `packages/ui`:**
  - [`packages/ui/src/componenten/Bedrag.tsx`](../packages/ui/src/componenten/Bedrag.tsx): `Bedrag`; uitgevoerd via `packages/ui/src/index.ts`.
- **Gebruik in het product:** 63 bestanden importeren het uit `@boekhouder/ui`. Meeste treffers:
  - `apps/web/src/paginas/VerkoopkanalenPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/VerkoopkanalenPagina.tsx) (29 treffers)
  - `apps/web/src/paginas/VasteActivaPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/VasteActivaPagina.tsx) (20 treffers)
  - `apps/web/src/widgets/catalogus.tsx` (boekhouderv3: ../apps/web/src/widgets/catalogus.tsx) (16 treffers)
  - `apps/web/src/paginas/InkoopPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/InkoopPagina.tsx) (13 treffers)
  - `apps/web/src/paginas/BtwOverzichtPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/BtwOverzichtPagina.tsx) (11 treffers)
- **Modules met eigen script:** `tools/componenten/immersief/extra/bedrag.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Oplichten bij wijziging*; geen accent. Een bedrag dat verandert licht kort op en rolt niet: de cijfers blijven op hun plaats leesbaar (familie getal). Nog gelijk te trekken: Optellen hoort niet bij het bedrag zelf maar bij Kerncijfer (budgetregel 9).

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `bedrag·1` | Optellen | CSS + gedeelde haak `data-im-tel` | `immersief/extra/bedrag.mjs` | Het bedrag telt eenmalig op als het in beeld komt, op de gewone tekstmaat. De breedte ligt vast, dus omliggende tekst verspringt niet. |
| `bedrag·2` | Glans | alleen CSS | `immersief/extra/bedrag.mjs` | Eén trage lichtveeg over het bedrag bij in beeld komen, hover of focus; geen eindeloze lus. Alleen voor één hoofdcijfer per scherm. |
| `bedrag·3` | Met trendpijl | alleen CSS | `immersief/extra/bedrag.mjs` | Het bedrag blijft gewoon; een kleine pijl in de richting van de trend schuift één keer in. De richting staat er ook in woorden. |
| `bedrag·4` | Negatief teken | alleen CSS | `immersief/extra/bedrag.mjs` | Het minteken schuift zacht in vóór het bedrag, zodat een negatief bedrag opvalt zonder kleur. Teken, valuta en getal blijven één eenheid. |
| `bedrag·5` | Rollende cijfers | eigen script (noemt `data-im-x-bedrag-volgende`, `im-x-bedrag-rol`) | `immersief/extra/bedrag.mjs` | Bij een nieuwe waarde rolt elk cijfer naar zijn plaats, zoals een teller. Voor een saldo dat tijdens het werk verandert; schermlezers horen alleen het eindbedrag. |
| `bedrag·6` | Kopieerbaar | eigen script (noemt `im-x-bedrag-kopie`, `im-x-bedrag-tip`) | `immersief/extra/bedrag.mjs` | Een klik kopieert de exacte contractwaarde (1234.56), niet de opmaak. Een verlooplijn onder het bedrag toont dat het klikbaar is; de bevestiging verschijnt ernaast. |
| `bedrag·7` | Vreemde valuta | eigen script (noemt `im-x-bedrag-valuta`) | `immersief/extra/bedrag.mjs` | Hover, focus of tik toont het geboekte eurobedrag naast het origineel; Escape sluit. De koers komt uit de boeking, niet uit de weergave. |
| `bedrag·8` | Oplichten bij wijziging **(standaard)** | eigen script (noemt `data-im-x-bedrag-bijwerken`, `im-x-bedrag-licht`) | `immersief/extra/bedrag.mjs` | Na een wijziging licht de achtergrond van het bedrag kort zacht op en dooft uit. Zo ziet de gebruiker in een lijst welk bedrag net veranderde. |

<a id="aantal"></a>

### Aantal (`aantal`)

- **Soort:** bestaand component in `packages/ui`.
- **Catalogus:** [`componenten.html#aantal`](componenten.html#aantal).
- **Bron in `packages/ui`:**
  - [`packages/ui/src/componenten/Getal.tsx`](../packages/ui/src/componenten/Getal.tsx): `Aantal`; uitgevoerd via `packages/ui/src/index.ts`.
- **Gebruik in het product:** 0 bestanden importeren `Aantal` uit `@boekhouder/ui`.
- **Modules met eigen script:** `tools/componenten/immersief/extra/aantal.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Plus één*; geen accent. Een aantal dat verandert toont de richting met een korte rol, zoals elke teller (familie getal).

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `aantal·1` | Telbadge | alleen CSS | `immersief/extra/aantal.mjs` | Het aantal staat in een zacht getint pilletje op tekstmaat en springt veerkrachtig in beeld. Voor tellers naast een label in een lijst of menu. |
| `aantal·2` | Staafjes op regelhoogte | alleen CSS | `immersief/extra/aantal.mjs` | Vijf mini-staafjes zo hoog als de tekst groeien op naast het totaal. Een kort verloop zonder dat het aantal groter wordt dan de omliggende tekst. |
| `aantal·3` | Optellen | CSS + gedeelde haak `data-im-tel` | `immersief/extra/aantal.mjs` | Het aantal telt op met duizendtalpunten en vaste cijferbreedte, op de gewone tekstmaat. Eén keer bij in beeld komen of opnieuw afspelen. |
| `aantal·4` | Plus één **(standaard)** | eigen script (noemt `data-im-x-aantal-plus`, `im-x-aantal-nu`, `im-x-aantal-wissel`) | `immersief/extra/aantal.mjs` | Bij een nieuwe waarde schuift het oude getal omhoog weg en komt het nieuwe van onder. Voor een teller die tijdens het werk oploopt. |
| `aantal·5` | Decimalen blijven | alleen CSS | `immersief/extra/aantal.mjs` | Een aantal met meer decimalen dan gebruikelijk blijft volledig zichtbaar; een korte toelichting maakt duidelijk dat er niet wordt afgerond. |
| `aantal·6` | Ongeldig met uitleg | eigen script (noemt `im-x-aantal-leeg`) | `immersief/extra/aantal.mjs` | Het streepje is te focussen; hover, focus of tik toont waarom er geen getal staat. Escape sluit de uitleg. |
| `aantal·7` | Met eenheid | alleen CSS | `immersief/extra/aantal.mjs` | De eenheid schuift zacht in na het getal met een vaste harde spatie, zodat getal en eenheid nooit over twee regels breken. |
| `aantal·8` | Verschil sinds gisteren | alleen CSS | `immersief/extra/aantal.mjs` | Een klein verschil verschijnt rechts van het aantal in kleinere tekst. Het aantal zelf blijft op de gewone maat. |

<a id="percentage"></a>

### Percentage (`percentage`)

- **Soort:** bestaand component in `packages/ui`.
- **Catalogus:** [`componenten.html#percentage`](componenten.html#percentage).
- **Bron in `packages/ui`:**
  - [`packages/ui/src/componenten/Getal.tsx`](../packages/ui/src/componenten/Getal.tsx): `Percentage`; uitgevoerd via `packages/ui/src/index.ts`.
- **Gebruik in het product:** 1 bestand importeert het uit `@boekhouder/ui`. Meeste treffers:
  - `apps/web/src/paginas/CrmPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/CrmPagina.tsx) (2 treffers)
- **Modules met eigen script:** `tools/componenten/immersief/deel-a.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Met minibalk*; geen accent. Een balkje dat eenmaal tot de waarde groeit, past in tabel en tekst zonder lus (familie vulling).

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `percentage·1` | Vullende ring | alleen CSS | `immersief/deel-a.mjs` | De ring vult zich tot het percentage via een geanimeerde eigenschap. Voor voortgang zoals afletteren. |
| `percentage·2` | Vloeibare balk | alleen CSS | `immersief/deel-a.mjs` | Een balk die groeit met een lichtstroom erin. Voor budgetten en quota. |
| `percentage·3` | Optellend percentage | CSS + gedeelde haak `data-im-tel` | `immersief/deel-a.mjs` | Het percentage telt op met twee decimalen. Voor een uitgelicht tarief of marge. |
| `percentage·4` | Met minibalk **(standaard)** | alleen CSS | `immersief/extra/percentage.mjs` | Een balkje van 48 px naast het percentage groeit tot de waarde. Past in een tabelcel of naast een label; het getal blijft op tekstmaat. |
| `percentage·5` | Negatief met richting | alleen CSS | `immersief/extra/percentage.mjs` | Een klein pijltje zakt in naast een negatief percentage; het woord daling draagt de betekenis, kleur en beweging zijn extra. |
| `percentage·6` | Vergelijken in procentpunten | alleen CSS | `immersief/extra/percentage.mjs` | Twee balkjes groeien na elkaar; het verschil verschijnt als procentpunten, niet als procent. Zo wordt 65% naar 72% niet verward met een stijging van 10,8%. |
| `percentage·7` | In een zin | alleen CSS | `immersief/extra/percentage.mjs` | Het percentage in lopende tekst krijgt een verlooplijn die zich eenmalig tekent. Voor uitleg bij een berekening; de bedragen breken nooit af. |
| `percentage·8` | Ringetje in een tabel | alleen CSS | `immersief/extra/percentage.mjs` | Een ring zo groot als de tekst vult zich tot het percentage. Voor kolommen met voortgang; het getal staat er altijd naast. |

<a id="statuslabel"></a>

### Statuslabel (`statuslabel`)

- **Soort:** bestaand component in `packages/ui`.
- **Catalogus:** [`componenten.html#statuslabel`](componenten.html#statuslabel).
- **Bron in `packages/ui`:**
  - [`packages/ui/src/componenten/Status.tsx`](../packages/ui/src/componenten/Status.tsx): `Statuslabel`, `Domeinstatus`; uitgevoerd via `packages/ui/src/index.ts`.
- **Gebruik in het product:** 273 bestanden importeren het uit `@boekhouder/ui`. Meeste treffers:
  - `apps/web/src/paginas/controle/Acc60Jaarwerk.tsx` (boekhouderv3: ../apps/web/src/paginas/controle/Acc60Jaarwerk.tsx) (20 treffers)
  - `apps/mobiel/src/MeerSchermen.tsx` (boekhouderv3: ../apps/mobiel/src/MeerSchermen.tsx) (19 treffers)
  - `apps/web/src/paginas/controle/Acc60Controlespoor.tsx` (boekhouderv3: ../apps/web/src/paginas/controle/Acc60Controlespoor.tsx) (15 treffers)
  - `apps/web/src/paginas/CryptoPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/CryptoPagina.tsx) (12 treffers)
  - `apps/web/src/paginas/VerkoopkanalenPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/VerkoopkanalenPagina.tsx) (12 treffers)
- **Modules met eigen script:** `tools/componenten/immersief/deel-a.mjs`, `tools/componenten/immersief/extra/statuslabel.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Statuswissel*; geen accent. Een status die verandert, vloeit op dezelfde plek over in kleur, pictogram en tekst (familie toestand).

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `statuslabel·1` | Ademende stip | alleen CSS | `immersief/deel-a.mjs` | Een stip met een rustige puls die bij in beeld komen twee keer klopt en dan stilstaat. De tekst blijft de betekenis dragen. |
| `statuslabel·2` | Zwevende chips | alleen CSS | `immersief/deel-a.mjs` | Chips komen licht omhoog bij hover. Voor klikbare filters met status. |
| `statuslabel·3` | Bezig-glans | alleen CSS | `immersief/deel-a.mjs` | Een lichtveeg over het label geeft aan dat een proces loopt. |
| `statuslabel·4` | Statuswissel **(standaard)** | eigen script (noemt `data-im-x-statuslabel-wissel`, `im-x-statuslabel-b`) | `immersief/extra/statuslabel.mjs` | Bij een nieuwe status kleurt het label zacht over en schuiven pictogram en tekst opnieuw in. Klik om Concept, Verstuurd en Betaald te doorlopen. |
| `statuslabel·5` | Teller in het label | eigen script (noemt `data-im-x-statuslabel-plus`, `im-x-statuslabel-tel`) | `immersief/extra/statuslabel.mjs` | Een kleine teller in het label veert bij een nieuwe waarde. Voor filters zoals Te laat (3); het aantal staat ook in het toegankelijke label. |
| `statuslabel·6` | Verwijderbaar | eigen script (noemt `data-im-x-statuslabel-herstel`, `im-x-statuslabel-herstel`, `im-x-statuslabel-weg`) | `immersief/extra/statuslabel.mjs` | Een tijdelijke status of filter krimpt en vervaagt bij verwijderen; op de plek verschijnt Terugzetten. De focus gaat steeds naar de volgende logische knop. |
| `statuslabel·7` | Voortgang in het label | eigen script (noemt `data-im-x-statuslabel-voort`, `im-x-statuslabel-b`, `im-x-statuslabel-n`, `im-x-statuslabel-sr`, `im-x-statuslabel-t`, `im-x-statuslabel-voort`) | `immersief/extra/statuslabel.mjs` | Een dunne verlooplijn onder in het label loopt mee met de stappen; aan het eind wordt het label groen met de tekst Gesynchroniseerd. Na Opnieuw afspelen leest een verborgen statusregio de uitkomst voor; bij verminderde beweging staat het label direct op Gesynchroniseerd. |
| `statuslabel·8` | Pictogram tekent zich | alleen CSS | `immersief/extra/statuslabel.mjs` | Vinkje en kruis tekenen zich bij in beeld komen en opnieuw bij hover. Het derde label laat zien dat lange tekst afbreekt binnen de kaart (prop afbreken). |

<a id="melding"></a>

### Melding (`melding`)

- **Soort:** bestaand component in `packages/ui`.
- **Catalogus:** [`componenten.html#melding`](componenten.html#melding).
- **Bron in `packages/ui`:**
  - [`packages/ui/src/componenten/Status.tsx`](../packages/ui/src/componenten/Status.tsx): `Melding`; uitgevoerd via `packages/ui/src/index.ts`.
- **Gebruik in het product:** 490 bestanden importeren het uit `@boekhouder/ui`. Meeste treffers:
  - `apps/web/src/paginas/BackupPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/BackupPagina.tsx) (33 treffers)
  - `apps/web/src/paginas/ApparatenKaart.tsx` (boekhouderv3: ../apps/web/src/paginas/ApparatenKaart.tsx) (24 treffers)
  - `apps/web/src/paginas/SalarisPaginas.tsx` (boekhouderv3: ../apps/web/src/paginas/SalarisPaginas.tsx) (18 treffers)
  - `apps/web/src/paginas/FiscaleEenhedenPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/FiscaleEenhedenPagina.tsx) (16 treffers)
  - `apps/web/src/paginas/ReservesFondsenPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/ReservesFondsenPagina.tsx) (16 treffers)
- **Modules met eigen script:** `tools/componenten/immersief/deel-a.mjs`, `tools/componenten/immersief/extra/melding.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Stil bijwerkend*; accent *Succes met vonkjes*. Een melding die van uitkomst verandert, kleurt zacht om op dezelfde plek (familie toestand). Nog gelijk te trekken: De vonkjes van het accent alleen bij een echte afronding (aangifte ingediend, jaar afgesloten), nooit bij een fout.

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `melding·1` | Inschuiven met tijdbalk | alleen CSS | `immersief/deel-a.mjs` | Schuift zacht in; een dunne balk toont hoe lang een tijdelijke melding zichtbaar blijft. |
| `melding·2` | Succes met vonkjes **(accent)** | alleen CSS | `immersief/deel-a.mjs` | Een klein vonkenfeest rond het vinkje bij een mijlpaal. Alleen voor echte afronding, niet bij elke opslag. |
| `melding·3` | Kritiek met accentrand | alleen CSS | `immersief/deel-a.mjs` | Een rode accentrand groeit van boven naar beneden en het pictogram staat in een gevuld vlak; geen knipperen. Rol alert, met één herstelactie. |
| `melding·4` | Sluitbaar met ongedaan maken | eigen script (noemt `data-im-x-melding-herstel`, `im-x-melding-ico`, `im-x-melding-in`, `im-x-melding-m`, `im-x-melding-plek`, `im-x-melding-sluit`, `im-x-melding-terug`) | `immersief/extra/melding.mjs` | De sluitknop (44 px) laat de melding zacht naar rechts wegglijden; op dezelfde plek verschijnt een regel om haar terug te halen. De focus blijft op een logische plek. |
| `melding·5` | Opnieuw proberen | eigen script (noemt `data-im-x-melding-opnieuw`, `data-im-x-melding-retry`, `im-x-melding-acties`, `im-x-melding-ico`, `im-x-melding-in`, `im-x-melding-m`) | `immersief/extra/melding.mjs` | De herstelknop toont een draaiende cirkel zolang het bezig is; daarna kleurt de melding zacht over naar succes en verandert de tekst. Kleur, pictogram en tekst veranderen samen. |
| `melding·6` | Foutcode kopiëren | eigen script (noemt `im-x-melding-code`, `im-x-melding-ico`, `im-x-melding-in`, `im-x-melding-lees`, `im-x-melding-m`) | `immersief/extra/melding.mjs` | Een technische foutcode voor support staat in een klein gestippeld vlak; een klik kopieert haar en de knop zegt kort Gekopieerd. De uitleg blijft in gewone taal. |
| `melding·7` | Uitklapbare punten | eigen script (noemt `im-x-melding-ico`, `im-x-melding-in`, `im-x-melding-m`, `im-x-melding-open`) | `immersief/extra/melding.mjs` | Een korte titel met een knop die de punten uitklapt; de punten schuiven na elkaar in en de pijl draait mee. Houdt de melding compact tot de gebruiker meer wil weten. |
| `melding·8` | Stil bijwerkend **(standaard)** | eigen script (noemt `data-im-x-melding-stil`, `im-x-melding-ico`, `im-x-melding-m`, `im-x-melding-num`) | `immersief/extra/melding.mjs` | Een uitkomst die bij elke toets opnieuw wordt bepaald: de melding kleurt zacht om zonder live-regio, zodat een schermlezer niet bij elke toets praat (prop stil). Typ 1.210,00. |

<a id="toestanden"></a>

### LegeToestand, Skelet, Laden en LaadSkelet (`toestanden`)

- **Soort:** bestaand component in `packages/ui`.
- **Catalogus:** [`componenten.html#toestanden`](componenten.html#toestanden).
- **Bron in `packages/ui`:**
  - [`packages/ui/src/componenten/Toestanden.tsx`](../packages/ui/src/componenten/Toestanden.tsx): `LegeToestand`, `TabelLeeg`, `FoutToestand`, `Skelet`, `Laden`; uitgevoerd via `packages/ui/src/index.ts`.
  - [`packages/ui/src/componenten/LaadSkelet.tsx`](../packages/ui/src/componenten/LaadSkelet.tsx): `LaadSkelet`; uitgevoerd via `packages/ui/src/index.ts`.
- **Gebruik in het product:** 160 bestanden importeren het uit `@boekhouder/ui`. Meeste treffers:
  - `apps/web/src/paginas/PrivacyTellingen.tsx` (boekhouderv3: ../apps/web/src/paginas/PrivacyTellingen.tsx) (10 treffers)
  - `apps/web/src/paginas/medewerkerportaal/PortaalInhoud.tsx` (boekhouderv3: ../apps/web/src/paginas/medewerkerportaal/PortaalInhoud.tsx) (9 treffers)
  - `apps/web/src/app/App.tsx` (boekhouderv3: ../apps/web/src/app/App.tsx) (8 treffers)
  - `apps/web/src/paginas/RechtsvormWizard.tsx` (boekhouderv3: ../apps/web/src/paginas/RechtsvormWizard.tsx) (7 treffers)
  - `apps/web/src/paginas/medewerkerportaal/WerkgeverPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/medewerkerportaal/WerkgeverPagina.tsx) (7 treffers)
- **Omhulsel in de app:** `apps/web/src/paginas/gedeeld.tsx` (boekhouderv3: ../apps/web/src/paginas/gedeeld.tsx) voert een eigen `LaadSkelet` uit rond die van `@boekhouder/ui`; 168 bestanden gebruiken dat omhulsel (niet meegeteld hierboven).
- **Modules met eigen script:** `tools/componenten/immersief/deel-a.mjs`, `tools/componenten/immersief/extra/toestanden.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Skelet naar inhoud*; accent *Gelukt*. Een skelet in de maat van de inhoud dat zacht overgaat in de inhoud, voorkomt verspringen (familie bezig). Nog gelijk te trekken: De lege toestand zweeft niet (vorm zoals 'Lege tabel'); de springende stippen van 'Laden met skelet' vervallen naast de glans.

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `toestanden·1` | Laden met skelet | alleen CSS | `immersief/deel-a.mjs` | Skeletregels met een lichtveeg en springende stippen. De rol status meldt het laden. |
| `toestanden·2` | Lege toestand | CSS + gedeelde haak `data-im-spot` | `immersief/deel-a.mjs` | Een mapje dat bij in beeld komen even zweeft maakt de lege toestand vriendelijk, met één duidelijke actie. |
| `toestanden·3` | Gelukt **(accent)** | alleen CSS | `immersief/deel-a.mjs` | De cirkel en het vinkje tekenen zichzelf. Voor de afronding van een belangrijke stap. |
| `toestanden·4` | Skelet naar inhoud **(standaard)** | eigen script (noemt `data-im-x-toestanden-laad`, `im-x-toestanden-rijen`, `im-x-toestanden-t`) | `immersief/extra/toestanden.mjs` | Het skelet heeft precies de maat van de rijen; bij het laden wisselt het zacht naar de inhoud en vallen de rijen na elkaar in. Niets verspringt. Klik Vernieuwen. |
| `toestanden·5` | Geen toegang met slot | eigen script (noemt `im-x-toestanden-t`) | `immersief/extra/toestanden.mjs` | Het slot klikt zacht dicht bij in beeld komen en opnieuw bij hover. Een lege toestand zonder actie; de tekst zegt wat de gebruiker kan doen. |
| `toestanden·6` | Fout met opnieuw proberen | eigen script (noemt `data-im-x-toestanden-fw`, `data-im-x-toestanden-opnieuw`, `im-x-toestanden-bezig`, `im-x-toestanden-fout`, `im-x-toestanden-fouticoon`, `im-x-toestanden-ok`, `im-x-toestanden-t`) | `immersief/extra/toestanden.mjs` | Een fouttoestand die Melding en LegeToestand combineert: het kruis tekent zich, de knop laadt opnieuw en de toestand gaat zacht over in geladen. |
| `toestanden·7` | Laden in stappen | eigen script (noemt `data-im-x-toestanden-stappen-start`, `im-x-toestanden-nu`, `im-x-toestanden-stappen`, `im-x-toestanden-t`) | `immersief/extra/toestanden.mjs` | Bij een langere taak laat de lijst zien welke stap loopt: een draaiend rondje bij de huidige stap, groen bij afgeronde stappen. De statusregel leest de stap voor. |
| `toestanden·8` | Lege tabel | eigen script (noemt `im-x-toestanden-t`) | `immersief/extra/toestanden.mjs` | Een tabel zonder rijen houdt haar kop en toont één rij met uitleg; drie lijnen tekenen zich als lege regels. Zo blijft duidelijk welke gegevens hier zouden staan. |

<a id="paginakop"></a>

### Paginakop (`paginakop`)

- **Soort:** bestaand component in `packages/ui`.
- **Catalogus:** [`componenten.html#paginakop`](componenten.html#paginakop).
- **Bron in `packages/ui`:**
  - [`packages/ui/src/componenten/Paginakop.tsx`](../packages/ui/src/componenten/Paginakop.tsx): `Paginakop`; uitgevoerd via `packages/ui/src/index.ts`.
- **Gebruik in het product:** 0 bestanden importeren `Paginakop` uit `@boekhouder/ui`.
- **Omhulsel in de app:** `apps/web/src/paginas/gedeeld.tsx` (boekhouderv3: ../apps/web/src/paginas/gedeeld.tsx) voert een eigen `Paginakop` uit rond die van `@boekhouder/ui`; 137 bestanden gebruiken dat omhulsel (niet meegeteld hierboven).
- **Modules met eigen script:** `tools/componenten/immersief/deel-b.mjs`, `tools/componenten/immersief/extra/paginakop.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Kop die bij scrollen loskomt*; geen accent. In rust beweegt de kop niet; pas bij scrollen komt hij los, wat oriëntatie geeft (familie optillen). Nog gelijk te trekken: Hetzelfde gedrag als Bovenbalk 'Balk die bij scrollen loskomt'.

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `paginakop·1` | Gestaffeld binnenkomen | eigen script (noemt `im-b-w`); haken `data-im-tel`, `data-im-rimpel` | `immersief/deel-b.mjs` | Kruimelpad, titel, kerncijfer en actie komen na elkaar binnen; het bedrag telt op. Voor een pagina met één hoofdgetal. |
| `paginakop·2` | Onderlijn die meegroeit | alleen CSS | `immersief/extra/paginakop.mjs` | Een smalle lijn in de blauwe familie onder de kop groeit uit over de hele breedte bij hover of focus op de kop, en loopt kort heen en terug bij Opnieuw afspelen. Rustige markering van de actieve pagina. |
| `paginakop·3` | Status bij de titel | eigen script (noemt `data-im-x-paginakop-status`, `im-x-paginakop-nu`) | `immersief/extra/paginakop.mjs` | De status bij de titel (naast of eronder, naar de breedte). Klik op de status: de tekst schuift omhoog naar de volgende stand en de tint loopt zacht mee. Kleur en tekst zeggen hetzelfde. |
| `paginakop·4` | Terug-link en binnenschuivende titel | eigen script (noemt `data-im-x-paginakop-terug`) | `immersief/extra/paginakop.mjs` | Vaste plaats voor de terug-link; het pijltje wijkt bij hover of focus naar links en de titel schuift rustig binnen. Voor detailpagina's onder een lijst. |
| `paginakop·5` | Kerncijfers in de kop | CSS + gedeelde haak `data-im-tel` | `immersief/extra/paginakop.mjs` | Twee kerncijfers onder de intro tellen op wanneer de kop in beeld komt; de vakjes komen iets omhoog bij hover. Voor een overzichtspagina met één of twee hoofdgetallen. |
| `paginakop·6` | Hulpknop klapt uitleg uit | eigen script (noemt `data-im-x-paginakop-hulp`) | `immersief/extra/paginakop.mjs` | De hulpknop naast de titel draait om en laat de uitleg vloeiend verschijnen onder de intro; de ruimte is vooraf gereserveerd, zodat de titel niet verspringt. Klik op het vraagteken. |
| `paginakop·7` | Kop krimpt bij scrollen | eigen script (noemt `data-im-x-paginakop-krimp`) | `immersief/extra/paginakop.mjs` | In een lange pagina blijft de kop staan en wordt hij compacter zodra je scrolt: de intro klapt vloeiend in zodat de kop lager wordt, en er komt een zachte schaduw. Scroll in het kader. |
| `paginakop·8` | Kruimelpad met groeiende onderstreping | eigen script (noemt `data-im-x-paginakop-terug`) | `immersief/extra/paginakop.mjs` | Elke schakel in het kruimelpad krijgt bij hover of focus een onderstreping die van links groeit; de huidige pagina is vet en geen link. Aanraakdoelen van 44 px. |

**Met diepte (2).** Lagen, schaduw en hoogte; dezelfde inhoud en bediening als hierboven.

| Code | Variant | Bron | Wat het doet |
|---|---|---|---|
| `paginakop·D1` | Kop die bij scrollen loskomt **(standaard)** | `immersief/diepte/paginakop.mjs` | In rust ligt de kop als vlak op de lijst (niveau 1). Zodra de lijst scrolt, komt de kop los: hij krijgt een brede, zachte schaduw (niveau 3) en onder de kop komt een tweede vel tevoorschijn, zodat zichtbaar wordt dat de lijst eronder doorloopt. Anders dan 'Kop krimpt bij scrollen' verandert de kop niet van maat: alleen de hoogte (gestapelde lagen en schaduw) wisselt. Gebruik dit voor een kop die zichtbaar blijft boven een lange lijst; de tekst naast de knop zegt ook in woorden of de kop vastligt of zweeft. |
| `paginakop·D2` | Kop met zwevend uitlegpaneel | `immersief/diepte/paginakop.mjs` | De kop ligt op niveau 2 boven de inhoud. De hulpknop opent een paneel dat op niveau 3 zweeft, terwijl de inhoud erachter onder een getinte sluier wegzakt. Knoppen liggen in rust iets omhoog, tillen bij aanwijzen of focus verder op en zakken bij indrukken. Esc, Sluiten of een klik op de sluier sluit het paneel; de focus keert terug naar de hulpknop. |

<a id="tabel"></a>

### Tabel, TabelKop, TabelRij, TabelCel, TabelScroller, TabelSkelet (`tabel`)

- **Soort:** bestaand component in `packages/ui`.
- **Catalogus:** [`componenten.html#tabel`](componenten.html#tabel).
- **Bron in `packages/ui`:**
  - [`packages/ui/src/componenten/Tabel.tsx`](../packages/ui/src/componenten/Tabel.tsx): `Tabel`, `TabelKop`, `TabelRij`, `TabelCel`, `TabelScroller`, `TabelSkelet`; uitgevoerd via `packages/ui/src/index.ts`.
- **Gebruik in het product:** 227 bestanden importeren het uit `@boekhouder/ui`. Meeste treffers:
  - `apps/web/src/paginas/VerkoopkanalenPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/VerkoopkanalenPagina.tsx) (110 treffers)
  - `apps/web/src/paginas/controle/Acc60Controlespoor.tsx` (boekhouderv3: ../apps/web/src/paginas/controle/Acc60Controlespoor.tsx) (110 treffers)
  - `apps/web/src/paginas/ValutaPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/ValutaPagina.tsx) (107 treffers)
  - `apps/web/src/paginas/SalarisPaginas.tsx` (boekhouderv3: ../apps/web/src/paginas/SalarisPaginas.tsx) (97 treffers)
  - `apps/web/src/paginas/LedenContributiePagina.tsx` (boekhouderv3: ../apps/web/src/paginas/LedenContributiePagina.tsx) (92 treffers)
- **Modules met eigen script:** `tools/componenten/immersief/deel-b.mjs`, `tools/componenten/immersief/extra/tabel.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Rij en kolom lichten op*; geen accent. Een zachte tint op rij en kolom helpt het oog in een dichte tabel zonder te bewegen (familie aanwijzen). Nog gelijk te trekken: Alleen de rij kleurt in compacte weergave; geen cascade bij laden of filteren (budgetregel 5).

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `tabel·1` | Cascade van rijen | eigen script (noemt `[tabindex]`, `im-b-w`) | `immersief/deel-b.mjs` | Rijen schuiven gestaffeld binnen bij het eerste tonen. Alleen bij laden, nooit bij elke filterwissel. |
| `tabel·2` | Spotlight volgt cursor | eigen script (noemt `[tabindex]`, `im-b-w`); haken `data-im-spot` | `immersief/deel-b.mjs` | Een zachte lichtvlek volgt de muis en de rij krijgt een tint; helpt het oog in brede tabellen. |
| `tabel·3` | Glazen vaste kop | eigen script (noemt `[tabindex]`, `im-b-w`) | `immersief/deel-b.mjs` | De kop blijft staan met een smalle glaslaag; blur alleen op de kopregel. Voor lange lijsten in een vast kader. |
| `tabel·4` | Rij en kolom lichten op **(standaard)** | eigen script (noemt `im-x-tabel-w`) | `immersief/extra/tabel.mjs` | Onder de aanwijzer krijgen de rij en de kolom een zachte tint en de cel zelf een iets diepere; zo lees je in een brede tabel makkelijk kruisverbanden. De rijtint werkt ook met focus op een bedrag. |
| `tabel·5` | Markering glijdt naar de rij | eigen script (noemt `[aria-selected=true]`, `im-x-tabel-markw`, `im-x-tabel-w`) | `immersief/extra/tabel.mjs` | De gemarkeerde rij (prop gemarkeerd) krijgt een balk in de hoofdkleur die naar een andere rij glijdt zodra je die kiest, met klik, Enter of spatie. |
| `tabel·6` | Totaalregel rekent mee | eigen script (noemt `[role=status]`, `data-im-x-tabel-som`, `data-telt`, `im-x-tabel-tot`, `im-x-tabel-w`) | `immersief/extra/tabel.mjs` | Bedragen rechts en in monospace, met een totaalregel. Kies een klant om de rij buiten het totaal te houden: de rij vervaagt en het totaal telt vloeiend naar de nieuwe som, in gehele centen. Opnieuw afspelen telt op vanaf nul. |
| `tabel·7` | Lege tabel met actie | eigen script (noemt `[role=status]`, `data-im-x-tabel-begin`, `data-im-x-tabel-nieuw`, `im-x-tabel-w`) | `immersief/extra/tabel.mjs` | De TabelLeeg-rij met één actie; het icoon komt iets omhoog bij hover of focus. Na de klik verschijnen de koppen en schuift de eerste conceptregel rustig in. |
| `tabel·8` | Tabel of kaarten | eigen script (noemt `data-im-x-tabel-weergave`, `im-x-tabel-w`) | `immersief/extra/tabel.mjs` | De mobiele kaartvariant: dezelfde rijen worden kaarten met de datum als kop, en de wissel schuift ze zacht in beeld. Voor telefoons, waar drie kolommen te krap worden. |

<a id="regeltabel"></a>

### Regeltabel, regelLabel (`regeltabel`)

- **Soort:** bestaand component in `packages/ui`.
- **Catalogus:** [`componenten.html#regeltabel`](componenten.html#regeltabel).
- **Bron in `packages/ui`:**
  - [`packages/ui/src/componenten/Regeltabel.tsx`](../packages/ui/src/componenten/Regeltabel.tsx): `Regeltabel`, `regelLabel`; uitgevoerd via `packages/ui/src/index.ts`.
- **Gebruik in het product:** 9 bestanden importeren het uit `@boekhouder/ui`. Meeste treffers:
  - `apps/web/src/paginas/FactuurPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/FactuurPagina.tsx) (4 treffers)
  - `apps/web/src/paginas/BoekenPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/BoekenPagina.tsx) (0 treffers)
  - `apps/web/src/paginas/BriefEnMemoPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/BriefEnMemoPagina.tsx) (0 treffers)
  - `apps/web/src/paginas/InkooporderPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/InkooporderPagina.tsx) (0 treffers)
  - `apps/web/src/paginas/OpeningsbalansPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/OpeningsbalansPagina.tsx) (0 treffers)
- **Modules met eigen script:** `tools/componenten/immersief/extra/regeltabel.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Nieuwe regel schuift in*; geen accent. Toevoegen is de kernhandeling van een regeltabel: de nieuwe regel komt zacht op zijn plek en de focus staat meteen in het eerste veld (familie ordenen). Nog gelijk te trekken: Verwijderen volgt 'Verwijderen met ongedaan maken' (familie ordenen); een gewijzigd totaal licht op zoals Bedrag 'Oplichten bij wijziging'.

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `regeltabel·1` | Nieuwe regel schuift in **(standaard)** | eigen script (noemt `data-actie`, `data-kolom`) | `immersief/extra/regeltabel.mjs` | Een toegevoegde regel komt in 220 ms zacht onder de laatste regel op en de focus gaat naar het eerste veld; de unieke namen (regel 3) en de verwijderknop volgen direct. |
| `regeltabel·2` | Verwijderen met ongedaan maken | eigen script (noemt `data-actie`, `data-kolom`) | `immersief/extra/regeltabel.mjs` | Een verwijderde regel schuift in 200 ms weg; daarna staat er een regel met Ongedaan maken die de regel op zijn plek terugzet. De nummers schuiven mee. |
| `regeltabel·3` | Totaal licht op bij wijziging | eigen script (noemt `data-actie`, `data-kolom`) | `immersief/extra/regeltabel.mjs` | Wijzigt een bedrag of komt er een regel bij, dan licht het totaal kort op (geen tellen); de eindwaarde staat altijd direct als tekst. In het product rekent de rekenkern het totaal. |
| `regeltabel·4` | Regel met focus krijgt tint | eigen script (noemt `data-actie`, `data-kolom`) | `immersief/extra/regeltabel.mjs` | De regel waarin de focus staat, krijgt een zachte tint en een accentlijn bij het nummer (180 ms); zo blijft in een lange tabel zichtbaar op welke regel je werkt. |
| `regeltabel·5` | Detail onder de regel | eigen script (noemt `data-actie`, `data-kolom`) | `immersief/extra/regeltabel.mjs` | Een pijlknop per regel klapt een detailrij over de volle breedte uit (220 ms) met btw en grootboek; de pijl draait mee en aria-expanded volgt de stand. |
| `regeltabel·6` | Maximum met teller | eigen script (noemt `data-actie`, `data-kolom`) | `immersief/extra/regeltabel.mjs` | Een teller met een dunne balk laat zien hoeveel regels er nog bij kunnen; bij het maximum gaat de toevoegknop uit en staat de reden eronder. |
| `regeltabel·7` | Kaarten op smal scherm | eigen script (noemt `data-actie`, `data-kolom`) | `immersief/extra/regeltabel.mjs` | Is de ruimte smaller dan 360 px, dan wordt elke regel een kaart met de kop Regel n en bij elk veld alleen de kolomnaam; de velden houden hun unieke naam. |
| `regeltabel·8` | Regels verplaatsen | eigen script (noemt `data-actie`, `data-kolom`) | `immersief/extra/regeltabel.mjs` | Met omhoog en omlaag wisselt een regel van plek; beide regels glijden in 200 ms naar hun nieuwe plek, de nummers en namen schuiven mee en de focus blijft op de knop. |

<a id="tabelhulp"></a>

### SorteerKop, TabelWerkbalk, TabelGeenResultaat (`tabelhulp`)

- **Soort:** bestaand component in `packages/ui`.
- **Catalogus:** [`componenten.html#tabelhulp`](componenten.html#tabelhulp).
- **Bron in `packages/ui`:**
  - [`packages/ui/src/componenten/Tabelhulp.tsx`](../packages/ui/src/componenten/Tabelhulp.tsx): `SorteerKop`, `TabelWerkbalk`, `TabelGeenResultaat`; uitgevoerd via `packages/ui/src/index.ts`.
- **Gebruik in het product:** 14 bestanden importeren het uit `@boekhouder/ui`. Meeste treffers:
  - `apps/web/src/paginas/PraktijkKlantPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/PraktijkKlantPagina.tsx) (9 treffers)
  - `apps/web/src/paginas/dossier/DossierLijst.tsx` (boekhouderv3: ../apps/web/src/paginas/dossier/DossierLijst.tsx) (7 treffers)
  - `apps/web/src/paginas/AiWerkvoorraadPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/AiWerkvoorraadPagina.tsx) (6 treffers)
  - `apps/web/src/paginas/McpClientsPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/McpClientsPagina.tsx) (6 treffers)
  - `apps/web/src/paginas/TerugkerendeKostenKaart.tsx` (boekhouderv3: ../apps/web/src/paginas/TerugkerendeKostenKaart.tsx) (6 treffers)
- **Modules met eigen script:** `tools/componenten/immersief/extra/tabelhulp.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Sorteerkop in drie standen*; geen accent. De sorteerrichting moet in één oogopslag zichtbaar zijn; dat doet de kop in drie standen (familie sorteren).

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `tabelhulp·1` | Sorteerkop in drie standen **(standaard)** | eigen script (noemt `[aria-sort]`, `data-im-x-tabelhulp-sort`, `data-im-x-tabelhulp-stand`, `im-x-tabelhulp-w`) | `immersief/extra/tabelhulp.mjs` | Twee kleine driehoekjes: de actieve richting wordt vol en iets groter, de andere blijft vaag. Klikken loopt op → af → uit, zoals de prop onSorteer; de stand staat ook als tekst eronder. |
| `tabelhulp·2` | Onderstreping glijdt naar de kolom | eigen script (noemt `[aria-sort=ascending]`, `[aria-sort]`, `data-im-x-tabelhulp-sort`, `data-im-x-tabelhulp-stand`, `im-x-tabelhulp-glijw`, `im-x-tabelhulp-w`) | `immersief/extra/tabelhulp.mjs` | Een dunne blauwe lijn onder de koppen glijdt naar de kolom waarop je sorteert en past zijn breedte aan; de pijl draait bij een tweede klik en de lijn verdwijnt als de sortering uit staat (geen, oplopend, aflopend, zoals SorteerKop). Op een smalle kaart scrolt de tabel in een eigen kader. |
| `tabelhulp·3` | Bedragkop met pijl links | eigen script (noemt `[aria-sort=ascending]`, `[aria-sort]`, `data-im-x-tabelhulp-sort`, `data-im-x-tabelhulp-stand`, `im-x-tabelhulp-w`) | `immersief/extra/tabelhulp.mjs` | Bij een bedragkolom staat de pijl links van het label (prop bedrag), zodat de cijfers rechts uitgelijnd blijven. Bij klikken draait de pijl, sorteren de rijen op hele centen (oplopend, aflopend, terug naar de oorspronkelijke volgorde) en licht de bedragkolom heel even zacht op. |
| `tabelhulp·4` | Filterpaneel vouwt open | eigen script (noemt `data-im-x-tabelhulp-filters`, `im-x-tabelhulp-teller`, `im-x-tabelhulp-w`) | `immersief/extra/tabelhulp.mjs` | Het filterpaneel staat standaard dicht en vouwt vloeiend open; de velden komen kort na elkaar binnen en de pijl draait mee. Klik op Filters. |
| `tabelhulp·5` | Filterteller rolt mee | eigen script (noemt `[aria-pressed=true]`, `data-im-x-tabelhulp-chip`, `data-im-x-tabelhulp-knoplabel`, `im-x-tabelhulp-teller`, `im-x-tabelhulp-w`) | `immersief/extra/tabelhulp.mjs` | Snelle filters als chips met een eigen vinkvakje; bij elke wissel rolt het getal op de knop Filters omhoog naar de nieuwe telling (actieveFilters). Tik op een chip. |
| `tabelhulp·6` | Kolomkeuze naast Filters | eigen script (noemt `data-im-x-tabelhulp-kol`, `data-im-x-tabelhulp-kolknop`, `im-x-tabelhulp-kolmenu`, `im-x-tabelhulp-w`) | `immersief/extra/tabelhulp.mjs` | Een kolomkeuze in dezelfde stijl als Filters: het menu zakt zacht open en een weer aangezette kolom schuift terug in beeld. Esc sluit het menu. |
| `tabelhulp·7` | Geen resultaat met actieve filters | eigen script (noemt `data-im-x-tabelhulp-herstel`, `data-im-x-tabelhulp-wegfilter`, `data-im-x-tabelhulp-wis`, `im-x-tabelhulp-actief`, `im-x-tabelhulp-leeg`, `im-x-tabelhulp-w`) | `immersief/extra/tabelhulp.mjs` | De lege toestand (TabelGeenResultaat: Geen rijen gevonden, Filters wissen) noemt welke filters alles wegfilteren; hier kun je elk filter ook los weghalen (het chipje krimpt weg). Zijn ze allemaal weg, dan komen de rijen gestaffeld terug en gaat de focus naar de melding. |
| `tabelhulp·8` | Zoekterm zonder resultaat | eigen script (noemt `data-im-x-tabelhulp-aantal`, `data-im-x-tabelhulp-zoek`, `data-im-x-tabelhulp-zoekwis`, `data-term`, `im-x-tabelhulp-bedrag`, `im-x-tabelhulp-leeg`, `im-x-tabelhulp-lijst`, `im-x-tabelhulp-w`) | `immersief/extra/tabelhulp.mjs` | Tijdens het typen wordt de treffer in elke rij gemarkeerd; vindt het filter niets, dan neemt een rustige lege toestand de plaats in van de lijst, met de zoekterm en één actie. Typ bijvoorbeeld Kapper. |

<a id="paginering"></a>

### Paginering (`paginering`)

- **Soort:** bestaand component in `packages/ui`.
- **Catalogus:** [`componenten.html#paginering`](componenten.html#paginering).
- **Bron in `packages/ui`:**
  - [`packages/ui/src/componenten/Paginering.tsx`](../packages/ui/src/componenten/Paginering.tsx): `Paginering`; uitgevoerd via `packages/ui/src/index.ts`.
- **Gebruik in het product:** 3 bestanden importeren het uit `@boekhouder/ui`. Meeste treffers:
  - `apps/web/src/paginas/BankMutatiesPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/BankMutatiesPagina.tsx) (1 treffer)
  - `apps/web/src/paginas/BeleggingenPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/BeleggingenPagina.tsx) (1 treffer)
  - `apps/web/src/paginas/VoorraadPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/VoorraadPagina.tsx) (1 treffer)
- **Modules met eigen script:** `tools/componenten/immersief/deel-b.mjs`, `tools/componenten/immersief/extra/paginering.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Verschuivende pil*; geen accent. De markering glijdt naar de gekozen pagina, net als elke andere actieve plek (familie actieve plek).

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `paginering·1` | Verschuivende pil **(standaard)** | eigen script (noemt `data-im-b-pag`, `im-b-voort`, `im-b-w`) | `immersief/deel-b.mjs` | De markering glijdt naar de gekozen pagina en een dunne balk toont de positie in de lijst. |
| `paginering·2` | Teller die meerolt | eigen script (noemt `data-im-x-paginering-cijfer`, `data-im-x-paginering-live`, `data-im-x-paginering-stap`, `data-p`, `im-x-paginering-kort`, `im-x-paginering-lang`, `im-x-paginering-w`) | `immersief/extra/paginering.mjs` | De standaardbalk, maar het paginanummer rolt omhoog bij Volgende en omlaag bij Vorige, zodat je voelt welke kant je op bladert. De schermlezer hoort gewoon Pagina x van y. |
| `paginering·3` | Compact voor telefoon | eigen script (noemt `data-im-x-paginering-stap`, `data-im-x-paginering-tekst`, `data-l`, `data-p`, `im-x-paginering-w`) | `immersief/extra/paginering.mjs` | Alleen pijlen en een teller, met een dunne balk die vloeiend meeschuift naar je positie in de lijst. Ronde aanraakdoelen van 44 px; voor smalle schermen. |
| `paginering·4` | Ga naar pagina | eigen script (noemt `data-im-x-paginering-ganaar`, `data-im-x-paginering-kort`, `data-im-x-paginering-live`, `data-im-x-paginering-stap`, `data-p`, `im-x-paginering-fout`, `im-x-paginering-kort`, `im-x-paginering-lang`, `im-x-paginering-w`) | `immersief/extra/paginering.mjs` | Voor grote aantallen: typ een paginanummer. Een geldig nummer laat de teller kort oplichten; een ongeldig nummer geeft een rustige schud en een uitleg in tekst. Probeer 60 en daarna 12. |
| `paginering·5` | Meer laden | eigen script (noemt `data-im-x-paginering-aantal`, `data-im-x-paginering-meer`, `data-l`, `im-x-paginering-lijst`, `im-x-paginering-w`) | `immersief/extra/paginering.mjs` | De variant voor meer-laden-lijsten: de knop toont kort dat hij laadt, daarna komen drie nieuwe rijen gestaffeld binnen en de telling loopt mee. Aan het eind staat de knop uit. |
| `paginering·6` | Rijen per pagina met samenvatting | eigen script (noemt `data-im-x-paginering-grootte`, `data-im-x-paginering-live`, `data-p`, `im-x-paginering-sam`, `im-x-paginering-w`) | `immersief/extra/paginering.mjs` | Bij een andere paginagrootte schuift de samenvatting (1–25 van 240) naar de nieuwe waarde, in de richting van groter of kleiner. Kies 10 of 50. |
| `paginering·7` | Paginanummers met weglating | eigen script (noemt `data-im-x-paginering-live`, `data-im-x-paginering-nrs`, `data-p`, `im-x-paginering-nrs`, `im-x-paginering-w`) | `immersief/extra/paginering.mjs` | Eerste, laatste en de buren van de huidige pagina, met een weglatingsteken ertussen. De zachte cirkel groeit bij de gekozen pagina; bij hover verschijnt hij half. Klik op een nummer. |
| `paginering·8` | Ring rond de teller | eigen script (noemt `data-im-x-paginering-live`, `data-im-x-paginering-ringtekst`, `data-im-x-paginering-stap`, `data-l`, `data-p`, `im-x-paginering-w`) | `immersief/extra/paginering.mjs` | Een smalle ring rond de teller tekent hoe ver je in de lijst bent en loopt vloeiend mee bij elke stap. Compact genoeg voor een kaart op het dashboard. |

<a id="sorteerbaar"></a>

### Sorteerbaar (`sorteerbaar`)

- **Soort:** bestaand component in `packages/ui`.
- **Catalogus:** [`componenten.html#sorteerbaar`](componenten.html#sorteerbaar).
- **Bron in `packages/ui`:**
  - [`packages/ui/src/componenten/Tabelhulp.tsx`](../packages/ui/src/componenten/Tabelhulp.tsx): `Sorteerbaar`; uitgevoerd via `packages/ui/src/index.ts`.
- **Gebruik in het product:** 90 bestanden importeren het uit `@boekhouder/ui`. Meeste treffers:
  - `apps/web/src/paginas/VerkoopkanalenPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/VerkoopkanalenPagina.tsx) (8 treffers)
  - `apps/web/src/paginas/AiCentrum.tsx` (boekhouderv3: ../apps/web/src/paginas/AiCentrum.tsx) (4 treffers)
  - `apps/web/src/paginas/OverstappenPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/OverstappenPagina.tsx) (4 treffers)
  - `apps/web/src/paginas/SalarisPaginas.tsx` (boekhouderv3: ../apps/web/src/paginas/SalarisPaginas.tsx) (4 treffers)
  - `apps/web/src/paginas/VasteActivaPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/VasteActivaPagina.tsx) (4 treffers)
- **Modules met eigen script:** `tools/componenten/immersief/deel-b.mjs`, `tools/componenten/immersief/extra/sorteerbaar.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *FLIP-sortering*; geen accent. Rijen die naar hun nieuwe plek glijden laten zien wat verschoof (familie sorteren). Nog gelijk te trekken: Hoogstens 250 ms en alleen bij een sortering die de gebruiker zelf kiest.

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `sorteerbaar·1` | FLIP-sortering **(standaard)** | eigen script (noemt `[role=status]`, `data-im-b-sort`, `im-b-w`) | `immersief/deel-b.mjs` | Rijen glijden naar hun nieuwe plek in plaats van te springen, zodat je ziet wat er verschoof. Klik een kolomkop. |
| `sorteerbaar·2` | Verschoven rijen lichten op | eigen script (noemt `[role=status]`, `data-im-x-sorteerbaar-k`, `data-sk`, `im-x-sorteerbaar-sc`, `im-x-sorteerbaar-w`) | `immersief/extra/sorteerbaar.mjs` | Klik een kolomkop: de rijen glijden naar hun nieuwe plek en elke rij die van plaats veranderde, licht ruim een seconde zacht blauw op. Zo zie je precies wat er verschoof. |
| `sorteerbaar·3` | Kolomband volgt de sortering | eigen script (noemt `[role=status]`, `data-im-x-sorteerbaar-k`, `data-sk`, `im-x-sorteerbaar-sc`, `im-x-sorteerbaar-w`) | `immersief/extra/sorteerbaar.mjs` | De kolom waarop je sorteert krijgt een zachte band over de hele hoogte en een lijn onder de kop; bij een andere kolom schuift de band mee terwijl de rijen verplaatsen. |
| `sorteerbaar·4` | Rangnummers tellen opnieuw | eigen script (noemt `[role=status]`, `data-im-x-sorteerbaar-k`, `data-rang`, `data-sk`, `im-x-sorteerbaar-sc`, `im-x-sorteerbaar-w`) | `immersief/extra/sorteerbaar.mjs` | Elke rij draagt zijn plaats in de volgorde. Na het sorteren glijden de rijen een voor een naar hun plek en springen de rangnummers opnieuw in, van boven naar beneden. |
| `sorteerbaar·5` | Staafjes maken de volgorde zichtbaar | eigen script (noemt `[role=status]`, `data-im-x-sorteerbaar-k`, `data-sk`, `im-x-sorteerbaar-sc`, `im-x-sorteerbaar-w`) | `immersief/extra/sorteerbaar.mjs` | Onder elk bedrag staat een smal staafje naar verhouding. Sorteer op bedrag en de staafjes vormen een trap; sorteer op klant en ze springen weer door elkaar. De bedragen blijven leidend. |
| `sorteerbaar·6` | Zoekfilter klapt rijen weg | eigen script (noemt `[role=status]`, `data-im-x-sorteerbaar-k`, `data-im-x-sorteerbaar-wis`, `data-im-x-sorteerbaar-zoek`, `data-sk`, `im-x-sorteerbaar-leeg`, `im-x-sorteerbaar-w`) | `immersief/extra/sorteerbaar.mjs` | Rijen die niet passen schuiven opzij en verdwijnen, de rest sluit rustig aan. Blijft er niets over, dan komt de lege toestand met Filter wissen. Typ bijvoorbeeld bo of xyz. |
| `sorteerbaar·7` | Segmentknop met kaarten | eigen script (noemt `[aria-pressed=true]`, `[role=status]`, `data-im-x-sorteerbaar-seg`, `data-sk`, `im-x-sorteerbaar-w`) | `immersief/extra/sorteerbaar.mjs` | Op een telefoon wordt de tabel een kaartenlijst. Een segmentknop kiest de sortering; het witte blokje glijdt naar de keuze en de kaarten schuiven naar hun nieuwe plek. |
| `sorteerbaar·8` | Omkeren met draai | eigen script (noemt `[role=status]`, `data-im-x-sorteerbaar-om`, `data-l`, `data-sk`, `im-x-sorteerbaar-w`) | `immersief/extra/sorteerbaar.mjs` | Eén knop draait de volgorde om. Het pijlenpaar draait mee en de rijen kantelen een voor een in hun nieuwe volgorde. Voor lijsten die je meestal op datum leest. |

<a id="datatabel"></a>

### DataTabel (`datatabel`)

- **Soort:** bestaand component in `packages/ui`.
- **Catalogus:** [`componenten.html#datatabel`](componenten.html#datatabel).
- **Bron in `packages/ui`:**
  - [`packages/ui/src/tabel/DataTabel.tsx`](../packages/ui/src/tabel/DataTabel.tsx): `DataTabel`; uitgevoerd via `packages/ui/src/index.ts`.
- **Gebruik in het product:** 1 bestand importeert het uit `@boekhouder/ui`. Meeste treffers:
  - `apps/web/src/paginas/RapportbouwerPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/RapportbouwerPagina.tsx) (1 treffer)
- **Modules met eigen script:** `tools/componenten/immersief/deel-b.mjs`, `tools/componenten/immersief/extra/datatabel.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Selectie met lopende som*; geen accent. Selectie met een lopende som is de kern van bank, betaalrun en journaal: zij vertelt wat geselecteerd is en wat het samen is (familie selecteren). Nog gelijk te trekken: Aanwijzen van een rij erft Tabel 'Rij en kolom lichten op'; de som licht op zoals Bedrag 'Oplichten bij wijziging'.

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `datatabel·1` | Selectie met lopende som **(standaard)** | eigen script (noemt `[role=status]`, `data-im-b-rij`, `data-im-b-som`, `im-b-w`) | `immersief/deel-b.mjs` | Geselecteerde rijen krijgen een zachte blauwe verloopkleur met een smalle accentlijn, en de som rekent direct mee. Vink een paar rijen aan. |
| `datatabel·2` | Uitklaprij | eigen script (noemt `data-im-b-klap`, `im-b-w`) | `immersief/deel-b.mjs` | Details vouwen soepel open via grid-rijen; de journaalregels blijven in de context van de lijst. |
| `datatabel·3` | Laadtoestand met glans | eigen script (noemt `im-b-w`) | `immersief/deel-b.mjs` | Skelet met lopende glans (alleen een verschuiving, geen herschildering) in plaats van een spinner; de lay-out springt niet als de data komt. |
| `datatabel·4` | Instellingen werken direct | eigen script (noemt `data-im-x-datatabel-inst`, `data-im-x-datatabel-optie`, `im-x-datatabel-scroll`, `im-x-datatabel-teller`, `im-x-datatabel-w`, `im-x-datatabel-zebra`) | `immersief/extra/datatabel.mjs` | Het instellingenpaneel vouwt open onder de werkbalk; zebra en kolommen schakelen direct in de tabel, een teruggezette kolom schuift zacht in en de telling tikt mee. |
| `datatabel·5` | Bladeren schuift de rijen | eigen script (noemt `data-im-x-datatabel-blad`, `data-im-x-datatabel-bladw`, `data-l`, `data-n`, `data-v`, `im-x-datatabel-w`) | `immersief/extra/datatabel.mjs` | Bij Volgende schuiven de nieuwe rijen van rechts in, bij Vorige van links; zo blijft de richting voelbaar zonder dat de tabel verspringt. De teller is een live-regio. |
| `datatabel·6` | Filter per kolom | eigen script (noemt `data-im-x-datatabel-filter`, `data-plaats`, `im-x-datatabel-geen`, `im-x-datatabel-teller`, `im-x-datatabel-w`) | `immersief/extra/datatabel.mjs` | Een filter op één kolom: tijdens het typen vallen niet-passende rijen weg, terugkerende rijen faden in en de telling tikt mee. Bij nul rijen staat er een lege regel in de tabel. |
| `datatabel·7` | Groepen met subtotaal | eigen script (noemt `data-im-x-datatabel-groep`, `im-x-datatabel-kind`, `im-x-datatabel-w`) | `immersief/extra/datatabel.mjs` | Rijen per groep met het subtotaal in de groepskop. Een groep klapt in of uit; de regels schuiven een voor een terug. Het subtotaal blijft altijd zichtbaar. |
| `datatabel·8` | Veel kolommen met schaduwrand | eigen script (noemt `im-x-datatabel-scroll`, `im-x-datatabel-w`) | `immersief/extra/datatabel.mjs` | De eerste kolom blijft staan en een zachte schaduw aan de rand toont dat er nog kolommen naast liggen; de schaduw verdwijnt aan het eind. Opnieuw afspelen scrollt één keer heen en terug. |

**Met diepte (2).** Lagen, schaduw en hoogte; dezelfde inhoud en bediening als hierboven.

| Code | Variant | Bron | Wat het doet |
|---|---|---|---|
| `datatabel·D1` | Vaste kop met schaduw bij scrollen | `immersief/diepte/datatabel.mjs` | Hier gaat het om hoogte: de kop zweeft boven de rijen. De tabel ligt als kaart op een laag hoogteniveau en de kop heeft een eigen vlak. Zodra je scrolt, valt er een zachte schaduwband van de kop op de rijen die eronder wegschuiven. Dit is geen scrollhint voor extra kolommen, maar het teken dat de kop boven de rijen vastzit. De band staat vooraf op een pseudo-element, alleen de opacity beweegt. De tekst eronder meldt de toestand, dus de diepte is niet het enige teken. Gebruik dit voor lange tabellen waar de kolomkoppen in beeld moeten blijven. |
| `datatabel·D2` | Gekozen rij opgetild | `immersief/diepte/datatabel.mjs` | Hier komt één rij naar voren; het is geen meervoudige selectie met een lopende som. Kies een rij met de keuzerondjes (pijltjestoetsen werken ook). De gekozen rij komt 2 px omhoog, wordt lichter en krijgt een blauwe balk links en een tweelaagse schaduw; die laag schuift mee naar een andere rij. Alleen transform en opacity bewegen. De regel eronder noemt de keuze en het bedrag, dus de diepte is niet het enige teken. Gebruik dit voor tabellen waar je één rij wilt bekijken voordat je er iets mee doet. |

<a id="takenlijst"></a>

### Takenlijst en Taak (`takenlijst`)

- **Soort:** bestaand component in `packages/ui`.
- **Catalogus:** [`componenten.html#takenlijst`](componenten.html#takenlijst).
- **Bron in `packages/ui`:**
  - [`packages/ui/src/componenten/Takenlijst.tsx`](../packages/ui/src/componenten/Takenlijst.tsx): `Takenlijst`; uitgevoerd via `packages/ui/src/index.ts`.
  - `Taak` is een interne functie in `Takenlijst.tsx` en wordt niet uit `@boekhouder/ui` uitgevoerd; een taak komt binnen als `TaakItem` in de prop `taken`.
- **Gebruik in het product:** 3 bestanden importeren het uit `@boekhouder/ui`. Meeste treffers:
  - `apps/web/src/paginas/AfsluitlijstAi.tsx` (boekhouderv3: ../apps/web/src/paginas/AfsluitlijstAi.tsx) (1 treffer)
  - `apps/web/src/paginas/RechtsvormWizard.tsx` (boekhouderv3: ../apps/web/src/paginas/RechtsvormWizard.tsx) (1 treffer)
  - `apps/web/src/paginas/TijdvakAfsluitlijstKaart.tsx` (boekhouderv3: ../apps/web/src/paginas/TijdvakAfsluitlijstKaart.tsx) (1 treffer)
- **Modules met eigen script:** `tools/componenten/immersief/deel-b.mjs`, `tools/componenten/immersief/extra/takenlijst.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Afvinken met getekend vinkje*; geen accent. Afvinken tekent het vinkje zoals elk selectievakje (familie selecteren). Nog gelijk te trekken: Zelfde vinkje als Selectievakje 'Tekenend vinkje'.

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `takenlijst·1` | Afvinken met getekend vinkje **(standaard)** | eigen script (noemt `[role=checkbox]`, `im-b-taak`, `im-b-w`); haken `data-im-rimpel` | `immersief/deel-b.mjs` | Het vinkje tekent zich, de cirkel vult zich en de tekst wordt doorgestreept. Voor een takenlijst met afrondend gevoel. |
| `takenlijst·2` | Voortgangsring | eigen script (noemt `im-b-w`) | `immersief/deel-b.mjs` | Een ring tekent de voortgang van de takengroep; voor de kop van een checklist. |
| `takenlijst·3` | Prioriteitsrand | eigen script (noemt `[role=checkbox]`, `im-b-taak`, `im-b-w`) | `immersief/deel-b.mjs` | Een rode rand groeit in en het vakje heeft een duidelijke rode ring bij urgente taken; de prioriteit staat ook als tekst, niet alleen in kleur. |
| `takenlijst·4` | Groepen met tellers | eigen script (noemt `[type=checkbox]`, `data-im-x-takenlijst-groep`, `im-x-takenlijst-w`) | `immersief/extra/takenlijst.mjs` | Kopjes Vandaag en Deze week met een eigen telling die bij elk vinkje meetikt; is een groep leeg, dan meldt het kopje dat alles klaar is. |
| `takenlijst·5` | Afgevinkt zakt naar onder | eigen script (noemt `[type=checkbox]`, `data-im-x-takenlijst-zak`, `im-x-takenlijst-w`) | `immersief/extra/takenlijst.mjs` | Een afgevinkte taak glijdt rustig naar onderen, zodat de open taken bovenaan blijven; haal je het vinkje weg, dan komt hij terug naar boven. |
| `takenlijst·6` | Uitleg klapt uit | eigen script (noemt `[type=checkbox]`, `data-im-x-takenlijst-meer`, `im-x-takenlijst-w`) | `immersief/extra/takenlijst.mjs` | Het veld extra van een taak klapt vloeiend open onder de beschrijving, zonder dat de lijst verspringt. Klik op Meer uitleg. |
| `takenlijst·7` | Voortgang in de voet | eigen script (noemt `[role=progressbar]`, `[type=checkbox]`, `data-tel`, `im-x-takenlijst-voet`, `im-x-takenlijst-w`) | `immersief/extra/takenlijst.mjs` | De voet van de lijst toont de voortgang; de balk groeit vloeiend bij elk vinkje en kleurt groen als alles klaar is, met een korte bevestiging in tekst. |
| `takenlijst·8` | Volgorde aanpassen | eigen script (noemt `[role=status]`, `data-im-x-takenlijst-verplaats`, `im-x-takenlijst-nr`, `im-x-takenlijst-w`) | `immersief/extra/takenlijst.mjs` | Een prioriteitsvolgorde die je met de pijlknoppen aanpast: de taken wisselen vloeiend van plaats, de nummers lopen mee en de schermlezer hoort de nieuwe plaats. Ook met het toetsenbord. |

**Met diepte (2).** Lagen, schaduw en hoogte; dezelfde inhoud en bediening als hierboven.

| Code | Variant | Bron | Wat het doet |
|---|---|---|---|
| `takenlijst·D1` | Taakkaarten op hoogteniveaus | `immersief/diepte/takenlijst.mjs` | Elke open taak ligt als kaart boven in een verdiepte goot met een fijne binnenschaduw bovenaan. Bij aanwijzen of focus komt de kaart 2 px omhoog met een bredere schaduw; een afgevinkte taak zakt in de goot, wordt doorgestreept en krijgt het label Klaar. Haal je het vinkje weg, dan komt de kaart weer omhoog en toont het label de oorspronkelijke status. De hogere schaduw staat vooraf op een pseudo-element, alleen transform en opacity bewegen. Label en doorhaling noemen de status, dus de diepte is nooit het enige teken. Gebruik dit voor een takenlijst waar je werk wilt zien wegzakken naarmate het klaar is. |
| `takenlijst·D2` | Detailpaneel over de lijst | `immersief/diepte/takenlijst.mjs` | De lijst ligt als vel op het tweede hoogteniveau. Kies Details bij een taak: een getinte sluier valt over de lijst en een paneel met een brede, zachte schaduw schuift er overheen. Het paneel is modaal: de lijst is niet bedienbaar, de focus blijft in het paneel en Escape, de sluier of Sluiten sluit het en geeft de focus terug aan de knop. Alleen transform en opacity bewegen. Gebruik dit voor een lijst met meer uitleg per taak, zonder naar een ander scherm te gaan. |

<a id="revisiehistorie"></a>

### Revisiehistorie (`revisiehistorie`)

- **Soort:** bestaand component in `packages/ui`.
- **Catalogus:** [`componenten.html#revisiehistorie`](componenten.html#revisiehistorie).
- **Bron in `packages/ui`:**
  - [`packages/ui/src/componenten/Revisiehistorie.tsx`](../packages/ui/src/componenten/Revisiehistorie.tsx): `Revisiehistorie`; uitgevoerd via `packages/ui/src/index.ts`.
- **Gebruik in het product:** 1 bestand importeert het uit `@boekhouder/ui`. Meeste treffers:
  - `apps/web/src/paginas/GeschiedenisPaneel.tsx` (boekhouderv3: ../apps/web/src/paginas/GeschiedenisPaneel.tsx) (1 treffer)
- **Modules met eigen script:** `tools/componenten/immersief/deel-b.mjs`, `tools/componenten/immersief/extra/revisiehistorie.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Tijdlijn met uitklapbare versies*; geen accent. Een tijdlijn die per versie openklapt houdt het auditspoor rustig en volledig (familie uitklappen). Nog gelijk te trekken: Uitklappen zoals Uitklapper 'Zachte hoogte'.

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `revisiehistorie·1` | Tijdlijn die zich tekent | eigen script (noemt `im-b-w`) | `immersief/deel-b.mjs` | De lijn groeit en de gebeurtenissen verschijnen één voor één. Voor het auditspoor van een document. |
| `revisiehistorie·2` | Onthullend verschil | eigen script (noemt `data-im-b-diffrij`, `data-im-b-diffw`, `data-im-b-veegknop`, `im-b-diff`, `im-b-veeg`, `im-b-w`) | `immersief/deel-b.mjs` | De oude waarde wordt doorgestreept en de nieuwe veegt eronder in. Klik op de versieregel (in- en uitklappen) of op Opnieuw vergelijken om het te zien. |
| `revisiehistorie·3` | Versieschuif | eigen script (noemt `[type=range]`, `data-im-b-versies`, `data-v`, `im-b-versie`, `im-b-w`) | `immersief/deel-b.mjs` | Sleep de schuif of gebruik de pijltjestoetsen: de kaart wisselt echt van versie en schuift in de richting waarin je bladert; het veld dat in die versie veranderde, licht op. |
| `revisiehistorie·4` | Naast elkaar vergelijken | eigen script (noemt `data-im-x-revisiehistorie-weergave`, `im-x-revisiehistorie-vgl`, `im-x-revisiehistorie-w`) | `immersief/extra/revisiehistorie.mjs` | De vergelijk-modus: wissel tussen oud → nieuw onder elkaar en naast elkaar; de twee vakken glijden naar hun nieuwe plek. Oud en nieuw staan er ook als woord bij, niet alleen in kleur. |
| `revisiehistorie·5` | Herstellen voegt een versie toe | eigen script (noemt `[role=status]`, `data-im-x-revisiehistorie-annuleer`, `data-im-x-revisiehistorie-herstel`, `data-im-x-revisiehistorie-ok`, `im-x-revisiehistorie-form`, `im-x-revisiehistorie-w`) | `immersief/extra/revisiehistorie.mjs` | Het herstelformulier vouwt open onder de versie; na Herstellen schuift bovenaan een nieuwe versie in met een groene rand. Er wordt niets verwijderd, ook dat staat erbij. |
| `revisiehistorie·6` | Filter op gebruiker | eigen script (noemt `[role=status]`, `data-im-x-revisiehistorie-wie`, `im-x-revisiehistorie-w`) | `immersief/extra/revisiehistorie.mjs` | Filterchips op gebruiker: de versies van de gekozen persoon schuiven gestaffeld in, de andere verdwijnen. Klik op Anna of Pieter. |
| `revisiehistorie·7` | Laden naar inhoud | eigen script (noemt `[role=status]`, `data-im-x-revisiehistorie-laad`, `im-x-revisiehistorie-laad`, `im-x-revisiehistorie-w`) | `immersief/extra/revisiehistorie.mjs` | De laadtoestand en de inhoud liggen op dezelfde plek: het skelet vervaagt en de versies schuiven erin, zonder dat de hoogte verspringt. Klik op Opnieuw laden (onOpnieuw). |
| `revisiehistorie·8` | Tijdlijn met uitklapbare versies **(standaard)** | eigen script (noemt `data-im-x-revisiehistorie-det`, `im-x-revisiehistorie-w`) | `immersief/extra/revisiehistorie.mjs` | Versies als tijdlijn; een klik vouwt de gewijzigde velden open, de stip kleurt mee en de regels komen na elkaar binnen. Klik op een versie. |

<a id="wizard"></a>

### Wizard, WizardVenster en FormulierVoet (`wizard`)

- **Soort:** bestaand component in `packages/ui`.
- **Catalogus:** [`componenten.html#wizard`](componenten.html#wizard).
- **Bron in `packages/ui`:**
  - [`packages/ui/src/componenten/Wizard.tsx`](../packages/ui/src/componenten/Wizard.tsx): `Wizard`, `FormulierVoet`; uitgevoerd via `packages/ui/src/index.ts`.
- **Gebruik in het product:** 1 bestand importeert het uit `@boekhouder/ui`. Meeste treffers:
  - `apps/web/src/paginas/VasteActivaWizard.tsx` (boekhouderv3: ../apps/web/src/paginas/VasteActivaWizard.tsx) (2 treffers)
- **Modules met eigen script:** `tools/componenten/immersief/deel-b.mjs`, `tools/componenten/immersief/extra/wizard.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Panelen schuiven met de richting*; accent *Voltooien met bevestiging*. Panelen die met de richting meeschuiven, laten zien of de gebruiker vooruit of terug gaat (familie actieve plek).

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `wizard·1` | Wizard met reizend licht | eigen script (noemt `data-im-b-stap`, `data-im-b-wizard`, `im-b-klaar`, `im-b-paneel`, `im-b-ptekst`, `im-b-stap`, `im-b-straal`, `im-b-straalt`, `im-b-w`); haken `data-im-rimpel` | `immersief/deel-b.mjs` | Een lichtstreep loopt twee keer over het afgelegde deel en het paneel schuift in bij elke stap; de hoogte blijft gelijk. Probeer Volgende. |
| `wizard·2` | Verticale wizard | eigen script (noemt `data-im-b-stap`, `data-im-b-wizard`, `im-b-klaar`, `im-b-vert`, `im-b-w`) | `immersief/deel-b.mjs` | Verticaal met omschrijving per stap; de huidige stap krijgt een zachte halo. Voor smalle schermen. |
| `wizard·3` | Validatie houdt Volgende tegen | eigen script (noemt `data-im-x-wizard`, `data-im-x-wizard-stap`, `data-paneel`, `data-verplicht`, `im-x-wizard-fout`) | `immersief/extra/wizard.mjs` | Stapvalidatie: met een leeg verplicht veld blijft de wizard staan, het veld schudt rustig en de reden staat eronder. Is het goed, dan springt het vinkje in de stapkaart en schuift de volgende stap in. |
| `wizard·4` | Concept bewaren in de voet | eigen script (noemt `[role=status]`, `data-im-x-wizard`, `data-im-x-wizard-concept`, `data-im-x-wizard-stap`, `data-paneel`, `im-x-wizard-nu`) | `immersief/extra/wizard.mjs` | De actie conceptBewaren in de voet: de knop toont kort dat hij bewaart en daarna het tijdstip, en valt na een paar seconden terug. Geen aparte melding nodig. |
| `wizard·5` | Voortgang met waardetekst | eigen script (noemt `[role=progressbar]`, `data-im-x-wizard`, `data-im-x-wizard-stap`, `data-paneel`, `data-teller`) | `immersief/extra/wizard.mjs` | De optionele voortgangsbalk groeit vloeiend mee met elke stap; de waardetekst (stap 2 van 3) staat eronder en in aria-valuetext. |
| `wizard·6` | Chips die meescrollen | eigen script (noemt `data-im-x-wizard`, `data-im-x-wizard-stap`, `data-paneel`) | `immersief/extra/wizard.mjs` | Op een smal scherm staan de stappen als chips op één regel; bij elke stap schuift de rij vloeiend zodat de actieve chip in het midden staat. |
| `wizard·7` | Panelen schuiven met de richting **(standaard)** | eigen script (noemt `data-im-x-wizard`, `data-im-x-wizard-stap`, `data-im-x-wizard-ver`, `data-paneel`) | `immersief/extra/wizard.mjs` | Volgende laat het nieuwe paneel van rechts inschuiven, Vorige van links; de kaarten lopen mee. Zo voelt de wizard als één doorlopende baan. |
| `wizard·8` | Voltooien met bevestiging **(accent)** | eigen script (noemt `[role=status]`, `data-im-x-wizard`, `data-im-x-wizard-opnieuw`, `data-im-x-wizard-stap`, `data-im-x-wizard-voltooi`, `data-paneel`, `im-x-wizard-klaar`) | `immersief/extra/wizard.mjs` | De laatste stap heet Opslaan (onVoltooien). Na de klik tekent een rustig vinkje zich in een cirkel, alle stappen staan op klaar en de voet maakt plaats voor de bevestiging. |

**Met diepte (2).** Lagen, schaduw en hoogte; dezelfde inhoud en bediening als hierboven.

| Code | Variant | Bron | Wat het doet |
|---|---|---|---|
| `wizard·D1` | Stapelkaarten | `immersief/diepte/wizard.mjs` | Elke stap is een kaart op een stapel. De huidige ligt bovenop met de schaduw van een zwevend paneel; afgeronde stappen steken als smalle randen boven uit en komende stappen als randen eronder, zodat je ziet waar je bent. Bij Volgende zakt de kaart terug en komt de volgende naar voren. De stap staat ook in tekst (Stap 2 van 4) en wordt voorgelezen; Vorige brengt de kaart terug. Gebruik dit bij een korte wizard van drie tot vijf stappen. |
| `wizard·D2` | Verzonken stapbaan | `immersief/diepte/wizard.mjs` | De stappen liggen in een verzonken goot; de actieve stap is een opgetild vlak dat naar de volgende schuift. Het werkvlak ligt als vel op de ondergrond en kantelt een paar graden naar voren bij een nieuwe stap. De actiebalk zweeft eronder en tilt op bij aanwijzen. Afgeronde stappen zijn knoppen en dragen ook de tekst klaar, zodat de stand niet alleen uit diepte blijkt. Gebruik dit als de gebruiker vaak terug moet naar een eerdere stap. |

<a id="stapper"></a>

### Stapper (`stapper`)

- **Soort:** bestaand component in `packages/ui`.
- **Catalogus:** [`componenten.html#stapper`](componenten.html#stapper).
- **Bron in `packages/ui`:**
  - [`packages/ui/src/componenten/Stapper.tsx`](../packages/ui/src/componenten/Stapper.tsx): `Stapper`; uitgevoerd via `packages/ui/src/index.ts`.
- **Gebruik in het product:** 19 bestanden importeren het uit `@boekhouder/ui`. Meeste treffers:
  - `apps/web/src/paginas/AdministratieFormulier.tsx` (boekhouderv3: ../apps/web/src/paginas/AdministratieFormulier.tsx) (1 treffer)
  - `apps/web/src/paginas/AiCloudWizard.tsx` (boekhouderv3: ../apps/web/src/paginas/AiCloudWizard.tsx) (1 treffer)
  - `apps/web/src/paginas/AiLokaalWizard.tsx` (boekhouderv3: ../apps/web/src/paginas/AiLokaalWizard.tsx) (1 treffer)
  - `apps/web/src/paginas/BtwWizardStap.tsx` (boekhouderv3: ../apps/web/src/paginas/BtwWizardStap.tsx) (1 treffer)
  - `apps/web/src/paginas/CrmPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/CrmPagina.tsx) (1 treffer)
- **Modules met eigen script:** `tools/componenten/immersief/deel-b.mjs`, `tools/componenten/immersief/extra/stapper.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Vloeiende verbindingslijn*; geen accent. De verbindingslijn vult zich met de voortgang, zonder decor (familie actieve plek).

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `stapper·1` | Vloeiende verbindingslijn **(standaard)** | eigen script (noemt `data-im-b-stap`, `data-im-b-wizard`, `im-b-klaar`, `im-b-stap`, `im-b-w`) | `immersief/deel-b.mjs` | De lijn tussen de stappen vult zich vloeiend en de actieve bol groeit licht. |
| `stapper·2` | Kantelende stapkaart | eigen script (noemt `im-b-klaar`, `im-b-stap`, `im-b-straal`, `im-b-straalt`, `im-b-w`); haken `data-im-spot`, `data-im-tilt` | `immersief/deel-b.mjs` | Een afgeronde stapper op een kaart met tilt en licht; voor een felicitatiemoment aan het eind. |
| `stapper·3` | Kaarten met tekenend vinkje | eigen script (noemt `data-im-x-stapper`, `data-im-x-stapper-stap`, `im-x-stapper-naam`, `im-x-stapper-stapsr`) | `immersief/extra/stapper.mjs` | Een afgeronde stap krijgt een vinkje dat zich tekent, in de stapkaart én als tekst voor de schermlezer. Bezochte stappen zijn knoppen (onKies); nog niet bezochte stappen staan uit. |
| `stapper·4` | Chips met glijdende markering | eigen script (noemt `data-im-x-stapper`, `data-im-x-stapper-stap`, `data-vrij`, `im-x-stapper-chipw`, `im-x-stapper-naam`, `im-x-stapper-pil`, `im-x-stapper-stapsr`) | `immersief/extra/stapper.mjs` | Chips op één regel; een zacht blauwe markering glijdt naar de gekozen stap en past zijn breedte aan, en de rij scrollt mee op een smal scherm. Alle stappen zijn vrij kiesbaar. |
| `stapper·5` | Compacte teller op smal scherm | eigen script (noemt `data-im-x-stapper`, `data-im-x-stapper-stap`, `data-kort`, `data-kortnaam`, `im-x-stapper-naam`, `im-x-stapper-stapsr`) | `immersief/extra/stapper.mjs` | Op een smal scherm (compacteTeller) wordt de stapper een teller 2/4 met de naam van de stap en een ring die meeloopt; op een breed scherm staat de gewone rij. De schermlezer leest op een smal scherm de teller met de naam van de stap, op een breed scherm de volledige lijst. |
| `stapper·6` | Foutmarkering per stap | eigen script (noemt `data-im-x-stapper`, `data-im-x-stapper-controleer`, `data-vrij`, `im-x-stapper-foutsr`, `im-x-stapper-melding`, `im-x-stapper-naam`, `im-x-stapper-stapsr`) | `immersief/extra/stapper.mjs` | Een stap met een fout (prop fouten) krijgt een rood kader, een uitroepteken en de tekst (1 fout); één zachte golf trekt de aandacht. De reden staat eronder. Klik op Controleren. |
| `stapper·7` | Verticaal met groeiende lijn | eigen script (noemt `data-im-x-stapper`, `data-im-x-stapper-stap`, `im-x-stapper-naam`, `im-x-stapper-stapsr`) | `immersief/extra/stapper.mjs` | Verticaal, met een omschrijving per stap; de lijn tussen de bollen groeit vloeiend mee naar de huidige stap, die een zachte halo krijgt. |
| `stapper·8` | Voorbeeld bij aanwijzen | eigen script (noemt `data-im-x-stapper`, `data-im-x-stapper-voorbeeld`, `data-vrij`, `im-x-stapper-naam`, `im-x-stapper-stapsr`, `im-x-stapper-voorb`) | `immersief/extra/stapper.mjs` | Vrij kiesbare stappen tonen bij hover of toetsenbordfocus in een vast vak eronder wat er in die stap gebeurt; de tekst vloeit in zonder dat er iets verspringt. Klikken kiest de stap. |

<a id="voortgangsbalk"></a>

### Voortgangsbalk (`voortgangsbalk`)

- **Soort:** bestaand component in `packages/ui`.
- **Catalogus:** [`componenten.html#voortgangsbalk`](componenten.html#voortgangsbalk).
- **Bron in `packages/ui`:**
  - [`packages/ui/src/componenten/Voortgangsbalk.tsx`](../packages/ui/src/componenten/Voortgangsbalk.tsx): `Voortgangsbalk`, `Downloadvoortgang`; uitgevoerd via `packages/ui/src/index.ts`.
- **Gebruik in het product:** 26 bestanden importeren het uit `@boekhouder/ui`. Meeste treffers:
  - `apps/web/src/paginas/dossier/DossierSamensteller.tsx` (boekhouderv3: ../apps/web/src/paginas/dossier/DossierSamensteller.tsx) (3 treffers)
  - `apps/web/src/paginas/ApparatenKaart.tsx` (boekhouderv3: ../apps/web/src/paginas/ApparatenKaart.tsx) (2 treffers)
  - `apps/web/src/paginas/PraktijkKlantenPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/PraktijkKlantenPagina.tsx) (2 treffers)
  - `apps/web/src/gemeenschap/experthulp/TranscriptiePaneel.tsx` (boekhouderv3: ../apps/web/src/gemeenschap/experthulp/TranscriptiePaneel.tsx) (1 treffer)
  - `apps/web/src/gemeenschap/organisatie/AanbodStap.tsx` (boekhouderv3: ../apps/web/src/gemeenschap/organisatie/AanbodStap.tsx) (1 treffer)
- **Modules met eigen script:** `tools/componenten/immersief/deel-b.mjs`, `tools/componenten/immersief/extra/voortgangsbalk.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Aandacht bij bijna vol*; geen accent. Een vloeiende vulling zonder glans, met een aandachtstoon boven 90%, vertelt alleen wat nodig is (familie vulling). Nog gelijk te trekken: Een duur die onbekend is, gebruikt 'Onbepaald' (familie bezig).

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `voortgangsbalk·1` | Vullen met glans | eigen script (noemt `im-b-w`) | `immersief/deel-b.mjs` | De balk vult zich met een veer en daarna loopt er een zachte glans overheen, alleen in beeld. |
| `voortgangsbalk·2` | Vloeibaar | alleen CSS | `immersief/deel-b.mjs` | Een golf draait twee keer bij binnenkomst en komt dan tot rust op het niveau; geschikt als enkel blikvanger op het dashboard, niet in lijsten. |
| `voortgangsbalk·3` | Segmenten | eigen script (noemt `im-b-w`) | `immersief/deel-b.mjs` | Aftelbare stappen springen een voor een aan; voor een telbare reeks zoals controlepunten. |
| `voortgangsbalk·4` | Onbepaald | eigen script (noemt `im-b-w`) | `immersief/deel-b.mjs` | Een lopend segment zonder waarde, voor een duur die je niet kent. |
| `voortgangsbalk·5` | Met schatting en annuleren | eigen script (noemt `[role=progressbar]`, `data-im-x-voortgangsbalk-start`, `data-im-x-voortgangsbalk-stop`, `data-p`, `data-pct`, `data-schatting`, `im-x-voortgangsbalk-w`) | `immersief/extra/voortgangsbalk.mjs` | De schatting (nog ongeveer 6 seconden) loopt mee onder de balk, en een Annuleren-knop staat erbij zolang het loopt. Annuleren zegt in tekst waar het stopte en dat er niets is geboekt. Klik op Importeren. |
| `voortgangsbalk·6` | Stappen met markers | eigen script (noemt `[role=progressbar]`, `data-im-x-voortgangsbalk-delta`, `data-p`, `data-pct`, `im-x-voortgangsbalk-mk`, `im-x-voortgangsbalk-w`) | `immersief/extra/voortgangsbalk.mjs` | De stappen-variant: markers onder de balk lichten op zodra de vulling ze passeert. Elke marker heeft een naam, zodat de fase ook zonder kleur leesbaar is. |
| `voortgangsbalk·7` | Aandacht bij bijna vol **(standaard)** | eigen script (noemt `[role=progressbar]`, `data-gb`, `data-im-x-voortgangsbalk-delta`, `data-im-x-voortgangsbalk-opslag`, `data-p`, `im-x-voortgangsbalk-w`) | `immersief/extra/voortgangsbalk.mjs` | Boven 90% gaat de balk vloeiend over naar de aandachtstoon en verschijnt er een waarschuwing in tekst; daaronder kleurt hij terug. Voeg een paar scans toe. |
| `voortgangsbalk·8` | Groot met streepjes | eigen script (noemt `[role=progressbar]`, `data-im-x-voortgangsbalk-pauze`, `data-schatting`, `im-x-voortgangsbalk-w`) | `immersief/extra/voortgangsbalk.mjs` | De grote balk (24 px) met de prop streepjes: schuine strepen lopen rustig over de vulling zolang er gewerkt wordt, en staan stil bij pauze of bij de voorkeur voor minder beweging. |

<a id="kerncijfer"></a>

### Kerncijfer (`kerncijfer`)

- **Soort:** bestaand component in `packages/ui`.
- **Catalogus:** [`componenten.html#kerncijfer`](componenten.html#kerncijfer).
- **Bron in `packages/ui`:**
  - [`packages/ui/src/componenten/Kerncijfer.tsx`](../packages/ui/src/componenten/Kerncijfer.tsx): `Kerncijfer`, `Kerncijfers`; uitgevoerd via `packages/ui/src/index.ts`.
- **Gebruik in het product:** 4 bestanden importeren het uit `@boekhouder/ui`. Meeste treffers:
  - `apps/web/src/paginas/LiquiditeitVooruitblikPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/LiquiditeitVooruitblikPagina.tsx) (4 treffers)
  - `apps/web/src/paginas/MaandrapportPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/MaandrapportPagina.tsx) (3 treffers)
  - `apps/web/src/widgets/catalogus.tsx` (boekhouderv3: ../apps/web/src/widgets/catalogus.tsx) (2 treffers)
  - `apps/web/src/paginas/DashboardHero.tsx` (boekhouderv3: ../apps/web/src/paginas/DashboardHero.tsx) (1 treffer)
- **Modules met eigen script:** `tools/componenten/immersief/extra/kerncijfer.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Tegels die optillen*; accent *Uitgelichte tegel*. Elk kerncijfer is klikbaar (UI-spec §5.1) en tilt daarom bij aanwijzen een stap op (familie optillen). Nog gelijk te trekken: Het bedrag telt bij het eerste tonen op zoals Bedrag 'Optellen' (bestaand TelBedrag).

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `kerncijfer·1` | Peilstreep | eigen script (noemt `im-x-kerncijfer-vak`); haken `data-im-tel` | `immersief/extra/kerncijfer.mjs` | Het bedrag telt op en een dunne streep vult zich tot het besteedde deel; het streepje markeert de waarschuwingsgrens. Het percentage staat ook als tekst en als meter voor schermlezers. |
| `kerncijfer·2` | Lijn die zich tekent | eigen script (noemt `im-x-kerncijfer-lijn`, `im-x-kerncijfer-lijnknop`, `im-x-kerncijfer-lijnwaarde`, `im-x-kerncijfer-maand`, `im-x-kerncijfer-stip`, `im-x-kerncijfer-vak`) | `immersief/extra/kerncijfer.mjs` | Een kleine lijn tekent zich van links naar rechts (een witte afdekking schuift weg, alleen transform). Tikken of de pijltoetsen kiezen een maand: de stip glijdt naar het punt en het cijfer erboven wisselt. |
| `kerncijfer·3` | Vergelijking wisselt | eigen script (noemt `[aria-pressed=true]`, `im-x-kerncijfer-delta`, `im-x-kerncijfer-deltatekst`, `im-x-kerncijfer-knoppen`, `im-x-kerncijfer-vak`, `nw-kerncijfer-gunstig`) | `immersief/extra/kerncijfer.mjs` | Een kleine keuze bepaalt waarmee wordt vergeleken. De pijl draait rustig om, de kleur volgt of het gunstig is en de tekst glijdt in; de richting staat altijd ook in woorden. |
| `kerncijfer·4` | Telefoon: van skelet naar scherp | eigen script (noemt `im-x-kerncijfer-herbereken`, `im-x-kerncijfer-reken`, `im-x-kerncijfer-rekenstatus`, `im-x-kerncijfer-vak`) | `immersief/extra/kerncijfer.mjs` | Bij berekenen verschijnt per tegel een skelet met een zachte glans; daarna worden de cijfers één voor één scherp (vervaging en doorzichtigheid). De status zegt wanneer de rekenkern klaar is. |
| `kerncijfer·5` | Telefoon: veegbare strook | eigen script (noemt `data-im-x-kerncijfer-stap`, `im-x-kerncijfer-positie`, `im-x-kerncijfer-strook`, `im-x-kerncijfer-strookvak`, `im-x-kerncijfer-vak`, `nw-kerncijfer-gunstig`, `nw-kerncijfer-ongunstig`) | `immersief/extra/kerncijfer.mjs` | Op een smal scherm één tegel tegelijk met een vleug van de volgende. De tegel in het midden is op volle grootte, de buren wijken iets terug (scrollgestuurde animatie, alleen transform; de tekst blijft volledig leesbaar). Knoppen en pijltoetsen werken ook. |
| `kerncijfer·6` | Rollende cijfers | eigen script (noemt `[aria-pressed=true]`, `im-x-kerncijfer-knoppen`, `im-x-kerncijfer-rol`, `im-x-kerncijfer-teller`, `im-x-kerncijfer-tellerlabel`, `im-x-kerncijfer-tellertekst`, `im-x-kerncijfer-vak`) | `immersief/extra/kerncijfer.mjs` | Elk cijfer rolt als een teller naar zijn nieuwe stand, kolom voor kolom iets later. Schermlezers krijgen het hele bedrag in één keer; de rollende cijfers zijn decoratie. |
| `kerncijfer·7` | Doelring | eigen script (noemt `[aria-pressed=true]`, `im-x-kerncijfer-knoppen`, `im-x-kerncijfer-ring`, `im-x-kerncijfer-ringuitleg`, `im-x-kerncijfer-ringwaarde`, `im-x-kerncijfer-vak`) | `immersief/extra/kerncijfer.mjs` | Een ring vult zich tot het gereserveerde deel (een geregistreerde CSS-waarde, geen herberekening van de lay-out). Wisselen van kwartaal laat de ring vloeiend meebewegen; het percentage staat in de ring en in de meter. |
| `kerncijfer·8` | Herkomst omdraaien | eigen script (noemt `im-x-kerncijfer-achter`, `im-x-kerncijfer-draai`, `im-x-kerncijfer-kaart`, `im-x-kerncijfer-vak`, `im-x-kerncijfer-voor`, `nw-kerncijfer-ongunstig`) | `immersief/extra/kerncijfer.mjs` | De tegel draait om en toont waar het cijfer vandaan komt: welke boekingen, welke periode en wanneer de rekenkern het berekende. De focus gaat mee naar de knop op de andere kant en Escape draait terug; bij minder beweging wisselt de inhoud zonder draai. |

**Met diepte (2).** Lagen, schaduw en hoogte; dezelfde inhoud en bediening als hierboven.

| Code | Variant | Bron | Wat het doet |
|---|---|---|---|
| `kerncijfer·D1` | Tegels die optillen **(standaard)** | `immersief/diepte/kerncijfer.mjs` | Elke tegel ligt in rust op niveau 1 met een korte contactschaduw en een zachte omgevingsschaduw. Bij aanwijzen of focus komt hij 3 px omhoog en verschijnt de brede schaduw van niveau 2; bij indrukken zakt hij terug. De hogere schaduw staat vooraf op een pseudo-element, alleen transform en opacity bewegen. Aanwijzen blijkt ook uit de verschuivende pijl en de gekleurde rand, de gekozen tegel uit de rand, een ander vlak en de statusregel, dus diepte is nooit het enige teken. De niveaus: rust 1, aanwijzen 2. Gebruik dit voor kerncijfers die een lijst openen. |
| `kerncijfer·D2` | Uitgelichte tegel **(accent)** | `immersief/diepte/kerncijfer.mjs` | De tegels liggen in een verdiepte goot met een fijne binnenschaduw bovenaan. De goot is het donkerste vlak, de tegels liggen iets hoger en de uitgelichte tegel komt eruit omhoog op niveau 3: iets groter, het lichtste vlak, met de brede schaduw en het label Uitgelicht. In licht en donker geldt dus goot onder tegel onder uitgelicht. Bedien met de pijltjestoetsen. Een andere tegel kiezen verplaatst het hoogteverschil rustig; alleen transform en opacity bewegen en de statusregel noemt de keuze. Gebruik dit voor het ene hoofdcijfer van een rij dat de gebruiker zelf mag kiezen. |

<a id="vingerafdruk"></a>

### Vingerafdruk (`vingerafdruk`)

- **Soort:** bestaand component in `packages/ui`.
- **Catalogus:** [`componenten.html#vingerafdruk`](componenten.html#vingerafdruk).
- **Bron in `packages/ui`:**
  - [`packages/ui/src/componenten/Vingerafdruk.tsx`](../packages/ui/src/componenten/Vingerafdruk.tsx): `VingerafdrukBlok`, `vingerafdrukGroepen`, `vingerafdrukRegels`, `vingerafdrukEenRegel`, `base64urlNaarHex`; uitgevoerd via `packages/ui/src/index.ts`.
- **Gebruik in het product:** 4 bestanden importeren het uit `@boekhouder/ui`. Meeste treffers:
  - `apps/web/src/data/apparaten-poort.ts` (boekhouderv3: ../apps/web/src/data/apparaten-poort.ts) (6 treffers)
  - `apps/web/src/paginas/ApparatenKaart.tsx` (boekhouderv3: ../apps/web/src/paginas/ApparatenKaart.tsx) (5 treffers)
  - `apps/web/src/paginas/medewerkerportaal/Beveiliging.tsx` (boekhouderv3: ../apps/web/src/paginas/medewerkerportaal/Beveiliging.tsx) (4 treffers)
  - `apps/web/src/paginas/medewerkerportaal/WerkgeverBeveiliging.tsx` (boekhouderv3: ../apps/web/src/paginas/medewerkerportaal/WerkgeverBeveiliging.tsx) (3 treffers)
- **Modules met eigen script:** geen.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Rustig met focusrand*; accent *Groep onder de aanwijzer*. Vergelijken vraagt dat niets verschuift; daarom geen beweging als standaard. Het accent helpt het oog de plek vast te houden bij een lange code (familie aanwijzen).

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `vingerafdruk·1` | Rustig met focusrand **(standaard)** | alleen CSS | `immersief/extra/vingerafdruk.mjs` | Het blok zelf zonder beweging; met het toetsenbord krijgt het een focusrand. De standaard: vergelijken vraagt dat niets verschuift. |
| `vingerafdruk·2` | Regelnummers | alleen CSS | `immersief/extra/vingerafdruk.mjs` | Een klein nummer voor elke regel, zodat twee mensen aan de telefoon of aan één bureau kunnen zeggen welke regel zij lezen. |
| `vingerafdruk·3` | Groep onder de aanwijzer **(accent)** | alleen CSS | `immersief/extra/vingerafdruk.mjs` | De groep onder de muis krijgt een lichte tint; zo houdt het oog de plek vast. Geen effect op aanraakschermen. |
| `vingerafdruk·4` | Afwisselende groepen | alleen CSS | `immersief/extra/vingerafdruk.mjs` | Elke tweede groep op een lichte ondergrond; groepen blijven ook bij kleine tekst gescheiden. |
| `vingerafdruk·5` | Met kopieerknop | alleen CSS | `immersief/extra/vingerafdruk.mjs` | Een kopieerknop in de kop, voor een beheerder die de code in een eigen register bewaart. Vergelijken gebeurt nog steeds op de twee schermen. |
| `vingerafdruk·6` | Twee codes naast elkaar | alleen CSS | `immersief/extra/vingerafdruk.mjs` | Op een breed scherm de twee codes van VINGERAFDRUK-1b naast elkaar; onder 320 px onder elkaar. |
| `vingerafdruk·7` | Bevestigd | alleen CSS | `immersief/extra/vingerafdruk.mjs` | Na bevestigen een groene rand en een regel met datum; de tekst draagt de betekenis, de kleur is extra. |
| `vingerafdruk·8` | Rustig verschijnen | alleen CSS | `immersief/extra/vingerafdruk.mjs` | De regels verschijnen kort na elkaar door alleen de dekking te veranderen; de tekens bewegen niet. Uit bij minder beweging. |

<a id="herstelsleutel"></a>

### Herstelsleutel (`herstelsleutel`)

- **Soort:** bestaand component in `packages/ui`.
- **Catalogus:** [`componenten.html#herstelsleutel`](componenten.html#herstelsleutel).
- **Bron in `packages/ui`:**
  - [`packages/ui/src/componenten/Herstelsleutel.tsx`](../packages/ui/src/componenten/Herstelsleutel.tsx): `HerstelsleutelBlok`, `herstelsleutelGroepen`; uitgevoerd via `packages/ui/src/index.ts`.
- **Gebruik in het product:** 1 bestand importeert het uit `@boekhouder/ui`. Meeste treffers:
  - `apps/web/src/paginas/ApparatenKaart.tsx` (boekhouderv3: ../apps/web/src/paginas/ApparatenKaart.tsx) (1 treffer)
- **Modules met eigen script:** geen.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Rustig met focusrand*; accent *Groep onder de aanwijzer*. Overtypen vanaf papier vraagt dat niets verschuift; daarom geen beweging als standaard. Het accent helpt het oog de plek vast te houden bij het overschrijven (familie aanwijzen).

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `herstelsleutel·1` | Rustig met focusrand **(standaard)** | alleen CSS | `immersief/extra/herstelsleutel.mjs` | Het blok zelf zonder beweging; met het toetsenbord krijgt het een focusrand. De standaard: overtypen vraagt dat niets verschuift. |
| `herstelsleutel·2` | Doelgroep gemarkeerd | alleen CSS | `immersief/extra/herstelsleutel.mjs` | De groep die de gebruiker van het papier moet overtypen krijgt een rand. Let op: het venster vraagt juist om van het blad over te typen, niet van het scherm. |
| `herstelsleutel·3` | Groep onder de aanwijzer **(accent)** | alleen CSS | `immersief/extra/herstelsleutel.mjs` | De groep onder de muis krijgt een lichte tint; zo houdt het oog de plek vast bij het overschrijven. Geen effect op aanraakschermen. |
| `herstelsleutel·4` | Afwisselende regels | alleen CSS | `immersief/extra/herstelsleutel.mjs` | Elke tweede regel van drie groepen op een lichte ondergrond; regels blijven ook bij kleine tekst gescheiden. |
| `herstelsleutel·5` | Met kopieerknop | alleen CSS | `immersief/extra/herstelsleutel.mjs` | Een kopieerknop in de kop, voor wie de sleutel in een wachtwoordkluis bewaart. Het herstelblad op papier blijft de aanbevolen plek. |
| `herstelsleutel·6` | Afdrukvorm | alleen CSS | `immersief/extra/herstelsleutel.mjs` | Gestippelde rand en geen vlak: zo ziet het blok eruit op papier, zonder tonerzware achtergrond. |
| `herstelsleutel·7` | Bewaard | alleen CSS | `immersief/extra/herstelsleutel.mjs` | Na de bevestiging een groene rand en een regel; de tekst draagt de betekenis, de kleur is extra. |
| `herstelsleutel·8` | Rustig verschijnen | alleen CSS | `immersief/extra/herstelsleutel.mjs` | De regels verschijnen kort na elkaar door alleen de dekking te veranderen; de tekens bewegen niet. Uit bij minder beweging. |

<a id="trendlijn"></a>

### Trendlijn (`trendlijn`)

- **Soort:** bestaand component in `packages/ui`.
- **Catalogus:** [`componenten.html#trendlijn`](componenten.html#trendlijn).
- **Bron in `packages/ui`:**
  - [`packages/ui/src/componenten/Trendlijn.tsx`](../packages/ui/src/componenten/Trendlijn.tsx): `Trendlijn`; uitgevoerd via `packages/ui/src/index.ts`.
- **Gebruik in het product:** 1 bestand importeert het uit `@boekhouder/ui`. Meeste treffers:
  - `apps/web/src/paginas/DashboardHero.tsx` (boekhouderv3: ../apps/web/src/paginas/DashboardHero.tsx) (1 treffer)
- **Modules met eigen script:** geen.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Rustig met focusrand*; accent *Lijn die zichzelf tekent*. Het verloop is de boodschap, niet de beweging; daarom geen beweging als standaard. Als accent tekent de lijn zich eenmaal bij het eerste tonen (familie inhoud verschijnt, hoogstens 1,1 s, zoals de lijn van Grafiek).

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `trendlijn·1` | Rustig met focusrand **(standaard)** | alleen CSS | `immersief/extra/trendlijn.mjs` | De trendlijn zelf, zonder beweging; met het toetsenbord krijgt het kader een focusrand. De standaard: het verloop is de boodschap, niet de beweging. |
| `trendlijn·2` | Lijn die zichzelf tekent **(accent)** | alleen CSS | `immersief/extra/trendlijn.mjs` | De lijn tekent zich eenmaal van links naar rechts en het eindpunt verschijnt als laatste. Voor het eerste tonen van een kerncijfer met verloop. |
| `trendlijn·3` | Vlak dat opkomt | alleen CSS | `immersief/extra/trendlijn.mjs` | Het vlak onder de lijn komt rustig op (alleen dekking). Zet de nadruk op de omvang in plaats van op de richting. |
| `trendlijn·4` | Eindpunt met zachte puls | alleen CSS | `immersief/extra/trendlijn.mjs` | Het eindpunt pulseert twee keer en blijft dan stil: het huidige cijfer trekt even de aandacht. Niet op elk scherm gebruiken. |
| `trendlijn·5` | Waarde bij aanwijzen | alleen CSS | `immersief/extra/trendlijn.mjs` | Een punt toont zijn waarde bij muis of focus; de lijn zelf blijft stil. De tabel voor schermlezers blijft de bron voor wie de punten niet kan aanwijzen. |
| `trendlijn·6` | Vlakke reeks | alleen CSS | `immersief/extra/trendlijn.mjs` | Een gelijk resultaat geeft een rechte lijn in het midden: geen verloop suggereren dat er niet is. |
| `trendlijn·7` | Met uitklapbare tabel | alleen CSS | `immersief/extra/trendlijn.mjs` | De waarden staan ook voor ziende gebruikers achter één klik, in dezelfde tabel die een schermlezer krijgt. Voor wie de exacte bedragen wil zien. |
| `trendlijn·8` | Dalend verloop | alleen CSS | `immersief/extra/trendlijn.mjs` | Een dalende reeks krijgt de foutkleur op de lijn. Kleur is niet het enige signaal: de waarden en de richting staan ook in de tabel voor schermlezers. |

<a id="formuliervoet"></a>

### FormulierVoet (`formuliervoet`)

- **Soort:** bestaand component in `packages/ui`.
- **Catalogus:** [`componenten.html#formuliervoet`](componenten.html#formuliervoet).
- **Bron in `packages/ui`:**
  - [`packages/ui/src/componenten/Wizard.tsx`](../packages/ui/src/componenten/Wizard.tsx): `FormulierVoet`; uitgevoerd via `packages/ui/src/index.ts`.
- **Gebruik in het product:** 1 bestand importeert het uit `@boekhouder/ui`. Meeste treffers:
  - `apps/web/src/paginas/VasteActivaWizard.tsx` (boekhouderv3: ../apps/web/src/paginas/VasteActivaWizard.tsx) (1 treffer)
- **Modules met eigen script:** `tools/componenten/immersief/deel-b.mjs`, `tools/componenten/immersief/extra/formuliervoet.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Opslaan wordt bevestiging*; geen accent. Opslaan wordt op dezelfde plek een bevestiging; geen aparte toast nodig (familie geslaagd). Nog gelijk te trekken: Tijdens opslaan het gedrag van 'Bezig schakelt alles uit'.

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `formuliervoet·1` | Glazen voet met status | eigen script (noemt `im-b-voet`, `im-b-w`); haken `data-im-rimpel` | `immersief/deel-b.mjs` | Een smalle glaslaag die over de inhoud blijft staan; een amberkleurige stip met ring meldt open wijzigingen, met een rustige golf eromheen die twee keer loopt (een open wijziging is een toestand, geen voortgang). De tekst zegt het ook. |
| `formuliervoet·2` | Opslaan wordt bevestiging **(standaard)** | eigen script (noemt `im-b-voet`, `im-b-w`); haken `data-im-wissel` | `immersief/deel-b.mjs` | Het label schuift weg en een bevestiging schuift in; geen aparte toast nodig. Klik om te proberen. |
| `formuliervoet·3` | Foutschud | eigen script (noemt `data-im-b-schud`, `im-b-fout`, `im-b-voet`, `im-b-w`) | `immersief/deel-b.mjs` | Bij een blokkerende fout schudt de voet kort en verschijnt de reden; de melding staat ook als tekst. |
| `formuliervoet·4` | Bezig schakelt alles uit | eigen script (noemt `[role=status]`, `data-im-x-formuliervoet-opslaan`, `im-x-formuliervoet-lbl`, `im-x-formuliervoet-nu`, `im-x-formuliervoet-w`) | `immersief/extra/formuliervoet.mjs` | De prop bezig: alle knoppen in de voet gaan tegelijk uit en de primaire knop toont een spinner; daarna schuift er kort een bevestiging in. Geen dubbel opslaan mogelijk. Klik op Opslaan. |
| `formuliervoet·5` | Uitleg boven de knoppen | eigen script (noemt `data-im-x-formuliervoet-uitleg`, `data-im-x-formuliervoet-uitlegw`, `im-x-formuliervoet-nu`, `im-x-formuliervoet-uitleg`, `im-x-formuliervoet-w`) | `immersief/extra/formuliervoet.mjs` | Een uitlegregel links boven de knoppen; bij hover of focus op een knop vloeit de regel over naar wat die knop precies doet. Zo hoeft de knoptekst zelf kort te blijven. |
| `formuliervoet·6` | Verwijderen door vast te houden | eigen script (noemt `data-im-x-formuliervoet-houd`, `im-x-formuliervoet-hint`, `im-x-formuliervoet-w`) | `immersief/extra/formuliervoet.mjs` | Een gevaar-actie zonder extra venster: houd de knop ongeveer anderhalve seconde vast terwijl een zachte vulling meeloopt. Loslaten breekt af en zegt dat er niets is gebeurd. |
| `formuliervoet·7` | Plakkende voet met schaduw | eigen script (noemt `im-x-formuliervoet-scroll`, `im-x-formuliervoet-w`) | `immersief/extra/formuliervoet.mjs` | De sticky-variant voor lange formulieren: de voet blijft onderaan staan met een zachte schaduw zolang er nog velden onder zitten; aan het eind verdwijnt de schaduw. Scroll in het kader. |
| `formuliervoet·8` | Volgende noemt de stap | eigen script (noemt `[role=status]`, `data-im-x-formuliervoet-stap`, `im-x-formuliervoet-naam`, `im-x-formuliervoet-w`) | `immersief/extra/formuliervoet.mjs` | Vorige en Volgende met pijlen die bij hover of focus een paar pixels wijken; de naam van de volgende stap schuift in de knop mee in de richting waarin je gaat. |

<a id="formulierwerkvlak"></a>

### Formulierwerkvlak en FormulierSectie (`formulierwerkvlak`)

- **Soort:** bestaand component in `packages/ui`.
- **Catalogus:** [`componenten.html#formulierwerkvlak`](componenten.html#formulierwerkvlak).
- **Bron in `packages/ui`:**
  - [`packages/ui/src/componenten/Formulierwerkvlak.tsx`](../packages/ui/src/componenten/Formulierwerkvlak.tsx): `Formulierwerkvlak`, `FormulierSectie`; uitgevoerd via `packages/ui/src/index.ts`.
- **Gebruik in het product:** 9 bestanden importeren het uit `@boekhouder/ui`. Meeste treffers:
  - `apps/web/src/paginas/RekeningschemaPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/RekeningschemaPagina.tsx) (6 treffers)
  - `apps/web/src/paginas/BoekenPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/BoekenPagina.tsx) (3 treffers)
  - `apps/web/src/paginas/ProjectenPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/ProjectenPagina.tsx) (3 treffers)
  - `apps/web/src/paginas/VoorraadPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/VoorraadPagina.tsx) (3 treffers)
  - `apps/web/src/paginas/BtwCodesPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/BtwCodesPagina.tsx) (2 treffers)
- **Modules met eigen script:** `tools/componenten/immersief/extra/formulierwerkvlak.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Sectie met focus tint zacht*; geen accent. De toestand 'Sectie met focus' is het eigen gedrag van het werkvlak: een rustige tint en accentlijn tonen waar je in een lang formulier bent, zonder het veld zelf te veranderen (familie focus). Nog gelijk te trekken: Opslaan volgt FormulierVoet 'Opslaan wordt bevestiging'; tijdens opslaan 'Bezig schakelt alles uit'.

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `formulierwerkvlak·1` | Sectie met focus tint zacht **(standaard)** | eigen script (noemt `[required]`, `[role=status]`, `[type=submit]`) | `immersief/extra/formulierwerkvlak.mjs` | De sectie waarin de focus staat, krijgt in 200 ms een lichte tint en een accentlijn links; zo is in een lang formulier zichtbaar waar je bent. Het veld zelf houdt de gewone focusrand. |
| `formulierwerkvlak·2` | Opslaan wordt bevestiging | eigen script (noemt `[required]`, `[role=status]`, `[type=submit]`) | `immersief/extra/formulierwerkvlak.mjs` | Opslaan wordt op dezelfde knop twee seconden ✓ Bewaard, zoals bij FormulierVoet; de status wordt ook voorgelezen. Geen aparte toast nodig. |
| `formulierwerkvlak·3` | Fout na verlaten van het veld | eigen script (noemt `[required]`, `[role=status]`, `[type=submit]`, `data-postcode`) | `immersief/extra/formulierwerkvlak.mjs` | De controle loopt pas als je het veld verlaat: een fout valt zacht in onder het veld (200 ms), een herstel bevestigt met een klein vinkje. Probeer bijvoorbeeld 101 EK. |
| `formulierwerkvlak·4` | Voortgang verplichte velden | eigen script (noemt `[required]`, `[role=status]`, `[type=submit]`) | `immersief/extra/formulierwerkvlak.mjs` | In de kopband groeit een dunne balk mee met het aantal ingevulde verplichte velden; de telling staat als tekst ernaast. Voor lange formulieren met veel verplichte velden. |
| `formulierwerkvlak·5` | Plakkende actiebalk met schaduw | eigen script (noemt `[required]`, `[role=status]`, `[type=submit]`) | `immersief/extra/formulierwerkvlak.mjs` | In een scrollend werkvlak blijft de actiebalk onderaan staan, met een zachte schaduw zolang er velden onder doorlopen; aan het eind verdwijnt de schaduw. |
| `formulierwerkvlak·6` | Wijzigingen niet bewaard | eigen script (noemt `[required]`, `[role=status]`, `[type=submit]`) | `immersief/extra/formulierwerkvlak.mjs` | Naast Annuleren staat de stand van het formulier; zodra je iets wijzigt, vloeit Alles bewaard over in Niet bewaard, en na opslaan weer terug. |
| `formulierwerkvlak·7` | Secties inklappen | eigen script (noemt `[required]`, `[role=status]`, `[type=submit]`) | `immersief/extra/formulierwerkvlak.mjs` | De titel van een sectie is een knop die de velden in- en uitklapt (220 ms, pijl draait mee). Voor werkvlakken met veel secties waarvan je er meestal één nodig hebt. |
| `formulierwerkvlak·8` | Bezig schakelt alles uit | eigen script (noemt `[required]`, `[role=status]`, `[type=submit]`) | `immersief/extra/formulierwerkvlak.mjs` | Tijdens opslaan staan de velden en de knop uit, draait een ring in de knop en meldt de status Bezig met opslaan; daarna bevestigt de knop met ✓ Bewaard. |

<a id="dialoog"></a>

### Dialoog (`dialoog`)

- **Soort:** bestaand component in `packages/ui`.
- **Catalogus:** [`componenten.html#dialoog`](componenten.html#dialoog).
- **Bron in `packages/ui`:**
  - [`packages/ui/src/componenten/Dialoog.tsx`](../packages/ui/src/componenten/Dialoog.tsx): `Dialoog`, `useBevestigDialoog`, `Afschermlaag`; uitgevoerd via `packages/ui/src/index.ts`.
- **Gebruik in het product:** 122 bestanden importeren het uit `@boekhouder/ui`. Meeste treffers:
  - `apps/web/src/paginas/InkoopaanvraagPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/InkoopaanvraagPagina.tsx) (9 treffers)
  - `apps/web/src/paginas/VasteActivaPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/VasteActivaPagina.tsx) (7 treffers)
  - `apps/web/src/paginas/VerhuurPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/VerhuurPagina.tsx) (7 treffers)
  - `apps/web/src/paginas/RetourenPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/RetourenPagina.tsx) (6 treffers)
  - `apps/web/src/paginas/WerkbonnenPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/WerkbonnenPagina.tsx) (6 treffers)
- **Modules met eigen script:** `tools/componenten/immersief/deel-b.mjs`, `tools/componenten/immersief/extra/dialoog.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Schalen vanuit de knop*; accent *Gestapelde vensters*. Een venster groeit uit de knop die het opende, zodat zichtbaar is waar het vandaan komt (familie overlay). Nog gelijk te trekken: Schaduw van het hoogste niveau en de sluier zoals Actiedialoog 'Venster uit zijn knop'.

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `dialoog·1` | Schalen vanuit de knop **(standaard)** | eigen script (noemt `[role=dialog]`, `data-im-b-dopen`, `data-im-b-dsluit`, `im-b-raam`, `im-b-sluier`, `im-b-w`) | `immersief/deel-b.mjs` | De dialoog groeit uit de knop die hem opende, met een vervaagde achtergrond binnen het kader. Esc of klik buiten sluit. |
| `dialoog·2` | Onderblad | eigen script (noemt `[role=dialog]`, `data-im-b-dopen`, `data-im-b-dsluit`, `im-b-raam`, `im-b-sluier`, `im-b-w`) | `immersief/deel-b.mjs` | Schuift rustig en vloeiend van onder in (ongeveer een halve seconde), zoals op tablet en telefoon gebruikelijk. De focus blijft in het blad; Esc sluit. |
| `dialoog·3` | Waarschuwing | eigen script (noemt `[role=alertdialog]`, `data-im-b-dopen`, `data-im-b-dsluit`, `im-b-raam`, `im-b-sluier`, `im-b-w`) | `immersief/deel-b.mjs` | Onomkeerbare actie met rode rand en alertdialog-rol; dezelfde beweging, maar zwaarder kader. |
| `dialoog·4` | Zijpaneel | eigen script (noemt `data-im-x-dialoog-open`, `data-im-x-dialoog-sluit`, `im-x-dialoog-nietmodaal`, `im-x-dialoog-raam`, `im-x-dialoog-sluier`) | `immersief/extra/dialoog.mjs` | Het niet-modale zijpaneel schuift rustig van rechts in en laat de pagina ernaast bruikbaar; daarom geen sluier en geen focusval. Esc of × sluit en de focus gaat terug naar de knop. |
| `dialoog·5` | Bevestigen door te typen | eigen script (noemt `data-eerste`, `data-im-x-dialoog-bevestig`, `data-im-x-dialoog-open`, `data-im-x-dialoog-sluit`, `data-typ`, `im-x-dialoog-raam`, `im-x-dialoog-sluier`) | `immersief/extra/dialoog.mjs` | Voor een zware actie: de knop Verwijderen gaat pas aan als het woord exact is getypt en kleurt dan vloeiend vol. Het venster komt rustig omhoog in het midden; de focus blijft erin tot je sluit. |
| `dialoog·6` | Groot venster dat laadt | eigen script (noemt `data-im-x-dialoog-open`, `data-im-x-dialoog-sluit`, `data-laden`, `im-x-dialoog-raam`, `im-x-dialoog-sluier`) | `immersief/extra/dialoog.mjs` | Het grote formaat vult bijna het hele kader; terwijl de inhoud laadt staat er een skelet op dezelfde plek, dat daarna wegvloeit onder de echte meldingen. Geen verspringende hoogte. |
| `dialoog·7` | Twee stappen in één venster | eigen script (noemt `data-im-x-dialoog-open`, `data-im-x-dialoog-sluit`, `data-im-x-dialoog-terug`, `data-im-x-dialoog-verder`, `data-stap`, `data-teller`, `im-x-dialoog-raam`, `im-x-dialoog-sluier`) | `immersief/extra/dialoog.mjs` | Een venster met ondertitel Stap 1 van 2; de tweede stap schuift binnen hetzelfde venster in, zonder nieuw venster. De keuze krijgt een zachte blauwe rand. |
| `dialoog·8` | Lade met tussenstanden | eigen script (noemt `data-eerste`, `data-im-x-dialoog-open`, `data-im-x-dialoog-sluit`, `data-im-x-dialoog-stand`, `data-lijst`, `im-x-dialoog-greep`, `im-x-dialoog-raam`, `im-x-dialoog-sluier`, `im-x-dialoog-stand`) | `immersief/extra/dialoog.mjs` | Een lade met twee tussenstanden: hij opent half met alleen de samenvatting. Sleep de greep omhoog (of kies Alle bonnen tonen) voor de volledige lijst; omlaag slepen zet hem weer half en nog verder omlaag sluit hem. Met het toetsenbord wisselen pijl omhoog en omlaag op de greep de stand. |

**Met diepte (2).** Lagen, schaduw en hoogte; dezelfde inhoud en bediening als hierboven.

| Code | Variant | Bron | Wat het doet |
|---|---|---|---|
| `dialoog·D1` | Gestapelde vensters **(accent)** | `immersief/diepte/dialoog.mjs` | Het memoriaal ligt als vel op een tweede vel. Het venster komt naar voren met de schaduw van een venster; kies je een rekening, dan opent een tweede venster een laag hoger: het eerste wijkt iets terug en verdwijnt achter een tweede, lichtere sluier, en de kop van het nieuwe venster zegt waarboven het ligt. Esc sluit alleen de bovenste laag en de focus gaat terug naar de knop die hem opende; Annuleren, Esc of de sluier zet de rekening terug, alleen Opslaan houdt haar. Gebruik een tweede laag alleen voor een korte keuze binnen een venster, nooit een derde. |
| `dialoog·D2` | Zijpaneel, pagina wijkt terug | `immersief/diepte/dialoog.mjs` | De rijen tillen op bij aanwijzen of focus en zakken terug bij klikken. Het modale zijpaneel schuift over de pagina, die kleiner wordt, licht kantelt en achter een sluier verdwijnt: zo blijft zichtbaar waar je vandaan komt. Esc, de sluier of Sluiten brengt de pagina terug naar voren en de focus naar de rij. Voor details van één regel uit een lijst, zonder de lijst te verlaten. |

<a id="zoekkeuze"></a>

### Zoekkeuze (`zoekkeuze`)

- **Soort:** bestaand component in `packages/ui`.
- **Catalogus:** [`componenten.html#zoekkeuze`](componenten.html#zoekkeuze).
- **Bron in `packages/ui`:**
  - [`packages/ui/src/componenten/Zoekkeuze.tsx`](../packages/ui/src/componenten/Zoekkeuze.tsx): `Zoekkeuze`; uitgevoerd via `packages/ui/src/index.ts`.
- **Gebruik in het product:** 12 bestanden importeren het uit `@boekhouder/ui`. Meeste treffers:
  - `apps/web/src/paginas/FactuurEditor.tsx` (boekhouderv3: ../apps/web/src/paginas/FactuurEditor.tsx) (6 treffers)
  - `apps/web/src/paginas/BankMutatieVerwerking.tsx` (boekhouderv3: ../apps/web/src/paginas/BankMutatieVerwerking.tsx) (4 treffers)
  - `apps/web/src/paginas/InkoopPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/InkoopPagina.tsx) (4 treffers)
  - `apps/web/src/paginas/TerugkerendeFacturenKaart.tsx` (boekhouderv3: ../apps/web/src/paginas/TerugkerendeFacturenKaart.tsx) (3 treffers)
  - `apps/web/src/paginas/BinnengekomenVerkopenPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/BinnengekomenVerkopenPagina.tsx) (2 treffers)
- **Modules met eigen script:** `tools/componenten/immersief/deel-c.mjs`, `tools/componenten/immersief/extra/zoekkeuze.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Zwevende lijst met contactschaduw*; geen accent. De lijst zweeft op een eigen laag boven het formulier, zoals elke uitklaplijst (familie overlay). Nog gelijk te trekken: De markering in de lijst glijdt zoals 'Glijdende selectie in groepen'; focus erft Invoerveld.

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `zoekkeuze·1` | Opdrachtpalet met gloed | eigen script (noemt `[aria-selected=true]`, `[role=combobox]`, `[role=option]`, `im-c-palet`) | `immersief/deel-c.mjs` | Bij focus draait een dunne conische rand om het veld; resultaten schuiven gestaffeld in. Voor de globale zoekfunctie (Ctrl+K). |
| `zoekkeuze·2` | Snelfilter-chips | eigen script (noemt `im-c-chip`) | `immersief/deel-c.mjs` | Een rondje vult zich rustig en het vinkje verschijnt; achtergrond en rand vloeien in ruim een halve seconde over, zonder sprong in maat. Het getal toont hoeveel resultaten bij elk type horen. Voor het verfijnen van zoekresultaten zonder extra dialoog. |
| `zoekkeuze·3` | Live filteren | eigen script (noemt `[role=combobox]`, `[role=option]`, `im-c-palet`) | `immersief/deel-c.mjs` | Typen filtert de lijst direct; pijl omlaag en omhoog kiezen een code uit wat overblijft. Voor korte keuzelijsten waarin de gebruiker de naam al kent. |
| `zoekkeuze·4` | Glijdende selectie in groepen | eigen script (noemt `[aria-selected="true"]`, `[role=combobox]`) | `immersief/extra/zoekkeuze.mjs` | Een zachte balk glijdt naar de optie onder de muis of naar de optie die je met pijl omhoog en omlaag kiest; kopjes scheiden relaties en rekeningen. Voor een zoekveld dat in meerdere soorten gegevens zoekt. |
| `zoekkeuze·5` | Recente zoekopdrachten bij focus | eigen script (noemt `[role=combobox]`) | `immersief/extra/zoekkeuze.mjs` | Bij focus vouwt een lijst met recent gekozen relaties rustig open; met pijl omhoog en omlaag kies je een regel, Enter neemt hem over en Escape sluit de lijst. Zonder focus blijft het veld compact. Voor velden waarin gebruikers vaak dezelfde relatie kiezen. |
| `zoekkeuze·6` | Geen resultaat met vervolgstap | eigen script (noemt `[role=combobox]`, `[role=status]`) | `immersief/extra/zoekkeuze.mjs` | Een vergrootglas tekent zich rustig en kantelt licht bij focus; daaronder een duidelijke vervolgstap in plaats van een lege lijst. Voor de toestand Geen resultaat. |
| `zoekkeuze·7` | Gekozen als token | eigen script (noemt `[role=status]`) | `immersief/extra/zoekkeuze.mjs` | De gekozen relatie staat als token met initialen in het veld en veert zacht in bij een nieuwe keuze; het kruisje haalt hem weg en zet de focus terug in het veld. Voor de toestand Gekozen. |
| `zoekkeuze·8` | Zoeken met skelet | eigen script (noemt `[role=combobox]`, `[role=status]`) | `immersief/extra/zoekkeuze.mjs` | Terwijl de zoekopdracht loopt, glijdt een zachte glans over drie skeletregels in dezelfde maat als echte opties; de lijst springt dus niet als de resultaten komen. Alleen tijdens het zoeken. |

**Met diepte (2).** Lagen, schaduw en hoogte; dezelfde inhoud en bediening als hierboven.

| Code | Variant | Bron | Wat het doet |
|---|---|---|---|
| `zoekkeuze·D1` | Zwevende lijst met contactschaduw **(standaard)** | `immersief/diepte/zoekkeuze.mjs` | Het veld is in rust verzonken (fijne binnenschaduw bovenaan) en tilt bij focus een stap omhoog naar niveau 2. De lijst zweeft op niveau 3 en schaalt uit het veld; direct onder het veld ligt een korte, scherpe contactschaduw die laat zien waar het paneel aan het veld hangt. De formulierregels erachter blijven ongemoeid. Typ om te filteren, kies met de pijltoetsen, bevestig met Enter of tik; Esc sluit. |
| `zoekkeuze·D2` | Veld boven een sluier, opgetilde keuze | `immersief/diepte/zoekkeuze.mjs` | Het veld en de lijst liggen boven een lichte sluier over de rest van het formulier, zodat de aandacht bij de keuze blijft. De optie die klaarstaat ligt als tegel een stap hoger (niveau 2) en zakt bij indrukken terug. Na de keuze landt de relatie als kaartje onder het veld: het zakt van niveau 3 naar 1. De gekozen optie draagt ook een vinkje en vetgedrukte naam. |

<a id="keuzekaarten"></a>

### Keuzekaarten (`keuzekaarten`)

- **Soort:** bestaand component in `packages/ui`.
- **Catalogus:** [`componenten.html#keuzekaarten`](componenten.html#keuzekaarten).
- **Bron in `packages/ui`:**
  - [`packages/ui/src/componenten/Keuzekaarten.tsx`](../packages/ui/src/componenten/Keuzekaarten.tsx): `Keuzekaarten`; uitgevoerd via `packages/ui/src/index.ts`.
- **Gebruik in het product:** 16 bestanden importeren het uit `@boekhouder/ui`. Meeste treffers:
  - `apps/web/src/paginas/SalarisCorrectieKeuzesKaart.tsx` (boekhouderv3: ../apps/web/src/paginas/SalarisCorrectieKeuzesKaart.tsx) (3 treffers)
  - `apps/web/src/paginas/SalarisInstellingenPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/SalarisInstellingenPagina.tsx) (3 treffers)
  - `apps/web/src/paginas/OverstappenPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/OverstappenPagina.tsx) (2 treffers)
  - `apps/web/src/paginas/AiCloudWizard.tsx` (boekhouderv3: ../apps/web/src/paginas/AiCloudWizard.tsx) (1 treffer)
  - `apps/web/src/paginas/IbWizardPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/IbWizardPagina.tsx) (1 treffer)
- **Modules met eigen script:** `tools/componenten/immersief/deel-c.mjs`, `tools/componenten/immersief/extra/keuzekaarten.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Vinkje dat zich tekent*; accent *Gekozen kaart naar voren*. Kiezen tekent het vinkje in de kaart zelf, net als in elk selectievakje (familie selecteren).

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `keuzekaarten·1` | Kantelende kaarten met spotlicht | CSS + gedeelde haak `data-im-spot`, `data-im-tilt` | `immersief/deel-c.mjs` | Kaart kantelt subtiel mee met de muis en alleen bij aanwijzen of focus volgt een zachte lichtvlek de cursor; het vinkje veert in en heeft een eigen plek naast de titel. Voor een belangrijke instelling tijdens de inrichting. |
| `keuzekaarten·2` | Glazen selectie | CSS + gedeelde haak `data-im-spot`, `data-im-tilt` | `immersief/deel-c.mjs` | Gekozen kaart krijgt een zachte verloopkleur; op een smalle plek staan de kaarten onder elkaar, zodat woorden heel blijven. Voor onboarding met vier of meer opties. |
| `keuzekaarten·3` | Rand die zich omtrekt | alleen CSS | `immersief/extra/keuzekaarten.mjs` | Bij een keuze trekt een donkerblauwe lijn in een vloeiende beweging de rand van de kaart rond. Voor een keuze die de gebruiker bewust moet maken. |
| `keuzekaarten·4` | Vinkje dat zich tekent **(standaard)** | alleen CSS | `immersief/extra/keuzekaarten.mjs` | Het rondje rechtsboven vult zich en het vinkje wordt getekend; de radioknop zelf blijft voor toetsenbord en schermlezer. Voor instellingen met precies één juiste keuze. |
| `keuzekaarten·5` | Toelichting bij de keuze | alleen CSS | `immersief/extra/keuzekaarten.mjs` | De gekozen kaart toont rustig een regel extra uitleg; de ruimte is al gereserveerd, zodat de kaarten niet verspringen. Voor keuzes met een gevolg dat de gebruiker moet kennen. |
| `keuzekaarten·6` | Aanbevolen keuze | alleen CSS | `immersief/extra/keuzekaarten.mjs` | Een groen label Aanbevolen krijgt één lichtstreep bij aanwijzen of focus; de kleur zegt het niet alleen, de tekst ook. Voor een keuze met een voorkeursoptie. |
| `keuzekaarten·7` | Kaarten met pictogram | alleen CSS | `immersief/extra/keuzekaarten.mjs` | Het pictogram van de gekozen kaart kleurt in en kantelt een fractie; op een telefoon staan de kaarten onder elkaar. Voor onboarding met herkenbare opties. |
| `keuzekaarten·8` | Verplichte keuze met fout | eigen script (noemt `[role=status]`) | `immersief/extra/keuzekaarten.mjs` | Volgende zonder keuze geeft een kleine duw en een foutregel die rustig inschuift; een keuze haalt de fout weer weg. De uitgeschakelde kaart is gestippeld en noemt de reden. Voor stappen in een wizard. |

**Met diepte (2).** Lagen, schaduw en hoogte; dezelfde inhoud en bediening als hierboven.

| Code | Variant | Bron | Wat het doet |
|---|---|---|---|
| `keuzekaarten·D1` | Gekozen kaart naar voren **(accent)** | `immersief/diepte/keuzekaarten.mjs` | De gekozen kaart komt 4 px omhoog en wordt iets groter, met een tweelaagse schaduw van niveau 3 die vooraf op een pseudo-element staat. De andere kaarten zakken 2 px terug, worden iets kleiner en tonaal donkerder, met alleen de randlijn en geen schaduw. Het zijn gewone radioknoppen met pijltoetsen, en de keuze staat ook als tekst op de kaart (Gekozen). Alleen transform en opacity bewegen; kleur en rand wisselen direct. In het donkere thema is hoger ook lichter. Gebruik dit als de keuze belangrijk is en je wilt dat één kaart duidelijk boven de rest uitsteekt. |
| `keuzekaarten·D2` | Kaart uit de verzonken bak | `immersief/diepte/keuzekaarten.mjs` | De opties liggen in een verzonken bak met een fijne binnenschaduw bovenaan; ongekozen kaarten liggen vlak in de bak. De gekozen kaart komt eruit omhoog met een eigen schaduw, een gekleurde rand en de tekst Gekozen. Bij aanwijzen licht een vlakke kaart op, bij indrukken zakt hij terug. Alleen transform en opacity bewegen; kleur en rand wisselen direct. In het donkere thema is hoger ook lichter. Gebruik dit voor een lijst opties onder elkaar, bijvoorbeeld in instellingen. |

<a id="ai-knoppen"></a>

### AiKnop en AiToverknop (`ai-knoppen`)

- **Soort:** bestaand component in `packages/ui`.
- **Catalogus:** [`componenten.html#ai-knoppen`](componenten.html#ai-knoppen).
- **Bron in `packages/ui`:**
  - [`packages/ui/src/componenten/AiKnop.tsx`](../packages/ui/src/componenten/AiKnop.tsx): `AiKnop`; uitgevoerd via `packages/ui/src/index.ts`.
  - [`packages/ui/src/componenten/AiToverknop.tsx`](../packages/ui/src/componenten/AiToverknop.tsx): `AiToverknop`; uitgevoerd via `packages/ui/src/index.ts`.
- **Gebruik in het product:** 12 bestanden importeren het uit `@boekhouder/ui`. Meeste treffers:
  - `apps/web/src/paginas/BriefEnMemoPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/BriefEnMemoPagina.tsx) (2 treffers)
  - `apps/web/src/assistent/AssistentAppPagina.tsx` (boekhouderv3: ../apps/web/src/assistent/AssistentAppPagina.tsx) (1 treffer)
  - `apps/web/src/paginas/AangifteVoorbereidingAi.tsx` (boekhouderv3: ../apps/web/src/paginas/AangifteVoorbereidingAi.tsx) (1 treffer)
  - `apps/web/src/paginas/AfsluitlijstAi.tsx` (boekhouderv3: ../apps/web/src/paginas/AfsluitlijstAi.tsx) (1 treffer)
  - `apps/web/src/paginas/AiTaakKnop.tsx` (boekhouderv3: ../apps/web/src/paginas/AiTaakKnop.tsx) (1 treffer)
- **Modules met eigen script:** `tools/componenten/immersief/deel-c.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Glinsterend pictogram*; accent *Voorstel klaar met teller*. De AI-knop uit het ontwerp herkent men aan het pictogram; beweging alleen bij aanwijzen (familie AI). Nog gelijk te trekken: Bezig met de stippen van 'Bezig met denken', gelijk aan Laadindicator 'Stippen in een assistentbel'.

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `ai-knoppen·1` | Aura met vonken | alleen CSS | `immersief/deel-c.mjs` | Een conische aura draait één keer rond en vijf vonken (drie grote, twee kleine) flonkeren na elkaar twee keer bij binnenkomst; bij aanwijzen of focus blijven ze bewegen (de aura draait met transform, zonder verloop dat elk beeld opnieuw geschilderd wordt); de vonken zijn wit met een witte kern en een lichtpaarse gloed en groeien bij het flonkeren iets verder uit, zodat ze ook op het donkere vlak goed zichtbaar zijn. De tekst zegt voorstellen, niet boeken: AI boekt nooit zelf. |
| `ai-knoppen·2` | Bezig met denken | alleen CSS | `immersief/deel-c.mjs` | Drie stippen deinen tijdens het wachten op het model. Voor de laadtoestand van een AI-actie. |
| `ai-knoppen·3` | Voorstel ter beoordeling | CSS + gedeelde haak `data-im-rimpel` | `immersief/deel-c.mjs` | Gestreepte paarse rand markeert dat dit een voorstel is; de mens keurt. Voor de beoordelingsstap na een AI-suggestie. |
| `ai-knoppen·4` | Glinsterend pictogram **(standaard)** | alleen CSS | `immersief/extra/ai-knoppen.mjs` | De omlijnde AI-knop uit het ontwerp; bij aanwijzen of focus draait de grote ster een kwartslag en licht de kleine ster op. Rustig genoeg voor een knop die vaak in beeld staat. |
| `ai-knoppen·5` | Verlooprand bij aanwijzen | alleen CSS | `immersief/extra/ai-knoppen.mjs` | De rand is een verloop van blauw naar een vleug paars en draait één keer rond bij aanwijzen of focus; daarna staat hij weer stil. Onderscheidt AI-acties van gewone knoppen. |
| `ai-knoppen·6` | Voorstel klaar met teller **(accent)** | alleen CSS | `immersief/extra/ai-knoppen.mjs` | Gevulde knop zodra er voorstellen klaarstaan: het tellertje veert in en één lichtstreep glijdt over de knop (opnieuw bij aanwijzen). Bekijken is geen boeken: elk voorstel wacht op akkoord. |
| `ai-knoppen·7` | Uit met reden | alleen CSS | `immersief/extra/ai-knoppen.mjs` | Gestippelde, gedempte knop; bij aanwijzen of focus schuift de reden zacht in met een link om AI in te stellen. De reden is ook via aria-describedby gekoppeld. Alles werkt ook zonder AI. |
| `ai-knoppen·8` | Bezig met lopende rand | alleen CSS | `immersief/extra/ai-knoppen.mjs` | Tijdens het wachten op het model loopt een lichtstreep traag langs de rand van de knop (alleen een draaiende transform); Annuleren staat ernaast. Alleen in de toestand Bezig. |

<a id="tipprompt"></a>

### TipPromptKaart (`tipprompt`)

- **Soort:** bestaand component in `packages/ui`.
- **Catalogus:** [`componenten.html#tipprompt`](componenten.html#tipprompt).
- **Bron in `packages/ui`:**
  - [`packages/ui/src/componenten/TipPromptKaart.tsx`](../packages/ui/src/componenten/TipPromptKaart.tsx): `TipPromptKaart`; uitgevoerd via `packages/ui/src/index.ts`.
- **Gebruik in het product:** 1 bestand importeert het uit `@boekhouder/ui`. Meeste treffers:
  - `apps/web/src/paginas/DashboardPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/DashboardPagina.tsx) (1 treffer)
- **Modules met eigen script:** `tools/componenten/immersief/deel-c.mjs`, `tools/componenten/immersief/extra/tipprompt.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Waarom zie ik dit, vloeiend*; geen accent. De uitleg 'Waarom zie ik dit?' klapt open zoals elke uitklapper; de tip zelf deint niet (familie uitklappen). Nog gelijk te trekken: De tip verschijnt eenmaal met de bestaande .anim-tip.

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `tipprompt·1` | Zwevende tip | eigen script (noemt `im-c-tip`) | `immersief/deel-c.mjs` | Tip deint twee keer traag en het lampje licht zacht op zodra de tip in beeld komt; bij aanwijzen of focus deint hij door. Voor een eenmalige aanwijzing op een leeg scherm. |
| `tipprompt·2` | Tip met pijl | eigen script (noemt `im-c-tip`) | `immersief/deel-c.mjs` | Wijst naar het element waar de tip over gaat. Voor contextuele hulp naast een knop. |
| `tipprompt·3` | Typende tip | eigen script (noemt `data-im-c-typ`, `im-c-tip`) | `immersief/deel-c.mjs` | De tekst verschijnt letter voor letter zodra de tip in beeld komt (en opnieuw met de knop) en breekt gewoon af binnen de kaart, ook op 320 px: een onzichtbare kopie houdt de hoogte vast. Schermlezers en verminderde beweging krijgen de volledige zin direct. Spaarzaam gebruiken. |
| `tipprompt·4` | Accentrand die groeit | alleen CSS | `immersief/extra/tipprompt.mjs` | De blauwe accentrand links groeit bij aanwijzen of focus rustig van een kort stukje naar de volle hoogte en het label schuift een fractie mee. Zelfde maat en opbouw als de standaardtip. |
| `tipprompt·5` | Waarom zie ik dit, vloeiend **(standaard)** | alleen CSS | `immersief/extra/tipprompt.mjs` | Het pijltje draait in een vaste kolom en de uitleg schuift zacht in. Voor de toestand Uitleg open. |
| `tipprompt·6` | Sluiten met ongedaan maken | alleen CSS | `immersief/extra/tipprompt.mjs` | Het kruisje laat de tip rustig wegzakken en vervaagt; op dezelfde plek verschijnt De tip is gesloten met Ongedaan maken, zodat de pagina niet verspringt. De focus gaat mee. |
| `tipprompt·7` | Partner niet meer tonen | alleen CSS | `immersief/extra/tipprompt.mjs` | Na de klik tekent zich een vinkje en staat de bevestiging in een groene regel binnen de kaart. Voor de toestand Met partner uitzetten. |
| `tipprompt·8` | Spotlicht met externe link | CSS + gedeelde haak `data-im-spot` | `immersief/extra/tipprompt.mjs` | Een heel zachte lichtvlek volgt de aanwijzer en het pijltje schuift schuin weg bij aanwijzen of focus van de knop: je ziet dat de link de app verlaat. Voor de toestand Met actiehost. |

**Met diepte (2).** Lagen, schaduw en hoogte; dezelfde inhoud en bediening als hierboven.

| Code | Variant | Bron | Wat het doet |
|---|---|---|---|
| `tipprompt·D1` | Tip met verzonken uitleg | `immersief/diepte/tipprompt.mjs` | De tip ligt op niveau 1 en tilt bij aanwijzen of focus op naar niveau 2; de schaduw staat vooraf op een laag die alleen in helderheid verandert. De uitleg Waarom zie ik dit? ligt in een verzonken goot met een fijne binnenschaduw, zodat de uitleg zichtbaar onder de tip hoort. Gebruik dit voor een onopvallende tip met een uitklapbare uitleg. |
| `tipprompt·D2` | Stapel tips | `immersief/diepte/tipprompt.mjs` | De bovenste tip ligt op niveau 3 boven twee vellen die iets kleiner en lager eronder liggen. Sluiten schuift de tip weg en de volgende komt naar voren; de telling Tip 1 van 3 en de tekst dragen de volgorde, niet alleen de lagen. Tips terugzetten brengt de stapel terug. Gebruik dit waar meerdere tips wachten zonder ruimte in te nemen. |

<a id="bannerkaart"></a>

### BannerKaart (`bannerkaart`)

- **Soort:** bestaand component in `packages/ui`.
- **Catalogus:** [`componenten.html#bannerkaart`](componenten.html#bannerkaart).
- **Bron in `packages/ui`:**
  - [`packages/ui/src/componenten/BannerKaart.tsx`](../packages/ui/src/componenten/BannerKaart.tsx): `BannerKaart`, `BannerCarrousel`; uitgevoerd via `packages/ui/src/index.ts`.
- **Gebruik in het product:** 1 bestand importeert het uit `@boekhouder/ui`. Meeste treffers:
  - `apps/web/src/paginas/DashboardPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/DashboardPagina.tsx) (1 treffer)
- **Modules met eigen script:** `tools/componenten/immersief/deel-c.mjs`, `tools/componenten/immersief/extra/bannerkaart.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Uitleg die openvouwt*; geen accent. Gelijk aan de tipkaart: de uitleg klapt open in de kaart (familie uitklappen). Nog gelijk te trekken: Verschijnen met de bestaande .anim-tip.

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `bannerkaart·1` | Glansbanner | alleen CSS | `immersief/deel-c.mjs` | Een lichtstreep glijdt twee keer over de kaart zodra zij in beeld komt. Voor een belangrijke, terugkerende taak op het dashboard. |
| `bannerkaart·2` | Lichte banner met spotlicht | CSS + gedeelde haak `data-im-spot` | `immersief/deel-c.mjs` | Alleen bij aanwijzen of focus volgt een zachte lichtvlek de cursor; in rust is de banner effen. Voor aankondigingen die niet urgent zijn. |
| `bannerkaart·3` | Banner met teller | CSS + gedeelde haak `data-im-tel` | `immersief/deel-c.mjs` | Bedrag telt op wanneer de kaart in beeld komt. Voor een kerncijfer met actie. |
| `bannerkaart·4` | Beeld met diepte | CSS + gedeelde haak `data-im-spot` | `immersief/extra/bannerkaart.mjs` | Drie zachte vlakken in het beeld verschuiven elk een paar pixels met de aanwijzer, zodat het beeld diepte krijgt (alleen transform). Zonder aanwijzer staat alles stil. |
| `bannerkaart·5` | Beeld dat langzaam inzoomt | alleen CSS | `immersief/extra/bannerkaart.mjs` | Bij aanwijzen of focus zoomt het beeld in ruim anderhalve seconde een fractie in; het pijltje laat zien dat de link de app verlaat. Voor de toestand Met bestemming. |
| `bannerkaart·6` | Uitleg die openvouwt **(standaard)** | alleen CSS | `immersief/extra/bannerkaart.mjs` | Het pijltje draait en de uitleg schuift zacht in, binnen dezelfde kaart. Voor de toestand Uitleg open. |
| `bannerkaart·7` | Sluiten met ongedaan maken | alleen CSS | `immersief/extra/bannerkaart.mjs` | Telefoonformaat. Het kruisje schuift de banner rustig opzij en vervaagt; op dezelfde plek staat De banner is gesloten met Ongedaan maken. |
| `bannerkaart·8` | Eén glans bij aanwijzen | alleen CSS | `immersief/extra/bannerkaart.mjs` | De standaardbanner; bij aanwijzen of focus glijdt één keer een lichtstreep over het beeld, daarna is het weer rustig. Geen eindeloze animatie. |

**Met diepte (2).** Lagen, schaduw en hoogte; dezelfde inhoud en bediening als hierboven.

| Code | Variant | Bron | Wat het doet |
|---|---|---|---|
| `bannerkaart·D1` | Zwevende banner | `immersief/diepte/bannerkaart.mjs` | De banner ligt in rust op niveau 2 met een korte contactschaduw en een zachte omgevingsschaduw; het beeldvlak is verzonken met een fijne binnenschaduw bovenaan. Bij aanwijzen of focus binnen de kaart komt hij 3 px omhoog en verschijnt de brede schaduw van niveau 3; de actieknop tilt licht op en zakt in bij indrukken. De hogere schaduw staat vooraf op een pseudo-element, alleen transform en opacity bewegen. De tekst noemt het niveau en de actie meldt in tekst wat zij doet. Gebruik dit voor een advertentie of aankondiging die je kunt aanklikken. |
| `bannerkaart·D2` | Uitleg als onderblad | `immersief/diepte/bannerkaart.mjs` | De banner ligt op niveau 2 op een stapel van twee vellen. Waarom zie ik dit? schuift een onderblad op niveau 3 omhoog over de banner, met een getinte sluier erachter die de rest naar achteren duwt. Escape, Sluiten of een klik op de sluier sluit het blad en zet de focus terug op de knop. Alleen transform en opacity bewegen; bij verminderde beweging staat het blad direct goed. Het blad toont de uitleg als tekst, dus de diepte is nooit het enige teken. Gebruik dit voor uitleg bij een kaart zonder de pagina te verlaten. |

<a id="hulp"></a>

### HulpPaneel en Schermhulp (`hulp`)

- **Soort:** bestaand component in `packages/ui`.
- **Catalogus:** [`componenten.html#hulp`](componenten.html#hulp).
- **Bron in `packages/ui`:**
  - [`packages/ui/src/componenten/HulpPaneel.tsx`](../packages/ui/src/componenten/HulpPaneel.tsx): `HulpPaneel`; uitgevoerd via `packages/ui/src/index.ts`.
  - [`packages/ui/src/componenten/Schermhulp.tsx`](../packages/ui/src/componenten/Schermhulp.tsx): `Schermhulp`; uitgevoerd via `packages/ui/src/index.ts`.
- **Gebruik in het product:** 231 bestanden importeren het uit `@boekhouder/ui`. Meeste treffers:
  - `apps/web/src/gemeenschap/experthulp/Prikbord.tsx` (boekhouderv3: ../apps/web/src/gemeenschap/experthulp/Prikbord.tsx) (2 treffers)
  - `apps/web/src/paginas/CryptoBoekingPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/CryptoBoekingPagina.tsx) (2 treffers)
  - `apps/web/src/paginas/InkoopScanPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/InkoopScanPagina.tsx) (2 treffers)
  - `apps/web/src/paginas/OffertesPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/OffertesPagina.tsx) (2 treffers)
  - `apps/web/src/paginas/RapportbouwerPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/RapportbouwerPagina.tsx) (2 treffers)
- **Modules met eigen script:** `tools/componenten/immersief/deel-c.mjs`, `tools/componenten/immersief/extra/hulp.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Paneel dat inschuift*; geen accent. Het hulppaneel schuift van rechts in zoals het bestaande .anim-paneel-rechts (familie overlay). Nog gelijk te trekken: Uitklappen in het paneel zoals Uitklapper 'Zachte hoogte'.

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `hulp·1` | Uitklaphulp | alleen CSS | `immersief/deel-c.mjs` | Het plusteken staat in een vaste kolom, verticaal gecentreerd op de titelregel (getekend met twee strepen, dus exact in het midden), en draait rustig naar een kruis; de tekst schuift zacht in. Voor korte uitleg bij een begrip. |
| `hulp·2` | Gestapelde vragen | alleen CSS | `immersief/deel-c.mjs` | Meerdere vragen, elk eigen animatie. Voor een helpcentrum-paneel. |
| `hulp·3` | Paneel dat inschuift **(standaard)** | alleen CSS | `immersief/extra/hulp.mjs` | Uitleg openen schuift het paneel rustig van rechts in en zet de focus op Sluiten; sluiten brengt de focus terug naar de knop. Voor de toestanden Paneel open en Paneel dicht. |
| `hulp·4` | Meer uitleg die openvouwt | alleen CSS | `immersief/extra/hulp.mjs` | Het pijltje staat in een vaste kolom op de hoogte van de regel en draait rustig om; de tekst schuift zacht in. Voor de uitklapbare extra uitleg in het paneel. |
| `hulp·5` | Schermhulp met oplichtende velden | alleen CSS | `immersief/extra/hulp.mjs` | Bij aanwijzen of toetsenbordfocus krijgt een veldbeschrijving een zachte achtergrond met een blauwe streep. Handig om de uitleg naast het formulier te lezen. |
| `hulp·6` | Let op met zachte aandacht | alleen CSS | `immersief/extra/hulp.mjs` | Eén zachte ring rond het uitroepteken als het blok in beeld komt, en opnieuw bij aanwijzen of focus; daarna staat het stil. Voor de toestand Schermhulp let-op. |
| `hulp·7` | Stappen die zich aftekenen | alleen CSS | `immersief/extra/hulp.mjs` | Een lijn trekt zich rustig van boven naar beneden en de stapnummers verschijnen een voor een. Voor schermhulp met een vaste volgorde. |
| `hulp·8` | Zoeken in de hulp | alleen CSS | `immersief/extra/hulp.mjs` | Typen dimt de onderwerpen die niet passen in plaats van ze te verbergen, zodat de lijst niet springt; het aantal wordt voorgelezen. Voor een langere schermhulp. |

**Met diepte (2).** Lagen, schaduw en hoogte; dezelfde inhoud en bediening als hierboven.

| Code | Variant | Bron | Wat het doet |
|---|---|---|---|
| `hulp·D1` | Paneel over de pagina, achter een sluier | `immersief/diepte/hulp.mjs` | Het hulppaneel ligt als venster op het hoogste niveau over de pagina: de pagina wordt kleiner, kantelt een paar graden en verdwijnt achter een getinte sluier, zodat zichtbaar blijft waar je vandaan komt. Het paneel opent met de knop Hulp bij dit scherm; Esc, de sluier of Sluiten brengt de pagina terug en de focus naar de knop. Let op: dit is een modale verkenning voor smalle schermen; het hulppaneel in het product is niet-modaal (zie de toestanden hierboven). |
| `hulp·D2` | Hulpblad dat het veld optilt | `immersief/diepte/hulp.mjs` | Niet-modaal, zoals het hulppaneel in het product: het hulpblad zweeft op niveau 3 naast het formulier, de pagina blijft bruikbaar. Kies je een onderwerp, dan tilt het bijbehorende veld op (niveau 2, met de tekst Hulp hierover en een gekleurde rand), zodat je ziet waar de uitleg over gaat. Verbergen met Esc of de sluitknop geeft de focus terug aan Hulp tonen. Voor korte uitleg bij velden, zonder de lijst of het formulier te verlaten. |

<a id="hulpknop"></a>

### HulpKnop (`hulpknop`)

- **Soort:** bestaand component in `packages/ui`.
- **Catalogus:** [`componenten.html#hulpknop`](componenten.html#hulpknop).
- **Bron in `packages/ui`:**
  - [`packages/ui/src/componenten/HulpKnop.tsx`](../packages/ui/src/componenten/HulpKnop.tsx): `HulpKnop`; uitgevoerd via `packages/ui/src/index.ts`.
- **Gebruik in het product:** 1 bestand importeert het uit `@boekhouder/ui`. Meeste treffers:
  - `apps/mobiel/src/ui.tsx` (boekhouderv3: ../apps/mobiel/src/ui.tsx) (1 treffer)
- **Omhulsel in de app:** `apps/web/src/hulp/HulpKnop.tsx` (boekhouderv3: ../apps/web/src/hulp/HulpKnop.tsx) voert een eigen `HulpKnop` uit rond die van `@boekhouder/ui`; 1 bestand gebruikt dat omhulsel (niet meegeteld hierboven).
- **Modules met eigen script:** `tools/componenten/immersief/deel-c.mjs`, `tools/componenten/immersief/extra/hulpknop.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Vraagteken wordt sluitkruis*; geen accent. Dezelfde knop sluit wat hij opende: het vraagteken wordt een kruis (familie toestand). Nog gelijk te trekken: Aanwijzen zoals 'Vraagteken dat knikt' zonder knik; het paneel opent zoals 'In de paginakop met paneel'.

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `hulpknop·1` | Draaiende baan | alleen CSS | `immersief/deel-c.mjs` | Een stip draait één keer traag rond de knop, en blijft draaien zolang je de knop aanwijst of focust. Voor de vaste hulpknop rechtsonder. |
| `hulpknop·2` | Pulserende hulp | alleen CSS | `immersief/deel-c.mjs` | Een zachte ring dijt twee keer uit zodra de knop in beeld komt (en blijft dat doen bij aanwijzen of focus); daarna toont een vaste paarse stip dat er een nieuwe tip is. Alleen gebruiken als er echt een nieuwe tip is. |
| `hulpknop·3` | Magnetische hulp | CSS + gedeelde haak `data-im-magneet` | `immersief/deel-c.mjs` | Knop trekt licht naar de cursor toe. Voor een rustige, speelse hint. |
| `hulpknop·4` | Vraagteken dat knikt | alleen CSS | `immersief/extra/hulpknop.mjs` | De standaardknop; bij aanwijzen of focus knikt het vraagteken licht en trekt zich een lijn onder Uitleg. Klein en zakelijk, geschikt voor elke paginakop. |
| `hulpknop·5` | Compact met uitlegwolk | alleen CSS | `immersief/extra/hulpknop.mjs` | Alleen het pictogram, nog steeds 44 × 44 px; bij aanwijzen of focus schuift een korte uitleg in, gekoppeld met aria-describedby. Voor smalle koppen. |
| `hulpknop·6` | In de paginakop met paneel | alleen CSS | `immersief/extra/hulpknop.mjs` | Klik of Enter laat het paneel vanuit de knop open groeien (schaal en vervaging, geen hoogte-animatie); het pijltje draait mee. Voor de toestanden In de paginakop en Paneel open. |
| `hulpknop·7` | Indrukbare knop met rimpel | CSS + gedeelde haak `data-im-rimpel` | `immersief/extra/hulpknop.mjs` | De knop veert een fractie in bij indrukken en een zachte rimpel loopt uit vanaf de klikplek; de focusring schuift naar binnen. Geeft tastbare bevestiging op een touchscherm. |
| `hulpknop·8` | Vraagteken wordt sluitkruis **(standaard)** | alleen CSS | `immersief/extra/hulpknop.mjs` | Bij openen draait het vraagteken weg en draait een kruis in op dezelfde plek: dezelfde knop sluit de uitleg weer. De uitleg verschijnt onder de knop op vaste ruimte, dus niets verspringt; Escape sluit hem weer. |

<a id="velduitleg"></a>

### VeldUitleg (`velduitleg`)

- **Soort:** bestaand component in `packages/ui`.
- **Catalogus:** [`componenten.html#velduitleg`](componenten.html#velduitleg).
- **Bron in `packages/ui`:**
  - [`packages/ui/src/componenten/VeldUitleg.tsx`](../packages/ui/src/componenten/VeldUitleg.tsx): `VeldUitlegKnop`; uitgevoerd via `packages/ui/src/index.ts`.
- **Gebruik in het product:** 1 bestand importeert het uit `@boekhouder/ui`. Meeste treffers:
  - `apps/web/src/paginas/BtwWizardStap.tsx` (boekhouderv3: ../apps/web/src/paginas/BtwWizardStap.tsx) (1 treffer)
- **Modules met eigen script:** `tools/componenten/immersief/extra/velduitleg.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Rustig met focusrand*; accent *Zachte opkomst*. Uitleg vraagt rust: geen beweging als standaard. Het accent laat de popover zacht opkomen (familie uitklappen, eenmaal per opening, kort).

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `velduitleg·1` | Rustig met focusrand **(standaard)** | alleen CSS | `immersief/extra/velduitleg.mjs` | Icoon en popover zonder beweging; met het toetsenbord krijgt het icoon een focusrand. Klikken of Enter opent, Escape sluit en zet de focus terug. De standaard. |
| `velduitleg·2` | Zachte opkomst **(accent)** | alleen CSS | `immersief/extra/velduitleg.mjs` | De popover komt in een paar tienden van een seconde op en schuift vier pixels naar zijn plek. Eenmaal per opening; voor wie de uitleg liever merkt dan mist. |
| `velduitleg·3` | Tint bij aanwijzen | alleen CSS | `immersief/extra/velduitleg.mjs` | Het icoon krijgt bij aanwijzen een lichte indigo tint, zodat duidelijk is dat het klikbaar is. Geen effect op aanraakschermen. |
| `velduitleg·4` | Pijl schuift bij aanwijzen | alleen CSS | `immersief/extra/velduitleg.mjs` | In de open popover schuift de pijl van Meer uitleg een paar pixels op bij aanwijzen of focus; de knop zelf blijft op zijn plek. |
| `velduitleg·5` | Popover naar boven | alleen CSS | `immersief/extra/velduitleg.mjs` | Voor een veld onderaan het scherm: de popover opent boven het label in plaats van eronder, zodat hij niet buiten beeld valt. |
| `velduitleg·6` | Zonder doorklik | alleen CSS | `immersief/extra/velduitleg.mjs` | Zonder uitgebreide uitleg toont de popover alleen de korte tekst en geen knop Meer uitleg. |
| `velduitleg·7` | Ring bij open | alleen CSS | `immersief/extra/velduitleg.mjs` | Het icoon behoudt een duidelijke ring zolang de popover open is, zodat zichtbaar blijft bij welk veld de uitleg hoort. |
| `velduitleg·8` | Telefoonbreedte | alleen CSS | `immersief/extra/velduitleg.mjs` | Op een smal scherm blijft de popover binnen het beeld en krijgt hij iets meer ruimte en grotere tekst; het aanraakdoel blijft 44 × 44 px. |

<a id="rapportcontainer"></a>

### RapportContainer (`rapportcontainer`)

- **Soort:** bestaand component in `packages/ui`.
- **Catalogus:** [`componenten.html#rapportcontainer`](componenten.html#rapportcontainer).
- **Bron in `packages/ui`:**
  - [`packages/ui/src/componenten/RapportContainer.tsx`](../packages/ui/src/componenten/RapportContainer.tsx): `RapportContainer`; uitgevoerd via `packages/ui/src/index.ts`.
- **Gebruik in het product:** 1 bestand importeert het uit `@boekhouder/ui`. Meeste treffers:
  - `apps/web/src/paginas/RapportAfdruk.tsx` (boekhouderv3: ../apps/web/src/paginas/RapportAfdruk.tsx) (2 treffers)
- **Modules met eigen script:** `tools/componenten/immersief/deel-c.mjs`, `tools/componenten/immersief/extra/rapportcontainer.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Leesliniaal*; geen accent. Een leesliniaal onder de regel helpt een bedrag in een rapport te volgen; cijfers zijn heilig (U6). Nog gelijk te trekken: De band heeft dezelfde tint als Tabel 'Rij en kolom lichten op'.

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `rapportcontainer·1` | Vel dat optilt | alleen CSS | `immersief/deel-c.mjs` | Rapport ligt als papier en tilt licht op bij aanwijzen of focus. Voor rapportvoorbeelden vóór afdrukken. |
| `rapportcontainer·2` | Stapel pagina's | alleen CSS | `immersief/deel-c.mjs` | Onderliggende vellen waaieren uit bij aanwijzen: toont dat het rapport meer pagina's heeft. |
| `rapportcontainer·3` | Ezelsoor | alleen CSS | `immersief/deel-c.mjs` | Omgevouwen hoek groeit bij aanwijzen. Voor een rapport dat als concept is opgeslagen. |
| `rapportcontainer·4` | Pagina's die doorschuiven | eigen script (noemt `data-pagina`) | `immersief/extra/rapportcontainer.mjs` | Vorige en Volgende schuiven de inhoud rustig opzij binnen hetzelfde vel; de voet zegt welke pagina je ziet en leest dat voor. Voor de toestand Met voet bij rapporten van meer pagina's. |
| `rapportcontainer·5` | Leesliniaal **(standaard)** | eigen script (noemt `[href='#']`) | `immersief/extra/rapportcontainer.mjs` | Bij aanwijzen of toetsenbordfocus op een bedrag legt een zachte band zich onder de hele regel, zodat het oog de regel volgt van omschrijving naar bedrag. Voor lange rapporten. |
| `rapportcontainer·6` | Leeg rapport dat zich schetst | alleen CSS | `immersief/extra/rapportcontainer.mjs` | Een vel tekent zich rustig met drie regels en kantelt een fractie bij aanwijzen of focus van de knop. Voor de toestand Leeg. |
| `rapportcontainer·7` | Breed met scrollhint | alleen CSS | `immersief/extra/rapportcontainer.mjs` | Op een smal scherm scrolt alleen de tabel; een zachte schaduw aan de rand die nog verborgen kolommen heeft, laat zien dat er meer is en verdwijnt aan het eind (geen script, geen animatie). Voor de toestand Breed. |
| `rapportcontainer·8` | Regels die inlopen | alleen CSS | `immersief/extra/rapportcontainer.mjs` | Zodra het vel in beeld komt (en opnieuw met de knop) lopen de regels een voor een in en trekt de totaallijn zich onder het resultaat. Voor het eerste tonen van een vers gegenereerd rapport. |

**Met diepte (2).** Lagen, schaduw en hoogte; dezelfde inhoud en bediening als hierboven.

| Code | Variant | Bron | Wat het doet |
|---|---|---|---|
| `rapportcontainer·D1` | Breed of A4 op het bureau | `immersief/diepte/rapportcontainer.mjs` | De toestand A4 laat het rapport zien zoals het wordt afgedrukt: het vel ligt kleiner als papier op een verzonken bureau, met een korte contactschaduw en een brede zachte schaduw (niveau 3). Kies je Breed, dan vult het vel de breedte en verdwijnt de hoge schaduw: het blijft plat op het scherm. Het overgaan beweegt alleen transform en opacity; de statusregel en het vinkje melden de keuze in tekst. Gebruik dit om te wisselen tussen lezen op het scherm en het afdrukvoorbeeld. |
| `rapportcontainer·D2` | Pagina's in de stapel | `immersief/diepte/rapportcontainer.mjs` | Drie vellen liggen in een stapel waarvan de bovenranden zichtbaar blijven, elk met de tekst Pagina n van 3. De gekozen pagina ligt voorop op niveau 2 en de andere schuiven er scherper en kleiner achter; een vinkje en de statusregel melden de keuze, dus de diepte is niet het enige teken. Een pagina die achterligt is niet bedienbaar (inert). Alleen transform en opacity bewegen. Gebruik dit om door een rapport met enkele pagina's te bladeren. |

<a id="watermerk"></a>

### Watermerk (`watermerk`)

- **Soort:** bestaand component in `packages/ui`.
- **Catalogus:** [`componenten.html#watermerk`](componenten.html#watermerk).
- **Bron in `packages/ui`:**
  - [`packages/ui/src/componenten/Watermerk.tsx`](../packages/ui/src/componenten/Watermerk.tsx): `Watermerk`; uitgevoerd via `packages/ui/src/index.ts`.
- **Gebruik in het product:** 5 bestanden importeren het uit `@boekhouder/ui`. Meeste treffers:
  - `apps/web/src/paginas/BriefEditor.tsx` (boekhouderv3: ../apps/web/src/paginas/BriefEditor.tsx) (1 treffer)
  - `apps/web/src/paginas/FactuurPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/FactuurPagina.tsx) (1 treffer)
  - `apps/web/src/paginas/JaarrekeningPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/JaarrekeningPagina.tsx) (1 treffer)
  - `apps/web/src/paginas/OffertesPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/OffertesPagina.tsx) (1 treffer)
  - `apps/web/src/paginas/RapportAfdruk.tsx` (boekhouderv3: ../apps/web/src/paginas/RapportAfdruk.tsx) (1 treffer)
- **Modules met eigen script:** `tools/componenten/immersief/deel-c.mjs`, `tools/componenten/immersief/extra/watermerk.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Conceptwatermerk*; accent *Van concept naar vastgesteld*. Het conceptwatermerk staat stil: het vertelt de status, beweging voegt niets toe.

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `watermerk·1` | Conceptwatermerk **(standaard)** | alleen CSS | `immersief/deel-c.mjs` | Rustig rood watermerk over het vel. Voor elk document dat nog niet definitief is. |
| `watermerk·2` | Stempel definitief | alleen CSS | `immersief/deel-c.mjs` | Stempel valt met een kleine veer op het vel. Voor het moment dat een mens een rapport vaststelt. |
| `watermerk·3` | Zachte merkgolf | alleen CSS | `immersief/deel-c.mjs` | Verloopwatermerk deint twee keer traag. Voor voorbeelddocumenten in een sjabloonkiezer. |
| `watermerk·4` | Vertrouwelijk als patroon | alleen CSS | `immersief/extra/watermerk.mjs` | Het woord VERTROUWELIJK herhaalt zich klein en schuin over het hele vel en vloeit zacht in; moeilijker weg te knippen dan één groot merk. De status staat ook in de toegankelijke naam. |
| `watermerk·5` | Watermerk dat wijkt bij lezen | alleen CSS | `immersief/extra/watermerk.mjs` | Bij aanwijzen of focus wordt het watermerk lichter en schuift het een fractie naar achteren, zodat de tekst beter leest; daarna komt het terug. Het blijft altijd zichtbaar. |
| `watermerk·6` | Klein hoeklint | alleen CSS | `immersief/extra/watermerk.mjs` | Een klein lint in de hoek in plaats van een groot merk, voor lijsten en miniaturen; bij aanwijzen of focus glijdt er één lichtstreep over. Voor de toestand Klein. |
| `watermerk·7` | Van concept naar vastgesteld **(accent)** | eigen script (noemt `[role=status]`) | `immersief/extra/watermerk.mjs` | Alleen na de klik van een mens lost het conceptmerk zacht op en verschijnt een groen stempel; de status staat ook als tekst. Terug naar concept zet het merk weer terug. |
| `watermerk·8` | Groot merk met lichtstreep | alleen CSS | `immersief/extra/watermerk.mjs` | Groot watermerk waarover één keer een zachte blauw-paarse glans veegt als het in beeld komt, en opnieuw bij aanwijzen of focus. Voor voorbeelddocumenten in een sjabloonkiezer. |

<a id="briefdocument"></a>

### BriefDocument (`briefdocument`)

- **Soort:** bestaand component in `packages/ui`.
- **Catalogus:** [`componenten.html#briefdocument`](componenten.html#briefdocument).
- **Bron in `packages/ui`:**
  - [`packages/ui/src/componenten/BriefDocument.tsx`](../packages/ui/src/componenten/BriefDocument.tsx): `BriefDocument`, `Adresblok`; uitgevoerd via `packages/ui/src/index.ts`.
- **Gebruik in het product:** 4 bestanden importeren het uit `@boekhouder/ui`. Meeste treffers:
  - `apps/web/src/paginas/BriefEditor.tsx` (boekhouderv3: ../apps/web/src/paginas/BriefEditor.tsx) (1 treffer)
  - `apps/web/src/paginas/BriefEnMemoPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/BriefEnMemoPagina.tsx) (1 treffer)
  - `apps/web/src/paginas/BriefZoneEditor.tsx` (boekhouderv3: ../apps/web/src/paginas/BriefZoneEditor.tsx) (1 treffer)
  - `apps/web/src/paginas/SjabloonRender.tsx` (boekhouderv3: ../apps/web/src/paginas/SjabloonRender.tsx) (1 treffer)
- **Modules met eigen script:** `tools/componenten/immersief/deel-c.mjs`, `tools/componenten/immersief/extra/briefdocument.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Verzenden vraagt bevestiging*; geen accent. Verzenden vraagt altijd een bevestiging van precies wat er gaat (I7); dat is het gedrag dat elke brief nodig heeft (familie zware handeling). Nog gelijk te trekken: Het vel ligt stil op het bureau zoals 'Vel op het bureau'.

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `briefdocument·1` | Brief vouwt open | eigen script (noemt `data-im-c-brief`, `data-im-c-brief-dicht`, `im-c-brief`) | `immersief/deel-c.mjs` | De brief ligt dichtgevouwen met een duidelijke knop Brief openen; klik, tik of Enter vouwt de flap weg en de regels verschijnen een voor een. Werkt niet alleen met aanwijzen. Voor het voorbeeld vóór verzenden (verzenden blijft een menselijke klik). |
| `briefdocument·2` | Uit de envelop | eigen script (noemt `data-im-c-envelop`, `im-c-envelop-tekst`, `im-c-envelopvak`) | `immersief/deel-c.mjs` | Een zichtbare knop onder de envelop zegt wat je moet doen; klik, tik of Enter schuift de brief eruit en de knop wordt Terug in de envelop. Aanwijzen laat de brief alleen even opveren als hint. Voor een lijst met verstuurde correspondentie. |
| `briefdocument·3` | Memo openen | alleen CSS | `immersief/extra/briefdocument.mjs` | De kop is zichtbaar; de knop Memo openen laat de inhoud rustig verschijnen en heet daarna Memo inklappen. Voor een lijst met interne memo's. |
| `briefdocument·4` | Briefhoofd dat zich opbouwt | alleen CSS | `immersief/extra/briefdocument.mjs` | Eerst staan er grijze plaatshouders; Voorbeeld tonen laat het logo letter voor letter inkleuren en de tekst verschijnen. Voor de toestand Met logo bij het kiezen van een sjabloon. |
| `briefdocument·5` | Pagina omslaan | eigen script (noemt `[role=status]`) | `immersief/extra/briefdocument.mjs` | De knop slaat de pagina om als in een boek (draaiing om de linkerrand); de verborgen pagina is inert, dus de focus komt er niet. Voor de toestand Pagina 2. |
| `briefdocument·6` | Samenvoegvelden markeren | alleen CSS | `immersief/extra/briefdocument.mjs` | De knop legt na elkaar een zachtgele markering onder elk veld dat uit de administratie komt, zodat je vóór verzenden ziet wat er automatisch is ingevuld. Nogmaals klikken haalt de markering weg. |
| `briefdocument·7` | Verzenden vraagt bevestiging **(standaard)** | eigen script (noemt `[role=status]`) | `immersief/extra/briefdocument.mjs` | Versturen… opent eerst rustig een bevestiging die zegt wat er precies gaat en waarheen; pas na Ja, versturen gaat het (in dit voorbeeld niets). Verzenden blijft altijd een menselijke handeling. |
| `briefdocument·8` | Adres ontbreekt | eigen script (noemt `[role=status]`) | `immersief/extra/briefdocument.mjs` | Het lege adresvak is gestippeld en geel; bij aanwijzen of focus van de knop licht het vak op, zodat je ziet waar de knop over gaat. Klikken vult het adres zacht in. Voor de toestand Zonder adres. |

**Met diepte (2).** Lagen, schaduw en hoogte; dezelfde inhoud en bediening als hierboven.

| Code | Variant | Bron | Wat het doet |
|---|---|---|---|
| `briefdocument·D1` | Vel op het bureau | `immersief/diepte/briefdocument.mjs` | De brief ligt als vel papier op een verzonken bureauvlak met een fijne binnenschaduw bovenaan en een lage contactschaduw (niveau 1). Bij oppakken komt het vel 8 px omhoog, wordt iets groter en krijgt een lichte kanteling en de brede schaduw van niveau 4; de hogere schaduw staat vooraf op een pseudo-element en alleen transform en opacity bewegen. De tekst onder het vel noemt het niveau. Gebruik dit voor een brief of memo die je in de voorbeeldweergave wilt laten uitkomen boven de omgeving. |
| `briefdocument·D2` | Bijlage over de brief | `immersief/diepte/briefdocument.mjs` | De brief ligt op niveau 2 boven een stapel van twee vellen. De bijlage schuift als zwevend blad (niveau 3) over de brief, die een lichte sluier krijgt. Escape of de knop Bijlage sluiten haalt haar weg en zet de focus terug op de opener. Alleen transform en opacity bewegen. Gebruik dit voor een brief met bijlagen die je naast de tekst wilt kunnen bekijken. |

<a id="grafiek"></a>

### Grafiek (`grafiek`)

- **Soort:** bestaand component in `packages/ui`.
- **Catalogus:** [`componenten.html#grafiek`](componenten.html#grafiek).
- **Bron in `packages/ui`:**
  - [`packages/ui/src/grafiek/Grafiek.tsx`](../packages/ui/src/grafiek/Grafiek.tsx): `Grafiek`; uitgevoerd via `packages/ui/src/index.ts`.
- **Gebruik in het product:** 3 bestanden importeren het uit `@boekhouder/ui`. Meeste treffers:
  - `apps/mobiel/src/Rapportages.tsx` (boekhouderv3: ../apps/mobiel/src/Rapportages.tsx) (1 treffer)
  - `apps/web/src/paginas/LiquiditeitVooruitblikPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/LiquiditeitVooruitblikPagina.tsx) (1 treffer)
  - `apps/web/src/paginas/RapportbouwerPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/RapportbouwerPagina.tsx) (1 treffer)
- **Omhulsel in de app:** `apps/web/src/widgets/Grafiek.tsx` (boekhouderv3: ../apps/web/src/widgets/Grafiek.tsx) voert een eigen `Grafiek` uit rond die van `@boekhouder/ui`; 2 bestanden gebruiken dat omhulsel (niet meegeteld hierboven).
- **Modules met eigen script:** `tools/componenten/immersief/deel-c.mjs`, `tools/componenten/immersief/extra/grafiek.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Groeiende staven*; geen accent. Staven groeien eenmaal bij het eerste tonen en één staaf licht op bij aanwijzen (familie inhoud verschijnt). Nog gelijk te trekken: Lijn en donut tekenen zich op dezelfde maat (eenmaal, hoogstens 600 ms, categorie grafieken).

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `grafiek·1` | Groeiende staven **(standaard)** | alleen CSS | `immersief/deel-c.mjs` | Staven groeien gestaffeld op; aanwijzen licht één staaf uit. Voor omzet per maand op het dashboard. |
| `grafiek·2` | Lijn die zichzelf tekent | CSS + gedeelde haak `data-im-spot` | `immersief/deel-c.mjs` | Lijn tekent zich via stroke-dashoffset, daarna vloeit het vlak in; een verticale draad volgt de cursor. Voor saldoverloop. |
| `grafiek·3` | Donut die inzwaait | alleen CSS | `immersief/deel-c.mjs` | Segmenten zwaaien na elkaar in. Voor een kostenverdeling met hoogstens vijf delen. |
| `grafiek·4` | Kerncijfer met sparkline | CSS + gedeelde haak `data-im-tel` | `immersief/deel-c.mjs` | Bedrag telt op en de minilijn tekent zich. Voor een tegel met één kerncijfer. |
| `grafiek·5` | Leeg met schetsende assen | alleen CSS | `immersief/extra/grafiek.mjs` | De assen tekenen zich rustig en een gestippelde schets van een lijn vloeit in, zodat je herkent welke grafiek hier komt. Voor de toestand Leeg. |
| `grafiek·6` | Fout met opnieuw proberen | eigen script (noemt `[role=status]`) | `immersief/extra/grafiek.mjs` | Opnieuw laat het pijltje één rustige slag draaien en meldt in een statusregel wat er gebeurt; de foutmelding blijft staan tot er echt gegevens zijn. Voor de toestand Fout. |
| `grafiek·7` | Twee reeksen met legendafilter | alleen CSS | `immersief/extra/grafiek.mjs` | Staven groeien gestaffeld op; een klik op een legendalabel laat die reeks zacht vervagen en het label wordt doorgestreept (niet alleen kleur). Voor het vergelijken van omzet en kosten. |
| `grafiek·8` | Horizontale balken met bedragen | alleen CSS | `immersief/extra/grafiek.mjs` | Balken schuiven van links in, met het bedrag erboven als tekst, zodat lange namen en bedragen ook op een telefoon passen. Voor een kostenverdeling met meer dan vijf posten. |

<a id="kleurkiezer"></a>

### KleurKiezer (`kleurkiezer`)

- **Soort:** bestaand component in `packages/ui`.
- **Catalogus:** [`componenten.html#kleurkiezer`](componenten.html#kleurkiezer).
- **Bron in `packages/ui`:**
  - [`packages/ui/src/grafiek/KleurKiezer.tsx`](../packages/ui/src/grafiek/KleurKiezer.tsx): `KleurKiezer`; uitgevoerd via `packages/ui/src/index.ts`.
- **Gebruik in het product:** 1 bestand importeert het uit `@boekhouder/ui`. Meeste treffers:
  - `apps/web/src/paginas/RapportbouwerPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/RapportbouwerPagina.tsx) (1 treffer)
- **Modules met eigen script:** `tools/componenten/immersief/deel-c.mjs`, `tools/componenten/immersief/extra/kleurkiezer.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Contrast dat meerekent*; geen accent. Het meerekenende contrast voorkomt een onleesbare huisstijl; dat is de nuttigste terugkoppeling (familie invoerhulp). Nog gelijk te trekken: Het voorbeeld volgt de kleur zoals 'Stalen met live voorbeeld'.

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `kleurkiezer·1` | Stalen met live voorbeeld | eigen script (noemt `im-c-kleur`) | `immersief/deel-c.mjs` | Het verloop bovenaan volgt direct de gekozen staal. Voor huisstijl van facturen. |
| `kleurkiezer·2` | Eigen kleur | eigen script (noemt `[type=color]`, `im-c-kleur`) | `immersief/deel-c.mjs` | Vrije kleur met live verloop en hexwaarde. De tekst staat op een effen vlak in de gekozen kleur en wordt donker als de kleur te licht is voor witte tekst. |
| `kleurkiezer·3` | Kleurwiel | alleen CSS | `immersief/deel-c.mjs` | Wiel dat één keer rustig ronddraait als inleiding op de kleurinstellingen; puur decoratief, niet bedienbaar. |
| `kleurkiezer·4` | Kleur met live minigrafiek | eigen script (noemt `[type=color]`) | `immersief/extra/kleurkiezer.mjs` | Naast de kleurrij staat een minigrafiek die de gekozen kleur direct en vloeiend overneemt, zodat je de kleur ziet zoals hij in een rapport komt. |
| `kleurkiezer·5` | Contrast dat meerekent **(standaard)** | eigen script (noemt `[role=status]`, `[type=color]`) | `immersief/extra/kleurkiezer.mjs` | Bij elke kleurwijziging rekent de kiezer de contrastverhouding met witte tekst uit (WCAG-formule) en toont die als getal met voldoet of te weinig; de kleur van het label is een extra, niet de enige aanwijzing. |
| `kleurkiezer·6` | Terug naar standaard | eigen script (noemt `[role=status]`, `[type=color]`) | `immersief/extra/kleurkiezer.mjs` | Standaard laat de staal vloeiend terugkleuren naar het palet, met één lichtstreep als bevestiging en een hint die rustig verschijnt. Voor de toestanden Eigen kleur en Terug naar standaard. |
| `kleurkiezer·7` | Meerdere reeksen met voorbeeld | eigen script (noemt `[type=color]`) | `immersief/extra/kleurkiezer.mjs` | Een gegroepeerde staafgrafiek boven de drie kleurrijen kleurt direct mee, zodat je ziet of de reeksen genoeg van elkaar verschillen. Voor de toestand Meerdere reeksen. |
| `kleurkiezer·8` | Kleurcode kopiëren | eigen script (noemt `[role=status]`, `[type=color]`) | `immersief/extra/kleurkiezer.mjs` | De kopieerknop zet de code op het klembord; het pictogram wisselt rustig naar een getekend vinkje en een statusregel bevestigt het. Lukt kopiëren niet, dan zegt de regel dat. Voor het overnemen van de huiskleur in een ander programma. |

<a id="sleepzones"></a>

### SleepZones (`sleepzones`)

- **Soort:** bestaand component in `packages/ui`.
- **Catalogus:** [`componenten.html#sleepzones`](componenten.html#sleepzones).
- **Bron in `packages/ui`:**
  - [`packages/ui/src/componenten/SleepZones.tsx`](../packages/ui/src/componenten/SleepZones.tsx): `SleepZones`; uitgevoerd via `packages/ui/src/index.ts`.
- **Gebruik in het product:** 3 bestanden importeren het uit `@boekhouder/ui`. Meeste treffers:
  - `apps/web/src/app/IkWilAanpassen.tsx` (boekhouderv3: ../apps/web/src/app/IkWilAanpassen.tsx) (0 treffers)
  - `apps/web/src/app/MenuAanpassen.tsx` (boekhouderv3: ../apps/web/src/app/MenuAanpassen.tsx) (0 treffers)
  - `apps/web/src/widgets/WidgetAanpassen.tsx` (boekhouderv3: ../apps/web/src/widgets/WidgetAanpassen.tsx) (0 treffers)
- **Modules met eigen script:** `tools/componenten/immersief/deel-c.mjs`, `tools/componenten/immersief/extra/sleepzones.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Oppakken en verzinken*; geen accent. Een opgepakte regel komt los en zakt terug op zijn plek; zo is slepen te volgen (familie sorteren). Nog gelijk te trekken: Met het toetsenbord zoals 'Volgorde met het toetsenbord'.

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `sleepzones·1` | Ademende zone | eigen script (noemt `[type=file]`, `data-im-c-kies`, `im-c-zone`) | `immersief/deel-c.mjs` | Rand ademt twee keer zacht en de pijl wiebelt; bij aanwijzen, focus of slepen gaan ze door; bij slepen kleurt en groeit de zone. Klik, tik, Enter of Spatie opent de bestandskiezer. Voor de scaninbox. |
| `sleepzones·2` | Aantrekkend spotlicht | eigen script (noemt `[type=file]`, `data-im-c-kies`, `im-c-zone`); haken `data-im-spot`, `data-im-tilt` | `immersief/deel-c.mjs` | Een zachte lichtvlek (alleen bij aanwijzen, focus of slepen) en een lichte kanteling volgen de cursor, alsof de zone het bestand aantrekt; klik, tik, Enter of Spatie opent de bestandskiezer. Voor bankimport. |
| `sleepzones·3` | Bezig met uploaden | eigen script (noemt `im-c-zone`) | `immersief/deel-c.mjs` | Voortgangsbalk met verloop vult zich. Voor de toestand direct na loslaten. |
| `sleepzones·4` | Klaar | eigen script (noemt `im-c-zone`) | `immersief/deel-c.mjs` | Vinkje tekent zich. Na upload; de bonnen worden niet automatisch geboekt. |
| `sleepzones·5` | Volgorde met het toetsenbord | eigen script (noemt `[role=status]`) | `immersief/extra/sleepzones.mjs` | Een opgepakte regel komt zacht los van de lijst (schaduw, lichte kanteling); verplaatsen schuift de andere regels vloeiend mee in plaats van te springen, en elke stap wordt voorgelezen. Voor de toestanden Gevuld en Toetsenbord. |
| `sleepzones·6` | Slepen tussen twee zones | eigen script (noemt `[role=status]`) | `immersief/extra/sleepzones.mjs` | Echte sleepbeweging: de zone onder de aanwijzer kleurt zacht in en het gesleepte item wordt half doorzichtig. Klik of Enter verplaatst ook, zodat het zonder muis werkt. Voor de toestand Actief slepen. |
| `sleepzones·7` | Volle zone met zachte weigering | eigen script (noemt `[role=status]`) | `immersief/extra/sleepzones.mjs` | Een item toevoegen aan een volle zone geeft een kleine duw, een rode rand en een foutregel die rustig inschuift; er verdwijnt niets. Voor de toestand Vol. |
| `sleepzones·8` | Toetsen die meedrukken | eigen script (noemt `[role=status]`) | `immersief/extra/sleepzones.mjs` | Onder de zone staan de toetsen; elke toets die je indrukt, drukt op het scherm zichtbaar mee. Zo leer je de bediening zonder handleiding. Voor de toestand Toetsenbord. |

**Met diepte (2).** Lagen, schaduw en hoogte; dezelfde inhoud en bediening als hierboven.

| Code | Variant | Bron | Wat het doet |
|---|---|---|---|
| `sleepzones·D1` | Oppakken en verzinken **(standaard)** | `immersief/diepte/sleepzones.mjs` | Een regel ligt in rust op niveau 1. Opgepakt wordt hij iets groter en krijgt hij de hoge schaduw van een zwevend vlak, terwijl de doelzone verzinkt: donkerder vlak, diepe binnenschaduw bovenaan en een rand in de hoofdkleur met de tekst Laat hier los. Is het rapport vol, dan kleurt de rand rood en meldt de tekst dat. De hogere schaduw en de diepe kuil staan vooraf op pseudo-elementen; alleen transform en opacity bewegen. Gebruik dit voor slepen tussen twee gebieden. |
| `sleepzones·D2` | Lade met verzonken plekken | `immersief/diepte/sleepzones.mjs` | De voorraad ligt als een opgetild paneel (niveau 2) boven een lager gelegen vak met drie verzonken plekken. Een regel in een plek ligt als een los blad in de kuil; bij het plaatsen zakt hij uit lichte zweving op zijn plek, de kuil wordt dieper en de teller telt mee. Is alles bezet, dan toont de teller het label Vol. Alleen transform en opacity bewegen. Gebruik dit voor een beperkt aantal plekken met een voorraad. |

<a id="knop-varianten"></a>

### Knop: link, alleen-icoon, gedrukt en rij (`knop-varianten`)

- **Soort:** bestaand component in `packages/ui`.
- **Catalogus:** [`componenten.html#knop-varianten`](componenten.html#knop-varianten).
- **Bron in `packages/ui`:**
  - [`packages/ui/src/componenten/Knop.tsx`](../packages/ui/src/componenten/Knop.tsx): `Knop`; uitgevoerd via `packages/ui/src/index.ts`.
- **Gebruik in het product:** 540 bestanden importeren het uit `@boekhouder/ui`. Meeste treffers:
  - `apps/mobiel/src/Scannen.tsx` (boekhouderv3: ../apps/mobiel/src/Scannen.tsx) (71 treffers)
  - `apps/mobiel/src/Instellingen.tsx` (boekhouderv3: ../apps/mobiel/src/Instellingen.tsx) (59 treffers)
  - `apps/mobiel/src/Gemeenschap.tsx` (boekhouderv3: ../apps/mobiel/src/Gemeenschap.tsx) (58 treffers)
  - `apps/mobiel/src/Postvak.tsx` (boekhouderv3: ../apps/mobiel/src/Postvak.tsx) (58 treffers)
  - `apps/mobiel/src/Codes.tsx` (boekhouderv3: ../apps/mobiel/src/Codes.tsx) (53 treffers)
- **Modules met eigen script:** `tools/componenten/immersief/extra/knop-varianten.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Fysieke druk*; geen accent. Dezelfde korte indruk als de standaard van Knop; link, alleen-icoon, gedrukt en rij reageren daarmee gelijk aan elke andere knop (familie aanwijzen).

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `knop-varianten·1` | Fysieke druk **(standaard)** | eigen script (noemt `[aria-pressed="true"]`) | `immersief/extra/knop-varianten.mjs` | Alle vier de vormen geven bij indrukken dezelfde korte indruk (120 ms) als de gewone Knop; verder bewegen ze niet. De rustige basis voor elke plek. |
| `knop-varianten·2` | Meer en minder klapt uit | alleen CSS | `immersief/extra/knop-varianten.mjs` | De linkknop in een zin klapt de rest van de uitleg ter plaatse uit (220 ms) en heet daarna minder; aria-expanded en aria-controls volgen de stand. |
| `knop-varianten·3` | Alleen-icoon met tooltip | alleen CSS | `immersief/extra/knop-varianten.mjs` | Bij aanwijzen of toetsenbordfocus komt de naam van de knop als tooltip op (160 ms). De naam staat alleen in aria-label (de tooltip is voor het oog en verborgen voor hulpsoftware, dus geen dubbele naam); Escape sluit de tooltip en de tooltip blijft aanwijsbaar. |
| `knop-varianten·4` | Gedrukt met vulling | eigen script (noemt `[aria-pressed="true"]`) | `immersief/extra/knop-varianten.mjs` | Aanzetten laat de primaire vulling in 200 ms van links over de knop schuiven; uitzetten trekt haar terug. De stand staat in aria-pressed. |
| `knop-varianten·5` | Segment met glijdende markering | eigen script (noemt `[aria-pressed="true"]`) | `immersief/extra/knop-varianten.mjs` | Gedrukte knoppen als segmentkeuze: het witte vlak glijdt in 220 ms naar de gekozen knop, zoals de markering van Tabs en Keuzevelden. |
| `knop-varianten·6` | Rij tilt op | alleen CSS | `immersief/extra/knop-varianten.mjs` | Een klikbare rij tilt bij aanwijzen of focus één stap op met een zachte schaduw (160 ms). Voor kaarten en rijen die naar een detail gaan. |
| `knop-varianten·7` | Rij met pijl die meeschuift | alleen CSS | `immersief/extra/knop-varianten.mjs` | De pijl achteraan schuift bij aanwijzen of focus een paar pixels mee en wijst de weg; de rij zelf blijft liggen. Voor lijsten in dichte schermen. |
| `knop-varianten·8` | Filterchips met vinkje | eigen script (noemt `[aria-pressed="true"]`) | `immersief/extra/knop-varianten.mjs` | Een gedrukte chip krijgt een vinkje dat in 180 ms opkomt, zodat de stand niet alleen aan kleur hangt; een regel eronder noemt het aantal actieve filters. |

<a id="uitklapkop"></a>

### Uitklapkop (`uitklapkop`)

- **Soort:** bestaand component in `packages/ui`.
- **Catalogus:** [`componenten.html#uitklapkop`](componenten.html#uitklapkop).
- **Bron in `packages/ui`:**
  - [`packages/ui/src/componenten/Uitklapkop.tsx`](../packages/ui/src/componenten/Uitklapkop.tsx): `Uitklapkop`; uitgevoerd via `packages/ui/src/index.ts`.
- **Gebruik in het product:** 9 bestanden importeren het uit `@boekhouder/ui`. Meeste treffers:
  - `apps/web/src/paginas/PrivacyTellingen.tsx` (boekhouderv3: ../apps/web/src/paginas/PrivacyTellingen.tsx) (2 treffers)
  - `apps/web/src/paginas/StrippenkaartenPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/StrippenkaartenPagina.tsx) (2 treffers)
  - `apps/mobiel/src/HubBeheer.tsx` (boekhouderv3: ../apps/mobiel/src/HubBeheer.tsx) (1 treffer)
  - `apps/web/src/paginas/BtwAangiftePagina.tsx` (boekhouderv3: ../apps/web/src/paginas/BtwAangiftePagina.tsx) (1 treffer)
  - `apps/web/src/paginas/BtwControleStap.tsx` (boekhouderv3: ../apps/web/src/paginas/BtwControleStap.tsx) (1 treffer)
- **Modules met eigen script:** `tools/componenten/immersief/extra/uitklapkop.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Zachte hoogte*; geen accent. Dezelfde beweging als Uitklapper: het paneel vervaagt in en de chevron draait mee (familie uitklappen).

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `uitklapkop·1` | Zachte hoogte **(standaard)** | alleen CSS | `immersief/extra/uitklapkop.mjs` | Het paneel komt in 220 ms op met een kleine verschuiving en de chevron draait mee, net als bij Uitklapper. Voor uitleg en details die niet altijd nodig zijn. |
| `uitklapkop·2` | Meta telt mee | eigen script (noemt `[type=checkbox]`) | `immersief/extra/uitklapkop.mjs` | De telling naast de titel rolt kort (180 ms) zodra een signalering wordt afgevinkt; het getal staat altijd als tekst in de knop. Voor koppen met een open aantal. |
| `uitklapkop·3` | Kop blijft staan bij scrollen | alleen CSS | `immersief/extra/uitklapkop.mjs` | In een scrollende lijst blijft de kop bovenaan staan; pas als de inhoud eronder doorschuift, verschijnt een zachte schaduw. Voor lange panelen in een vak met vaste hoogte. |
| `uitklapkop·4` | Alles openen en sluiten | alleen CSS | `immersief/extra/uitklapkop.mjs` | Eén knop opent of sluit alle koppen tegelijk; elke kop klapt met dezelfde zachte beweging. Voor instellingen met veel groepen. |
| `uitklapkop·5` | Eén tegelijk open | alleen CSS | `immersief/extra/uitklapkop.mjs` | Openen van een kop sluit de andere, zodat de lijst kort blijft. Voor veelgestelde vragen en uitleg. |
| `uitklapkop·6` | Uitgeschakeld met reden | alleen CSS | `immersief/extra/uitklapkop.mjs` | De kop blijft focusbaar (aria-disabled); activeren toont zonder beweging de reden onder de kop. Voor onderdelen die nog niet kunnen. |
| `uitklapkop·7` | Getinte kop als open | alleen CSS | `immersief/extra/uitklapkop.mjs` | Een open kop krijgt een zachte tint en een accentlijn links die in 220 ms ingroeit; de stand staat ook in aria-expanded en de draaiende pijl. |
| `uitklapkop·8` | Samenvatting als dicht | alleen CSS | `immersief/extra/uitklapkop.mjs` | In dichte stand staat onder de titel een samenvatting van de inhoud; bij openen vervaagt die en komt de volledige inhoud. Voor groepen die je meestal alleen hoeft te zien. |

<a id="keuzevelden"></a>

### Selectievakje, Keuzerondje en Schakelaar (`keuzevelden`)

- **Soort:** bestaand component in `packages/ui`.
- **Catalogus:** [`componenten.html#keuzevelden`](componenten.html#keuzevelden).
- **Bron in `packages/ui`:**
  - [`packages/ui/src/componenten/Selectievakje.tsx`](../packages/ui/src/componenten/Selectievakje.tsx): `Selectievakje`; uitgevoerd via `packages/ui/src/index.ts`.
  - [`packages/ui/src/componenten/Keuzevelden.tsx`](../packages/ui/src/componenten/Keuzevelden.tsx): `Keuzerondje`, `Keuzerondjegroep`; uitgevoerd via `packages/ui/src/index.ts`.
  - [`packages/ui/src/componenten/Schakelaar.tsx`](../packages/ui/src/componenten/Schakelaar.tsx): `Schakelaar`; uitgevoerd via `packages/ui/src/index.ts`.
- **Gebruik in het product:** 242 bestanden importeren het uit `@boekhouder/ui`. Meeste treffers:
  - `apps/web/src/paginas/ToegangWizard.tsx` (boekhouderv3: ../apps/web/src/paginas/ToegangWizard.tsx) (8 treffers)
  - `apps/web/src/paginas/AdministratieFormulier.tsx` (boekhouderv3: ../apps/web/src/paginas/AdministratieFormulier.tsx) (7 treffers)
  - `apps/web/src/paginas/RechtsvormWizard.tsx` (boekhouderv3: ../apps/web/src/paginas/RechtsvormWizard.tsx) (7 treffers)
  - `apps/web/src/paginas/LedenContributiePagina.tsx` (boekhouderv3: ../apps/web/src/paginas/LedenContributiePagina.tsx) (5 treffers)
  - `apps/web/src/widgets/MaakWidget.tsx` (boekhouderv3: ../apps/web/src/widgets/MaakWidget.tsx) (5 treffers)
- **Modules met eigen script:** `tools/componenten/immersief/extra/keuzevelden.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Vinkje, punt en standtekst*; geen accent. Neemt de standaarden van Selectievakje (tekenend vinkje), Keuzerondjes (punt groeit) en Schakelaar (standtekst schuift mee) samen over, zodat de drie velden overal gelijk reageren (familie selecteren).

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `keuzevelden·1` | Vinkje, punt en standtekst **(standaard)** | eigen script (noemt `[type=checkbox]`) | `immersief/extra/keuzevelden.mjs` | De drie samen in hun vaste beweging: het vinkje tekent zich, het punt groeit en bij de schakelaar schuift de standtekst Aan of Uit mee (alle drie 180 ms). De stand hangt nooit alleen aan kleur. |
| `keuzevelden·2` | Fout na verlaten en herstel | eigen script (noemt `[type=checkbox]`) | `immersief/extra/keuzevelden.mjs` | De melding start verborgen en valt pas zacht in (200 ms) na het verlaten van het vakje zonder vinkje of na Verder; een altijd aanwezige live-regio meldt het. Aanvinken verbergt de fout en toont In orde. Voor verplichte akkoorden. |
| `keuzevelden·3` | Hele label als aanraakvlak | eigen script (noemt `[type=checkbox]`) | `immersief/extra/keuzevelden.mjs` | Het hele label (44 px) krijgt bij aanwijzen of focus een zachte tint en geeft bij indrukken een korte indruk van 100 ms; zo is duidelijk dat de hele regel klikbaar is. |
| `keuzevelden·4` | Hoofdvakje met groep | eigen script (noemt `[type=checkbox]`) | `immersief/extra/keuzevelden.mjs` | Het hoofdvakje toont gemengd (streepje) als een deel is aangevinkt en zet de hele groep in één keer aan of uit. Voor lijsten van gelijke keuzes. |
| `keuzevelden·5` | Keuzerondje met toelichting | alleen CSS | `immersief/extra/keuzevelden.mjs` | Onder het gekozen rondje komt een korte toelichting op (200 ms); de andere verdwijnt. Voor keuzes waarvan het gevolg niet uit het label blijkt. |
| `keuzevelden·6` | Schakelaar met bewaard | eigen script (noemt `[type=checkbox]`) | `immersief/extra/keuzevelden.mjs` | Een instelling die direct geldt, bevestigt op de regel zelf met een vinkje en Bewaard; na enkele seconden verdwijnt de bevestiging weer. |
| `keuzevelden·7` | Uitgeschakeld met reden | eigen script (noemt `[type=checkbox]`) | `immersief/extra/keuzevelden.mjs` | De uitgeschakelde schakelaar noemt zonder beweging waarom hij niet kan; de reden is via aria-describedby aan het veld gekoppeld. |
| `keuzevelden·8` | Segment van keuzerondjes | alleen CSS | `immersief/extra/keuzevelden.mjs` | Een groep keuzerondjes als segment: het witte vlak glijdt in 220 ms naar de keuze; pijltjestoetsen werken native. Voor drie korte, gelijkwaardige opties. |

<a id="tabs"></a>

### Tabs (`tabs`)

- **Soort:** bestaand component in `packages/ui`.
- **Catalogus:** [`componenten.html#tabs`](componenten.html#tabs).
- **Bron in `packages/ui`:**
  - [`packages/ui/src/componenten/Tabs.tsx`](../packages/ui/src/componenten/Tabs.tsx): `Tabs`; uitgevoerd via `packages/ui/src/index.ts`.
- **Gebruik in het product:** 33 bestanden importeren het uit `@boekhouder/ui`. Meeste treffers:
  - `apps/mobiel/src/Gemeenschap.tsx` (boekhouderv3: ../apps/mobiel/src/Gemeenschap.tsx) (1 treffer)
  - `apps/mobiel/src/HubBeheer.tsx` (boekhouderv3: ../apps/mobiel/src/HubBeheer.tsx) (1 treffer)
  - `apps/mobiel/src/Postvak.tsx` (boekhouderv3: ../apps/mobiel/src/Postvak.tsx) (1 treffer)
  - `apps/web/src/gemeenschap/AdminPage.tsx` (boekhouderv3: ../apps/web/src/gemeenschap/AdminPage.tsx) (1 treffer)
  - `apps/web/src/gemeenschap/ChatAuth.tsx` (boekhouderv3: ../apps/web/src/gemeenschap/ChatAuth.tsx) (1 treffer)
- **Modules met eigen script:** `tools/componenten/immersief/extra/tabs.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Glijdende onderstreping*; geen accent. Dezelfde glijdende onderstreping als Tabbladen: de markering van de actieve plek glijdt naar de gekozen tab (familie actieve plek).

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `tabs·1` | Glijdende onderstreping **(standaard)** | eigen script (noemt `[aria-selected="true"]`, `[role=tab]`, `[role=tablist]`) | `immersief/extra/tabs.mjs` | De onderstreping glijdt in 240 ms naar de gekozen tab (alleen transform), zoals bij Tabbladen. Pijltjes, Home en End werken; de stand staat in aria-selected en niet alleen in de lijn. |
| `tabs·2` | Glijdende pil | eigen script (noemt `[aria-selected="true"]`, `[role=tab]`, `[role=tablist]`) | `immersief/extra/tabs.mjs` | De pilvariant: het witte vlak schuift onder de gekozen tab door. Voor een korte segmentkeuze boven een overzicht. |
| `tabs·3` | Paneel vervaagt in | eigen script (noemt `[aria-selected="true"]`, `[role=tab]`, `[role=tablist]`) | `immersief/extra/tabs.mjs` | Het nieuwe paneel komt in 200 ms op met een kleine verschuiving; de tabs zelf bewegen niet. Voor panelen met veel inhoud, zodat de wissel zichtbaar is. |
| `tabs·4` | Tellers in de tab | eigen script (noemt `[aria-selected="true"]`, `[role=tab]`, `[role=tablist]`) | `immersief/extra/tabs.mjs` | De teller hoort bij de naam van de tab (bijvoorbeeld "Open 3"); bij de actieve tab kleurt hij in en veert kort op (180 ms). |
| `tabs·5` | Uitgeschakeld met uitleg | eigen script (noemt `[aria-selected="true"]`, `[role=tab]`, `[role=tablist]`) | `immersief/extra/tabs.mjs` | De uitgeschakelde tab wordt met de pijltjes overgeslagen, zoals in het component; de reden staat zonder beweging als tekst onder de tablijst, zodat hij ook zonder aanwijzen leesbaar is. |
| `tabs·6` | Scrollbaar met zachte randen | eigen script (noemt `[aria-selected="true"]`, `[role=tab]`, `[role=tablist]`) | `immersief/extra/tabs.mjs` | Op een smal scherm scrolt alleen de tablijst; de randen vervagen zodat je ziet dat er meer is, en de gekozen tab schuift in beeld. De pagina krijgt geen horizontale scroll. |
| `tabs·7` | Pictogram en label | eigen script (noemt `[aria-selected="true"]`, `[role=tab]`, `[role=tablist]`) | `immersief/extra/tabs.mjs` | Een pictogram vóór het label; bij de actieve tab wordt het een fractie groter (160 ms). Het label blijft altijd zichtbaar; het pictogram is alleen ondersteuning. |
| `tabs·8` | Toetsenbordhulp bij focus | eigen script (noemt `[aria-selected="true"]`, `[role=tab]`, `[role=tablist]`) | `immersief/extra/tabs.mjs` | Zodra de focus in de tablijst komt, verschijnt rustig een korte hulpregel met de toetsen. Voor schermen die vaak met het toetsenbord worden bediend. |

<a id="kbd"></a>

### Kbd (`kbd`)

- **Soort:** bestaand component in `packages/ui`.
- **Catalogus:** [`componenten.html#kbd`](componenten.html#kbd).
- **Bron in `packages/ui`:**
  - [`packages/ui/src/componenten/Kbd.tsx`](../packages/ui/src/componenten/Kbd.tsx): `Kbd`; uitgevoerd via `packages/ui/src/index.ts`.
- **Gebruik in het product:** 4 bestanden importeren het uit `@boekhouder/ui`. Meeste treffers:
  - `apps/web/src/app/BestandMenu.tsx` (boekhouderv3: ../apps/web/src/app/BestandMenu.tsx) (3 treffers)
  - `apps/web/src/app/Commandopalet.tsx` (boekhouderv3: ../apps/web/src/app/Commandopalet.tsx) (2 treffers)
  - `apps/web/src/app/frame/Bovenbalk.tsx` (boekhouderv3: ../apps/web/src/app/frame/Bovenbalk.tsx) (1 treffer)
  - `apps/web/src/paginas/InkoopPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/InkoopPagina.tsx) (1 treffer)
- **Modules met eigen script:** geen.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Rustige toets*; geen accent. Een sneltoets is informatie en blijft stil; er is geen accent (familie focus).

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `kbd·1` | Rustige toets **(standaard)** | alleen CSS | `immersief/extra/kbd.mjs` | De toets met rand en lichte vulling, zonder beweging. De standaard: een sneltoets is informatie en hoort rustig te blijven. |
| `kbd·2` | Met toetsrelief | alleen CSS | `immersief/extra/kbd.mjs` | Een dikkere onderrand geeft de toets een beetje reliëf, zonder schaduw of kleur. Voor een overzicht van sneltoetsen. |
| `kbd·3` | Ingedrukt bij klik | alleen CSS | `immersief/extra/kbd.mjs` | De toets zakt twee pixels bij klikken of aanraken. Alleen voor een uitlegscherm waar de toets echt te proberen is. |
| `kbd·4` | Groot in een overzicht | alleen CSS | `immersief/extra/kbd.mjs` | Grotere toets met meer ruimte voor een overzicht van sneltoetsen, waar de toets de hoofdzaak is. |
| `kbd·5` | Tekst in een menuregel | alleen CSS | `immersief/extra/kbd.mjs` | Zonder rand rechts in een menuregel; de regel krijgt bij aanwijzen een lichte ondergrond. |
| `kbd·6` | Combinatie met plusteken | alleen CSS | `immersief/extra/kbd.mjs` | De toetsen van een combinatie met een stil plusteken ertussen, dat voor een schermlezer wordt overgeslagen. |
| `kbd·7` | Op een donker vlak | alleen CSS | `immersief/extra/kbd.mjs` | In een donkere zoekknop: rand en tekst nemen de lichte kleur over. De herhaling is decoratief verborgen omdat de sneltoets al in aria-keyshortcuts staat. |
| `kbd·8` | Uitleg bij aanwijzen | alleen CSS | `immersief/extra/kbd.mjs` | Een korte uitleg onder de toets bij muis of focus; voor een toets waarvan de functie niet uit de context blijkt. |

<a id="uitbreidingen-ronde2"></a>

### Kleinere uitbreidingen (ronde 2) (`uitbreidingen-ronde2`)

- **Soort:** bestaand component in `packages/ui`.
- **Catalogus:** [`componenten.html#uitbreidingen-ronde2`](componenten.html#uitbreidingen-ronde2).
- **Bron in `packages/ui`:**
  - [`packages/ui/src/componenten/Status.tsx`](../packages/ui/src/componenten/Status.tsx): `Melding`; uitgevoerd via `packages/ui/src/index.ts`.
  - [`packages/ui/src/componenten/Tabel.tsx`](../packages/ui/src/componenten/Tabel.tsx): `Tabel`, `TabelKop`, `TabelScroller`; uitgevoerd via `packages/ui/src/index.ts`.
  - [`packages/ui/src/componenten/Invoer.tsx`](../packages/ui/src/componenten/Invoer.tsx): `Invoerveld`, `Tekstvak`, `Keuzelijst`; uitgevoerd via `packages/ui/src/index.ts`.
- **Gebruik in het product:** 532 bestanden importeren het uit `@boekhouder/ui`. Meeste treffers:
  - `apps/web/src/paginas/VerkoopkanalenPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/VerkoopkanalenPagina.tsx) (103 treffers)
  - `apps/web/src/paginas/IbWizardPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/IbWizardPagina.tsx) (102 treffers)
  - `apps/web/src/paginas/SalarisPaginas.tsx` (boekhouderv3: ../apps/web/src/paginas/SalarisPaginas.tsx) (95 treffers)
  - `apps/web/src/paginas/LedenContributiePagina.tsx` (boekhouderv3: ../apps/web/src/paginas/LedenContributiePagina.tsx) (70 treffers)
  - `apps/web/src/paginas/RetourenPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/RetourenPagina.tsx) (68 treffers)
- **Modules met eigen script:** `tools/componenten/immersief/extra/uitbreidingen-ronde2.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Wisknop verschijnt bij tekst*; geen accent. De wisknop van het zoekveld is de vaakst geziene uitbreiding; hij verschijnt alleen als er iets te wissen is en verandert mee met de invoer (familie invoerhulp). Nog gelijk te trekken: De compacte melding volgt de familie fout ('Compacte melding valt zacht in'), de scroller de familie optillen ('Vaste kopregel met schaduw').

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `uitbreidingen-ronde2·1` | Wisknop verschijnt bij tekst **(standaard)** | alleen CSS | `immersief/extra/uitbreidingen-ronde2.mjs` | De wisknop komt pas op (160 ms) zodra er tekst staat en verdwijnt na wissen; daarna staat de focus weer in het veld. Voor elk zoekveld met de prop zoek. |
| `uitbreidingen-ronde2·2` | Compacte melding valt zacht in | alleen CSS | `immersief/extra/uitbreidingen-ronde2.mjs` | De compacte melding verschijnt pas na het verlaten van een leeg veld en valt in 180 ms zacht in; het veld krijgt aria-invalid en de melding is via aria-describedby gekoppeld. |
| `uitbreidingen-ronde2·3` | Melding in een cel herstelt | eigen script (noemt `[role=status]`) | `immersief/extra/uitbreidingen-ronde2.mjs` | In een tabelcel staat de compacte melding naast het veld; zodra er een bedrag staat, maakt zij op dezelfde plek plaats voor een klein vinkje met tekst. |
| `uitbreidingen-ronde2·4` | Rijkop licht op met de rij | alleen CSS | `immersief/extra/uitbreidingen-ronde2.mjs` | De rijkop in celstijl kleurt samen met de rij zacht in bij aanwijzen; de structuur (scope=row) blijft voor schermlezers gelijk. |
| `uitbreidingen-ronde2·5` | Sleutel kopiëren | eigen script (noemt `[role=status]`) | `immersief/extra/uitbreidingen-ronde2.mjs` | Kopiëren zet op de knop zelf twee seconden ✓ Gekopieerd; lukt het klembord niet, dan wordt de sleutel geselecteerd en zegt de status hoe je hem kopieert. |
| `uitbreidingen-ronde2·6` | Sleutel tonen en verbergen | alleen CSS | `immersief/extra/uitbreidingen-ronde2.mjs` | De sleutel in mono staat standaard verborgen; Tonen maakt hem zichtbaar en de knop wisselt zacht van tekst. De stand staat in aria-pressed. |
| `uitbreidingen-ronde2·7` | Vaste kopregel met schaduw | alleen CSS | `immersief/extra/uitbreidingen-ronde2.mjs` | Met een maximale hoogte scrollt de tabel binnen zijn vak; de kopregel blijft staan en krijgt pas een zachte schaduw als er rijen onder doorschuiven. |
| `uitbreidingen-ronde2·8` | Scroller met randvervaging | alleen CSS | `immersief/extra/uitbreidingen-ronde2.mjs` | Zolang er meer rijen onder de rand liggen, vervaagt de onderkant zacht en staat er een korte hint; aan het eind verdwijnen beide. Voor scrollers zonder zichtbare schuifbalk. |

<a id="kleurveld"></a>

### Kleurveld (`kleurveld`)

- **Soort:** bestaand component in `packages/ui`.
- **Catalogus:** [`componenten.html#kleurveld`](componenten.html#kleurveld).
- **Bron in `packages/ui`:**
  - [`packages/ui/src/componenten/Kleurveld.tsx`](../packages/ui/src/componenten/Kleurveld.tsx): `Kleurveld`, `leesKleur`; uitgevoerd via `packages/ui/src/index.ts`.
- **Gebruik in het product:** 2 bestanden importeren het uit `@boekhouder/ui`. Meeste treffers:
  - `apps/web/src/paginas/StitchHuisstijlWizard.tsx` (boekhouderv3: ../apps/web/src/paginas/StitchHuisstijlWizard.tsx) (2 treffers)
  - `apps/web/src/paginas/SjabloonEditor.tsx` (boekhouderv3: ../apps/web/src/paginas/SjabloonEditor.tsx) (1 treffer)
- **Modules met eigen script:** geen.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Rustig kiezer en code*; accent *Met vaste keuzes*. Kleur kiezen is precisiewerk: geen beweging als standaard. Het accent biedt een kort palet van vaste keuzes (familie invoerhulp).

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `kleurveld·1` | Rustig kiezer en code **(standaard)** | alleen CSS | `immersief/extra/kleurveld.mjs` | De kiezer van het systeem met de code ernaast; beide bedienen dezelfde waarde. De standaard: geen beweging bij het kiezen van een kleur. |
| `kleurveld·2` | Met staal | alleen CSS | `immersief/extra/kleurveld.mjs` | Een klein vierkant staal naast de code laat de gekozen kleur ook zien als de kiezer van het systeem klein is. Voor een smal formulier. |
| `kleurveld·3` | Met tekstvoorbeeld | alleen CSS | `immersief/extra/kleurveld.mjs` | Een voorbeeld met witte tekst op de gekozen kleur; het toont het resultaat, het onderdeel rekent geen contrast uit. |
| `kleurveld·4` | Met vaste keuzes **(accent)** | alleen CSS | `immersief/extra/kleurveld.mjs` | Vijf voorgestelde kleuren onder het veld; de gekozen krijgt een rand en is niet alleen aan kleur te herkennen. Voor een huisstijlkleur met een beperkte keuze. |
| `kleurveld·5` | Leeg met hint | alleen CSS | `immersief/extra/kleurveld.mjs` | Leeg veld met het formaat als plaatshouder en een hint eronder; leeg geeft bij een verplicht veld de melding Kies een kleur. |
| `kleurveld·6` | Ongeldige code | alleen CSS | `immersief/extra/kleurveld.mjs` | De foutmelding staat onder het veld in woorden en de rand wordt rood; de kleur is niet het enige signaal. |
| `kleurveld·7` | Aanwijzen op de kiezer | alleen CSS | `immersief/extra/kleurveld.mjs` | Een zachte ring om de kiezer bij aanwijzen, zodat duidelijk is dat het vak klikbaar is. Geen effect op aanraakschermen. |
| `kleurveld·8` | Uitgeschakeld | alleen CSS | `immersief/extra/kleurveld.mjs` | Beide onderdelen zijn uitgeschakeld; de waarde blijft leesbaar. Voor een kleur die een beheerder heeft vastgezet. |

<a id="uitbreidingen-ronde4"></a>

### Uitbreidingen (ronde 4) (`uitbreidingen-ronde4`)

- **Soort:** bestaand component in `packages/ui`.
- **Catalogus:** [`componenten.html#uitbreidingen-ronde4`](componenten.html#uitbreidingen-ronde4).
- **Bron in `packages/ui`:**
  - [`packages/ui/src/componenten/Invoer.tsx`](../packages/ui/src/componenten/Invoer.tsx): `Datumveld`; uitgevoerd via `packages/ui/src/index.ts`.
  - [`packages/ui/src/componenten/Tabs.tsx`](../packages/ui/src/componenten/Tabs.tsx): `Tabs`, `Tabpaneel`; uitgevoerd via `packages/ui/src/index.ts`.
  - [`packages/ui/src/componenten/MeerUitleg.tsx`](../packages/ui/src/componenten/MeerUitleg.tsx): `MeerUitleg`; uitgevoerd via `packages/ui/src/index.ts`.
  - [`packages/ui/src/componenten/Uitklapper.tsx`](../packages/ui/src/componenten/Uitklapper.tsx): `Uitklapper`; uitgevoerd via `packages/ui/src/index.ts`.
  - [`packages/ui/src/componenten/Keuzevelden.tsx`](../packages/ui/src/componenten/Keuzevelden.tsx): `Keuzerondjegroep`; uitgevoerd via `packages/ui/src/index.ts`.
  - [`packages/ui/src/componenten/Selectievakje.tsx`](../packages/ui/src/componenten/Selectievakje.tsx): `SelectievakjeGroep`; uitgevoerd via `packages/ui/src/index.ts`.
  - [`packages/ui/src/componenten/Schakelaar.tsx`](../packages/ui/src/componenten/Schakelaar.tsx): `Schakelaar`; uitgevoerd via `packages/ui/src/index.ts`.
  - [`packages/ui/src/componenten/Gegevenslijst.tsx`](../packages/ui/src/componenten/Gegevenslijst.tsx): `Gegevenslijst`; uitgevoerd via `packages/ui/src/index.ts`.
  - [`packages/ui/src/componenten/Wachtwoordveld.tsx`](../packages/ui/src/componenten/Wachtwoordveld.tsx): `Wachtwoordveld`; uitgevoerd via `packages/ui/src/index.ts`.
  - [`packages/ui/src/componenten/Paginakop.tsx`](../packages/ui/src/componenten/Paginakop.tsx): `Paginakop`; uitgevoerd via `packages/ui/src/index.ts`.
  - [`packages/ui/src/componenten/Knop.tsx`](../packages/ui/src/componenten/Knop.tsx): `KnopLink`; uitgevoerd via `packages/ui/src/index.ts`.
  - [`packages/ui/src/componenten/Documentviewer.tsx`](../packages/ui/src/componenten/Documentviewer.tsx): `Documentviewer`; uitgevoerd via `packages/ui/src/index.ts`.
- **Gebruik in het product:** 314 bestanden importeren het uit `@boekhouder/ui`. Meeste treffers:
  - `apps/web/src/paginas/LedenContributiePagina.tsx` (boekhouderv3: ../apps/web/src/paginas/LedenContributiePagina.tsx) (13 treffers)
  - `apps/web/src/paginas/RetourenPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/RetourenPagina.tsx) (11 treffers)
  - `apps/web/src/paginas/PraktijkControlePagina.tsx` (boekhouderv3: ../apps/web/src/paginas/PraktijkControlePagina.tsx) (10 treffers)
  - `apps/web/src/paginas/WagenparkPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/WagenparkPagina.tsx) (10 treffers)
  - `apps/web/src/paginas/GiftenPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/GiftenPagina.tsx) (9 treffers)
- **Omhulsel in de app:** `apps/web/src/paginas/gedeeld.tsx` (boekhouderv3: ../apps/web/src/paginas/gedeeld.tsx) voert een eigen `Paginakop` uit rond die van `@boekhouder/ui`; 137 bestanden gebruiken dat omhulsel (niet meegeteld hierboven).
- **Modules met eigen script:** `tools/componenten/immersief/extra/uitbreidingen-ronde4.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Keuzerondjes horizontaal*; geen accent. Kleine bouwstenen: rustig en zonder beweging; er is geen accent (familie focus).

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `uitbreidingen-ronde4·1` | Keuzerondjes horizontaal **(standaard)** | alleen CSS | `immersief/extra/uitbreidingen-ronde4.mjs` | De keuzerondjes naast elkaar met de legend erboven. De standaard: rustig, zonder beweging. |
| `uitbreidingen-ronde4·2` | Horizontaal met fout | alleen CSS | `immersief/extra/uitbreidingen-ronde4.mjs` | De foutmelding hoort bij de groep (aria-describedby) en staat in woorden onder de keuzes; kleur is niet het enige signaal. |
| `uitbreidingen-ronde4·3` | Compact in een tabelrij | alleen CSS | `immersief/extra/uitbreidingen-ronde4.mjs` | De groep past in een tabelcel; de legend staat alleen voor schermlezers en noemt de rij. |
| `uitbreidingen-ronde4·4` | Gegevenslijst in twee kolommen | alleen CSS | `immersief/extra/uitbreidingen-ronde4.mjs` | Namen links in gedempte kleur en de waarde ernaast; cijfers staan onder elkaar dankzij tabelcijfers. |
| `uitbreidingen-ronde4·5` | Paginakop met meer… | alleen CSS | `immersief/extra/uitbreidingen-ronde4.mjs` | De intro is één korte zin; de rest klapt ter plaatse open en dicht, met aria-expanded en aria-controls. |
| `uitbreidingen-ronde4·6` | Knoplink | alleen CSS | `immersief/extra/uitbreidingen-ronde4.mjs` | Een link in knopstijl met een lichte tint bij aanwijzen en een focusrand. Voor navigatie, niet voor een handeling. |
| `uitbreidingen-ronde4·7` | Schakelaar zonder zichtbaar label | alleen CSS | `immersief/extra/uitbreidingen-ronde4.mjs` | Het label staat alleen voor schermlezers; in een tabelrij is de kolomkop het zichtbare label. Klikken wisselt de stand. |
| `uitbreidingen-ronde4·8` | Gegevenslijst met fout | alleen CSS | `immersief/extra/uitbreidingen-ronde4.mjs` | Een melding onder de lijst in woorden, voor een waarde die niet is gecontroleerd; de lijst blijft leesbaar. |

<a id="uitbreidingen-ronde5"></a>

### Uitbreidingen (ronde 5) (`uitbreidingen-ronde5`)

- **Soort:** bestaand component in `packages/ui`.
- **Catalogus:** [`componenten.html#uitbreidingen-ronde5`](componenten.html#uitbreidingen-ronde5).
- **Bron in `packages/ui`:**
  - [`packages/ui/src/componenten/Keuzevelden.tsx`](../packages/ui/src/componenten/Keuzevelden.tsx): `Keuzerondjegroep`; uitgevoerd via `packages/ui/src/index.ts`.
  - [`packages/ui/src/componenten/Keuzekaarten.tsx`](../packages/ui/src/componenten/Keuzekaarten.tsx): `Keuzekaarten`; uitgevoerd via `packages/ui/src/index.ts`.
  - [`packages/ui/src/componenten/Tabs.tsx`](../packages/ui/src/componenten/Tabs.tsx): `Tabs`; uitgevoerd via `packages/ui/src/index.ts`.
  - [`packages/ui/src/componenten/Gegevenslijst.tsx`](../packages/ui/src/componenten/Gegevenslijst.tsx): `Gegevenslijst`; uitgevoerd via `packages/ui/src/index.ts`.
  - [`packages/ui/src/componenten/Invoer.tsx`](../packages/ui/src/componenten/Invoer.tsx): `Datumveld`; uitgevoerd via `packages/ui/src/index.ts`.
  - [`packages/ui/src/componenten/Afbeelding.tsx`](../packages/ui/src/componenten/Afbeelding.tsx): `Afbeelding`; uitgevoerd via `packages/ui/src/index.ts`.
  - [`packages/ui/src/componenten/Veldgroep.tsx`](../packages/ui/src/componenten/Veldgroep.tsx): `Veldgroep`; uitgevoerd via `packages/ui/src/index.ts`.
  - [`packages/ui/src/componenten/Bestandskiezer.tsx`](../packages/ui/src/componenten/Bestandskiezer.tsx): `Bestandskiezer`; uitgevoerd via `packages/ui/src/index.ts`.
  - [`packages/ui/src/componenten/Zoekveld.tsx`](../packages/ui/src/componenten/Zoekveld.tsx): `Zoekveld`; uitgevoerd via `packages/ui/src/index.ts`.
  - [`packages/ui/src/componenten/Knop.tsx`](../packages/ui/src/componenten/Knop.tsx): `Knop`; uitgevoerd via `packages/ui/src/index.ts`.
  - [`packages/ui/src/componenten/Kleurveld.tsx`](../packages/ui/src/componenten/Kleurveld.tsx): `Kleurveld`; uitgevoerd via `packages/ui/src/index.ts`.
  - [`packages/ui/src/componenten/Dialoog.tsx`](../packages/ui/src/componenten/Dialoog.tsx): `Dialoog`; uitgevoerd via `packages/ui/src/index.ts`.
- **Gebruik in het product:** 556 bestanden importeren het uit `@boekhouder/ui`. Meeste treffers:
  - `apps/mobiel/src/Scannen.tsx` (boekhouderv3: ../apps/mobiel/src/Scannen.tsx) (74 treffers)
  - `apps/mobiel/src/Instellingen.tsx` (boekhouderv3: ../apps/mobiel/src/Instellingen.tsx) (61 treffers)
  - `apps/mobiel/src/Postvak.tsx` (boekhouderv3: ../apps/mobiel/src/Postvak.tsx) (61 treffers)
  - `apps/mobiel/src/Gemeenschap.tsx` (boekhouderv3: ../apps/mobiel/src/Gemeenschap.tsx) (60 treffers)
  - `apps/mobiel/src/Codes.tsx` (boekhouderv3: ../apps/mobiel/src/Codes.tsx) (54 treffers)
- **Modules met eigen script:** geen.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Keuzerondjes als kaarten*; geen accent. Kleine bouwstenen: rustig en zonder beweging; er is geen accent (familie focus).

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `uitbreidingen-ronde5·1` | Keuzerondjes als kaarten **(standaard)** | alleen CSS | `immersief/extra/uitbreidingen-ronde5.mjs` | Elke keuze is een kaart met titel en uitleg; de gekozen kaart krijgt een duidelijke rand en het rondje blijft de toetsenbordbediening. |
| `uitbreidingen-ronde5·2` | Tabs als kaarten en link-tabs | alleen CSS | `immersief/extra/uitbreidingen-ronde5.mjs` | Grote tabs met een titel en een status; een tab die een link is, wordt met de pijltjestoetsen alleen gefocust. |
| `uitbreidingen-ronde5·3` | Gegevenslijst met opmaak | alleen CSS | `immersief/extra/uitbreidingen-ronde5.mjs` | Waarden in een vaste breedte, in kleur of met tabelcijfers; een lege waarde toont geen streepje maar een tekst voor schermlezers. |
| `uitbreidingen-ronde5·4` | Datumveld alleen lezen | alleen CSS | `immersief/extra/uitbreidingen-ronde5.mjs` | Alleen lezen zonder kalenderknop; de waarde blijft selecteerbaar en voorleesbaar. |
| `uitbreidingen-ronde5·5` | Knoppen als tegel | alleen CSS | `immersief/extra/uitbreidingen-ronde5.mjs` | Het pictogram staat boven de tekst; een gestippelde rand wijst op uploaden. De rand kleurt bij aanwijzen. |
| `uitbreidingen-ronde5·6` | Bestandskiezer met sleepgebied | alleen CSS | `immersief/extra/uitbreidingen-ronde5.mjs` | Het gebied om de knop neemt een gesleept bestand aan; de knop blijft de bediening voor toetsenbord en schermlezer. |
| `uitbreidingen-ronde5·7` | Kleurveld met standaard | alleen CSS | `immersief/extra/uitbreidingen-ronde5.mjs` | Een herstelknop zet de standaardkleur terug; de naam van de knop noemt het veld. |
| `uitbreidingen-ronde5·8` | Onderblad | alleen CSS | `immersief/extra/uitbreidingen-ronde5.mjs` | Een dialoog die van onderen opkomt over de volle breedte, met een greep; op een telefoon binnen handbereik. |

<a id="tabbladen"></a>

### Tabbladen (`tabbladen`)

- **Soort:** kandidaat-component, bestaat nog niet in `packages/ui`.
- **Catalogus:** [`componenten.html#tabbladen`](componenten.html#tabbladen).
- **Bron in `packages/ui`:** bestaat nog niet in `packages/ui`.
- **Inventaris:** [`COMPONENTEN-STANDAARDISATIE.md`](COMPONENTEN-STANDAARDISATIE.md) (geen eigen paragraaf), prioriteit HOOG.
- **Bestaand bouwsel:** geen eenmalig bouwsel (het element is overal los gebouwd).
- **Losse bouwsels (inventaris):** 29 bestanden.
- **Gebruikscontrole:** niveau *meldt*; nu 2 bestanden met het patroon `role="tablist"`, basislijn 2.
- **Eerst vervangen:**
  1. `apps/mobiel/src/Gemeenschap.tsx` (boekhouderv3: ../apps/mobiel/src/Gemeenschap.tsx)
  2. `apps/web/src/gemeenschap/experthulp/ExperthulpPage.tsx` (boekhouderv3: ../apps/web/src/gemeenschap/experthulp/ExperthulpPage.tsx)
  3. `apps/web/src/paginas/InkoopgoedkeuringPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/InkoopgoedkeuringPagina.tsx)
- **Modules met eigen script:** `tools/componenten/immersief/nieuw.mjs`, `tools/componenten/immersief/extra/tabbladen.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Glijdende onderstreping*; geen accent. De glijdende onderstreping is de bestaande .anim-tab-indicator (familie actieve plek).

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `tabbladen·1` | Glijdende pil | eigen script (noemt `[role=tab]`, `[role=tablist]`); haken `data-im-spot` | `immersief/nieuw.mjs` | Gesegmenteerde keuze met een lichtvlek die de aanwijzer volgt; klik of gebruik de pijltoetsen om te wisselen. |
| `tabbladen·2` | Lopende streep | eigen script (noemt `[role=tab]`, `[role=tablist]`) | `immersief/nieuw.mjs` | De streep glijdt naar het gekozen tabblad (alleen transform); klik of gebruik de pijltoetsen. |
| `tabbladen·3` | Kaartkanteling | eigen script (noemt `[role=tab]`, `[role=tablist]`); haken `data-im-spot`, `data-im-tilt` | `immersief/nieuw.mjs` | Lichte 3D-kanteling met de aanwijzer; uit bij verminderde beweging. |
| `tabbladen·4` | Glijdende onderstreping **(standaard)** | eigen script (noemt `[aria-selected="true"]`, `[role=tab]`, `[role=tablist]`) | `immersief/extra/tabbladen.mjs` | Een korte, afgeronde streep onder de tekst (boven de dunne lijn onder de rij) glijdt naar het gekozen tabblad en rekt onderweg even over beide tabbladen uit (alleen transform). De rij vervaagt zacht aan de rand als er meer tabbladen zijn. |
| `tabbladen·5` | Paneel dat meeschuift | eigen script (noemt `[aria-selected="true"]`, `[role=tab]`, `[role=tablist]`) | `immersief/extra/tabbladen.mjs` | Het nieuwe paneel schuift zacht in vanuit de kant van het gekozen tabblad (rechts of links), zodat je voelt waar je naartoe gaat. Voor rapporten die je naast elkaar vergelijkt. |
| `tabbladen·6` | Tellers die oplichten | eigen script (noemt `[aria-selected="true"]`, `[role=tab]`, `[role=tablist]`) | `immersief/extra/tabbladen.mjs` | De teller van het actieve tabblad kleurt in en veert een fractie op; de teller hoort bij de toegankelijke naam (bijvoorbeeld "Open 12") en een tabblad zonder teller toont alleen de naam. Voor de toestand Met tellers. |
| `tabbladen·7` | Scrollbaar met zachte randen | eigen script (noemt `[aria-selected="true"]`, `[role=tab]`, `[role=tablist]`) | `immersief/extra/tabbladen.mjs` | Op een smal scherm scrolt alleen de tablist; de randen vervagen zacht zodat je ziet dat er meer is, en het gekozen tabblad schuift vloeiend in beeld. De pagina krijgt geen horizontale scroll. |
| `tabbladen·8` | Uitgeschakeld met uitleg | eigen script (noemt `[aria-disabled=true]`, `[aria-selected="true"]`, `[role=tab]`, `[role=tablist]`) | `immersief/extra/tabbladen.mjs` | Het uitgeschakelde tabblad blijft met de pijltjes bereikbaar (aria-disabled), zodat de reden kan worden getoond: bij aanwijzen, focus of klik schuift de uitleg rustig in. Voor de toestand Uitgeschakeld tabblad. |

<a id="schakelaar"></a>

### Schakelaar (`schakelaar`)

- **Soort:** bestaand component in `packages/ui`.
- **Catalogus:** [`componenten.html#schakelaar`](componenten.html#schakelaar).
- **Bron in `packages/ui`:**
  - [`packages/ui/src/componenten/Schakelaar.tsx`](../packages/ui/src/componenten/Schakelaar.tsx): `Schakelaar`; uitgevoerd via `packages/ui/src/index.ts`.
- **Gebruik in het product:** 35 bestanden importeren het uit `@boekhouder/ui`. Meeste treffers:
  - `apps/web/src/paginas/PrivacyTellingen.tsx` (boekhouderv3: ../apps/web/src/paginas/PrivacyTellingen.tsx) (4 treffers)
  - `apps/web/src/paginas/AiGeheugenPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/AiGeheugenPagina.tsx) (3 treffers)
  - `apps/web/src/paginas/AnimatiesKaart.tsx` (boekhouderv3: ../apps/web/src/paginas/AnimatiesKaart.tsx) (2 treffers)
  - `apps/web/src/paginas/DirecteCloudKaart.tsx` (boekhouderv3: ../apps/web/src/paginas/DirecteCloudKaart.tsx) (2 treffers)
  - `apps/web/src/paginas/DrukklaarBlad.tsx` (boekhouderv3: ../apps/web/src/paginas/DrukklaarBlad.tsx) (2 treffers)
- **Modules met eigen script:** `tools/componenten/immersief/nieuw.mjs`, `tools/componenten/immersief/extra/schakelaar.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Standtekst die meeschuift*; geen accent. De standtekst Aan of Uit schuift mee; de stand hangt dan nooit alleen aan kleur (familie selecteren). Nog gelijk te trekken: Het bolletje schuift met de bestaande .anim-schakelaar-bol.

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `schakelaar·1` | Veerkracht | CSS + gedeelde haak `data-im-wissel` | `immersief/nieuw.mjs` | De knop veert licht door en het spoor krijgt een zachte gloed; klik wisselt de stand. |
| `schakelaar·2` | Pulserende stand | CSS + gedeelde haak `data-im-wissel` | `immersief/nieuw.mjs` | Twee zachte ringen dijen om beurten uit de knop uit, elk begint en eindigt onzichtbaar, dus de lus loopt naadloos door zonder sprong (alleen transform en opacity). Toont dat de instelling actief is; stopt buiten beeld en bij verminderde beweging. |
| `schakelaar·3` | Magneetrij | CSS + gedeelde haak `data-im-magneet`, `data-im-rimpel`, `data-im-wissel` | `immersief/nieuw.mjs` | Rij trekt licht mee met de aanwijzer en geeft een rimpel bij klikken. |
| `schakelaar·4` | Standtekst die meeschuift **(standaard)** | eigen script (noemt `nw-sw`); haken `data-im-wissel` | `immersief/extra/schakelaar.mjs` | Naast de schakelaar wisselen Uit en Aan met een korte verticale overgang, in dezelfde maat als de standaardstand. De stand staat dus altijd als tekst, niet alleen in kleur. |
| `schakelaar·5` | Pictogram in de knop | eigen script (noemt `nw-sw`); haken `data-im-wissel` | `immersief/extra/schakelaar.mjs` | In de knop draait een kruisje rustig weg en een vinkje in; een extra aanwijzing naast kleur en positie. Het spoor is iets hoger zodat het pictogram leesbaar blijft. |
| `schakelaar·6` | Opslaan bevestigd | eigen script (noemt `nw-sw`); haken `data-im-wissel` | `immersief/extra/schakelaar.mjs` | Na elke wissel tekent zich een klein vinkje met Opgeslagen: aan of uit, dat na een paar seconden rustig weer vervaagt. Voor instellingen die direct worden bewaard. |
| `schakelaar·7` | Uitgeschakeld met reden | eigen script (noemt `[aria-disabled=true]`, `nw-sw`) | `immersief/extra/schakelaar.mjs` | De schakelaar blijft met Tab bereikbaar (aria-disabled), zodat de reden kan worden voorgelezen; bij focus op de schakelaar, of na een klik op het vraagteken (opnieuw klikken sluit), schuift de uitleg zacht in. De stand verandert niet. |
| `schakelaar·8` | Hoofdschakelaar met groep | eigen script (noemt `nw-sw`); haken `data-im-wissel` | `immersief/extra/schakelaar.mjs` | De hoofdschakelaar zet de drie onderliggende schakelaars mee, die na elkaar omklappen in een rustige golf; staat er nog één aan, dan blijft de hoofdschakelaar aan. Voor een groep verwante instellingen. |

<a id="actiedialoog"></a>

### Actiedialoog (`actiedialoog`)

- **Soort:** bestaand component in `packages/ui`.
- **Catalogus:** [`componenten.html#actiedialoog`](componenten.html#actiedialoog).
- **Bron in `packages/ui`:**
  - [`packages/ui/src/componenten/Actiedialoog.tsx`](../packages/ui/src/componenten/Actiedialoog.tsx): `Actiedialoog`; uitgevoerd via `packages/ui/src/index.ts`.
- **Gebruik in het product:** 5 bestanden importeren het uit `@boekhouder/ui`. Meeste treffers:
  - `apps/web/src/gemeenschap/componenten.tsx` (boekhouderv3: ../apps/web/src/gemeenschap/componenten.tsx) (1 treffer)
  - `apps/web/src/paginas/PrijslijstenPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/PrijslijstenPagina.tsx) (1 treffer)
  - `apps/web/src/paginas/VerplichtingenPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/VerplichtingenPagina.tsx) (1 treffer)
  - `apps/web/src/paginas/controle/Acc60Gedeeld.tsx` (boekhouderv3: ../apps/web/src/paginas/controle/Acc60Gedeeld.tsx) (1 treffer)
  - `apps/web/src/paginas/dossier/BevestigDialoog.tsx` (boekhouderv3: ../apps/web/src/paginas/dossier/BevestigDialoog.tsx) (1 treffer)
- **Modules met eigen script:** `tools/componenten/immersief/nieuw/actiedialoog.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Venster uit zijn knop*; geen accent. Het venster groeit uit zijn knop op het hoogste niveau en zet de pagina achter een sluier (familie overlay). Nog gelijk te trekken: Een dialoog die verzendt toont daarnaast 'Precies wat er gaat en waarheen' (I7).

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `actiedialoog·1` | Voortgang in de accentlijn | eigen script (noemt `data-ad`, `data-ad-annuleer`, `data-ad-bevestig`, `data-ad-dlg`, `data-ad-fout`, `data-ad-fouttekst`, `data-ad-label`, `data-ad-open`, `data-ad-sluit`, `data-ad-status`) | `immersief/nieuw/actiedialoog.mjs` | Tijdens het wachten loopt een rustige lichtstreep over de accentlijn; die wordt groen als de handeling klaar is. De knop krijgt een draaiend teken, Annuleren wordt Sluiten en krijgt de focus. Probeer Esc tijdens het wachten. |
| `actiedialoog·2` | Fout met herstel | eigen script (noemt `data-ad`, `data-ad-annuleer`, `data-ad-bevestig`, `data-ad-dlg`, `data-ad-fout`, `data-ad-fouttekst`, `data-ad-label`, `data-ad-open`, `data-ad-sluit`, `data-ad-status`, `data-ad-veld`, `data-ad-verplicht`) | `immersief/nieuw/actiedialoog.mjs` | De eerste poging mislukt in deze demo: het venster schudt één keer licht, de foutregel schuift erin en de knop heet Opnieuw proberen. De invoer blijft staan; de tweede poging lukt. |
| `actiedialoog·3` | Vasthouden om te bevestigen | eigen script (noemt `data-ad`, `data-ad-annuleer`, `data-ad-bevestig`, `data-ad-dlg`, `data-ad-fout`, `data-ad-fouttekst`, `data-ad-label`, `data-ad-open`, `data-ad-sluit`, `data-ad-status`, `data-ad-vasthouden`) | `immersief/nieuw/actiedialoog.mjs` | Voor een handeling die u liever niet per ongeluk doet: de knop vult zich zacht terwijl u vasthoudt; loslaten vóór het einde doet niets en zegt dat ook. Het product zou dit alleen naast een gewone route aanbieden. |
| `actiedialoog·4` | Typ de naam om te bevestigen | eigen script (noemt `data-ad`, `data-ad-annuleer`, `data-ad-bevestig`, `data-ad-dlg`, `data-ad-fout`, `data-ad-fouttekst`, `data-ad-label`, `data-ad-match`, `data-ad-moet`, `data-ad-open`, `data-ad-sluit`, `data-ad-status`, `data-ad-veld`) | `immersief/nieuw/actiedialoog.mjs` | Een dunne lijn onder het veld groeit mee met wat al klopt en krimpt bij een tikfout; pas bij een exacte overeenkomst (hoofdletters maken niet uit) gaat de gevaar-knop aan. |
| `actiedialoog·5` | Precies wat er gaat en waarheen | eigen script (noemt `data-ad`, `data-ad-annuleer`, `data-ad-bevestig`, `data-ad-dlg`, `data-ad-fout`, `data-ad-fouttekst`, `data-ad-label`, `data-ad-open`, `data-ad-sluit`, `data-ad-status`, `data-ad-veld`, `data-ad-vink`) | `immersief/nieuw/actiedialoog.mjs` | Voor een dialoog die verzendt (I7): wat er gaat, hoe groot en waarheen staat bovenaan; de pijl trekt zich pas als u het vinkje zet. Tekst van het vinkje uit IndienenPagina; de demo verzendt niets. |
| `actiedialoog·6` | Focusspoor | eigen script (noemt `data-ad`, `data-ad-annuleer`, `data-ad-bevestig`, `data-ad-dlg`, `data-ad-fout`, `data-ad-fouttekst`, `data-ad-label`, `data-ad-open`, `data-ad-sluit`, `data-ad-status`) | `immersief/nieuw/actiedialoog.mjs` | De cijfers tonen de Tab-volgorde. Met Tab glijdt één ring van knop naar knop. In het product houdt het venster de focus binnen zich; in de catalogus niet, zodat u gewoon verder kunt. |
| `actiedialoog·7` | Telefoon: blad onderaan | eigen script (noemt `data-ad`, `data-ad-annuleer`, `data-ad-bevestig`, `data-ad-dlg`, `data-ad-fout`, `data-ad-fouttekst`, `data-ad-label`, `data-ad-open`, `data-ad-sluit`, `data-ad-status`) | `immersief/nieuw/actiedialoog.mjs` | Op een telefoon schuift het blad van onderen op; de knoppen staan onder elkaar over de volle breedte. Tijdens het wachten wordt de greep vaag: vegen en sluiten doen dan niets. |
| `actiedialoog·8` | Telefoon: volledig scherm met formulier | eigen script (noemt `data-ad`, `data-ad-annuleer`, `data-ad-begin`, `data-ad-bevestig`, `data-ad-dlg`, `data-ad-fout`, `data-ad-fouttekst`, `data-ad-label`, `data-ad-open`, `data-ad-sluit`, `data-ad-status`, `data-ad-veld`, `data-ad-verplicht`) | `immersief/nieuw/actiedialoog.mjs` | Een formulierdialoog vult op een telefoon het scherm; de voet blijft onderaan staan. Bewaren komt zacht naar voren zodra de naam is ingevuld. |

**Met diepte (2).** Lagen, schaduw en hoogte; dezelfde inhoud en bediening als hierboven.

| Code | Variant | Bron | Wat het doet |
|---|---|---|---|
| `actiedialoog·D1` | Venster uit zijn knop **(standaard)** | `immersief/diepte/actiedialoog.mjs` | Het venster is het hoogste niveau: een scherpe contactschaduw en een brede, zachte schaduw. Het groeit uit de knop die het opende, terwijl de pagina eronder achter een sluier komt en niet meer te bedienen is. Tijdens de handeling zijn Annuleren, Sluiten, Esc en de sluier uitgezet; een foutregel blijft staan met Opnieuw proberen, en na gelukt toont de pagina de uitkomst met tekst. Gebruik dit voor een bevestiging op een brede pagina. |
| `actiedialoog·D2` | Vel uit de rij | `immersief/diepte/actiedialoog.mjs` | De rij van het contract tilt boven de sluier uit (hoogte 3) en een verhoogd vel komt eronder uit, zodat duidelijk blijft over welke regel het gaat. De gevolgen waaieren als kaartjes uit; de gevaar-knop tilt op bij aanwijzen en zakt in bij indrukken. Annuleren krijgt de beginfocus. Na gelukt toont de rij de uitkomst met tekst en is de actie niet opnieuw aan te bieden. De schaduw valt naar beneden, met de lichtbron van boven. Het venster verandert niets: de demo toont alleen de uitkomst, verzenden of boeken doet de gebruiker zelf. |

<a id="adresveld"></a>

### Adresveld (`adresveld`)

- **Soort:** kandidaat-component, bestaat nog niet in `packages/ui`.
- **Catalogus:** [`componenten.html#adresveld`](componenten.html#adresveld).
- **Bron in `packages/ui`:** bestaat nog niet in `packages/ui`.
- **Inventaris:** [`COMPONENTEN-STANDAARDISATIE.md`](COMPONENTEN-STANDAARDISATIE.md) (geen eigen paragraaf), prioriteit HOOG.
- **Bestaand bouwsel:** [`packages/ui/src/componenten/Adresveld.tsx`](../packages/ui/src/componenten/Adresveld.tsx).
- **Losse bouwsels (inventaris):** 11 bestanden.
- **Gebruikscontrole:** niveau *meldt*; nu 16 bestanden met het patroon `value=\{[\w.]*(?:postcode\|huisnummer\|straat)\w*\}`, basislijn 11.
- **Eerst vervangen:**
  1. [`packages/ui/src/componenten/Adresveld.tsx`](../packages/ui/src/componenten/Adresveld.tsx)
  2. `apps/web/src/paginas/AdministratieFormulier.tsx` (boekhouderv3: ../apps/web/src/paginas/AdministratieFormulier.tsx)
  3. `apps/web/src/paginas/BedrijfsgegevensKaart.tsx` (boekhouderv3: ../apps/web/src/paginas/BedrijfsgegevensKaart.tsx)
- **Modules met eigen script:** `tools/componenten/immersief/nieuw/adresveld.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Live envelopvoorbeeld*; geen accent. Het live envelopvoorbeeld laat zonder beweging zien of het adres klopt (familie invoerhulp). Nog gelijk te trekken: Focus erft Invoerveld.

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `adresveld·1` | Live envelopvoorbeeld **(standaard)** | eigen script (noemt `[hidden]`, `data-adr`, `data-adr-pchint`, `data-im-x-adr`, `data-nw-adr`, `data-t`, `data-uit`) | `immersief/nieuw/adresveld.mjs` | Onder de velden staat het adres zoals het op een vensterenvelop komt. Elke wijziging in een veld schuift de regel zacht in beeld; een ander land dan Nederland voegt de landregel toe. Zo ziet de gebruiker meteen of de volgorde klopt. |
| `adresveld·2` | Postcodestatus met getekend vinkje | eigen script (noemt `data-adr`, `data-chip`, `data-im-x-adr`, `data-t`) | `immersief/nieuw/adresveld.mjs` | De postcode meldt zijn eigen status naast het label: een vinkje dat zich tekent bij een geldige notatie, een uitroepteken bij een foute en een stip tijdens het typen. De status staat ook als tekst en wordt aan schermlezers voorgelezen. Opnieuw afspelen tekent het vinkje opnieuw. |
| `adresveld·3` | Straat en plaats klappen open | eigen script (noemt `[hidden]`, `data-adr`, `data-adr-pchint`, `data-im-x-adr`, `data-nw-adr`, `data-t`, `im-x-adresveld-open`) | `immersief/nieuw/adresveld.mjs` | Eerst alleen postcode en huisnummer; zodra de notatie klopt en het huisnummer is ingevuld, klappen straat, plaats en land open (zichtbaar in het telefoonkader). Wis het huisnummer en de rest klapt dicht, met de waarden bewaard en voor het toetsenbord niet bereikbaar. |
| `adresveld·4` | Landkiezer | eigen script (noemt `[hidden]`, `data-adr`, `data-adr-badge`, `data-adr-pchint`, `data-im-x-adr`, `data-nw-adr`, `data-seg`, `data-t`) | `immersief/nieuw/adresveld.mjs` | Het land staat bovenaan als vier grote knoppen (op een smal scherm twee bij twee). Kies je Nederland, dan controleert het veld de notatie; kies je een ander land, dan zegt de hulptekst en het label Geen controle op de notatie. De gekozen knop krijgt een vinkje, de keuze is dus niet alleen met kleur te zien. |
| `adresveld·5` | Telefoon met onderlade | eigen script (noemt `[hidden]`, `data-adr`, `data-adr-pchint`, `data-im-x-adr`, `data-nw-adr`, `data-sheet-bewaar`, `data-sheet-open`, `data-sheet-sluit`, `data-t`, `data-uit`, `im-x-adresveld-achter`, `im-x-adresveld-kaartje`, `im-x-adresveld-scherm`, `im-x-adresveld-sheet`) | `immersief/nieuw/adresveld.mjs` | Op een telefoon toont de relatie het adres als blok met één knop. Adres wijzigen schuift een onderlade omhoog met postcode en huisnummer naast elkaar en de rest eronder; Bewaren controleert de postcode en werkt het blok bij, Escape of Annuleren zet alles terug en geeft de focus terug aan de knop. |
| `adresveld·6` | Zwevende labels | eigen script (noemt `[hidden]`, `data-adr`, `data-adr-pchint`, `data-nw-adr`, `data-t`) | `immersief/nieuw/adresveld.mjs` | Het label staat als tekst in het veld en zweeft omhoog zodra je het veld kiest of iets invult; een ingevuld veld krijgt rechts een klein vinkje. Het label blijft een echt label met for. De velden zijn 52px hoog in plaats van 44px, omdat het zwevende label ruimte nodig heeft. |
| `adresveld·7` | Adres plakken en laten verdelen | eigen script (noemt `[hidden]`, `data-adr`, `data-adr-pchint`, `data-im-x-adr`, `data-nw-adr`, `data-plak-status`, `data-plak-tekst`, `data-plak-terug`, `data-plak-verdeel`, `data-t`) | `immersief/nieuw/adresveld.mjs` | Een adres uit een mail of van een briefhoofd plak je als één regel; de knop verdeelt het over postcode, huisnummer, toevoeging, straat en plaats. Het resultaat is een voorstel: de velden zijn gewoon bewerkbaar, de postcode wordt gecontroleerd en Ongedaan maken zet de oude waarden terug. Kan het niet worden verdeeld (ook een postbusadres niet, want dat heeft geen straat), dan staat er een melding en blijven de velden zoals ze waren. |
| `adresveld·8` | Omdraaien tussen lezen en bewerken | eigen script (noemt `[hidden]`, `data-adr`, `data-adr-pchint`, `data-flip-annuleer`, `data-flip-klaar`, `data-flip-open`, `data-im-x-adr`, `data-nw-adr`, `data-t`, `data-uit`, `im-x-adresveld-achter`, `im-x-adresveld-vlak`, `im-x-adresveld-voor`) | `immersief/nieuw/adresveld.mjs` | De kaart draait om: voorkant is het Adresblok, achterkant zijn de velden. Klaar controleert de postcode, werkt het blok bij en draait terug; Annuleren of Escape zet de oude waarden terug. De verborgen kant is niet bereikbaar voor toetsenbord of schermlezer en de focus gaat mee naar het eerste veld en terug naar de knop. |

<a id="afbeelding"></a>

### Afbeelding, figuur en logo (`afbeelding`)

- **Soort:** bestaand component in `packages/ui`.
- **Catalogus:** [`componenten.html#afbeelding`](componenten.html#afbeelding).
- **Bron in `packages/ui`:**
  - [`packages/ui/src/componenten/Afbeelding.tsx`](../packages/ui/src/componenten/Afbeelding.tsx): `Afbeelding`; uitgevoerd via `packages/ui/src/index.ts`.
- **Gebruik in het product:** 8 bestanden importeren het uit `@boekhouder/ui`. Meeste treffers:
  - `apps/web/src/paginas/WerkbonnenPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/WerkbonnenPagina.tsx) (2 treffers)
  - `apps/mobiel/src/Scannen.tsx` (boekhouderv3: ../apps/mobiel/src/Scannen.tsx) (1 treffer)
  - `apps/mobiel/src/Werkbonnen.tsx` (boekhouderv3: ../apps/mobiel/src/Werkbonnen.tsx) (1 treffer)
  - `apps/web/src/gemeenschap/experthulp/Gedeeld2.tsx` (boekhouderv3: ../apps/web/src/gemeenschap/experthulp/Gedeeld2.tsx) (1 treffer)
  - `apps/web/src/paginas/BeveiligingPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/BeveiligingPagina.tsx) (1 treffer)
- **Modules met eigen script:** `tools/componenten/immersief/nieuw/afbeelding.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Terugval met herstel*; geen accent. De terugval met herstel volgt de familieregel Fout en herstel (zacht invallen in 200 ms met tekst en een herstelactie), is functioneel en beweegt hoogstens subtiel.

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `afbeelding·1` | Skelet naar scherp | alleen CSS | `immersief/nieuw/afbeelding.mjs` | Het vlak heeft al de maat van het beeld en pulseert tweemaal; daarna schuift het weg en wordt het beeld in een halve seconde scherp. Speelt alleen bij het eerste tonen. Zonder animaties staat het beeld er direct. |
| `afbeelding·2` | Vergroten in venster | eigen script (noemt `data-afb-open`, `data-afb-sluit`) | `immersief/nieuw/afbeelding.mjs` | De knop opent het beeld in een modaal venster dat uit de plek van de knop komt (vervagen en kleine schaal, 260 ms) met een sluier erachter. Esc, Sluiten of een klik naast het venster sluit; de focus keert terug naar de knop. |
| `afbeelding·3` | Bijschrift uitklappen | eigen script (noemt `data-afb-bijschrift`) | `immersief/nieuw/afbeelding.mjs` | Het korte bijschrift staat altijd onder het beeld; de knop schuift een paneel met meer uitleg over de onderkant van het beeld (schuiven en vervagen, 260 ms) en draait de pijl. De knop meldt aria-expanded. |
| `afbeelding·4` | Voorstel om bij te snijden | eigen script (noemt `data-afb-besluit`, `data-afb-kolom`, `data-afb-voorstel-tekst`) | `immersief/nieuw/afbeelding.mjs` | Een AI-voorstel herken je aan het label en de gestippelde paarse uitsnede, niet aan beweging. Pas na een klik van de gebruiker wordt het kader vierkant en toont het precies de uitsnede (280 ms); er wordt niets bewaard of verzonden. |
| `afbeelding·5` | Zacht inzoomen | eigen script (noemt `data-afb-tegel`) | `immersief/nieuw/afbeelding.mjs` | Kies de hoofdfoto van een relatie: aanwijzen of focus zoomt het beeld rustig in binnen zijn kader (200 ms), kiezen toont een rand en het label Hoofdfoto. Het is een echte keuzegroep (radio's in een fieldset): altijd precies één hoofdfoto, pijltjestoetsen wisselen, en de stand staat niet alleen in kleur. |
| `afbeelding·6` | Terugval met herstel **(standaard)** | eigen script (noemt `data-afb-breek`, `data-afb-demo`, `data-afb-herstel`, `data-afb-kader`, `data-afb-status`, `data-afb-terugval`) | `immersief/nieuw/afbeelding.mjs` | Mislukt het laden, dan vervangt een vlak in dezelfde maat het beeld (vervagen, 200 ms) en een melding zegt wat er is gebeurd; Opnieuw proberen laadt het beeld weer. De demo-knop veroorzaakt de fout zodat je het kunt zien. |
| `afbeelding·7` | Galerij met glijdende markering | eigen script (noemt `data-actief`, `data-afb-dia`, `data-afb-naam`, `data-afb-thumb`, `data-afb-titel`, `im-x-afbeelding-markering`) | `immersief/nieuw/afbeelding.mjs` | Een streep onder de miniaturen glijdt naar de gekozen foto en het grote beeld wisselt zacht over (250 ms) op dezelfde plek, zodat je ziet waar je naartoe ging. Elke miniatuur is een knop met aria-current. |
| `afbeelding·8` | Rustige camerabeweging | alleen CSS | `immersief/nieuw/afbeelding.mjs` | Decoratief, alleen voor een openingsbeeld: het beeld zoomt één keer traag in (6 s) en blijft dan staan; de tekst op de blauwe onderrand is altijd leesbaar. Niet voor beelden die de gebruiker moet beoordelen. |

<a id="aftelling"></a>

### Aftelling (`aftelling`)

- **Soort:** bestaand component in `packages/ui`.
- **Catalogus:** [`componenten.html#aftelling`](componenten.html#aftelling).
- **Bron in `packages/ui`:**
  - [`packages/ui/src/componenten/Aftelling.tsx`](../packages/ui/src/componenten/Aftelling.tsx): `Aftelling`, `formatAftelling`; uitgevoerd via `packages/ui/src/index.ts`.
- **Gebruik in het product:** 0 bestanden importeren `Aftelling`, `formatAftelling` uit `@boekhouder/ui`.
- **Modules met eigen script:** geen.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Laatste minuut in aandacht*; geen accent. Een balk die leegloopt met een aandachtstoon in de laatste minuut vertelt alleen wat nodig is: hoeveel tijd er rest en dat het bijna om is (familie aandacht).

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `aftelling·1` | Balk en tijd | alleen CSS | `immersief/nieuw/aftelling.mjs` | De tijd boven een aflopende balk, zonder effect. De standaard: aftellen vraagt rust, de balk zelf is de beweging. |
| `aftelling·2` | Laatste minuut in aandacht **(standaard)** | alleen CSS | `immersief/nieuw/aftelling.mjs` | In de laatste minuut krijgen tijd en balk de aandachtstoon; de tekst blijft dezelfde, dus de betekenis hangt niet aan kleur. |
| `aftelling·3` | Alleen tekst | alleen CSS | `immersief/nieuw/aftelling.mjs` | Zonder balk, voor een plek waar weinig ruimte is, zoals de kop van een venster. Dezelfde melding aan een schermlezer. |
| `aftelling·4` | In een kop | alleen CSS | `immersief/nieuw/aftelling.mjs` | De aftelling rechts in een kop van een kaart, de balk onder de tijd. |
| `aftelling·5` | Ring | alleen CSS | `immersief/nieuw/aftelling.mjs` | Een ring met de tijd erin voor een plek met veel ruimte; de ring is versiering, de balk blijft de bediening voor een schermlezer. |
| `aftelling·6` | Verlopen met statuslabel | alleen CSS | `immersief/nieuw/aftelling.mjs` | Na verlopen een statuslabel met vorm en tekst, niet alleen kleur; de balk is leeg. |
| `aftelling·7` | Gedempt bij verlopen | alleen CSS | `immersief/nieuw/aftelling.mjs` | De aftelling wordt gedempt als hij is verlopen, zodat de aandacht naar de knop voor een nieuwe code gaat. |
| `aftelling·8` | Rustig verschijnen | alleen CSS | `immersief/nieuw/aftelling.mjs` | De aftelling verschijnt kort door alleen de dekking te veranderen. Uit bij minder beweging. |

<a id="ai-geheugenvraag"></a>

### AI-geheugenvraag (onthouden?) (`ai-geheugenvraag`)

- **Soort:** kandidaat-component, bestaat nog niet in `packages/ui`.
- **Catalogus:** [`componenten.html#ai-geheugenvraag`](componenten.html#ai-geheugenvraag).
- **Bron in `packages/ui`:** bestaat nog niet in `packages/ui`.
- **Inventaris:** [`COMPONENTEN-STANDAARDISATIE.md`](COMPONENTEN-STANDAARDISATIE.md) (geen eigen paragraaf), prioriteit MIDDEL.
- **Bestaand bouwsel:** `apps/web/src/paginas/AiGeheugenPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/AiGeheugenPagina.tsx).
- **Losse bouwsels (inventaris):** 2 bestanden.
- **Gebruikscontrole:** niveau *telt*; nu 2 bestanden met het patroon `<GeheugenVraag\b\|<GewoonteKaart\b`, basislijn 2.
- **Eerst vervangen:**
  1. `apps/web/src/paginas/AiGeheugenPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/AiGeheugenPagina.tsx)
  2. `apps/web/src/app/App.tsx` (boekhouderv3: ../apps/web/src/app/App.tsx)
  3. `apps/web/src/paginas/AiTaakKnop.tsx` (boekhouderv3: ../apps/web/src/paginas/AiTaakKnop.tsx)
- **Modules met eigen script:** `tools/componenten/immersief/nieuw/ai-geheugenvraag.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Rustige vraag met herkomst*; geen accent. De vraag is een AI-voorstel en volgt dus de familie ai-voorstel: vast pictogram, herkomstlabel en gestippelde rand, met één rustige binnenkomst van 200 ms en een statusregel, zonder beweging die de aanwijzer volgt of eindeloos loopt.

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `ai-geheugenvraag·1` | Rustige vraag met herkomst **(standaard)** | eigen script (noemt `[hidden]`, `data-gv`, `data-gv-a`, `data-gv-m`, `data-gv-st`, `data-gv-tekst`, `im-x-ai-geheugenvraag-in`, `nw-ai-geheugenvraag-ic`) | `immersief/nieuw/ai-geheugenvraag.mjs` | Dezelfde vraag met het vaste AI-pictogram, een herkomstlabel (Voorstel van AI · lokaal model) en een gestippelde rand, zodat de vraag als AI-uitkomst herkenbaar is zonder beweging. De vraag komt één keer rustig binnen (200 ms) en na een keuze maakt een statusregel op dezelfde plek duidelijk wat er gebeurde (Opnieuw vragen is alleen voor de catalogus). Voorgestelde standaard. |
| `ai-geheugenvraag·2` | Per herinnering kiezen | eigen script (noemt `[hidden]`, `data-gv`, `data-gv-a`, `data-gv-bewaar`, `data-gv-cb`, `data-gv-m`, `data-gv-st`, `data-gv-tekst`, `nw-ai-geheugenvraag-ic`) | `immersief/nieuw/ai-geheugenvraag.mjs` | Elke herinnering krijgt een eigen vakje (alle drie staan aan, zoals de huidige knop alles bewaart); de knop telt mee (Onthouden (2)) en staat uit zonder keuze. Het vinkje tekent zich in 180 ms, zonder effect buiten het vakje. Voorstel; in de app bewaart Onthouden nu alles. |
| `ai-geheugenvraag·3` | Vinkje op de plek van de knop | eigen script (noemt `[hidden]`, `data-gv`, `data-gv-a`, `data-gv-krimp`, `data-gv-st`, `data-gv-tekst`, `nw-ai-geheugenvraag-ic`) | `immersief/nieuw/ai-geheugenvraag.mjs` | Onthouden verandert op zijn plek in een groen vinkje met tekst; na een korte tel krimpt de vraag weg en blijft één statusregel staan. Wie Niet onthouden kiest, ziet de vraag direct krimpen. Een van de twee voorstellen voor een bevestiging die de app nu niet geeft. |
| `ai-geheugenvraag·4` | Waarom deze herinnering? | eigen script (noemt `[hidden]`, `data-gv`, `data-gv-a`, `data-gv-m`, `data-gv-st`, `data-gv-tekst`, `data-open`, `nw-ai-geheugenvraag-ic`) | `immersief/nieuw/ai-geheugenvraag.mjs` | Per herinnering een knop Waarom? die de herleiding uitklapt (hoogte en doorzichtigheid in 240 ms, pijl draait). De teksten zijn een ontwerpvoorstel: de app toont nu alleen de herinnering zelf. Er wordt niets bewaard zonder klik op Onthouden. |
| `ai-geheugenvraag·5` | Rijen die bewaard worden | eigen script (noemt `[hidden]`, `data-gv`, `data-gv-a`, `data-gv-acties`, `data-gv-st`, `data-gv-tekst`, `data-gv-titel`, `nw-ai-geheugenvraag-ic`) | `immersief/nieuw/ai-geheugenvraag.mjs` | Na een keuze vloeit elk label op zijn plek over van Voorstel naar Bewaard (of Niet bewaard), een rij na de ander, en de melding kleurt zacht groen met een vinkje in plaats van het info-pictogram. De titel verandert op dezelfde plek. |
| `ai-geheugenvraag·6` | Onderlade op de telefoon | eigen script (noemt `[hidden]`, `data-gv`, `data-gv-a`, `data-gv-lade`, `data-gv-onder`, `data-gv-tekst`, `data-open`, `nw-ai-geheugenvraag-ic`) | `immersief/nieuw/ai-geheugenvraag.mjs` | Op een telefoon komt de vraag als onderlade omhoog (260 ms, geen sluier: de pagina blijft bruikbaar), met de knoppen onder elkaar op volle breedte. Na een keuze zakt de lade weg en staat er een statusregel met Vraag opnieuw tonen; een gesloten lade is niet te bereiken met Tab. |
| `ai-geheugenvraag·7` | Gewoonte wegschuiven met ongedaan maken | eigen script (noemt `[hidden]`, `data-gv`, `data-gv-a`, `data-gv-inh`, `data-gv-log`, `data-gv-ong`, `data-gv-rij`, `nw-ai-geheugenvraag-ic`) | `immersief/nieuw/ai-geheugenvraag.mjs` | Bij de gewoontekaart krimpt een regel na Niet nu in 220 ms weg en maakt plaats voor Verborgen voor vandaag. Ongedaan maken; de overige regels schuiven op. Nu doen gaat naar het scherm waar u zelf begint en voert niets uit. |
| `ai-geheugenvraag·8` | Herinneringen vliegen naar het geheugen | eigen script (noemt `[hidden]`, `data-gv`, `data-gv-a`, `data-gv-item`, `data-gv-kader`, `data-gv-lijst`, `data-gv-m`, `data-gv-pil`, `data-gv-st`, `data-gv-tekst`, `data-gv-tel`, `nw-ai-geheugenvraag-ic`) | `immersief/nieuw/ai-geheugenvraag.mjs` | Decoratief, hoogstens één keer per keuze: na Onthouden schuiven de herinneringen in 480 ms als kleine labels naar de knop AI-geheugen, waarna het aantal kort inrolt. Alleen transform en opacity; bij verminderde beweging staat direct de eindtoestand. Alleen voor een plek waar sfeer past, niet voor elke vraag. |

<a id="ai-label"></a>

### AI-herkomstlabel (`ai-label`)

- **Soort:** kandidaat-component, bestaat nog niet in `packages/ui`.
- **Catalogus:** [`componenten.html#ai-label`](componenten.html#ai-label).
- **Bron in `packages/ui`:** bestaat nog niet in `packages/ui`.
- **Inventaris:** [`COMPONENTEN-STANDAARDISATIE.md`](COMPONENTEN-STANDAARDISATIE.md) (geen eigen paragraaf), prioriteit HOOG.
- **Bestaand bouwsel:** geen eenmalig bouwsel (het element is overal los gebouwd).
- **Losse bouwsels (inventaris):** niet geteld (geen zoekpatroon).
- **Gebruikscontrole:** geen regel (geen zoekpatroon in de inventaris).
- **Eerst vervangen:**
  1. [`packages/ui/src/componenten/AiToverknop.tsx`](../packages/ui/src/componenten/AiToverknop.tsx)
  2. `apps/web/src/paginas/AiTaakKnop.tsx` (boekhouderv3: ../apps/web/src/paginas/AiTaakKnop.tsx)
  3. `ai/AGENTEN.md` (boekhouderv3: ../ai/AGENTEN.md)
- **Modules met eigen script:** `tools/componenten/immersief/nieuw/ai-label.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Herkomst die uitklapt*; geen accent. De herkomst die uitklapt maakt een AI-voorstel herleidbaar; dat is de kern van het label (familie AI).

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `ai-label·1` | Herkomst die uitklapt **(standaard)** | eigen script (noemt `data-nw-ai-knop`) | `immersief/nieuw/ai-label.mjs` | Het label is een knop met een pijltje; de herkomst schuift soepel open met wie het voorstelde, waarop het is gebaseerd en dat het nog een concept is. |
| `ai-label·2` | Zachte glans bij een nieuw voorstel | alleen CSS | `immersief/nieuw/ai-label.mjs` | Wanneer het voorstel in beeld komt trekt één zachte lichtstreep over het veld, het label springt kort op zijn plek en de rand veert na; daarna staat alles stil. Opnieuw afspelen herhaalt het. |
| `ai-label·3` | Randstreep die meegaat | eigen script (noemt `data-nw-ai-ai`, `data-nw-ai-ed`, `data-nw-ai-live`, `data-nw-ai-wrap`) | `immersief/nieuw/ai-label.mjs` | Een blauwe streep links markeert wat nog van de AI is. Past u de tekst aan, dan wordt de streep neutraal en wisselt het label naar Aangepast; de streep en het label vertellen hetzelfde. |
| `ai-label·4` | Akkoord door u | eigen script (noemt `data-nw-ai-ai`, `data-nw-ai-akk`, `data-nw-ai-akkoord`, `data-nw-ai-ok`, `data-nw-ai-st`) | `immersief/nieuw/ai-label.mjs` | Na uw akkoord wordt het label groen en tekent het vinkje zich; de knop wordt Akkoord intrekken. Er wordt niets geboekt of verzonden, dat blijft een aparte stap van u. |
| `ai-label·5` | AI-velden markeren | CSS + gedeelde haak `data-im-wissel` | `immersief/nieuw/ai-label.mjs` | Een schakelaar zet een zachte blauwe rand om elk veld met een AI-voorstel zodat u ze in één oogopslag naloopt; zonder de schakelaar blijft het tekstlabel gewoon staan. |
| `ai-label·6` | Soort en controle | alleen CSS | `immersief/nieuw/ai-label.mjs` | Twee soorten krijgen een eigen kleur, pictogram en tekst. Bij een MCP-bedrag laat een korte stappenreeks zien dat de rekenkern het controleerde en dat uw akkoord nog volgt. |
| `ai-label·7` | Filter op herkomst | eigen script (noemt `data-nw-ai-filter`, `data-nw-ai-fl`, `data-nw-ai-fw`, `data-soort`) | `immersief/nieuw/ai-label.mjs` | Met het filter ziet een controleur in één klik alleen de regels die van AI komen, alleen die van een AI-client of alleen wat u zelf aanpaste; de statusregel meldt het aantal. |
| `ai-label·8` | Telefoon: uitleg in een lade | eigen script (noemt `data-nw-ai-lade`, `data-nw-ai-open`, `data-nw-ai-scrim`, `data-nw-ai-sluit`, `data-nw-ai-tw`) | `immersief/nieuw/ai-label.mjs` | Op een telefoon opent de uitleg als lade onderin het scherm met een scrim; de knop Sluiten heeft 44px en Escape of een tik naast de lade sluit hem, waarna de focus terugkeert op het label. |

<a id="ai-ronde"></a>

### AI-ronde (`ai-ronde`)

- **Soort:** kandidaat-component, bestaat nog niet in `packages/ui`.
- **Catalogus:** [`componenten.html#ai-ronde`](componenten.html#ai-ronde).
- **Bron in `packages/ui`:** bestaat nog niet in `packages/ui`.
- **Inventaris:** [`COMPONENTEN-STANDAARDISATIE.md`](COMPONENTEN-STANDAARDISATIE.md) (geen eigen paragraaf), prioriteit HOOG.
- **Bestaand bouwsel:** `apps/web/src/paginas/AiRondesKaart.tsx` (boekhouderv3: ../apps/web/src/paginas/AiRondesKaart.tsx).
- **Losse bouwsels (inventaris):** 1 bestanden.
- **Gebruikscontrole:** niveau *telt*; nu 1 bestanden met het patroon `<AiRondesKaart\b`, basislijn 1.
- **Eerst vervangen:**
  1. `apps/web/src/paginas/AiRondesKaart.tsx` (boekhouderv3: ../apps/web/src/paginas/AiRondesKaart.tsx)
  2. `apps/web/src/paginas/AiWerkvoorraadPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/AiWerkvoorraadPagina.tsx)
- **Modules met eigen script:** `tools/componenten/immersief/nieuw/ai-ronde.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Herkomst en open acties herkenbaar*; accent *Tegenboeking schuift onder de boeking*. De standaard volgt de familieregel AI-voorstel letterlijk (vast pictogram, herkomstlabel en een gestippelde paarse rand, zonder beweging); het accent maakt zichtbaar dat terugdraaien een tegenboeking is en niets verwijdert (I4).

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `ai-ronde·1` | Herkomst en open acties herkenbaar **(standaard)** | eigen script (noemt `[hidden]`, `data-ar-alles`, `data-ar-beo`, `data-ar-bev`, `data-ar-bevtekst`, `data-ar-bundel`, `data-ar-dicht`, `data-ar-een`, `data-ar-heropen`, `data-ar-ja`, `data-ar-jatekst`, `data-ar-kies`, `data-ar-knoppen`, `data-ar-m`, `data-ar-melding`, `data-ar-n`, `data-ar-namen`, `data-ar-nee`, `data-ar-open`, `data-ar-reden`, `data-ar-rij`, `data-ar-sel`, `data-ar-sluit`, `data-ar-st`, `data-ar-stand`, `data-ar-tb`, `data-ar-tel`, `data-ar-vak`, `data-ar-vink`, `data-ar-w`, `data-kan`) | `immersief/nieuw/ai-ronde.mjs` | Kandidaat-standaard. De ronde draagt het vaste AI-pictogram met de herkomst (automatisch, aanbieder, model); open acties hebben een gestippelde paarse lijn, geboekte een doorgetrokken blauwe, met een legenda in tekst. Herkenbaar zonder beweging (familie AI-voorstel). |
| `ai-ronde·2` | Bevestiging noemt elke actie | eigen script (noemt `[hidden]`, `data-ar-alles`, `data-ar-beo`, `data-ar-bev`, `data-ar-bevlijst`, `data-ar-bevtekst`, `data-ar-bundel`, `data-ar-dicht`, `data-ar-een`, `data-ar-heropen`, `data-ar-ja`, `data-ar-jatekst`, `data-ar-kies`, `data-ar-knoppen`, `data-ar-m`, `data-ar-melding`, `data-ar-n`, `data-ar-namen`, `data-ar-nee`, `data-ar-open`, `data-ar-reden`, `data-ar-rij`, `data-ar-sel`, `data-ar-st`, `data-ar-stand`, `data-ar-tb`, `data-ar-tel`, `data-ar-vak`, `data-ar-vink`, `data-ar-w`, `data-kan`) | `immersief/nieuw/ai-ronde.mjs` | De bevestiging somt elke gekozen actie op met precies wat er gebeurt: wordt afgewezen; er was niets geboekt of krijgt een tegenboeking; de boeking blijft staan. Valt in 200 ms in; Annuleren zet de focus terug op de knop. |
| `ai-ronde·3` | Glijdende markering in de rondelijst | eigen script (noemt `[aria-current]`, `[hidden]`, `data-ar-beo`, `data-ar-bundel`, `data-ar-dicht`, `data-ar-een`, `data-ar-groep`, `data-ar-heropen`, `data-ar-kies`, `data-ar-melding`, `data-ar-mk`, `data-ar-open`, `data-ar-rij`, `data-ar-ronde`, `data-ar-rpaneel`, `data-ar-st`, `data-ar-stand`, `data-ar-tb`, `data-ar-vink`, `data-ar-w`, `data-kan`, `data-terug`) | `immersief/nieuw/ai-ronde.mjs` | Lijst en detail: kies een ronde en een smalle markering glijdt in 200 ms naar de gekozen ronde, het venster wisselt op dezelfde plek. Op een smal scherm staat het venster onder de lijst. |
| `ai-ronde·4` | Ronde klapt open in de lijst | eigen script (noemt `[hidden]`, `data-ar-alles`, `data-ar-beo`, `data-ar-bev`, `data-ar-bevtekst`, `data-ar-bundel`, `data-ar-dicht`, `data-ar-een`, `data-ar-heropen`, `data-ar-ja`, `data-ar-jatekst`, `data-ar-kies`, `data-ar-klap`, `data-ar-knoppen`, `data-ar-m`, `data-ar-melding`, `data-ar-n`, `data-ar-namen`, `data-ar-nee`, `data-ar-open`, `data-ar-reden`, `data-ar-rij`, `data-ar-sel`, `data-ar-st`, `data-ar-stand`, `data-ar-tb`, `data-ar-tel`, `data-ar-vak`, `data-ar-vink`, `data-ar-w`, `data-kan`, `data-open`) | `immersief/nieuw/ai-ronde.mjs` | Telefoonvorm: elke ronde klapt ter plaatse open in 250 ms (hoogte en doorzichtigheid), het pijltje draait mee. Dicht is de inhoud echt verborgen (visibility: hidden); knoppen over de volle breedte. |
| `ai-ronde·5` | Tegenboeking schuift onder de boeking **(accent)** | eigen script (noemt `[hidden]`, `data-ar-beo`, `data-ar-bundel`, `data-ar-dicht`, `data-ar-een`, `data-ar-heropen`, `data-ar-kies`, `data-ar-melding`, `data-ar-open`, `data-ar-rij`, `data-ar-st`, `data-ar-stand`, `data-ar-tb`, `data-ar-tegen`, `data-ar-tnr`, `data-ar-vink`, `data-ar-w`, `data-kan`, `data-terug`) | `immersief/nieuw/ai-ronde.mjs` | Na Terugdraaien van een geboekte actie schuift de tegenboeking in 200 ms onder de oorspronkelijke boeking, met het tegengestelde bedrag uit de rekenkern en de reden. De oorspronkelijke boeking blijft zichtbaar: er is niets verwijderd. |
| `ai-ronde·6` | Status vloeit over | eigen script (noemt `[hidden]`, `data-ar-beo`, `data-ar-bundel`, `data-ar-dicht`, `data-ar-een`, `data-ar-heropen`, `data-ar-kies`, `data-ar-melding`, `data-ar-open`, `data-ar-rij`, `data-ar-st`, `data-ar-stand`, `data-ar-tb`, `data-ar-vink`, `data-ar-w`, `data-kan`) | `immersief/nieuw/ai-ronde.mjs` | Na Terugdraaien van een open actie vloeit het label op dezelfde plek over naar Afgewezen (180 ms) en krijgt de actie de beoordeling afgewezen; de stand bovenaan telt één open minder (een afgewezen actie telt in de app niet als teruggedraaid). Niets verdwijnt en komt terug. |
| `ai-ronde·7` | Telefoon: acties als lade | eigen script (noemt `[hidden]`, `data-ar-alles`, `data-ar-beo`, `data-ar-bev`, `data-ar-bevtekst`, `data-ar-bundel`, `data-ar-een`, `data-ar-ja`, `data-ar-jatekst`, `data-ar-kies`, `data-ar-knoppen`, `data-ar-lade`, `data-ar-lade-dicht`, `data-ar-lade-open`, `data-ar-m`, `data-ar-melding`, `data-ar-n`, `data-ar-namen`, `data-ar-nee`, `data-ar-reden`, `data-ar-rij`, `data-ar-sel`, `data-ar-st`, `data-ar-stand`, `data-ar-tb`, `data-ar-tel`, `data-ar-vak`, `data-ar-vink`, `data-ar-w`, `data-kan`) | `immersief/nieuw/ai-ronde.mjs` | Op een telefoon opent Geschiedenis een lade van onderen (260 ms) met de acties gestapeld en een vaste balk met de reden en Alles terugdraaien over de volle breedte; bij meer dan één terug te draaien actie ook de selectievakjes. Elke ronde opent haar eigen lade. Sluiten of Escape geeft de focus terug aan de knop. |
| `ai-ronde·8` | Tijdlijn van de ronde | eigen script (noemt `[hidden]`, `data-ar-beo`, `data-ar-bundel`, `data-ar-een`, `data-ar-melding`, `data-ar-rij`, `data-ar-st`, `data-ar-stand`, `data-ar-tb`, `data-ar-w`, `data-kan`, `data-terug`) | `immersief/nieuw/ai-ronde.mjs` | De ronde als tijdlijn: gestart, de acties, en de acties die samen zijn teruggedraaid in één omkaderde bundel. Bouwt zich bij het eerste in beeld komen eenmaal op (samen 540 ms); daarna staat alles stil, ook als de figuur later opnieuw in beeld komt. |

<a id="ai-statusitem"></a>

### AI-stand in de statusbalk (`ai-statusitem`)

- **Soort:** bestaand component in `packages/ui`.
- **Catalogus:** [`componenten.html#ai-statusitem`](componenten.html#ai-statusitem).
- **Bron in `packages/ui`:**
  - [`packages/ui/src/componenten/AiStatusitem.tsx`](../packages/ui/src/componenten/AiStatusitem.tsx): `AiStatusitem`; uitgevoerd via `packages/ui/src/index.ts`.
- **Gebruik in het product:** 2 bestanden importeren het uit `@boekhouder/ui`. Meeste treffers:
  - `apps/web/src/app/App.tsx` (boekhouderv3: ../apps/web/src/app/App.tsx) (1 treffer)
  - `apps/web/src/app/LokaleAi.tsx` (boekhouderv3: ../apps/web/src/app/LokaleAi.tsx) (1 treffer)
- **Modules met eigen script:** `tools/componenten/immersief/nieuw/ai-statusitem.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Vullende chip*; accent *Klaar-moment*. Vullende chip volgt de familieregel vulling (groeit eenmaal tot de waarde, geen glans, geen eindeloze beweging) en is functioneel; Klaar-moment is een eenmalig vinkje bij het echte afronden en dus alleen geschikt als accent voor dat ene moment.

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `ai-statusitem·1` | Vullende chip **(standaard)** | eigen script (noemt `[href]`, `[role=progressbar]`, `data-aisi-auto`, `data-aisi-dl`, `data-aisi-p`, `data-aisi-stap`, `data-nw-aisi-open`) | `immersief/nieuw/ai-statusitem.mjs` | De chip uit de app: de vulling groeit eenmaal van links tot de waarde en beweegt daarna alleen als de waarde verandert (geen golf, geen glans). Percentage en tijd staan ook als tekst. Volgende stap tilt de waarde met 14% op, tot de installatie klaar is; dan wisselt de chip naar AI: lokaal. Alleen in de desktop-app. |
| `ai-statusitem·2` | Stand wisselt zacht | eigen script (noemt `[href]`, `data-aisi-stand`, `data-nw-aisi-open`) | `immersief/nieuw/ai-statusitem.mjs` | Het item blijft op dezelfde plek staan: kleur en tekst vloeien over in de nieuwe stand in plaats van te verdwijnen en terug te komen. Kies een stand, ook een internetbestemming als Europa, VS of China: de kleur wisselt in 250 ms en de tekst komt zacht binnen. Woorden dragen de stand, niet alleen de kleur. |
| `ai-statusitem·3` | Voortgangsring | eigen script (noemt `[href]`, `[role=progressbar]`, `data-aisi-auto`, `data-aisi-dl`, `data-aisi-p`, `data-aisi-stap`, `data-nw-aisi-open`) | `immersief/nieuw/ai-statusitem.mjs` | De voortgang loopt als ring om het AI-pictogram, zodat op een smalle balk zonder chip te zien is hoe ver de installatie is. De ring groeit eenmaal tot de waarde; het percentage staat als tekst in de link. De ring is de voortgangsbalk voor schermlezers. Alleen in de desktop-app. |
| `ai-statusitem·4` | Lade met details | eigen script (noemt `[href]`, `data-aisi-herspeel`, `data-aisi-lade`, `data-aisi-pop`, `data-nw-aisi-open`, `data-open`) | `immersief/nieuw/ai-statusitem.mjs` | Een klik op het item opent een kleine lade boven de balk, uit de hoek waar het item staat, met model, plek en de afspraak dat de AI alleen voorstelt. Escape of een klik ernaast sluit hem; aria-expanded volgt. Past de lade niet, dan scrolt hij binnen zichzelf. De lade is een aanvulling: de link zelf blijft de weg naar Instellingen → AI. |
| `ai-statusitem·5` | Telefoon: pictogramstip met lade | eigen script (noemt `[href]`, `data-aisi-herspeel`, `data-aisi-lade`, `data-aisi-pop`, `data-aisi-sluit`, `data-nw-aisi-open`) | `immersief/nieuw/ai-statusitem.mjs` | Voorstel voor een telefoon: de statusbalk is er te smal voor de volle tekst, dus de stand is een pictogram met een kort woord (Europa, Uit, China), 44 px hoog. De webclient en de metgezel hebben geen lokale engine, dus er staat nooit een installatie. Tikken schuift van onderen een blad open met de volle uitleg; Escape, Sluiten of tikken naast het blad sluit het, en de focus blijft in het blad zolang het open staat. |
| `ai-statusitem·6` | Aandacht bij gestopt | eigen script (noemt `[href]`, `data-nw-aisi-open`, `data-nw-aisi-terug`, `data-nw-aisi-verberg`) | `immersief/nieuw/ai-statusitem.mjs` | Als de installatie stopt, trekt de chip twee keer een zachte ring om zich heen en houdt daarna een vaste stip als blijvend teken: aandacht voor iets nieuws, geen eindeloze puls. Verbergen haalt alleen de melding weg; Melding weer tonen of opnieuw afspelen laat haar terugkomen. Kleur en woorden zeggen wat er is. |
| `ai-statusitem·7` | Klaar-moment **(accent)** | eigen script (noemt `[href]`, `[role=progressbar]`, `data-aisi-auto`, `data-aisi-dl`, `data-aisi-p`, `data-aisi-speel`, `data-aisi-stap`, `data-klaar`, `data-nw-aisi-open`) | `immersief/nieuw/ai-statusitem.mjs` | Alleen bij het echt afronden: de chip maakt plaats voor AI staat aan met een vinkje dat zich tekent, en keert na enkele seconden terug naar de gewone link. Hier staat het moment in rust al klaar; Terug naar 60% zet de installatie terug en Volgende stap brengt haar in twee klikken tot klaar. Het moment speelt één keer en wordt ook voor schermlezers aangekondigd. Alleen in de desktop-app. |
| `ai-statusitem·8` | Glazen dok met glans | eigen script (noemt `[href]`, `[role=progressbar]`, `data-aisi-dl`, `data-aisi-p`, `data-nw-aisi-open`) | `immersief/nieuw/ai-statusitem.mjs` | De balk zweeft als een glazen dok boven de inhoud (kleine vervaging, de inhoud schemert erdoor) en over de vulling van de chip glijdt bij het tonen één keer een lichte glans. Puur decoratief en eenmalig: de stand staat gewoon in tekst en percentage. Alleen voor een plek die rijk mag zijn; de standaard blijft de vullende chip. |

<a id="ai-taakregel"></a>

### AI-taakregel (`ai-taakregel`)

- **Soort:** kandidaat-component, bestaat nog niet in `packages/ui`.
- **Catalogus:** [`componenten.html#ai-taakregel`](componenten.html#ai-taakregel).
- **Bron in `packages/ui`:** bestaat nog niet in `packages/ui`.
- **Inventaris:** [`COMPONENTEN-STANDAARDISATIE.md`](COMPONENTEN-STANDAARDISATIE.md) (geen eigen paragraaf), prioriteit HOOG.
- **Bestaand bouwsel:** `apps/web/src/paginas/AiGeschiedenisPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/AiGeschiedenisPagina.tsx).
- **Losse bouwsels (inventaris):** niet geteld (geen zoekpatroon).
- **Gebruikscontrole:** geen regel (geen zoekpatroon in de inventaris).
- **Eerst vervangen:**
  1. `apps/web/src/paginas/AiGeschiedenisPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/AiGeschiedenisPagina.tsx)
  2. `apps/web/src/paginas/AiGeschiedenisData.ts` (boekhouderv3: ../apps/web/src/paginas/AiGeschiedenisData.ts)
  3. `apps/web/src/paginas/McpLeeslogboekKaart.tsx` (boekhouderv3: ../apps/web/src/paginas/McpLeeslogboekKaart.tsx)
- **Modules met eigen script:** `tools/componenten/immersief/nieuw/ai-taakregel.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Herkomst in de regel*; accent *Bevestigen wat er wordt vastgelegd*. Herkomst in de regel volgt precies de familieregel AI-voorstel (vast pictogram, herkomstlabel, gestippelde paarse rand, geen beweging), en Bevestigen wat er wordt vastgelegd laat bij Toepassen precies zien wat er wordt geboekt (I7).

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `ai-taakregel·1` | Herkomst in de regel **(standaard)** | eigen script (noemt `data-atr-badge`, `data-atr-detail`, `data-atr-groep`, `data-atr-ja`, `data-atr-knop`, `data-atr-melding`, `data-atr-nee`, `data-atr-reden`, `data-atr-statusregel`, `data-atr-toepassing`, `data-atr-vast`, `data-atr-verwerp`, `data-atr-vraag`, `data-atr-w`, `data-status`, `nw-ai-taakregel-ic`, `nw-ai-taakregel-status`, `nw-ai-taakregel-stil`) | `immersief/nieuw/ai-taakregel.mjs` | Kandidaat-standaard. Elke regel draagt het vaste AI-pictogram en een herkomstlabel (provider, model, promptversie, zoals vastgelegd); een concept heeft een gestippelde paarse rand, een toegepast voorstel een doorgetrokken blauwe. Herkenbaar zonder beweging (familie AI-voorstel). |
| `ai-taakregel·2` | Bevestigen wat er wordt vastgelegd **(accent)** | eigen script (noemt `data-atr-alleen`, `data-atr-detail`, `data-atr-groep`, `data-atr-ja`, `data-atr-knop`, `data-atr-melding`, `data-atr-nee`, `data-atr-reden`, `data-atr-statusregel`, `data-atr-toepassing`, `data-atr-verwerp`, `data-atr-vraag`, `data-atr-w`, `data-status`, `nw-ai-taakregel-ic`, `nw-ai-taakregel-stil`) | `immersief/nieuw/ai-taakregel.mjs` | In rust zegt een regel boven de knoppen al wat Toepassen zal vastleggen. Toepassen opent de bevestigingsgroep met precies wat er wordt vastgelegd: één boeking, de rekening, de datum en de bedragen met de rekenkern als bron. De groep valt in 200 ms in; Nee, annuleren zet de focus terug op de knop. |
| `ai-taakregel·3` | Lijst en detail met glijdende markering | eigen script (noemt `[aria-expanded="true"]`, `data-atr-badge`, `data-atr-detail`, `data-atr-groep`, `data-atr-ja`, `data-atr-kies`, `data-atr-knop`, `data-atr-lijst`, `data-atr-melding`, `data-atr-nee`, `data-atr-paneel`, `data-atr-reden`, `data-atr-rij`, `data-atr-statusregel`, `data-atr-toepassing`, `data-atr-verwerp`, `data-atr-vraag`, `data-atr-w`, `data-gekozen`, `data-lijstdetail`, `data-status`, `im-x-ai-taakregel-markering`, `nw-ai-taakregel-ic`, `nw-ai-taakregel-status`, `nw-ai-taakregel-stil`) | `immersief/nieuw/ai-taakregel.mjs` | Kies een voorstel: een smalle markering glijdt in 200 ms naar de gekozen regel en het detail wisselt zonder te verspringen. Elke regel houdt zijn eigen status; op een smal scherm staat het detail onder de lijst. |
| `ai-taakregel·4` | Herkomst die uitklapt | eigen script (noemt `data-atr-badge`, `data-atr-uk`, `data-atr-w`, `data-status`, `im-x-ai-taakregel-dicht`, `nw-ai-taakregel-ic`, `nw-ai-taakregel-status`) | `immersief/nieuw/ai-taakregel.mjs` | Telefoonvorm: de kaart toont de regel en de journaalpost; Herkomst & Model klapt in 250 ms open met hoogte en doorzichtigheid, het pijltje draait mee. Dicht is het vak echt verborgen (visibility: hidden). Voorstel: de herkomst noemt Locatie onbekend als het land van de aanbieder niet is vastgelegd (de pagina legt dat nu niet vast). |
| `ai-taakregel·5` | Levensloop van het voorstel | eigen script (noemt `data-atr-badge`, `data-atr-detail`, `data-atr-groep`, `data-atr-ja`, `data-atr-knop`, `data-atr-melding`, `data-atr-nee`, `data-atr-reden`, `data-atr-stap`, `data-atr-vraag`, `data-atr-w`, `data-klaar`, `data-status`, `nw-ai-taakregel-ic`, `nw-ai-taakregel-status`) | `immersief/nieuw/ai-taakregel.mjs` | De statussen als stappen: voorgesteld, toegepast, teruggedraaid. Een status gaat alleen vooruit; na Terugdraaien en bevestigen kleurt de laatste stap in de aandachtskleur. Geen beweging, alleen vorm en tekst. Voorstel: Locatie onbekend bij de aanbieder, zoals bij de vorige variant. |
| `ai-taakregel·6` | Telefoon: detail als volgend scherm | eigen script (noemt `data-atr-badge`, `data-atr-detail`, `data-atr-groep`, `data-atr-ja`, `data-atr-knop`, `data-atr-melding`, `data-atr-nee`, `data-atr-open`, `data-atr-reden`, `data-atr-statusregel`, `data-atr-teldetail`, `data-atr-telijst`, `data-atr-terug`, `data-atr-toepassing`, `data-atr-vast`, `data-atr-verwerp`, `data-atr-vraag`, `data-atr-w`, `data-status`, `nw-ai-taakregel-ic`, `nw-ai-taakregel-status`, `nw-ai-taakregel-stil`) | `immersief/nieuw/ai-taakregel.mjs` | Voorstel (de pagina stapelt het detail nu onder de lijst): op een telefoon tik je op de kaart; het detail schuift in 250 ms van rechts in, met Voorstellen als terugknop die de focus teruggeeft aan de kaart. |
| `ai-taakregel·7` | Tegenboeking schuift erbij | eigen script (noemt `data-atr-detail`, `data-atr-groep`, `data-atr-ja`, `data-atr-knop`, `data-atr-melding`, `data-atr-nee`, `data-atr-reden`, `data-atr-statusregel`, `data-atr-tegen`, `data-atr-verwerp`, `data-atr-vraag`, `data-atr-w`, `data-status`, `nw-ai-taakregel-stil`) | `immersief/nieuw/ai-taakregel.mjs` | Na Terugdraaien en bevestigen schuift de tegenboeking onder de journaalpost (220 ms); de oorspronkelijke boeking blijft zichtbaar staan, zodat duidelijk is dat er niets is verwijderd. |
| `ai-taakregel·8` | Status vloeit over | eigen script (noemt `data-atr-badge`, `data-atr-detail`, `data-atr-groep`, `data-atr-ja`, `data-atr-knop`, `data-atr-melding`, `data-atr-nee`, `data-atr-reden`, `data-atr-statusregel`, `data-atr-toepassing`, `data-atr-verwerp`, `data-atr-vraag`, `data-atr-w`, `data-status`, `nw-ai-taakregel-ic`, `nw-ai-taakregel-status`) | `immersief/nieuw/ai-taakregel.mjs` | Compact: tijd, soort en aantal regels in de kop en één statusstrook met label en statusregel. Na bevestigen vloeit de strook op dezelfde plek over naar Toegepast (180 ms): achtergrond en rand nemen de statuskleur aan, het label wisselt en de journaalpost verschijnt; niets verdwijnt en komt terug. |

<a id="ai-voorstel"></a>

### AI-voorstel ter beoordeling (`ai-voorstel`)

- **Soort:** bestaand component in `packages/ui`.
- **Catalogus:** [`componenten.html#ai-voorstel`](componenten.html#ai-voorstel).
- **Bron in `packages/ui`:**
  - [`packages/ui/src/componenten/AiToverknop.tsx`](../packages/ui/src/componenten/AiToverknop.tsx): `AiVoorstel`; uitgevoerd via `packages/ui/src/index.ts`.
- **Gebruik in het product:** 2 bestanden importeren het uit `@boekhouder/ui`. Meeste treffers:
  - `apps/web/src/paginas/HuishoudCategorieAi.tsx` (boekhouderv3: ../apps/web/src/paginas/HuishoudCategorieAi.tsx) (3 treffers)
  - `apps/web/src/paginas/AiTaakKnop.tsx` (boekhouderv3: ../apps/web/src/paginas/AiTaakKnop.tsx) (2 treffers)
- **Modules met eigen script:** `tools/componenten/immersief/nieuw/ai-voorstel.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Verschil: nu en voorstel*; geen accent. Oud naast nieuw is het diffpatroon uit de UI-spec (§5.8); het beweegt niet en laat de mens beslissen (familie AI). Nog gelijk te trekken: Overnemen bevestigt zoals 'Overnemen met ongedaan maken'.

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `ai-voorstel·1` | Zekerheidsstrook | eigen script (noemt `data-av`, `data-av-actie`, `data-av-log`, `nw-ai-voorstel-kop`) | `immersief/nieuw/ai-voorstel.mjs` | Drie zachte segmenten naast het woord Zekerheid: hoog vullen zich na elkaar. De betekenis staat in de tekst; de strook is aanvulling en voor een schermlezer verborgen. Voorstel voor het product: bij midden vullen twee segmenten, bij laag één en wisselt het vlak naar Hulp nodig; deze demo toont alleen hoog. Er staat geen percentage en geen bedrag: AI schat de zekerheid van een categorie, de rekenkern rekent. |
| `ai-voorstel·2` | Herleiding in de brontekst | eigen script (noemt `data-av`, `data-av-actie`, `data-av-log`, `data-av-toon`, `im-x-ai-voorstel-waarom`, `nw-ai-voorstel-kop`) | `immersief/nieuw/ai-voorstel.mjs` | De knop Waarom dit voorstel? (aria-expanded, aria-controls) toont de afschrifttekst waarop AI zich baseerde, met de gebruikte woorden onderstreept in zacht blauw. Standaard open, zodat het voorstel controleerbaar is voordat u het overneemt; één tik klapt het in. De woorden komen letterlijk uit het afschrift (letterlijkheidsregel). |
| `ai-voorstel·3` | Overnemen met ongedaan maken | eigen script (noemt `data-av`, `data-av-actie`, `data-av-focus`, `data-av-v`, `data-pane`, `nw-ai-voorstel-kop`) | `immersief/nieuw/ai-voorstel.mjs` | Na Overnemen of Afwijzen wordt het vlak rustig een korte bevestiging (groen respectievelijk neutraal) met de knop Ongedaan maken; de focus gaat naar de bevestiging, zodat een toetsenbordgebruiker niet kwijtraakt. De bevestiging noemt dat er nog niets is geboekt. Het is de menselijke handeling die het voorstel overneemt, nooit AI zelf. |
| `ai-voorstel·4` | Verschil: nu en voorstel **(standaard)** | eigen script (noemt `data-av`, `data-av-actie`, `data-av-log`, `nw-ai-voorstel-kop`) | `immersief/nieuw/ai-voorstel.mjs` | Per veld staat de huidige waarde doorgestreept (del) naast de voorgestelde (ins) met een pijltje dat zacht binnenschuift. De mens ziet in één oogopslag wat er verandert voordat hij overneemt. Op een smal scherm komen de twee waarden onder elkaar. Het bedrag staat er bewust niet in: AI stelt het niet voor. |
| `ai-voorstel·5` | Onderlade op een telefoon | eigen script (noemt `data-av`, `data-av-actie`, `data-av-lade`, `data-av-log`, `data-av-v`) | `immersief/nieuw/ai-voorstel.mjs` | De telefoonvorm: het voorstel komt als onderlade met een greepknop (aria-expanded, aria-controls) en volledig brede knoppen onder elkaar, de hoofdknop bovenaan. Een tik op de greep schuift de lade naar een smalle rand en terug; de pagina erachter blijft zichtbaar. Alleen transform beweegt. Voor een mobiele app die niets boekt: de knoppen geven alleen een voorstel door. |
| `ai-voorstel·6` | Inline aanpassen | eigen script (noemt `data-av`, `data-av-actie`, `data-av-form`, `data-av-log`, `data-av-v`, `data-av-waarde`, `nw-ai-voorstel-kop`) | `immersief/nieuw/ai-voorstel.mjs` | Aanpassen verandert het voorstel ter plekke in een keuzelijst (label met for) met Opslaan en Annuleren; de focus volgt de handeling. Na Opslaan staat de gekozen categorie met een zachte markering in het voorstel en gaat Overnemen met de gekozen waarde door. De mens past aan, AI beslist niet. |
| `ai-voorstel·7` | Alternatieven naast het voorstel | eigen script (noemt `[type="radio"]`, `data-av`, `data-av-actie`, `data-av-log`, `data-av-naam`, `data-av-ovn`, `data-av-uitleg`, `data-av-v`, `nw-ai-voorstel-kop`) | `immersief/nieuw/ai-voorstel.mjs` | AI toont naast het voorstel twee alternatieven als echte keuzerondjes in een fieldset met legend; pijltjestoetsen werken zoals bij elke groep. De gekozen optie schuift een klein stukje op, krijgt een blauwe rand en de knop zegt wat u overneemt. De uitleg eronder wisselt mee. De mens kiest; AI doet alleen de voorzet. |
| `ai-voorstel·8` | Hulp nodig: twijfel zichtbaar | eigen script (noemt `data-av`, `data-av-actie`, `data-av-focus`, `data-av-gekozen`, `data-av-log`, `data-av-v`, `data-pane`, `nw-ai-voorstel-kop`) | `immersief/nieuw/ai-voorstel.mjs` | De toestand Hulp nodig maakt de twijfel zichtbaar: twee categorieën met een zachte maat die bijna even lang is, zonder percentage, en geen voorstel. Elke knop is een keuze van de mens; daarna staat er dat AI niets heeft overgenomen. Sluiten blijft beschikbaar. De rekenkern en de mens beslissen, AI niet. |

<a id="appschil"></a>

### Appschil (vaste indeling van het scherm) (`appschil`)

- **Soort:** kandidaat-component, bestaat nog niet in `packages/ui`.
- **Catalogus:** [`componenten.html#appschil`](componenten.html#appschil).
- **Bron in `packages/ui`:** bestaat nog niet in `packages/ui`.
- **Inventaris:** [`COMPONENTEN-STANDAARDISATIE.md`](COMPONENTEN-STANDAARDISATIE.md) (geen eigen paragraaf), prioriteit HOOG.
- **Bestaand bouwsel:** geen eenmalig bouwsel (het element is overal los gebouwd).
- **Losse bouwsels (inventaris):** 19 bestanden.
- **Gebruikscontrole:** niveau *telt*; nu 19 bestanden met het patroon `<Frame\b\|<PortaalSchil\b\|<ChatShell\b`, basislijn 18.
- **Eerst vervangen:**
  1. `apps/web/src/app/App.tsx` (boekhouderv3: ../apps/web/src/app/App.tsx)
  2. `apps/web/src/app/StartZonderAdministratie.tsx` (boekhouderv3: ../apps/web/src/app/StartZonderAdministratie.tsx)
  3. `apps/web/src/gemeenschap/AdminPage.tsx` (boekhouderv3: ../apps/web/src/gemeenschap/AdminPage.tsx)
- **Modules met eigen script:** `tools/componenten/immersief/nieuw/appschil.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Lade en paneel uit hun rand*; geen accent. Detailpaneel en uitschuifmenu komen in 200 tot 240 ms uit hun eigen rand en sluiten weer met de focus terug op de knop, precies volgens de overlayregel, zonder beweging die de aanwijzer volgt, zonder eindeloze beweging en zonder glans, en de schil staat op elk scherm, dus een accent past daar niet.

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `appschil·1` | Lade en paneel uit hun rand **(standaard)** | eigen script (noemt `[aria-current]`, `data-nw-as`, `data-nw-as-inhoud`, `data-nw-as-laag`, `data-nw-as-titel`, `im-x-appschil-rand`, `nw-appschil-app`, `nw-appschil-cmd`, `nw-appschil-detail`, `nw-appschil-dknop`, `nw-appschil-dkop`, `nw-appschil-ik`, `nw-appschil-kop`, `nw-appschil-main`, `nw-appschil-menuknop`, `nw-appschil-nav`, `nw-appschil-navkop`, `nw-appschil-schil`, `nw-appschil-status`, `nw-appschil-uitleg`) | `immersief/nieuw/appschil.mjs` | Het detailpaneel schuift 24 px in vanaf de rechterrand en vervaagt (240 ms); op de telefoon komt het menu in 200 ms uit de linkerrand met een doek, zoals ZijbalkPaneel nu doet. Sluiten keert om en zet de focus terug op de knop die opende. Tik op Paneel sluiten, Details tonen of de menuknop. |
| `appschil·2` | Zijbalk klapt vloeiend in | eigen script (noemt `[aria-current]`, `data-ingeklapt`, `data-nw-as`, `data-nw-as-inhoud`, `data-nw-as-laag`, `data-nw-as-titel`, `nw-appschil-app`, `nw-appschil-cmd`, `nw-appschil-detail`, `nw-appschil-dknop`, `nw-appschil-dkop`, `nw-appschil-ik`, `nw-appschil-kop`, `nw-appschil-main`, `nw-appschil-menuknop`, `nw-appschil-nav`, `nw-appschil-navkop`, `nw-appschil-schil`, `nw-appschil-status`, `nw-appschil-uitleg`) | `immersief/nieuw/appschil.mjs` | Staat in rust ingeklapt. De breedte van de zijbalk is een @property-waarde die in 240 ms tussen 15rem en 3,5rem gaat; de labels vervagen in 200 ms en het hoofdgebied schuift mee. Nu springt de breedte direct. Kies Menu uitklappen en daarna Menu inklappen. Op een smal venster bestaat de stand niet; het kader houdt dan de laptopbreedte en schuift binnen de figuur. |
| `appschil·3` | Paginawissel: inhoud schuift 6 px in | eigen script (noemt `[aria-current]`, `data-nw-as`, `data-nw-as-inhoud`, `data-nw-as-laag`, `data-nw-as-titel`, `im-x-appschil-wissel`, `nw-appschil-app`, `nw-appschil-cmd`, `nw-appschil-detail`, `nw-appschil-dknop`, `nw-appschil-dkop`, `nw-appschil-ik`, `nw-appschil-kop`, `nw-appschil-main`, `nw-appschil-menuknop`, `nw-appschil-nav`, `nw-appschil-navkop`, `nw-appschil-schil`, `nw-appschil-status`, `nw-appschil-uitleg`) | `immersief/nieuw/appschil.mjs` | Na een keuze in het menu komen titel en inhoud in 200 ms 6 px omhoog en vervagen in, zoals PaginaOvergang in Frame.tsx doet (categorie pagina); de schil zelf staat stil. Kies een ander menu-item. |
| `appschil·4` | Balken komen los bij scrollen | eigen script (noemt `[aria-current]`, `data-nw-as`, `data-nw-as-inhoud`, `data-nw-as-laag`, `data-nw-as-titel`, `im-x-appschil-los`, `nw-appschil-app`, `nw-appschil-cmd`, `nw-appschil-detail`, `nw-appschil-dknop`, `nw-appschil-dkop`, `nw-appschil-ik`, `nw-appschil-kop`, `nw-appschil-main`, `nw-appschil-menuknop`, `nw-appschil-nav`, `nw-appschil-navkop`, `nw-appschil-schil`, `nw-appschil-status`, `nw-appschil-uitleg`) | `immersief/nieuw/appschil.mjs` | De lijst staat al iets gescrold, zodat de schaduw en de vaste titel in rust te zien zijn. Zodra het hoofdgebied scrolt, verschijnt onder de commandobalk een zachte schaduw (200 ms) en blijft de paginatitel staan; terug bovenaan verdwijnt de schaduw weer. Scroll in de lijst. |
| `appschil·5` | Telefoon: details als onderlade | eigen script (noemt `[aria-current]`, `data-nw-as`, `data-nw-as-inhoud`, `data-nw-as-laag`, `data-nw-as-titel`, `im-x-appschil-onder`, `nw-appschil-app`, `nw-appschil-cmd`, `nw-appschil-detail`, `nw-appschil-dknop`, `nw-appschil-dkop`, `nw-appschil-ik`, `nw-appschil-kop`, `nw-appschil-main`, `nw-appschil-menuknop`, `nw-appschil-nav`, `nw-appschil-navkop`, `nw-appschil-schil`, `nw-appschil-status`, `nw-appschil-uitleg`) | `immersief/nieuw/appschil.mjs` | Verkenning: in het product staat het paneel onder xl vast onder de inhoud. Hier komt het als onderlade in 260 ms omhoog over hoogstens 45 % van het scherm, zonder doek, zodat de lijst bruikbaar blijft. Tik op een factuur of op Paneel sluiten. |
| `appschil·6` | Oriëntatiepunten tonen | eigen script (noemt `[aria-current]`, `data-im-x-as`, `data-landmarks`, `data-nw-as`, `data-nw-as-inhoud`, `data-nw-as-laag`, `data-nw-as-titel`, `im-x-appschil-punten`, `nw-appschil-app`, `nw-appschil-cmd`, `nw-appschil-detail`, `nw-appschil-dknop`, `nw-appschil-dkop`, `nw-appschil-ik`, `nw-appschil-kop`, `nw-appschil-main`, `nw-appschil-menuknop`, `nw-appschil-nav`, `nw-appschil-navkop`, `nw-appschil-schil`, `nw-appschil-status`, `nw-appschil-uitleg`) | `immersief/nieuw/appschil.mjs` | Zonder beweging: een gestippelde rand en een etiket links boven per oriëntatiepunt, in een eigen strook zodat het geen bediening bedekt, en de link Naar de inhoud staat zichtbaar in een eigen rij boven de bovenbalk, waar hij in het product bij focus verschijnt. Voor ontwikkelaars en toegankelijkheidscontrole, niet voor gewone gebruikers. De knop wisselt aria-pressed. |
| `appschil·7` | Breedte wisselt: de schil herschikt zich | eigen script (noemt `[aria-current]`, `data-im-x-as`, `data-nw-as`, `data-nw-as-inhoud`, `data-nw-as-laag`, `data-nw-as-titel`, `im-x-appschil-breedte`, `nw-appschil-app`, `nw-appschil-cmd`, `nw-appschil-detail`, `nw-appschil-dknop`, `nw-appschil-dkop`, `nw-appschil-ik`, `nw-appschil-kop`, `nw-appschil-main`, `nw-appschil-menuknop`, `nw-appschil-nav`, `nw-appschil-navkop`, `nw-appschil-schil`, `nw-appschil-status`, `nw-appschil-uitleg`) | `immersief/nieuw/appschil.mjs` | Kies een breedte: het kader verandert direct van maat en de delen glijden in 260 ms van hun oude naar hun nieuwe plek (FLIP, alleen transform), zodat zichtbaar is waar zijbalk en detailpaneel heen gaan. Op een smal scherm zijn de bredere keuzes begrensd door het scherm. |
| `appschil·8` | Zwevende panelen | eigen script (noemt `[aria-current]`, `data-nw-as`, `data-nw-as-inhoud`, `data-nw-as-laag`, `data-nw-as-titel`, `nw-appschil-app`, `nw-appschil-cmd`, `nw-appschil-detail`, `nw-appschil-dknop`, `nw-appschil-dkop`, `nw-appschil-ik`, `nw-appschil-kop`, `nw-appschil-main`, `nw-appschil-menuknop`, `nw-appschil-nav`, `nw-appschil-navkop`, `nw-appschil-schil`, `nw-appschil-status`, `nw-appschil-uitleg`) | `immersief/nieuw/appschil.mjs` | Decoratief en stil: de delen liggen als losse panelen met tussenruimte en een zachte tweelaagse schaduw op een licht blauw vlak. Er beweegt niets extra. Alleen voor een eerste kennismaking of een presentatie, niet als standaard. |

<a id="avatar"></a>

### Avatar (`avatar`)

- **Soort:** kandidaat-component, bestaat nog niet in `packages/ui`.
- **Catalogus:** [`componenten.html#avatar`](componenten.html#avatar).
- **Bron in `packages/ui`:** bestaat nog niet in `packages/ui`.
- **Inventaris:** [`COMPONENTEN-STANDAARDISATIE.md`](COMPONENTEN-STANDAARDISATIE.md) (geen eigen paragraaf), prioriteit LAAG.
- **Bestaand bouwsel:** `apps/web/src/gemeenschap/componenten.tsx` (boekhouderv3: ../apps/web/src/gemeenschap/componenten.tsx).
- **Losse bouwsels (inventaris):** 5 bestanden.
- **Gebruikscontrole:** niveau *meldt*; nu 5 bestanden met het patroon `<Avatar\b`, basislijn 4.
- **Eerst vervangen:**
  1. `apps/web/src/gemeenschap/componenten.tsx` (boekhouderv3: ../apps/web/src/gemeenschap/componenten.tsx)
  2. `apps/web/src/gemeenschap/BlockedPage.tsx` (boekhouderv3: ../apps/web/src/gemeenschap/BlockedPage.tsx)
  3. `apps/web/src/gemeenschap/ChatShell.tsx` (boekhouderv3: ../apps/web/src/gemeenschap/ChatShell.tsx)
- **Modules met eigen script:** `tools/componenten/immersief/nieuw/avatar.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Groep in ringen*; geen accent. In rust liggen de avatars stil in hun ringen; beweging alleen voor live of bezig (familie optillen).

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `avatar·1` | Bezig-ring | alleen CSS | `immersief/nieuw/avatar.mjs` | Een zachte blauwe ring draait rond de avatar zolang de persoon bezig is; de tekst ernaast zegt hetzelfde, dus de ring is aanvulling en geen enige aanwijzing. |
| `avatar·2` | Levende stand | alleen CSS | `immersief/nieuw/avatar.mjs` | Het groene statuspunt zendt een rustige ring uit en toont zo dat de verbinding live is; de stand staat ook in tekst en in de naam voor schermlezers. |
| `avatar·3` | Waaier | eigen script (noemt `data-im-av-wissel`) | `immersief/nieuw/avatar.mjs` | De overlappende groep waaiert op een klik uit, zodat elk gezicht los zichtbaar is (alleen transform); de knop heeft aria-expanded. |
| `avatar·4` | Profielkaart | eigen script (noemt `data-im-av-wissel`) | `immersief/nieuw/avatar.mjs` | Tik op de avatar voor een profielkaart die zacht openklapt; Escape sluit en de focus keert terug. Dit is de bedienbare vorm met 44 px raakdoel. |
| `avatar·5` | Typt een bericht | alleen CSS | `immersief/nieuw/avatar.mjs` | Drie punten golven rustig naast de avatar zolang iemand typt; de live-regio zegt hetzelfde in woorden. |
| `avatar·6` | Voortgangsring | alleen CSS | `immersief/nieuw/avatar.mjs` | De ring vult zich tot het percentage dat ook als tekst ernaast staat, bijvoorbeeld de volledigheid van een profiel of de afhandeling van de taken van die persoon. |
| `avatar·7` | Zwevend licht | CSS + gedeelde haak `data-im-spot`, `data-im-tilt` | `immersief/nieuw/avatar.mjs` | Een zachte lichtvlek en lichte kanteling volgen de aanwijzer; zonder aanwijzer staat de avatar gewoon stil, zonder gloed; bij aanwijzen of tikken verschijnt het licht. |
| `avatar·8` | Binnenkomende deelnemers | alleen CSS | `immersief/nieuw/avatar.mjs` | Deelnemers schuiven een voor een de groep in, één keer; het aantal in tekst blijft staan. Met de knop Opnieuw afspelen zie je het nog eens. |

**Met diepte (2).** Lagen, schaduw en hoogte; dezelfde inhoud en bediening als hierboven.

| Code | Variant | Bron | Wat het doet |
|---|---|---|---|
| `avatar·D1` | Groep in ringen **(standaard)** | `immersief/diepte/avatar.mjs` | Elke avatar ligt in een ring in de kleur van het paneel, met een zachte tweelaagse schaduw: zo staan de overlappende gezichten los van elkaar en ligt elke avatar boven de vorige. Aanwijzen, focus of kiezen tilt de avatar op met een hogere schaduw en toont naam en rol in tekst; indrukken zakt terug. Gebruik haar voor deelnemerslijsten waar overlap ruimte spaart. |
| `avatar·D2` | Profielkaart die opkomt | `immersief/diepte/avatar.mjs` | De avatar tilt op en een profielkaart komt eronder of erboven op (waar ruimte is), met de schaduw van een zwevend paneel boven de lopende tekst; de kaart is dicht en niet doorzichtig, zodat de tekst leesbaar blijft. De stand staat ook in woorden. Escape of een klik ernaast sluit en de focus keert terug naar de avatar. Gebruik haar voor een snel profiel zonder de pagina te verlaten. |

<a id="beoordeling"></a>

### Beoordeling (sterren) (`beoordeling`)

- **Soort:** kandidaat-component, bestaat nog niet in `packages/ui`.
- **Catalogus:** [`componenten.html#beoordeling`](componenten.html#beoordeling).
- **Bron in `packages/ui`:** bestaat nog niet in `packages/ui`.
- **Inventaris:** [`COMPONENTEN-STANDAARDISATIE.md`](COMPONENTEN-STANDAARDISATIE.md) (geen eigen paragraaf), prioriteit LAAG.
- **Bestaand bouwsel:** `apps/web/src/gemeenschap/experthulp/Beoordelen.tsx` (boekhouderv3: ../apps/web/src/gemeenschap/experthulp/Beoordelen.tsx).
- **Losse bouwsels (inventaris):** 6 bestanden.
- **Gebruikscontrole:** niveau *meldt*; nu 4 bestanden met het patroon `role=["']radiogroup["'][^\n]*\n[^\n]*\n[^\n]*\n[^\n]*type="radio"\|beo\.sterren`, basislijn 4.
- **Eerst vervangen:**
  1. `apps/web/src/gemeenschap/experthulp/Beoordelen.tsx` (boekhouderv3: ../apps/web/src/gemeenschap/experthulp/Beoordelen.tsx)
  2. `apps/web/src/gemeenschap/experthulp/AdminBeoordelingen.tsx` (boekhouderv3: ../apps/web/src/gemeenschap/experthulp/AdminBeoordelingen.tsx)
  3. `apps/web/src/gemeenschap/experthulp/Gedeeld2.tsx` (boekhouderv3: ../apps/web/src/gemeenschap/experthulp/Gedeeld2.tsx)
- **Modules met eigen script:** `tools/componenten/immersief/nieuw/beoordeling.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Woord bij de score*; geen accent. Een woord bij de score maakt de keuze begrijpelijk zonder beweging (familie invoerhulp).

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `beoordeling·1` | Golf van links naar rechts | eigen script (noemt `[type="radio"]`, `data-bo`, `data-bo-fout`, `data-bo-tekst`, `data-w`, `nw-beoordeling-ster`) | `immersief/nieuw/beoordeling.mjs` | De sterren vullen één voor één van links naar rechts (60 ms verschil); alleen fill en stroke, ook met het toetsenbord. |
| `beoordeling·2` | Opspringende ster met ring | eigen script (noemt `[type="radio"]`, `data-bo`, `data-bo-fout`, `data-bo-tekst`, `data-w`, `nw-beoordeling-ster`) | `immersief/nieuw/beoordeling.mjs` | De gekozen ster veert licht op en een dunne ring dijt uit en verdwijnt; geen blijvende beweging. |
| `beoordeling·3` | Gemiddelde met aantal | CSS + gedeelde haak `data-im-tel` | `immersief/nieuw/beoordeling.mjs` | Alleen lezen: het gemiddelde telt een keer op en staat altijd met het aantal (4,4 van 5 · 23 waarderingen); zonder waarderingen staat er Nog geen waarderingen. Regel uit PLUGINPLATFORM-FO §8.1: "Gemiddelde: HALF_UP in tienden met gehele getallen; altijd met het aantal; geen verdeling per ster; geen minimum" (PG §9.7). Daarom geen balken per ster en geen drempel. |
| `beoordeling·4` | Woord bij de score **(standaard)** | eigen script (noemt `[type="radio"]`, `data-bo`, `data-bo-fout`, `data-bo-tekst`, `data-bo-woord`, `data-w`, `nw-beoordeling-ster`) | `immersief/nieuw/beoordeling.mjs` | Een korte tekst (Onvoldoende tot Uitstekend) schuift in naast het getal; de zin 4 van 5 sterren blijft staan. |
| `beoordeling·5` | Toelichting klapt open | eigen script (noemt `[type="radio"]`, `data-bo`, `data-bo-aantal`, `data-bo-fout`, `data-bo-tekst`, `data-bo-toel`, `data-w`, `nw-beoordeling-ster`) | `immersief/nieuw/beoordeling.mjs` | Pas na een keuze klapt de toelichting open (hoogte via een rasterrij); gesloten is zij niet te focussen. |
| `beoordeling·6` | Strijken met de vinger | eigen script (noemt `[type="radio"]`, `data-bo`, `data-bo-bel`, `data-bo-fout`, `data-bo-strijk`, `data-bo-tekst`, `data-w`, `nw-beoordeling-ster`) | `immersief/nieuw/beoordeling.mjs` | Schuif met vinger of muis over de sterren; een kleine bel boven de ster toont de waarde. Tikken en pijltoetsen werken gewoon. |
| `beoordeling·7` | Verloopvulling met lichtstreep | eigen script (noemt `[type="radio"]`, `data-bo`, `data-bo-fout`, `data-bo-tekst`, `data-w`, `nw-beoordeling-ster`) | `immersief/nieuw/beoordeling.mjs` | Gekozen sterren hebben een zachte blauwe vulling; bij vijf sterren loopt één keer een lichtstreep over de rij. |
| `beoordeling·8` | Versturen en vergrendelen | eigen script (noemt `[type="radio"]`, `data-bo`, `data-bo-flow`, `data-bo-fout`, `data-bo-stuur`, `data-bo-tekst`, `data-w`, `im-x-beoordeling-klaar`, `nw-beoordeling-ster`) | `immersief/nieuw/beoordeling.mjs` | Pas na een klik van de gebruiker wordt de beoordeling vastgelegd en vergrendeld; Opnieuw afspelen zet de demo terug. |

<a id="beoordelingssamenvatting"></a>

### Beoordelingssamenvatting (gemiddelde met aantal) (`beoordelingssamenvatting`)

- **Soort:** kandidaat-component, bestaat nog niet in `packages/ui`.
- **Catalogus:** [`componenten.html#beoordelingssamenvatting`](componenten.html#beoordelingssamenvatting).
- **Bron in `packages/ui`:** bestaat nog niet in `packages/ui`.
- **Inventaris:** [`COMPONENTEN-STANDAARDISATIE.md`](COMPONENTEN-STANDAARDISATIE.md) (geen eigen paragraaf), prioriteit MIDDEL.
- **Bestaand bouwsel:** geen eenmalig bouwsel (het element is overal los gebouwd).
- **Losse bouwsels (inventaris):** 5 bestanden.
- **Gebruikscontrole:** niveau *telt*; nu 5 bestanden met het patroon `<BeoordelingRegel\b`, basislijn 5.
- **Eerst vervangen:**
  1. `apps/web/src/gemeenschap/experthulp/Beoordelen.tsx` (boekhouderv3: ../apps/web/src/gemeenschap/experthulp/Beoordelen.tsx)
  2. `apps/web/src/gemeenschap/experthulp/ExperthulpPage.tsx` (boekhouderv3: ../apps/web/src/gemeenschap/experthulp/ExperthulpPage.tsx)
  3. `apps/web/src/gemeenschap/experthulp/GidsPage.tsx` (boekhouderv3: ../apps/web/src/gemeenschap/experthulp/GidsPage.tsx)
- **Modules met eigen script:** `tools/componenten/immersief/nieuw/beoordelingssamenvatting.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Getal rolt bij wijziging*; geen accent. Familie getal: de gewone regel in rust en het getal rolt 180 ms in de richting van de wijziging, zonder aanwijzer, glans of eindeloze beweging.

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `beoordelingssamenvatting·1` | Getal rolt bij wijziging **(standaard)** | eigen script (noemt `data-bs-aantal`, `data-bs-erbij`, `data-bs-gem`, `data-bs-live`, `data-bs-rol`) | `immersief/nieuw/beoordelingssamenvatting.mjs` | Kandidaat-standaard (familie Getal verandert). In rust staat de gewone regel. Komt er een nieuwe samenvatting binnen, dan rolt het aantal kort omhoog en het gemiddelde in de richting van de wijziging (180 ms); een schermlezer hoort het nieuwe gemiddelde. De knoppen nabootsen wat de server stuurt (HALF_UP in tienden); de echte regel rekent niet. |
| `beoordelingssamenvatting·2` | Sterren vullen tot het gemiddelde | eigen script (noemt `data-bs-aantal`, `data-bs-gem`) | `immersief/nieuw/beoordelingssamenvatting.mjs` | Vijf sterren, de eerste vier vol en de vijfde voor 70%, groeien eenmaal van links tot het gemiddelde (700 ms) en blijven daarna stil. De sterren zijn voor het oog; de tekst ernaast draagt het getal en het aantal. De sterren zijn klein en in de maat van de regel: het is een weergave van één waarde, geen invoer zoals bij Beoordeling (sterren kiezen). Geen verdeling per ster. |
| `beoordelingssamenvatting·3` | Toelichting klapt open | eigen script (noemt `data-bs-aantal`, `data-bs-gem`, `data-bs-uitk`, `data-bs-uitk-knop`) | `immersief/nieuw/beoordelingssamenvatting.mjs` | De uitleg staat achter een knop met aria-expanded en aria-controls; hoogte en doorzichtigheid veranderen in één beweging van 250 ms en het pijltje draait mee. Gesloten staat de tekst buiten het bereik van de schermlezer. |
| `beoordelingssamenvatting·4` | Alle versies of hoofdversie | eigen script (noemt `data-bs-aantal`, `data-bs-gem`, `data-bs-seg`) | `immersief/nieuw/beoordelingssamenvatting.mjs` | Voor de winkel (PLUGINPLATFORM-FO.md §8.2): twee echte keuzerondjes in een groep, de markering glijdt naar de gekozen plek en de regel eronder wisselt van waarde. Pijltoetsen werken zoals bij elke groep keuzerondjes. Voorstel, nog niet gebouwd. |
| `beoordelingssamenvatting·5` | Ster springt eenmaal op | alleen CSS | `immersief/nieuw/beoordelingssamenvatting.mjs` | Decoratief: bij het verschijnen van de tegels springt de ster één keer op (700 ms) en blijft daarna stil. Aandacht voor iets nieuws speelt hoogstens twee rustige cycli; hier één. Zonder beweging staan ster, getal en aantal er gewoon. |
| `beoordelingssamenvatting·6` | Van nog geen naar de eerste beoordeling | eigen script (noemt `data-bs-aantal`, `data-bs-gem`, `data-bs-live`, `data-bs-wissel`, `data-bs-wissel-knop`) | `immersief/nieuw/beoordelingssamenvatting.mjs` | Familie Toestand wisselt: de tekst en de regel liggen op dezelfde plek; de ene vervaagt en de andere komt er zacht voor in de plaats (250 ms), zodat de kaart niet verspringt. De verborgen laag is ook voor de schermlezer verborgen. |
| `beoordelingssamenvatting·7` | Ster met lichtstreep | eigen script (noemt `data-bs-aantal`, `data-bs-gem`) | `immersief/nieuw/beoordelingssamenvatting.mjs` | Decoratief: een lichte streep glijdt één keer over de ster (900 ms) bij het eerste tonen, op de ster van de gewone regel (zelfde maat en regelhoogte). Spaarzaam gebruiken, niet in lijsten of tegels in een raster; buiten de ster beweegt niets. Gemiddelde en aantal staan als gewone tekst. |
| `beoordelingssamenvatting·8` | Skelet naar inhoud | eigen script (noemt `data-bs-aantal`, `data-bs-gem`, `data-bs-laad`, `data-bs-laad-knop`, `data-bs-live`) | `immersief/nieuw/beoordelingssamenvatting.mjs` | Familie Laden en bezig: tijdens het laden staat op dezelfde plek en in dezelfde maat een grijze balk die zacht pulseert; daarna staat de regel er zonder te verspringen. De schermlezer hoort Beoordelingen laden en daarna het resultaat. Beweegt alleen zolang het laden duurt. |

<a id="bestandskiezer"></a>

### Bestandskiezer (`bestandskiezer`)

- **Soort:** bestaand component in `packages/ui`.
- **Catalogus:** [`componenten.html#bestandskiezer`](componenten.html#bestandskiezer).
- **Bron in `packages/ui`:**
  - [`packages/ui/src/componenten/Bestandskiezer.tsx`](../packages/ui/src/componenten/Bestandskiezer.tsx): `Bestandskiezer`; uitgevoerd via `packages/ui/src/index.ts`.
- **Gebruik in het product:** 18 bestanden importeren het uit `@boekhouder/ui`. Meeste treffers:
  - `apps/web/src/paginas/PraktijkKoppelenKaart.tsx` (boekhouderv3: ../apps/web/src/paginas/PraktijkKoppelenKaart.tsx) (3 treffers)
  - `apps/mobiel/src/Werkbonnen.tsx` (boekhouderv3: ../apps/mobiel/src/Werkbonnen.tsx) (2 treffers)
  - `apps/web/src/paginas/IbWizardPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/IbWizardPagina.tsx) (2 treffers)
  - `apps/web/src/paginas/cloud/CloudInkoopfacturen.tsx` (boekhouderv3: ../apps/web/src/paginas/cloud/CloudInkoopfacturen.tsx) (2 treffers)
  - `apps/mobiel/src/Codes.tsx` (boekhouderv3: ../apps/mobiel/src/Codes.tsx) (1 treffer)
- **Modules met eigen script:** `tools/componenten/immersief/nieuw/bestandskiezer.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Voortgangsring om het bestandsicoon*; geen accent. De voortgangsring om het icoon toont de upload en wordt groen als het klaar is (familie vulling).

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `bestandskiezer·1` | Lopende streeprand | eigen script (noemt `[type=file]`, `data-bk`, `data-bk-demo`, `data-bk-fouten`, `data-bk-label`, `data-bk-lijst`, `data-bk-status`, `data-bk-synch`, `data-bk-upload`, `data-bk-zone`) | `immersief/nieuw/bestandskiezer.mjs` | De stippelrand loopt zolang het bestand wordt geladen en bij slepen of focus, en wordt een gesloten lijn zodra het bestand er is. |
| `bestandskiezer·2` | Voortgangsring om het bestandsicoon **(standaard)** | eigen script (noemt `[type=file]`, `data-bk`, `data-bk-demo`, `data-bk-fouten`, `data-bk-item`, `data-bk-label`, `data-bk-lijst`, `data-bk-pct`, `data-bk-status`, `data-bk-synch`, `data-bk-upload`, `data-bk-weg`, `data-bk-zone`) | `immersief/nieuw/bestandskiezer.mjs` | Het type-icoon is een ring die meegroeit met de voortgang en groen wordt als het bestand klaar is; het percentage staat ook als tekst. |
| `bestandskiezer·3` | Document landt met vouwhoek | eigen script (noemt `[type=file]`, `data-bk`, `data-bk-demo`, `data-bk-fouten`, `data-bk-item`, `data-bk-label`, `data-bk-lijst`, `data-bk-pct`, `data-bk-status`, `data-bk-synch`, `data-bk-upload`, `data-bk-weg`, `data-bk-zone`) | `immersief/nieuw/bestandskiezer.mjs` | Het gekozen bestand verschijnt als klein document met een vouwhoek dat zacht neerkomt; bij klaar tekent een vinkje zich in de status. |
| `bestandskiezer·4` | Zacht licht en tillend icoon | eigen script (noemt `[type=file]`, `data-bk`, `data-bk-demo`, `data-bk-fouten`, `data-bk-label`, `data-bk-lijst`, `data-bk-status`, `data-bk-synch`, `data-bk-zone`); haken `data-im-spot` | `immersief/nieuw/bestandskiezer.mjs` | Een lichte gloed volgt de aanwijzer in de zone; bij focus, slepen of laden tilt het icoon en gaat er een rustige puls vanaf. |
| `bestandskiezer·5` | Stapel bankafschriften met samenvatting | eigen script (noemt `[type=file]`, `data-bk`, `data-bk-demo`, `data-bk-fouten`, `data-bk-item`, `data-bk-label`, `data-bk-lijst`, `data-bk-meer`, `data-bk-pct`, `data-bk-som`, `data-bk-status`, `data-bk-synch`, `data-bk-upload`, `data-bk-weg`, `data-bk-zone`) | `immersief/nieuw/bestandskiezer.mjs` | Meerdere CAMT.053-bestanden komen na elkaar binnen, elk met een dunne eigen voortgangsbalk; boven staat hoeveel er klaar zijn en de totale grootte. |
| `bestandskiezer·6` | Telefoon: onderlade met drie keuzes | eigen script (noemt `[type=file]`, `data-bk`, `data-bk-fouten`, `data-bk-label`, `data-bk-lade`, `data-bk-lijst`, `data-bk-sluit`, `data-bk-status`, `data-bk-synch`, `data-bk-zone`) | `immersief/nieuw/bestandskiezer.mjs` | Een knop opent een lade van onderen met Foto maken (de camera), Bestand kiezen en Annuleren; Esc, Annuleren of een tik naast de lade sluit hem en zet de focus terug. Telefoonvorm. |
| `bestandskiezer·7` | Typechips en zachte reactie bij een fout | eigen script (noemt `[type=file]`, `data-bk`, `data-bk-chip`, `data-bk-demo`, `data-bk-fouten`, `data-bk-label`, `data-bk-lijst`, `data-bk-status`, `data-bk-synch`, `data-bk-zone`) | `immersief/nieuw/bestandskiezer.mjs` | Chips tonen welk type is gekozen (groen met vinkje). Bij een verkeerd type of een te groot bestand trilt de zone kort en komt de melding. |
| `bestandskiezer·8` | Telefoon: stappenspoor | eigen script (noemt `[type=file]`, `data-bk`, `data-bk-demo`, `data-bk-fouten`, `data-bk-label`, `data-bk-lijst`, `data-bk-meer`, `data-bk-stap`, `data-bk-status`, `data-bk-synch`, `data-bk-upload`, `data-bk-zone`) | `immersief/nieuw/bestandskiezer.mjs` | Een spoor met drie stappen (Gekozen, Controle, Klaar) vult zich met de voortgang; de actieve stap draagt aria-current. Er wordt niets geboekt. Telefoonvorm. |

<a id="bestandstegel"></a>

### Bestandstegel (met miniatuur) (`bestandstegel`)

- **Soort:** kandidaat-component, bestaat nog niet in `packages/ui`.
- **Catalogus:** [`componenten.html#bestandstegel`](componenten.html#bestandstegel).
- **Bron in `packages/ui`:** bestaat nog niet in `packages/ui`.
- **Inventaris:** [`COMPONENTEN-STANDAARDISATIE.md`](COMPONENTEN-STANDAARDISATIE.md) (geen eigen paragraaf), prioriteit LAAG.
- **Bestaand bouwsel:** geen eenmalig bouwsel (het element is overal los gebouwd).
- **Losse bouwsels (inventaris):** 18 bestanden.
- **Gebruikscontrole:** niveau *telt*; nu 21 bestanden met het patroon `[Bb]ijlage`, basislijn 16.
- **Eerst vervangen:**
  1. `apps/mobiel/src/MeerSchermen.tsx` (boekhouderv3: ../apps/mobiel/src/MeerSchermen.tsx)
  2. `apps/web/src/paginas/DocumentExternDelen.tsx` (boekhouderv3: ../apps/web/src/paginas/DocumentExternDelen.tsx)
  3. `apps/web/src/paginas/ImapAccounts.tsx` (boekhouderv3: ../apps/web/src/paginas/ImapAccounts.tsx)
- **Modules met eigen script:** `tools/componenten/immersief/nieuw/bestandstegel.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Voortgangsring om de miniatuur*; geen accent. Dezelfde ring als de bestandskiezer: wat in de kiezer laadt, laadt in de tegel gelijk (familie vulling). Nog gelijk te trekken: Een mislukte upload zoals 'Mislukt, opnieuw proberen, klaar'.

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `bestandstegel·1` | Miniatuur kantelt en glanst | eigen script (noemt `data-bt`, `data-bt-lijst`, `data-bt-open`, `data-bt-opnieuw`, `data-bt-pct`, `data-bt-status`, `data-bt-stop`, `data-bt-undo`, `data-bt-weg`); haken `data-im-spot`, `data-im-tilt` | `immersief/nieuw/bestandstegel.mjs` | Een lichtglans veegt eenmaal over de miniatuur zodra de tegel in beeld komt en opnieuw bij aanwijzen, focus of tik; de miniatuur kantelt licht mee met de aanwijzer en een zachte lichtvlek volgt de muis over de tegel. Het is een laag over dezelfde tegel; zonder beweging blijft de gewone tegel staan. |
| `bestandstegel·2` | Voortgangsring om de miniatuur **(standaard)** | eigen script (noemt `data-bt`, `data-bt-lijst`, `data-bt-open`, `data-bt-opnieuw`, `data-bt-pct`, `data-bt-status`, `data-bt-stop`, `data-bt-undo`, `data-bt-weg`) | `immersief/nieuw/bestandstegel.mjs` | De voortgang loopt als een ring om de miniatuur en staat ook als percentage en <progress> in de tegel; klaar wordt een groene rand met vinkje, mislukt een rode rand. Opnieuw afspelen laat de ring van 0 naar 62 lopen; Opnieuw proberen laat de rode tegel naar klaar lopen. |
| `bestandstegel·3` | Bijlage landt in de lijst | eigen script (noemt `data-bt`, `data-bt-gr`, `data-bt-leeg`, `data-bt-lijst`, `data-bt-n`, `data-bt-nieuw`, `data-bt-open`, `data-bt-opnieuw`, `data-bt-pct`, `data-bt-sjabloon`, `data-bt-status`, `data-bt-stop`, `data-bt-undo`, `data-bt-voeg`, `data-bt-weg`) | `immersief/nieuw/bestandstegel.mjs` | Tegels schuiven één voor één zacht omhoog de lijst in en krijgen een vinkje als ze klaar zijn. Met Voorbeeldbijlage toevoegen landt een nieuwe tegel onderaan de rij, laadt en krijgt zijn vinkje; de samenvatting telt mee. |
| `bestandstegel·4` | Uitklapbare details per bijlage | eigen script (noemt `data-bt`, `data-bt-lijst`, `data-bt-open`, `data-bt-opnieuw`, `data-bt-pct`, `data-bt-status`, `data-bt-stop`, `data-bt-uit`, `data-bt-uitwrap`, `data-bt-undo`, `data-bt-weg`, `data-open`) | `immersief/nieuw/bestandstegel.mjs` | De pijl klapt per tegel een paneel met details open (aria-expanded en aria-controls); Escape sluit het weer. Het paneel toont een klein neutraal voorbeeld en de kerngegevens, zonder het document groot te openen; dat blijft de Documentviewer. |
| `bestandstegel·5` | Telefoon: veeg om te verwijderen | eigen script (noemt `data-bt`, `data-bt-leeg`, `data-bt-lijst`, `data-bt-open`, `data-bt-opnieuw`, `data-bt-pct`, `data-bt-status`, `data-bt-uit`, `data-bt-uitwrap`, `data-bt-undo`, `data-bt-voor`, `data-bt-weg`, `data-open`) | `immersief/nieuw/bestandstegel.mjs` | Veeg een tegel naar links voor Verwijderen, of gebruik de knop met de drie puntjes (ook met toetsenbord en schermlezer; Escape sluit). Na het verwijderen blijft Ongedaan maken beschikbaar. De veeg is een extra, nooit de enige route. |
| `bestandstegel·6` | Mislukt, opnieuw proberen, klaar | eigen script (noemt `data-bt`, `data-bt-lijst`, `data-bt-open`, `data-bt-opnieuw`, `data-bt-pct`, `data-bt-status`, `data-bt-stop`, `data-bt-undo`, `data-bt-weg`) | `immersief/nieuw/bestandstegel.mjs` | Een mislukte upload schudt één keer zacht en geeft de actie Opnieuw proberen; tijdens het laden pulseert een stip in het label Bezig en de balk loopt op, bij klaar knippert de rand eenmaal groen en komt het vinkje. Opnieuw afspelen zet de tegel terug naar mislukt. |
| `bestandstegel·7` | Stapel die zich uitwaaiert | eigen script (noemt `data-bt`, `data-bt-gr`, `data-bt-leeg`, `data-bt-lijst`, `data-bt-n`, `data-bt-open`, `data-bt-opnieuw`, `data-bt-pct`, `data-bt-status`, `data-bt-stop`, `data-bt-uit`, `data-bt-uitwrap`, `data-bt-undo`, `data-bt-weg`, `data-open`) | `immersief/nieuw/bestandstegel.mjs` | Drie bijlagen als compacte regel met een gestapelde rij miniaturen, handig in een lijst of bij een boeking. Tikken waaiert de stapel uit en toont de volledige tegels eronder; de samenvatting telt mee als er iets wordt verwijderd. |
| `bestandstegel·8` | Telefoon: raster met selectie | eigen script (noemt `[disabled]`, `[type=checkbox]`, `data-bt`, `data-bt-kies`, `data-bt-leeg`, `data-bt-lijst`, `data-bt-open`, `data-bt-sel`, `data-bt-status`, `data-bt-undo`, `data-bt-weg-sel`) | `immersief/nieuw/bestandstegel.mjs` | Op een telefoon een raster met grotere miniaturen en echte selectievakjes van 44 px. Selecteren markeert de kaart en telt mee in de balk; Verwijderen haalt alle gekozen bijlagen weg, met Ongedaan maken om ze terug te zetten. |

**Met diepte (2).** Lagen, schaduw en hoogte; dezelfde inhoud en bediening als hierboven.

| Code | Variant | Bron | Wat het doet |
|---|---|---|---|
| `bestandstegel·D1` | Tegel die je oppakt en neerzet | `immersief/diepte/bestandstegel.mjs` | Anders dan de gestapelde varianten gaat het hier om de volgorde van bijlagen, bijvoorbeeld de volgorde in een brief of een pakket. De tegels zijn de gewone tegels van het component en liggen in rust op niveau 1. Bij het greeppictogram pak je een tegel op: hij wordt iets groter, krijgt de schaduw van niveau 3 en laat een gestippelde, gemarkeerde plek achter; bij loslaten zakt hij erin terug. Slepen werkt met muis en vinger. Met het toetsenbord pak je op met Spatie, verplaats je met de pijltjes en zet je neer met Spatie of Escape; de statusregel noemt elke nieuwe positie, dus de volgorde hangt nooit alleen aan de diepte. Alleen transform en opacity bewegen; de schaduwen staan vooraf op pseudo-elementen. Opnieuw afspelen pakt de eerste tegel op, schuift hem een plaats omlaag en zet hem neer. |
| `bestandstegel·D2` | Verzonken lade met zwevend voorbeeld | `immersief/diepte/bestandstegel.mjs` | De tegels liggen op niveau 1 in een verzonken lade met een fijne binnenschaduw bovenaan. Voorbeeld opent een voorbeeldvel op niveau 4 over de lade, met een getinte sluier erachter en een licht gekanteld vel dat in een paar graden op zijn plaats valt. Het vel is een echte modale dialoog (role dialog, aria-modal en een naam): de focus blijft tussen Openen en Sluiten, de tegels eronder zijn niet bereikbaar, Escape of een klik op de sluier sluit en de focus keert terug naar de gekozen tegel. In het donkere thema is de lade de donkerste laag en het vel het lichtste, zodat hoger ook lichter is. Gebruik dit om een bijlage te bekijken zonder de pagina te verlaten; het groot lezen blijft de Documentviewer. |

<a id="bewaarstatus"></a>

### Bewaarstatus (`bewaarstatus`)

- **Soort:** bestaand component in `packages/ui`.
- **Catalogus:** [`componenten.html#bewaarstatus`](componenten.html#bewaarstatus).
- **Bron in `packages/ui`:**
  - [`packages/ui/src/componenten/Bewaarstatus.tsx`](../packages/ui/src/componenten/Bewaarstatus.tsx): `Bewaarstatus`; uitgevoerd via `packages/ui/src/index.ts`.
- **Gebruik in het product:** 1 bestand importeert het uit `@boekhouder/ui`. Meeste treffers:
  - `apps/web/src/app/frame/AutosaveStatus.tsx` (boekhouderv3: ../apps/web/src/app/frame/AutosaveStatus.tsx) (1 treffer)
- **Modules met eigen script:** `tools/componenten/immersief/nieuw/bewaarstatus.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Stand vloeit over*; accent *Vinkje na opslaan*. Een statusitem volgt de familie toestand: pictogram en tekst vloeien in 180 ms op dezelfde plek over zonder dat de balk verspringt, en alleen het bezig-pictogram beweegt zolang het bewaren duurt.

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `bewaarstatus·1` | Stand vloeit over **(standaard)** | eigen script (noemt `[tabindex='0']`, `data-nw-bs-open`, `data-nw-bs-plek`, `data-nw-bs-sluit`, `data-nw-bs-tijd`, `data-nw-bs-wijzig`, `nw-bewaarstatus-bewaard`, `nw-bewaarstatus-eerste`, `nw-bewaarstatus-fout`, `nw-bewaarstatus-hoofd`, `nw-bewaarstatus-ic`, `nw-bewaarstatus-laag`, `nw-bewaarstatus-lade`, `nw-bewaarstatus-lijst`, `nw-bewaarstatus-naam`, `nw-bewaarstatus-nu`, `nw-bewaarstatus-sluit`) | `immersief/nieuw/bewaarstatus.mjs` | Pictogram en tekst wisselen op dezelfde plek met een korte overvloeier van 180 ms (Opgeslagen → Opslaan… → Opgeslagen om 14:33). Het item houdt de breedte van de langste tekst, zodat de balk niet verspringt. Het draaiende pictogram loopt alleen zolang er wordt bewaard. |
| `bewaarstatus·2` | Lade komt uit het item | eigen script (noemt `[tabindex='0']`, `data-im-anim`, `data-nw-bs-open`, `data-nw-bs-plek`, `data-nw-bs-sluit`, `data-nw-bs-tijd`, `nw-bewaarstatus-bewaard`, `nw-bewaarstatus-eerste`, `nw-bewaarstatus-fout`, `nw-bewaarstatus-hoofd`, `nw-bewaarstatus-ic`, `nw-bewaarstatus-laag`, `nw-bewaarstatus-lade`, `nw-bewaarstatus-lijst`, `nw-bewaarstatus-naam`, `nw-bewaarstatus-nu`, `nw-bewaarstatus-sluit`) | `immersief/nieuw/bewaarstatus.mjs` | Klik op het item: de sluier vervaagt in en de lade komt in 260 ms uit de richting van het item (kleine verschuiving en schaal vanaf rechtsonder). Sluiten speelt het omgekeerd en zet de focus terug. |
| `bewaarstatus·3` | Vinkje na opslaan **(accent)** | eigen script (noemt `[tabindex='0']`, `data-im-x-bs-vink`, `data-nw-bs-open`, `data-nw-bs-plek`, `data-nw-bs-sluit`, `data-nw-bs-tijd`, `data-nw-bs-wijzig`, `nw-bewaarstatus-bewaard`, `nw-bewaarstatus-eerste`, `nw-bewaarstatus-fout`, `nw-bewaarstatus-hoofd`, `nw-bewaarstatus-ic`, `nw-bewaarstatus-laag`, `nw-bewaarstatus-lade`, `nw-bewaarstatus-lijst`, `nw-bewaarstatus-naam`, `nw-bewaarstatus-nu`, `nw-bewaarstatus-sluit`) | `immersief/nieuw/bewaarstatus.mjs` | Na een geslaagde opslag tekent het pictogram zich in 200 ms tot een groen vinkje met het nieuwe tijdstip, en keert na 3 seconden terug naar het gewone pictogram. Een bevestiging op de plek van de handeling, zonder toast. |
| `bewaarstatus·4` | Fout blijft staan tot herstel | eigen script (noemt `[tabindex='0']`, `data-im-x-bs-vink`, `data-nw-bs-mislukt`, `data-nw-bs-open`, `data-nw-bs-plek`, `data-nw-bs-sluit`, `data-nw-bs-tijd`, `data-nw-bs-wijzig`, `nw-bewaarstatus-bewaard`, `nw-bewaarstatus-eerste`, `nw-bewaarstatus-fout`, `nw-bewaarstatus-hoofd`, `nw-bewaarstatus-ic`, `nw-bewaarstatus-laag`, `nw-bewaarstatus-lade`, `nw-bewaarstatus-lijst`, `nw-bewaarstatus-naam`, `nw-bewaarstatus-nu`, `nw-bewaarstatus-sluit`) | `immersief/nieuw/bewaarstatus.mjs` | Een mislukte opslag valt zacht in als omkaderd aandachtsitem met Opnieuw proberen en Negeren, en blijft staan: er is geen automatische herhaling. Opnieuw proberen bevestigt met een klein vinkje; negeren keert terug naar het laatste tijdstip. |
| `bewaarstatus·5` | Tijd rolt mee | eigen script (noemt `[tabindex='0']`, `data-im-x-bs-nieuw`, `data-im-x-bs-oud`, `data-nw-bs-open`, `data-nw-bs-plek`, `data-nw-bs-sluit`, `data-nw-bs-tijd`, `data-nw-bs-wijzig`, `nw-bewaarstatus-bewaard`, `nw-bewaarstatus-eerste`, `nw-bewaarstatus-fout`, `nw-bewaarstatus-hoofd`, `nw-bewaarstatus-ic`, `nw-bewaarstatus-laag`, `nw-bewaarstatus-lade`, `nw-bewaarstatus-lijst`, `nw-bewaarstatus-naam`, `nw-bewaarstatus-nu`, `nw-bewaarstatus-sluit`) | `immersief/nieuw/bewaarstatus.mjs` | Bij een nieuwe opslag rolt het tijdstip in 180 ms een regel omhoog naar de nieuwe minuut, zodat zichtbaar is dat de tijd veranderde. De schermlezer leest alleen de eindwaarde. |
| `bewaarstatus·6` | Telefoon: onderblad op volle breedte | eigen script (noemt `[tabindex='0']`, `data-im-anim`, `data-nw-bs-open`, `data-nw-bs-plek`, `data-nw-bs-sluit`, `data-nw-bs-tijd`, `data-nw-bs-wijzig`, `nw-bewaarstatus-bewaard`, `nw-bewaarstatus-eerste`, `nw-bewaarstatus-fout`, `nw-bewaarstatus-hoofd`, `nw-bewaarstatus-ic`, `nw-bewaarstatus-laag`, `nw-bewaarstatus-lade`, `nw-bewaarstatus-lijst`, `nw-bewaarstatus-naam`, `nw-bewaarstatus-nu`, `nw-bewaarstatus-sluit`) | `immersief/nieuw/bewaarstatus.mjs` | Voorstel voor smal: in de balk alleen het pictogram met 14:32 (de volle tekst als toegankelijke naam); de lade schuift in 280 ms als onderblad met greep over de volle breedte omhoog. Tik op de sluier, Sluiten of Escape sluit. |
| `bewaarstatus·7` | Telefoon: record schuift naar boven | eigen script (noemt `[tabindex='0']`, `data-im-x-bs-flip`, `data-im-x-bs-herbewaar`, `data-nw-bs-open`, `data-nw-bs-plek`, `data-nw-bs-sluit`, `data-nw-bs-tijd`, `nw-bewaarstatus-bewaard`, `nw-bewaarstatus-eerste`, `nw-bewaarstatus-fout`, `nw-bewaarstatus-hoofd`, `nw-bewaarstatus-ic`, `nw-bewaarstatus-laag`, `nw-bewaarstatus-lade`, `nw-bewaarstatus-lijst`, `nw-bewaarstatus-naam`, `nw-bewaarstatus-nu`, `nw-bewaarstatus-open`, `nw-bewaarstatus-sluit`) | `immersief/nieuw/bewaarstatus.mjs` | Voorstel voor smal (balk en onderblad als variant 6); de volgorde van de lijst volgt de code: één regel per record. Wordt een record opnieuw bewaard, dan glijdt zijn regel in 240 ms naar boven met het nieuwe tijdstip en schuift Nu mee; de andere regels schuiven een plek op. |
| `bewaarstatus·8` | Eén glans na opslaan | eigen script (noemt `[tabindex='0']`, `data-im-x-bs-glans`, `data-nw-bs-open`, `data-nw-bs-plek`, `data-nw-bs-sluit`, `data-nw-bs-tijd`, `data-nw-bs-wijzig`, `nw-bewaarstatus-bewaard`, `nw-bewaarstatus-eerste`, `nw-bewaarstatus-fout`, `nw-bewaarstatus-hoofd`, `nw-bewaarstatus-ic`, `nw-bewaarstatus-laag`, `nw-bewaarstatus-lade`, `nw-bewaarstatus-lijst`, `nw-bewaarstatus-naam`, `nw-bewaarstatus-nu`, `nw-bewaarstatus-sluit`) | `immersief/nieuw/bewaarstatus.mjs` | Decoratief: na een geslaagde opslag strijkt één zachte blauwe glans in 500 ms over het item en verdwijnt. Alleen als accent op een scherm met het niveau Rijk (onboarding of afronden, docs/IMMERSIEF-BEELDTAAL.md §5); niet op invoer- en boekschermen. |

<a id="binnenvak"></a>

### Binnenvak (`binnenvak`)

- **Soort:** kandidaat-component, bestaat nog niet in `packages/ui`.
- **Catalogus:** [`componenten.html#binnenvak`](componenten.html#binnenvak).
- **Bron in `packages/ui`:** bestaat nog niet in `packages/ui`.
- **Inventaris:** [`COMPONENTEN-STANDAARDISATIE.md`](COMPONENTEN-STANDAARDISATIE.md) (geen eigen paragraaf), prioriteit HOOG.
- **Bestaand bouwsel:** geen eenmalig bouwsel (het element is overal los gebouwd).
- **Losse bouwsels (inventaris):** 218 bestanden.
- **Gebruikscontrole:** niveau *telt*; nu 232 bestanden met het patroon `className="(?=[^"]*\bborder\b)(?=[^"]*\bborder-outline-variant\b)(?=[^"]*\brounded-(?:md\|lg)\b)(?=[^"]*(?:^\|\s)p-[2345](?:\s\|"\|$))(?![^"]*\b(?:overflow-\w+\|fixed\|absolute\|sticky\|bg-status-\w+\|shadow\w*)\b)[^"]*"`, basislijn 201.
- **Eerst vervangen:**
  1. `apps/web/src/paginas/AccountPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/AccountPagina.tsx)
  2. `apps/web/src/paginas/IncassoKaarten.tsx` (boekhouderv3: ../apps/web/src/paginas/IncassoKaarten.tsx)
  3. `apps/web/src/paginas/BankFactuurKoppeling.tsx` (boekhouderv3: ../apps/web/src/paginas/BankFactuurKoppeling.tsx)
- **Modules met eigen script:** `tools/componenten/immersief/nieuw/binnenvak.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Titel op de rand*; geen accent. Een vak dat alleen groepeert, beweegt niet; de titel op de rand zegt wat erin staat.

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `binnenvak·1` | Hoekmarkeringen | CSS + gedeelde haak `data-im-wissel` | `immersief/nieuw/binnenvak.mjs` | De hoeken geven het vak een rustige, technische afwerking. Markeren laat de hoeken groeien en de vulling lichter blauw worden; de stand blijkt ook uit aria-pressed en het vinkje. |
| `binnenvak·2` | Lichtrand bij focus | alleen CSS | `immersief/nieuw/binnenvak.mjs` | Een zachte verloopkleur op de rand in rust; zodra een veld in het vak focus krijgt, gaat de rand vloeiend naar een sterker blauw. Werkt met toetsenbord en tik. |
| `binnenvak·3` | Titel op de rand **(standaard)** | alleen CSS | `immersief/nieuw/binnenvak.mjs` | De titel zit als een label op de rand van het vak, zoals een fieldset met legend dat doet, en kleurt zacht blauw zodra een veld erin focus krijgt. Het vak blijft verder het gewone binnenvak; inklappen hoort bij de kandidaat Uitklapper. |
| `binnenvak·4` | Lichtvlek volgt de aanwijzer | CSS + gedeelde haak `data-im-spot` | `immersief/nieuw/binnenvak.mjs` | In rust een dun accent bovenaan; een zachte lichtvlek volgt de aanwijzer en verschijnt ook bij focus binnen het vak, zodat het ook zonder muis werkt. De knop is alleen een voorbeeld om focus te tonen en doet in de catalogus niets. |
| `binnenvak·5` | Voorstel van de assistent | CSS + gedeelde haak `data-im-wissel` | `immersief/nieuw/binnenvak.mjs` | Een gestippeld vak betekent voorstel; na uw akkoord wordt de rand effen. De assistent stelt alleen voor en boekt nooit zelf; de demo legt niets vast. |
| `binnenvak·6` | Voortgangsrand | eigen script (noemt `[type="checkbox"]`, `im-x-binnenvak-balk`, `im-x-binnenvak-tel-regel`, `im-x-binnenvak-vg`) | `immersief/nieuw/binnenvak.mjs` | De rand bovenaan vult mee met de afgevinkte punten; de voortgang staat ook als tekst en wordt aangekondigd. |
| `binnenvak·7` | Stapel met bijlagen | CSS + gedeelde haak `data-im-tilt` | `immersief/nieuw/binnenvak.mjs` | Twee laagjes achter het vak tonen dat er meer onder ligt; bij aanwijzen of focus waaiert de stapel zacht uit. De kanteling is hooguit 3 graden. De knop toont alleen focus en doet in de catalogus niets. |
| `binnenvak·8` | Zijstreep bij markeren | CSS + gedeelde haak `data-im-wissel` | `immersief/nieuw/binnenvak.mjs` | Een gemarkeerd vak krijgt een blauwe streep aan de linkerkant die van boven naar beneden groeit, een lichte vulling en een vinkje in de knop; de stand staat ook in aria-pressed. De eerste factuur is al gemarkeerd. |

<a id="boomtabel"></a>

### Boomtabel (`boomtabel`)

- **Soort:** kandidaat-component, bestaat nog niet in `packages/ui`.
- **Catalogus:** [`componenten.html#boomtabel`](componenten.html#boomtabel).
- **Bron in `packages/ui`:** bestaat nog niet in `packages/ui`.
- **Inventaris:** [`COMPONENTEN-STANDAARDISATIE.md`](COMPONENTEN-STANDAARDISATIE.md) (geen eigen paragraaf), prioriteit HOOG.
- **Bestaand bouwsel:** geen eenmalig bouwsel (het element is overal los gebouwd).
- **Losse bouwsels (inventaris):** 0 bestanden.
- **Gebruikscontrole:** niveau *meldt*; nu 0 bestanden met het patroon `role="treegrid"`, basislijn 0.
- **Eerst vervangen:**
  1. [`packages/ui/src/tabel/DataTabel.tsx`](../packages/ui/src/tabel/DataTabel.tsx)
- **Modules met eigen script:** `tools/componenten/immersief/nieuw/boomtabel.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Lijnen per niveau*; geen accent. Hulplijnen die meegroeien bij uitklappen tonen bij welke rubriek een regel hoort (familie uitklappen).

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `boomtabel·1` | Lijnen per niveau **(standaard)** | eigen script (noemt `[aria-level]`, `[tabindex="0"]`, `data-bt`, `data-bt-id`, `nw-boomtabel-t`) | `immersief/nieuw/boomtabel.mjs` | Dunne hulplijnen per niveau verbinden de regels met hun rubriek. Bij uitklappen groeien de lijnen van boven naar beneden en schuiven de regels een voor een binnen; de open rubriek krijgt een lichte rand links. |
| `boomtabel·2` | Spoor naar de rubriek | eigen script (noemt `[aria-level]`, `[tabindex="0"]`, `data-bt`, `data-bt-id`, `im-x-boomtabel-hier`, `im-x-boomtabel-oppad`, `im-x-boomtabel-pad`, `im-x-boomtabel-sw`, `nw-boomtabel-t`) | `immersief/nieuw/boomtabel.mjs` | De regel met focus of onder de aanwijzer licht op, met een zachter spoor langs elke bovenliggende rubriek. Erboven staat het pad, zodat je in een diepe boom weet waar je bent. |
| `boomtabel·3` | Doorklikken op de telefoon | eigen script (noemt `[aria-level]`, `[tabindex="0"]`, `data-bt`, `data-bt-boor`, `data-bt-id`, `data-bt-terug`, `im-x-boomtabel-tel`, `nw-boomtabel-t`) | `immersief/nieuw/boomtabel.mjs` | Op een telefoon toont de boom één niveau tegelijk. Een tik op een rubriek schuift naar de regels eronder, met de rubriek en haar subtotaal als kop; Terug of een tik op de kop gaat een niveau omhoog. De pijltjestoetsen werken hetzelfde. |
| `boomtabel·4` | Vaste rubriekkoppen | eigen script (noemt `[aria-level]`, `[tabindex="0"]`, `data-bt`, `data-bt-id`, `im-x-boomtabel-plak`, `nw-boomtabel-scroll`, `nw-boomtabel-t`) | `immersief/nieuw/boomtabel.mjs` | Een lange, volledig uitgeklapte boom in een telefoonkader. Bij scrollen blijft de rubriek met haar subtotaal bovenaan staan tot de volgende rubriek haar plaats inneemt. |
| `boomtabel·5` | Aandeel in de rubriek | eigen script (noemt `[aria-level]`, `[tabindex="0"]`, `data-bt`, `data-bt-id`, `nw-boomtabel-t`) | `immersief/nieuw/boomtabel.mjs` | Onder elk bedrag een staafje van 3px met het aandeel in de rubriek erboven; het groeit mee bij uitklappen. Het bedrag zelf blijft de informatie; het aandeel komt mee uit de rekenkern en het staafje is voor de schermlezer verborgen. |
| `boomtabel·6` | Vergelijken met vorig jaar | eigen script (noemt `[aria-level]`, `[tabindex="0"]`, `data-bt`, `data-bt-id`, `nw-boomtabel-t`) | `immersief/nieuw/boomtabel.mjs` | Een kolom Verschil met een rustig label en een pijl; hoger of lager staat ook in tekst, niet alleen in de richting van de pijl. Kosten die stijgen kleuren niet rood: de boom oordeelt niet. Smal staat het verschil in de detailregel. |
| `boomtabel·7` | Niveau kiezen | eigen script (noemt `[aria-level]`, `[tabindex="0"]`, `data-bt`, `data-bt-id`, `data-bt-niveau`, `im-x-boomtabel-nivw`, `nw-boomtabel-t`) | `immersief/nieuw/boomtabel.mjs` | Een schuifkeuze klapt de hele boom tot een niveau open: alleen rubrieken, met groepen, of alles. Het blokje glijdt naar de keuze en de nieuwe regels schuiven van links binnen. |
| `boomtabel·8` | Zoeken in de boom | eigen script (noemt `[aria-level]`, `[tabindex="0"]`, `data-bt`, `data-bt-id`, `data-bt-zoek`, `im-x-boomtabel-zk`, `im-x-boomtabel-zs`, `nw-boomtabel-t`) | `immersief/nieuw/boomtabel.mjs` | Typen filtert de boom: treffers blijven staan met hun rubriek erboven, de rest verdwijnt en het gevonden woord krijgt een zachte markering. Leeg het veld en de boom komt terug in de stand van daarvoor. |

<a id="boomweergave"></a>

### Boomweergave (`boomweergave`)

- **Soort:** kandidaat-component, bestaat nog niet in `packages/ui`.
- **Catalogus:** [`componenten.html#boomweergave`](componenten.html#boomweergave).
- **Bron in `packages/ui`:** bestaat nog niet in `packages/ui`.
- **Inventaris:** [`COMPONENTEN-STANDAARDISATIE.md`](COMPONENTEN-STANDAARDISATIE.md) (geen eigen paragraaf), prioriteit HOOG.
- **Bestaand bouwsel:** geen eenmalig bouwsel (het element is overal los gebouwd).
- **Losse bouwsels (inventaris):** 0 bestanden.
- **Gebruikscontrole:** niveau *meldt*; nu 0 bestanden met het patroon `role="tree(?:item)?"`, basislijn 0.
- **Eerst vervangen:**
  1. `data/rgs/rgs-taxonomie-structuur.csv` (boekhouderv3: ../data/rgs/rgs-taxonomie-structuur.csv)
- **Modules met eigen script:** `tools/componenten/immersief/nieuw/boomweergave.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Hulplijnen met het pad*; geen accent. Gelijk aan de boomtabel: hulplijnen bij uitklappen (familie uitklappen). Nog gelijk te trekken: Uitklapduur gelijk aan Boomtabel 'Lijnen per niveau'.

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `boomweergave·1` | Hulplijnen met het pad **(standaard)** | eigen script (noemt `[aria-selected="true"]`, `[role="group"]`, `[role="treeitem"]`, `[tabindex="0"]`, `data-bw-boom`, `data-bw-code`, `data-bw-terug`, `data-bw-terugtekst`, `data-bw-uit`, `nw-boomweergave-code`, `nw-boomweergave-kader`, `nw-boomweergave-naam`, `nw-boomweergave-pijl`, `nw-boomweergave-rij`) | `immersief/nieuw/boomweergave.mjs` | Elke open tak tekent een dunne lijn omlaag; de lijnen naar de gekozen knoop kleuren blauw. Kies een andere knoop en het pad verspringt. |
| `boomweergave·2` | Lade: map kiezen op de telefoon | eigen script (noemt `[aria-selected="true"]`, `[role="group"]`, `[role="treeitem"]`, `[tabindex="0"]`, `data-bw-boom`, `data-bw-opslaan`, `data-bw-terug`, `data-bw-terugtekst`, `nw-boomweergave-kader`, `nw-boomweergave-naam`, `nw-boomweergave-pijl`, `nw-boomweergave-rij`, `nw-boomweergave-scroll`) | `immersief/nieuw/boomweergave.mjs` | Onderlade op de telefoon; kinderen schuiven één voor één in bij openen en de pijl draait met een kleine veer. Alleen opslaan in een map; er wordt niets geboekt. |
| `boomweergave·3` | Pad boven de boom | eigen script (noemt `[aria-selected="true"]`, `[role="group"]`, `[role="treeitem"]`, `[tabindex="0"]`, `data-bw-boom`, `data-bw-code`, `data-bw-metpad`, `data-bw-pad`, `data-bw-terug`, `data-bw-terugtekst`, `nw-boomweergave-code`, `nw-boomweergave-kader`, `nw-boomweergave-naam`, `nw-boomweergave-pijl`, `nw-boomweergave-rij`) | `immersief/nieuw/boomweergave.mjs` | Het pad volgt de focus: met de pijltjes door de boom lopen en het nieuwe stukje schuift in. Handig in een diep schema. |
| `boomweergave·4` | Zoeken in alle niveaus | eigen script (noemt `[role="group"]`, `[role="treeitem"]`, `[tabindex="0"]`, `data-bw-boom`, `data-bw-code`, `data-bw-terug`, `data-bw-terugtekst`, `data-bw-treffers`, `data-bw-zoek`, `nw-boomweergave-code`, `nw-boomweergave-kader`, `nw-boomweergave-naam`, `nw-boomweergave-pijl`, `nw-boomweergave-rij`) | `immersief/nieuw/boomweergave.mjs` | Typ een deel van een naam of code: alleen treffers en hun ouders blijven staan, de takken klappen open en het woord wordt gemarkeerd. Leegmaken zet de boom terug. |
| `boomweergave·5` | Glijdende selectie | eigen script (noemt `[aria-selected="true"]`, `[role="group"]`, `[role="treeitem"]`, `[tabindex="0"]`, `data-bw-boom`, `data-bw-code`, `data-bw-glij`, `data-bw-terug`, `data-bw-terugtekst`, `data-bw-uit`, `im-x-boomweergave-merk`, `nw-boomweergave-code`, `nw-boomweergave-kader`, `nw-boomweergave-naam`, `nw-boomweergave-pijl`, `nw-boomweergave-rij`) | `immersief/nieuw/boomweergave.mjs` | Eén markering glijdt naar de gekozen knoop, ook als takken erboven openen of sluiten. Alleen transform beweegt. |
| `boomweergave·6` | Diepte als lagen | eigen script (noemt `[aria-selected="true"]`, `[role="group"]`, `[role="treeitem"]`, `[tabindex="0"]`, `data-bw-boom`, `data-bw-terug`, `data-bw-terugtekst`, `nw-boomweergave-kader`, `nw-boomweergave-naam`, `nw-boomweergave-pijl`, `nw-boomweergave-rij`) | `immersief/nieuw/boomweergave.mjs` | Elk niveau is een lichte laag met een lijn links, die bij aanwijzen of focus blauw wordt. Het aantal onderdelen staat naast elke map. |
| `boomweergave·7` | Telefoon: stap voor stap inzoomen | eigen script (noemt `[role="group"]`, `[role="treeitem"]`, `[tabindex="0"]`, `data-bw-altijd`, `data-bw-boom`, `data-bw-terug`, `data-bw-terugtekst`, `data-bw-uit`, `data-bw-wortel`, `nw-boomweergave-kader`, `nw-boomweergave-naam`, `nw-boomweergave-pijl`, `nw-boomweergave-rij`, `nw-boomweergave-zoom`) | `immersief/nieuw/boomweergave.mjs` | Elke map opent als een eigen scherm dat van rechts inschuift; de terug-kop gaat één niveau omhoog en schuift van links. De boomniveaus blijven voor schermlezers gelijk. |
| `boomweergave·8` | Voorstel van de assistent | eigen script (noemt `[role="group"]`, `[role="treeitem"]`, `[tabindex="0"]`, `data-bw-boom`, `data-bw-code`, `data-bw-neem`, `data-bw-terug`, `data-bw-terugtekst`, `data-bw-uit`, `data-bw-zelf`, `nw-boomweergave-code`, `nw-boomweergave-kader`, `nw-boomweergave-naam`, `nw-boomweergave-pijl`, `nw-boomweergave-rij`) | `immersief/nieuw/boomweergave.mjs` | De assistent wijst een rubriek aan met een zachte ring die twee keer oplicht; hij noemt geen bedrag en kiest niet zelf. Overnemen of zelf kiezen is jouw handeling. |

<a id="bovenbalk"></a>

### Bovenbalk (`bovenbalk`)

- **Soort:** kandidaat-component, bestaat nog niet in `packages/ui`.
- **Catalogus:** [`componenten.html#bovenbalk`](componenten.html#bovenbalk).
- **Bron in `packages/ui`:** bestaat nog niet in `packages/ui`.
- **Inventaris:** [`COMPONENTEN-STANDAARDISATIE.md`](COMPONENTEN-STANDAARDISATIE.md) §5.2, prioriteit HOOG.
- **Bestaand bouwsel:** `apps/web/src/app/frame/Bovenbalk.tsx` (boekhouderv3: ../apps/web/src/app/frame/Bovenbalk.tsx).
- **Losse bouwsels (inventaris):** niet geteld (geen zoekpatroon).
- **Gebruikscontrole:** geen regel (geen zoekpatroon in de inventaris).
- **Eerst vervangen:**
  1. `apps/web/src/app/frame/Bovenbalk.tsx` (boekhouderv3: ../apps/web/src/app/frame/Bovenbalk.tsx)
  2. `apps/mobiel/src/ui.tsx` (boekhouderv3: ../apps/mobiel/src/ui.tsx)
- **Modules met eigen script:** `tools/componenten/immersief/nieuw/bovenbalk.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Glas bij scrollen*; geen accent. Gelijk aan de paginakop: in rust vlak, bij scrollen komt de balk los van de inhoud (familie optillen). Nog gelijk te trekken: Het glas volgt de themavoorkeur Glas uit; zonder glas blijft alleen de schaduw onder de balk.

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `bovenbalk·1` | Glas bij scrollen **(standaard)** | eigen script (noemt `[href]`, `[role="menu"]`, `[role="menuitem"]`, `[role^="menuitem"]`, `data-bb-kies`, `data-bb-live`, `data-bb-menuknop`, `data-bb-scroll`, `nw-bovenbalk`, `nw-bovenbalk-app`, `nw-bovenbalk-av`, `nw-bovenbalk-kiezer`, `nw-bovenbalk-kt`, `nw-bovenbalk-lijst`, `nw-bovenbalk-tel`) | `immersief/nieuw/bovenbalk.mjs` | Scrol in de lijst: de balk wordt een licht matglas waar de inhoud zacht doorheen schemert, met een haarlijn eronder. Boven aan de pagina is hij weer effen. Alleen opacity verandert; de vervaging zit op het kleine vlak van de balk. |
| `bovenbalk·2` | Paginatitel schuift in de balk | eigen script (noemt `[href]`, `[role="menu"]`, `[role="menuitem"]`, `[role^="menuitem"]`, `data-bb-kies`, `data-bb-live`, `data-bb-menuknop`, `data-bb-scroll`, `nw-bovenbalk`, `nw-bovenbalk-app`, `nw-bovenbalk-av`, `nw-bovenbalk-kiezer`, `nw-bovenbalk-kt`, `nw-bovenbalk-lijst`, `nw-bovenbalk-tel`) | `immersief/nieuw/bovenbalk.mjs` | Zodra de paginatitel onder de balk verdwijnt, schuift hij klein in de balk op de plek van de productnaam. Zo weet u bij lang scrollen waar u bent. De kopie in de balk is aria-hidden. |
| `bovenbalk·3` | Administratie wisselen met kanteling | eigen script (noemt `[href]`, `[role="menu"]`, `[role="menuitem"]`, `[role^="menuitem"]`, `data-bb-kies`, `data-bb-live`, `data-bb-menuknop`, `im-x-bovenbalk-flip`, `nw-bovenbalk`, `nw-bovenbalk-app`, `nw-bovenbalk-av`, `nw-bovenbalk-kiezer`, `nw-bovenbalk-kt`, `nw-bovenbalk-tel`) | `immersief/nieuw/bovenbalk.mjs` | Kies een andere administratie: naam en logo kantelen in, een dunne lijn onder de balk laat zien dat de gegevens wisselen, en de schermlezer hoort welke administratie nu actief is. |
| `bovenbalk·4` | Meldingenbel die zacht schommelt | eigen script (noemt `[href]`, `[role="menu"]`, `[role="menuitem"]`, `[role^="menuitem"]`, `data-bb-kies`, `data-bb-live`, `data-bb-menuknop`, `data-bb-plus`, `nw-bovenbalk`, `nw-bovenbalk-app`, `nw-bovenbalk-av`, `nw-bovenbalk-kiezer`, `nw-bovenbalk-kt`, `nw-bovenbalk-tel`) | `immersief/nieuw/bovenbalk.mjs` | Bij een nieuwe melding schommelt de bel één keer, rolt de teller op en dijt een zachte ring uit; geen eindeloze beweging. De naam van de bel en een aria-live-tekst melden het aantal. |
| `bovenbalk·5` | Zoekveld dat uitvouwt | eigen script (noemt `[href]`, `[role="menu"]`, `[role="menuitem"]`, `[role^="menuitem"]`, `data-bb-kies`, `data-bb-live`, `data-bb-menuknop`, `data-bb-zoek`, `data-bb-zoekdicht`, `data-open`, `nw-bovenbalk`, `nw-bovenbalk-app`, `nw-bovenbalk-av`, `nw-bovenbalk-kiezer`, `nw-bovenbalk-kt`, `nw-bovenbalk-tel`) | `immersief/nieuw/bovenbalk.mjs` | Het vergrootglas vouwt uit tot een zoekveld over de rechterkant van de balk, met suggesties die trapsgewijs verschijnen. Esc of het kruisje sluit en geeft de focus terug aan het vergrootglas. |
| `bovenbalk·6` | Bewaarstatus met ring | eigen script (noemt `[href]`, `[role="menu"]`, `[role="menuitem"]`, `[role^="menuitem"]`, `data-bb-kies`, `data-bb-live`, `data-bb-menuknop`, `data-bb-offline`, `data-bb-sync`, `im-x-bovenbalk-bl`, `nw-bovenbalk`, `nw-bovenbalk-app`, `nw-bovenbalk-av`, `nw-bovenbalk-kiezer`, `nw-bovenbalk-kt`) | `immersief/nieuw/bovenbalk.mjs` | Klik op de status: een ring vult zich terwijl er wordt bewaard en wordt een groene stip. Offline wordt het een oranje signaal met tekst. De ring draait alleen zolang er echt iets bezig is. |
| `bovenbalk·7` | Telefoon: balk wijkt bij scrollen | eigen script (noemt `[href]`, `data-bb-live`, `data-bb-scroll`, `im-x-bovenbalk-wijk`, `nw-bovenbalk`, `nw-bovenbalk-lijst`, `nw-bovenbalk-tel`, `nw-bovenbalk-telefoon`) | `immersief/nieuw/bovenbalk.mjs` | Scrol omlaag: de balk schuift weg en geeft de kleine telefoon meer ruimte; een beetje omhoog scrollen of focus met het toetsenbord haalt hem direct terug. |
| `bovenbalk·8` | Telefoon: zoeken op het hele scherm | eigen script (noemt `[aria-modal="true"]`, `[href]`, `[role="dialog"]`, `data-bb-live`, `data-bb-zoek`, `data-bb-zoekdicht`, `data-open`, `nw-bovenbalk`, `nw-bovenbalk-tel`, `nw-bovenbalk-telefoon`) | `immersief/nieuw/bovenbalk.mjs` | Het vergrootglas opent een zoekscherm over de hele telefoon met recente zoekopdrachten; de knop Terug of Esc sluit het en zet de focus terug. Het toetsenbord van de telefoon krijgt zo de volle breedte. |

**Met diepte (2).** Lagen, schaduw en hoogte; dezelfde inhoud en bediening als hierboven.

| Code | Variant | Bron | Wat het doet |
|---|---|---|---|
| `bovenbalk·D1` | Meldingenpaneel dat over de lijst schuift | `immersief/diepte/bovenbalk.mjs` | De bel staat in rust iets omhoog; open is hij verzonken en schuift er een meldingenpaneel uit over de lijst, die iets wegzakt. In het paneel liggen de meldingen als kaarten in een lagere goot en waaieren ze uit. Er komt geen sluier: u blijft gewoon in de lijst werken en Esc, een klik ernaast of tabben uit het paneel sluit het. De tekst onder de balk zegt of het paneel open of gesloten is. |
| `bovenbalk·D2` | Balk met zwevend administratiepaneel | `immersief/diepte/bovenbalk.mjs` | De balk ligt op niveau 2 boven de inhoud; het paneel om van administratie te wisselen zweeft op niveau 3 en de inhoud erachter zakt weg onder een getinte sluier. Knoppen liggen in rust iets omhoog, tillen bij aanwijzen of focus verder op, zakken bij indrukken en staan verzonken zolang hun paneel open is. Esc of een klik op de sluier sluit het paneel. |

<a id="bronfilter"></a>

### Bronfilter (`bronfilter`)

- **Soort:** bestaand component in `packages/ui`.
- **Catalogus:** [`componenten.html#bronfilter`](componenten.html#bronfilter).
- **Bron in `packages/ui`:**
  - [`packages/ui/src/componenten/Bronfilter.tsx`](../packages/ui/src/componenten/Bronfilter.tsx): `Bronfilter`; uitgevoerd via `packages/ui/src/index.ts`.
- **Gebruik in het product:** 0 bestanden importeren `Bronfilter` uit `@boekhouder/ui`.
- **Modules met eigen script:** `tools/componenten/immersief/nieuw/bronfilter.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Markering glijdt naar de bron*; geen accent. Een filter per bron is een segmentkeuze; de markering die naar de nieuwe plek glijdt volgt de familieregel actieve plek, zoals Tabs. Nog gelijk te trekken: Erft de markering van Tabs (variant pil).

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `bronfilter·1` | Markering glijdt naar de bron **(standaard)** | alleen CSS | `immersief/nieuw/bronfilter.mjs` | Het gekozen vlak verschuift met kleur naar de nieuwe bron, zodat zichtbaar is waar u naartoe ging. |
| `bronfilter·2` | Teller rolt bij wijziging | alleen CSS | `immersief/nieuw/bronfilter.mjs` | Verandert het aantal, dan rolt de teller kort in de richting van de wijziging. |
| `bronfilter·3` | Tabs met pictogram | alleen CSS | `immersief/nieuw/bronfilter.mjs` | Elke bron met het vaste pictogram van Herkomstlabel; geen beweging. |
| `bronfilter·4` | Lijst glijdt naar het filter | alleen CSS | `immersief/nieuw/bronfilter.mjs` | Na het kiezen glijden de overgebleven handelingen naar hun nieuwe plek. |
| `bronfilter·5` | Keuzelijst op de telefoon | alleen CSS | `immersief/nieuw/bronfilter.mjs` | Op een smal scherm één keuzelijst met dezelfde tellers. |
| `bronfilter·6` | Lege bron zegt het | alleen CSS | `immersief/nieuw/bronfilter.mjs` | Een bron zonder handelingen toont stil wat er ontbreekt. |
| `bronfilter·7` | Meerdere bronnen tegelijk | CSS + gedeelde haak `data-im-wissel` | `immersief/nieuw/bronfilter.mjs` | Wisselknoppen in plaats van tabs, om bijvoorbeeld AI en MCP-server samen te tonen. |
| `bronfilter·8` | Plakkende filterbalk | alleen CSS | `immersief/nieuw/bronfilter.mjs` | Bij scrollen in een lange lijst blijft de filterbalk bovenaan staan. |

<a id="broodkruimels"></a>

### Broodkruimels (`broodkruimels`)

- **Soort:** kandidaat-component, bestaat nog niet in `packages/ui`.
- **Catalogus:** [`componenten.html#broodkruimels`](componenten.html#broodkruimels).
- **Bron in `packages/ui`:** bestaat nog niet in `packages/ui`.
- **Inventaris:** [`COMPONENTEN-STANDAARDISATIE.md`](COMPONENTEN-STANDAARDISATIE.md) (geen eigen paragraaf), prioriteit LAAG.
- **Bestaand bouwsel:** geen eenmalig bouwsel (het element is overal los gebouwd).
- **Losse bouwsels (inventaris):** 1 bestanden.
- **Gebruikscontrole:** niveau *meldt*; nu 0 bestanden met het patroon `[Bb]roodkruimel\|[Bb]readcrumb`, basislijn 0.
- **Eerst vervangen:**
  1. `apps/web/src/paginas/CryptoBoekingPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/CryptoBoekingPagina.tsx)
- **Modules met eigen script:** `tools/componenten/immersief/nieuw/broodkruimels.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Groeiende lijn*; geen accent. Een lijn die bij aanwijzen groeit is de vaste aanwijsvorm van elke tekstlink (familie aanwijzen).

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `broodkruimels·1` | Groeiende lijn **(standaard)** | eigen script (noemt `data-nw-demo`, `nw-bk-li`) | `immersief/nieuw/broodkruimels.mjs` | Onder elk niveau groeit een blauwe lijn bij hover of focus; de huidige pagina staat in een zachte pil. |
| `broodkruimels·2` | Pad tekent zich | eigen script (noemt `data-nw-demo`, `nw-bk-li`) | `immersief/nieuw/broodkruimels.mjs` | De niveaus schuiven één voor één in, van boven naar onder; geeft houvast na het openen van een pagina. Opnieuw afspelen toont het weer. |
| `broodkruimels·3` | Pijlvormige stappen | eigen script (noemt `data-nw-demo`, `nw-bk-li`) | `immersief/nieuw/broodkruimels.mjs` | Elk niveau is een zacht blauwe pijlvorm; de huidige pagina is gevuld. Geen beweging nodig, alleen vorm en kleur. |
| `broodkruimels·4` | Reizende stip | eigen script (noemt `data-nw-demo`, `im-x-broodkruimels-stip`, `nw-bk-li`) | `immersief/nieuw/broodkruimels.mjs` | Onder het pad glijdt rustig een stip één keer heen en weer, als aanduiding van diepte; opnieuw afspelen toont het weer. Staat stil buiten beeld en bij verminderde beweging. |
| `broodkruimels·5` | Uitklappend pad | eigen script (noemt `data-midden`, `data-nw-demo`, `nw-bk-li`, `nw-bk-meer`) | `immersief/nieuw/broodkruimels.mjs` | De knop … klapt de verborgen niveaus met een zachte inschuif uit en zet de focus op het eerste niveau; herlaad de pagina voor de ingekorte stand. |
| `broodkruimels·6` | Terugbalk telefoon | eigen script (noemt `data-nw-demo`, `nw-bk-li`); haken `data-im-rimpel` | `immersief/nieuw/broodkruimels.mjs` | Telefoonvorm met volle breedte, 44px raakzone en een rimpel bij tikken; het volledige pad blijft in de nav aanwezig. |
| `broodkruimels·7` | Voorbeeld van bovenliggende | eigen script (noemt `data-nw-demo`, `im-x-broodkruimels-tip`, `nw-bk-li`) | `immersief/nieuw/broodkruimels.mjs` | Een kaartje met de titel van het niveau verschijnt bij hover, focus of tik; het is alleen een toelichting, geen aparte link. |
| `broodkruimels·8` | Lichtkaart | eigen script (noemt `data-nw-demo`, `nw-bk-li`); haken `data-im-spot` | `immersief/nieuw/broodkruimels.mjs` | Het pad staat in een kaart waarover een zacht lichtveld de aanwijzer volgt; zonder aanwijzer ziet u alleen het gewone pad. |

<a id="carrousel"></a>

### Carrousel (`carrousel`)

- **Soort:** bestaand component in `packages/ui`.
- **Catalogus:** [`componenten.html#carrousel`](componenten.html#carrousel).
- **Bron in `packages/ui`:**
  - [`packages/ui/src/componenten/BannerKaart.tsx`](../packages/ui/src/componenten/BannerKaart.tsx): `BannerCarrousel`; uitgevoerd via `packages/ui/src/index.ts`.
- **Gebruik in het product:** 0 bestanden importeren `BannerCarrousel` uit `@boekhouder/ui`.
- **Modules met eigen script:** `tools/componenten/immersief/nieuw/carrousel.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Zacht overvloeien*; geen accent. Zacht overvloeien volgt de familie 'toestand wisselt' (oude en nieuwe dia vloeien op dezelfde plek in 200 ms over, zonder verschuiving) en sluit aan op de anim-tip die het product al heeft; er is geen decoratief accent nodig.

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `carrousel·1` | Zacht overvloeien **(standaard)** | eigen script (noemt `data-actief`, `data-ca-live`, `data-ca-n`, `data-ca-pos`, `data-ca-v`, `data-nw-ca`) | `immersief/nieuw/carrousel.mjs` | Het product laat de nieuwe kaart binnenkomen met anim-tip (260 ms, omhoog en in) nadat de oude is verdwenen. Deze variant laat de oude en de nieuwe dia op dezelfde plek in 200 ms in elkaar overvloeien, zonder verschuiving en zonder leeg moment; de nieuwe dia is direct bruikbaar, de oude is inert. Klik op de knop rechtsboven (opnieuw afspelen) en je ziet één keer de overvloei naar dia 2 en terug. Familie toestand wisselt; de kandidaat-standaard. |
| `carrousel·2` | Schuiven en vegen | eigen script (noemt `data-actief`, `data-ca-live`, `data-ca-n`, `data-ca-pos`, `data-ca-v`, `data-nw-ca`) | `immersief/nieuw/carrousel.mjs` | De dia's staan naast elkaar in een scroll-snap-rij: op een telefoon veeg je met een vinger; de rand van de volgende dia blijft in beeld als aanwijzing dat er meer is. Met de knoppen schuift de rij zacht naar de volgende dia. Na het vegen volgen teller en live-regio vanzelf. Met beweging uit springt de rij zonder overgang. |
| `carrousel·3` | Stippen met glijdende markering | eigen script (noemt `data-actief`, `data-ca-live`, `data-ca-n`, `data-ca-naar`, `data-ca-pos`, `data-ca-v`, `data-nw-ca`) | `immersief/nieuw/carrousel.mjs` | Onder de dia staan vier stippen van 44 px aanraakoppervlak; een langwerpige markering glijdt naar de gekozen plek en de nieuwe dia schuift 16 px in vanuit de richting van de beweging. Elke stip heeft een naam (Ga naar advertentie 3) en aria-current. De positie staat daarnaast nog in tekst. |
| `carrousel·4` | Voorbeeldstrook | eigen script (noemt `data-actief`, `data-ca-live`, `data-ca-n`, `data-ca-naar`, `data-ca-pos`, `data-ca-v`, `data-nw-ca`) | `immersief/nieuw/carrousel.mjs` | Vier miniaturen met nummer onder de dia: de gekozen miniatuur krijgt een blauwe rand en tint (aria-current), zodat je ziet wat er is en direct kunt springen. Past bij een groter aantal dia's waar je wilt kunnen vergelijken. |
| `carrousel·5` | Naastgelegen dia's zichtbaar | eigen script (noemt `data-actief`, `data-ca-live`, `data-ca-n`, `data-ca-pos`, `data-ca-v`, `data-nw-ca`) | `immersief/nieuw/carrousel.mjs` | Aan beide kanten piept de buurdia een stukje in beeld, lichter, zodat duidelijk is dat er meer is. De gekozen dia staat op volle sterkte. Veeg, of gebruik de knoppen; de buurdia's zijn niet bedienbaar tot ze gekozen zijn. |
| `carrousel·6` | Pauzeerbare rondgang met voortgang | eigen script (noemt `data-actief`, `data-ca-live`, `data-ca-n`, `data-ca-pauze`, `data-ca-pos`, `data-ca-seg`, `data-ca-status`, `data-ca-v`, `data-nw-ca`) | `immersief/nieuw/carrousel.mjs` | Automatisch wisselen staat uit tot u het aanzet (WCAG 2.2.2): de knop start en pauzeert, de vulling van het huidige segment toont de resterende tijd (6 s) en stopt bij aanwijzen of focus op de dia en bij de laatste dia. Het wisselt nooit met beweging uit. Nog niet in het product: de code kent geen timer. |
| `carrousel·7` | Zijpijlen op een brede kolom | eigen script (noemt `data-actief`, `data-ca-live`, `data-ca-n`, `data-ca-pos`, `data-ca-v`, `data-nw-ca`) | `immersief/nieuw/carrousel.mjs` | In een brede kolom (vanaf 520 px) staan ronde pijlen links en rechts van de dia en blijft onder de dia alleen de tekst n van m; op een telefoon vallen de pijlen weg en komen de knoppen met tekst terug. Aanwijzen kleurt de pijl, indrukken duwt hem 100 ms in. |
| `carrousel·8` | Kaartstapel | eigen script (noemt `data-actief`, `data-ca-live`, `data-ca-n`, `data-ca-pos`, `data-ca-v`, `data-nw-ca`) | `immersief/nieuw/carrousel.mjs` | De volgende dia's liggen als randen achter de eerste, steeds iets lager en kleiner; bij een wissel schuift de stapel één plek door. Puur decoratief en bedoeld voor een bijzondere plek zoals een introductie; de inhoud van de achterste kaarten is verborgen en niet bedienbaar. |

<a id="chatbericht"></a>

### Chatbericht en berichtinvoer (`chatbericht`)

- **Soort:** kandidaat-component, bestaat nog niet in `packages/ui`.
- **Catalogus:** [`componenten.html#chatbericht`](componenten.html#chatbericht).
- **Bron in `packages/ui`:** bestaat nog niet in `packages/ui`.
- **Inventaris:** [`COMPONENTEN-STANDAARDISATIE.md`](COMPONENTEN-STANDAARDISATIE.md) §5.26, prioriteit MIDDEL.
- **Bestaand bouwsel:** `apps/web/src/gemeenschap/componenten.tsx` (boekhouderv3: ../apps/web/src/gemeenschap/componenten.tsx).
- **Losse bouwsels (inventaris):** niet geteld (geen zoekpatroon).
- **Gebruikscontrole:** geen regel (geen zoekpatroon in de inventaris).
- **Eerst vervangen:**
  1. `apps/web/src/gemeenschap/componenten.tsx` (boekhouderv3: ../apps/web/src/gemeenschap/componenten.tsx)
  2. `apps/web/src/gemeenschap/RoomPage.tsx` (boekhouderv3: ../apps/web/src/gemeenschap/RoomPage.tsx)
  3. `apps/mobiel/src/Gemeenschap.tsx` (boekhouderv3: ../apps/mobiel/src/Gemeenschap.tsx)
- **Modules met eigen script:** `tools/componenten/immersief/nieuw/chatbericht.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Verzendspoor*; geen accent. De status van een verzonden bericht wisselt op zijn plek van bezig naar vinkje (familie toestand).

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `chatbericht·1` | Typt… gaat over in een bericht | eigen script (noemt `nw-chatbericht-bel`, `nw-chatbericht-kolom`, `nw-chatbericht-log`, `nw-chatbericht-meta`, `nw-chatbericht-rij`) | `immersief/nieuw/chatbericht.mjs` | Drie stippen deinen kort op en neer terwijl de ander typt; daarna schuift het bericht zacht op dezelfde plek in, zodat het gesprek niet verspringt. De stippen stoppen vanzelf. |
| `chatbericht·2` | Verzendspoor **(standaard)** | eigen script (noemt `im-x-chatbericht-spoor`, `im-x-chatbericht-spoorlog`, `im-x-chatbericht-verzend`, `nw-chatbericht-bel`, `nw-chatbericht-invoer`, `nw-chatbericht-kolom`, `nw-chatbericht-log`, `nw-chatbericht-meta`, `nw-chatbericht-rij`, `nw-chatbericht-teller`) | `immersief/nieuw/chatbericht.mjs` | Probeer het: verzenden voegt je bericht toe met een draaiende status, die verandert in één vinkje (Verzonden) en daarna twee (Gelezen). Elke stap staat in woorden en wordt voorgelezen. |
| `chatbericht·3` | Opnieuw met voortgangsring | eigen script (noemt `im-x-chatbericht-herstelstatus`, `im-x-chatbericht-ringknop`, `nw-chatbericht-acties`, `nw-chatbericht-bel`, `nw-chatbericht-eigen`, `nw-chatbericht-fout`, `nw-chatbericht-kolom`, `nw-chatbericht-log`, `nw-chatbericht-meta`, `nw-chatbericht-mislukt`, `nw-chatbericht-rij`) | `immersief/nieuw/chatbericht.mjs` | Na een mislukte verzending vult een kleine ring in de knop zich terwijl het opnieuw wordt geprobeerd; daarna kleurt de bel rustig terug naar een gewoon eigen bericht. Alleen na een klik, nooit automatisch. |
| `chatbericht·4` | Reacties die opveren | eigen script (noemt `im-x-chatbericht-getal`, `im-x-chatbericht-reactie`, `nw-chatbericht-bel`, `nw-chatbericht-kolom`, `nw-chatbericht-log`, `nw-chatbericht-meta`, `nw-chatbericht-rij`) | `immersief/nieuw/chatbericht.mjs` | Een reactie geven laat het label even opveren en het getal omhoog rollen; je eigen reactie krijgt een zachte blauwe rand. De naam en het aantal staan in het label voor schermlezers. |
| `chatbericht·5` | Citaat springt naar het origineel | eigen script (noemt `im-x-chatbericht-citaatknop`, `im-x-chatbericht-scroll`, `nw-chatbericht-bel`, `nw-chatbericht-eigen`, `nw-chatbericht-kolom`, `nw-chatbericht-log`, `nw-chatbericht-meta`, `nw-chatbericht-rij`) | `immersief/nieuw/chatbericht.mjs` | Tik op het citaat: het gesprek scrolt rustig naar het oorspronkelijke bericht, dat even zacht oplicht en de focus krijgt. Zo raak je in een lange draad niet de weg kwijt. |
| `chatbericht·6` | Assistent stelt voor | eigen script (noemt `data-im-x-chatbericht-ai`, `im-x-chatbericht-aibel`, `im-x-chatbericht-aistatus`, `nw-chatbericht-acties`, `nw-chatbericht-bel`, `nw-chatbericht-kolom`, `nw-chatbericht-log`, `nw-chatbericht-meta`, `nw-chatbericht-rij`, `nw-chatbericht-spin`) | `immersief/nieuw/chatbericht.mjs` | Terwijl de assistent zoekt, loopt één keer een zachte lichtrand rond de bel; daarna verschijnt het voorstel. Het noemt geen bedrag en boekt niets: Maak concept zet alleen een concept klaar dat jij goedkeurt. |
| `chatbericht·7` | Telefoon: invoer boven het toetsenbord | eigen script (noemt `nw-chatbericht-bel`, `nw-chatbericht-eigen`, `nw-chatbericht-invoer`, `nw-chatbericht-kolom`, `nw-chatbericht-log`, `nw-chatbericht-meta`, `nw-chatbericht-rij`, `nw-chatbericht-tel`) | `immersief/nieuw/chatbericht.mjs` | Tik in het veld: het toetsenbord schuift omhoog en het gesprek schuift mee, zodat de invoer erboven blijft plakken. Het veld groeit mee met de tekst en de verzendknop komt naar voren zodra er tekst staat. |
| `chatbericht·8` | Telefoon: veeg om te beantwoorden | eigen script (noemt `data-hint`, `im-x-chatbericht-annuleer`, `im-x-chatbericht-antwoordbalk`, `im-x-chatbericht-beantwoord`, `im-x-chatbericht-hint`, `im-x-chatbericht-veeg`, `nw-chatbericht-acties`, `nw-chatbericht-bel`, `nw-chatbericht-invoer`, `nw-chatbericht-kolom`, `nw-chatbericht-log`, `nw-chatbericht-meta`, `nw-chatbericht-rij`, `nw-chatbericht-tel`) | `immersief/nieuw/chatbericht.mjs` | Veeg een bericht naar rechts: een antwoordpijl verschijnt en voorbij een korte drempel staat het citaat boven de invoer. Het eerste bericht wiebelt één keer als hint; de knop Beantwoorden doet hetzelfde met toetsenbord of muis. |

<a id="chip"></a>

### Chip en filterlabel (`chip`)

- **Soort:** kandidaat-component, bestaat nog niet in `packages/ui`.
- **Catalogus:** [`componenten.html#chip`](componenten.html#chip).
- **Bron in `packages/ui`:** bestaat nog niet in `packages/ui`.
- **Inventaris:** [`COMPONENTEN-STANDAARDISATIE.md`](COMPONENTEN-STANDAARDISATIE.md) §5.24, prioriteit MIDDEL.
- **Bestaand bouwsel:** geen eenmalig bouwsel (het element is overal los gebouwd).
- **Losse bouwsels (inventaris):** 31 bestanden.
- **Gebruikscontrole:** niveau *telt*; nu 29 bestanden met het patroon `[Cc]hip`, basislijn 27.
- **Eerst vervangen:**
  1. `apps/mobiel/src/Btw.tsx` (boekhouderv3: ../apps/mobiel/src/Btw.tsx)
  2. `apps/mobiel/src/Onderdelen.tsx` (boekhouderv3: ../apps/mobiel/src/Onderdelen.tsx)
  3. `apps/web/src/app/App.tsx` (boekhouderv3: ../apps/web/src/app/App.tsx)
- **Modules met eigen script:** `tools/componenten/immersief/nieuw/chip.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Vinkje dat inspringt*; geen accent. Kiezen laat een vinkje in de chip inspringen, zoals elke keuze (familie selecteren). Nog gelijk te trekken: Het vinkje tekent zich zoals Selectievakje 'Tekenend vinkje'.

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `chip·1` | Vinkje dat inspringt **(standaard)** | eigen script (noemt `[aria-pressed='true']`, `[aria-pressed]`); haken `data-im-wissel` | `immersief/nieuw/chip.mjs` | Bij een keuze groeit een vinkje in de chip en de vulling kleurt zacht blauw; bij uitzetten krimpt het vinkje weer. |
| `chip·2` | Zacht verwijderen met herstel | eigen script (noemt `data-nw-chip-herstel`, `data-nw-chip-leeg`, `data-nw-chip-live`, `data-nw-chip-wrap`, `data-nw-chip-x`, `data-nw-chip-zacht`) | `immersief/nieuw/chip.mjs` | Een verwijderde chip krimpt en vervaagt voor hij verdwijnt; de knop Filters herstellen zet ze terug en de statusregel meldt elke stap. |
| `chip·3` | Teller met tik | eigen script (noemt `[aria-pressed='true']`, `[aria-pressed]`); haken `data-im-tel`, `data-im-wissel` | `immersief/nieuw/chip.mjs` | De aantallen tellen op wanneer de rij in beeld komt en de teller tikt kort mee bij het kiezen; het aantal staat ook als tekst in de chip. |
| `chip·4` | Lichtvlek | eigen script (noemt `[aria-pressed='true']`, `[aria-pressed]`); haken `data-im-spot`, `data-im-wissel` | `immersief/nieuw/chip.mjs` | Een zachte lichtvlek volgt de aanwijzer of de toetsenbordfocus over de chip; gekozen chips houden de vulling zonder muis. |
| `chip·5` | Filterbalk met teller | eigen script (noemt `[aria-pressed='true']`, `[aria-pressed]`, `data-nw-chip-bar`, `data-nw-chip-bartel`, `data-nw-chip-wis`) | `immersief/nieuw/chip.mjs` | Een balk met de chips, een teller van actieve filters en Alles wissen; die knop is uitgeschakeld zolang er niets actief is. |
| `chip·6` | Scrollen met vervaagde rand | eigen script (noemt `[aria-pressed='true']`, `[aria-pressed]`); haken `data-im-wissel` | `immersief/nieuw/chip.mjs` | Een rij op één regel die binnen haar eigen gebied scrolt, met een vervaagde rechterrand en snapgedrag; de hint wijst de richting en de rij is met het toetsenbord te scrollen. |
| `chip·7` | Statusstippen | eigen script (noemt `[aria-pressed='true']`, `[aria-pressed]`); haken `data-im-wissel` | `immersief/nieuw/chip.mjs` | Elke status heeft een eigen vorm (cirkel, ruit, vierkant) en een tekst, dus niets hangt aan kleur; alleen de status die aandacht vraagt pulseert, een paar keer rustig. |
| `chip·8` | Voorstel van de assistent | eigen script (noemt `data-act`, `data-nw-chip-ai`, `data-nw-chip-st`, `data-nw-chip-tekst`) | `immersief/nieuw/chip.mjs` | Een chip met een voorstel, een zachte lichtstreep en twee keuzes; overnemen vult alleen een concept in en boekt niets, negeren laat de rekening leeg. |

**Met diepte (2).** Lagen, schaduw en hoogte; dezelfde inhoud en bediening als hierboven.

| Code | Variant | Bron | Wat het doet |
|---|---|---|---|
| `chip·D1` | Opgetild en ingedrukt | `immersief/diepte/chip.mjs` | In rust ligt elke chip op niveau 1 met een korte contactschaduw. Bij aanwijzen of focus komt hij 1 px omhoog met de brede schaduw van niveau 2; een gekozen chip blijft 2 px opgetild, met vinkje en tekst. Klikken drukt de chip 1 px in met een binnenschaduw. De hogere schaduw staat vooraf op een pseudo-element, alleen transform en opacity bewegen. De keuze staat ook als tekst onder de chips. Gebruik dit voor filterchips in lijsten en rapporten. |
| `chip·D2` | Verzonken goot | `immersief/diepte/chip.mjs` | De filterbalk is een verzonken goot met een binnenschaduw bovenaan. Ongekozen chips liggen vlak in de goot, een gekozen chip komt 3 px omhoog uit de goot met niveau 2 en een lichter vlak, vinkje en tekst. Bij het indrukken wordt een chip iets groter en krijgt hij de hogere schaduw van niveau 3, als opgepakt. Alleen transform en opacity bewegen. De keuze staat ook als tekst onder de goot. Gebruik dit voor een filterbalk boven een tabel. |

<a id="codeblok"></a>

### Codeblok (`codeblok`)

- **Soort:** bestaand component in `packages/ui`.
- **Catalogus:** [`componenten.html#codeblok`](componenten.html#codeblok).
- **Bron in `packages/ui`:**
  - [`packages/ui/src/componenten/Codeblok.tsx`](../packages/ui/src/componenten/Codeblok.tsx): `Codeblok`; uitgevoerd via `packages/ui/src/index.ts`.
- **Gebruik in het product:** 3 bestanden importeren het uit `@boekhouder/ui`. Meeste treffers:
  - `apps/web/src/paginas/CloudApp.tsx` (boekhouderv3: ../apps/web/src/paginas/CloudApp.tsx) (2 treffers)
  - `apps/web/src/app/App.tsx` (boekhouderv3: ../apps/web/src/app/App.tsx) (1 treffer)
  - `apps/web/src/paginas/BeveiligingPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/BeveiligingPagina.tsx) (1 treffer)
- **Modules met eigen script:** geen.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Rustig met focusrand*; accent *Groep onder de aanwijzer*. Overtikken vanaf papier of scherm vraagt dat niets verschuift; daarom geen beweging als standaard. Het accent helpt het oog de plek vast te houden bij het overtikken (familie aanwijzen).

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `codeblok·1` | Rustig met focusrand **(standaard)** | alleen CSS | `immersief/extra/codeblok.mjs` | Het blok zonder beweging; met het toetsenbord krijgt het een focusrand. De standaard: een code die overgetikt wordt, mag niet verschuiven. |
| `codeblok·2` | Groep onder de aanwijzer **(accent)** | alleen CSS | `immersief/extra/codeblok.mjs` | De groep onder de muis krijgt een lichte tint, zodat het oog de plek vasthoudt bij het overtikken. Geen effect op aanraakschermen; de kopie is altijd de hele code. |
| `codeblok·3` | Gekopieerd met vinkje | alleen CSS | `immersief/extra/codeblok.mjs` | Na een geslaagde kopie tekent een vinkje zich kort in de knop met de tekst Gekopieerd; na twee seconden terug naar rust. Alleen bij een echt geslaagde kopie. |
| `codeblok·4` | Kopiëren mislukt | alleen CSS | `immersief/extra/codeblok.mjs` | Als het klembord weigert staat er Kopiëren mislukt met een kruisje in een kritieke kleur; geen schudden. De code blijft te selecteren. |
| `codeblok·5` | Compact in een lijst | alleen CSS | `immersief/extra/codeblok.mjs` | Een vierkante pictogramknop van 44 px per code, met een eigen toegankelijke naam per code. Voor een lijst met herstelcodes. |
| `codeblok·6` | Groot en overtikbaar | alleen CSS | `immersief/extra/codeblok.mjs` | Grotere letters met ruimere letterafstand voor de code die één keer getoond wordt en overgetikt of bewaard moet worden. |
| `codeblok·7` | Aanwijzen op de knop | alleen CSS | `immersief/extra/codeblok.mjs` | De kopieerknop krijgt bij aanwijzen een lichte tint; verder blijft alles stil. Een korte indruk van hoogstens 120 ms. |
| `codeblok·8` | Lege code uitgeschakeld | alleen CSS | `immersief/extra/codeblok.mjs` | Zonder code is de knop uitgeschakeld en gedempt; er wordt niets gekopieerd en niets aangevuld. |

<a id="codetekst"></a>

### Codetekst en codeblok (`codetekst`)

- **Soort:** kandidaat-component, bestaat nog niet in `packages/ui`.
- **Catalogus:** [`componenten.html#codetekst`](componenten.html#codetekst).
- **Bron in `packages/ui`:** bestaat nog niet in `packages/ui`.
- **Inventaris:** [`COMPONENTEN-STANDAARDISATIE.md`](COMPONENTEN-STANDAARDISATIE.md) (geen eigen paragraaf), prioriteit LAAG.
- **Bestaand bouwsel:** geen eenmalig bouwsel (het element is overal los gebouwd).
- **Losse bouwsels (inventaris):** 13 bestanden.
- **Gebruikscontrole:** niveau *telt*; nu 13 bestanden met het patroon `<code\b`, basislijn 11.
- **Eerst vervangen:**
  1. `apps/mobiel/src/WatWordtVerstuurd.tsx` (boekhouderv3: ../apps/mobiel/src/WatWordtVerstuurd.tsx)
  2. `apps/web/src/gemeenschap/experthulp/TranscriptKaart.tsx` (boekhouderv3: ../apps/web/src/gemeenschap/experthulp/TranscriptKaart.tsx)
  3. `apps/web/src/paginas/CloudApp.tsx` (boekhouderv3: ../apps/web/src/paginas/CloudApp.tsx)
- **Modules met eigen script:** `tools/componenten/immersief/nieuw/codetekst.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Tikbare inline code*; geen accent. De waarde zelf is de kopieerknop; na kopiëren bevestigt een vinkje (familie geslaagd). Nog gelijk te trekken: Bevestiging zoals Kopieerknop 'Vinkje tekenen'.

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `codetekst·1` | Regelnummers en markeerlaag | eigen script (noemt `data-ct`, `data-nw-ct-kopieer`, `nw-codetekst-sr`, `nw-codetekst-t`) | `immersief/nieuw/codetekst.mjs` | De regelnummers staan buiten de selectie; de regel met het probleem draagt een balk en is vet, dus niet alleen kleur. Bij kopiëren licht elke regel kort na elkaar op. |
| `codetekst·2` | Verborgen waarde met tonen | eigen script (noemt `data-ct`, `data-ct-toon`, `data-nw-ct-kopieer`, `nw-codetekst-sr`, `nw-codetekst-t`) | `immersief/nieuw/codetekst.mjs` | Een gevoelige waarde staat standaard als stippen. Toon waarde (een schakelknop met vaste naam) maakt hem leesbaar; kopiëren werkt ook als de waarde verborgen is. De verborgen tekst staat niet in de toegankelijkheidsboom. |
| `codetekst·3` | Afdruk in groepen | eigen script (noemt `data-ct`, `data-nw-ct-kopieer`, `nw-codetekst-sr`, `nw-codetekst-t`) | `immersief/nieuw/codetekst.mjs` | De afdruk staat in vaste groepen van vier tekens met een zacht wisselende ondergrond, zodat voorlezen en vergelijken makkelijk gaat. Bij kopiëren lichten de groepen na elkaar op. |
| `codetekst·4` | Twee waarden vergelijken | eigen script (noemt `data-ct`, `data-ct-wis`, `data-nw-ct-kopieer`, `nw-codetekst-sr`) | `immersief/nieuw/codetekst.mjs` | Twee kenmerken onder elkaar met de afwijkende tekens gemarkeerd (onderstreept en vet, dus niet alleen kleur). Verschillen markeren zet de markering aan of uit; de tekst eronder noemt het aantal. |
| `codetekst·5` | Pad in kopieerbare onderdelen | eigen script (noemt `data-ct`, `data-ct-segment`, `data-ct-segmenten`, `data-ct-status`, `data-ct-uitlees`, `data-nw-ct-kopieer`) | `immersief/nieuw/codetekst.mjs` | Elk onderdeel van een pad is een knop die het pad tot en met dat onderdeel kopieert; het gekozen pad staat eronder en de uitkomst wordt voorgelezen. |
| `codetekst·6` | Tikbare inline code **(standaard)** | eigen script (noemt `data-ct`, `data-nw-ct-kopieer`, `nw-codetekst-sr`, `nw-codetekst-t`) | `immersief/nieuw/codetekst.mjs` | Waarden in een zin zijn zelf de kopieerknop (44 px hoog). Na een kopie krijgt de waarde een groene stand met een kort ringetje. |
| `codetekst·7` | Kopiëren per regel en alles | eigen script (noemt `data-ct`, `data-nw-ct-kopieer`, `nw-codetekst-sr`, `nw-codetekst-t`) | `immersief/nieuw/codetekst.mjs` | Elke map heeft een eigen kopieerknop; Kopieer alles neemt alle regels mee. De gekopieerde regels krijgen een zachte groene vulling. |
| `codetekst·8` | Samenvouwbaar bij een lang blok | eigen script (noemt `data-ct`, `data-ct-uitklap`, `data-ct-uitklap-tekst`, `data-nw-ct-kopieer`, `nw-codetekst-sr`, `nw-codetekst-t`) | `immersief/nieuw/codetekst.mjs` | Een lang logboek toont eerst vijf regels met een uitlopende rand en Toon alle regels. Kopiëren neemt altijd het hele logboek mee, ook ingeklapt. |

<a id="codeveld"></a>

### Codeveld (`codeveld`)

- **Soort:** bestaand component in `packages/ui`.
- **Catalogus:** [`componenten.html#codeveld`](componenten.html#codeveld).
- **Bron in `packages/ui`:**
  - [`packages/ui/src/componenten/Codeveld.tsx`](../packages/ui/src/componenten/Codeveld.tsx): `Codeveld`, `normaliseerCode`, `groepenLengte`, `alleenCijfers`; uitgevoerd via `packages/ui/src/index.ts`.
- **Gebruik in het product:** 23 bestanden importeren het uit `@boekhouder/ui`. Meeste treffers:
  - `apps/web/src/gemeenschap/organisatie/OrganisatiePage.tsx` (boekhouderv3: ../apps/web/src/gemeenschap/organisatie/OrganisatiePage.tsx) (3 treffers)
  - `apps/web/src/paginas/medewerkerportaal/MedewerkerPortaal.tsx` (boekhouderv3: ../apps/web/src/paginas/medewerkerportaal/MedewerkerPortaal.tsx) (3 treffers)
  - `apps/web/src/gemeenschap/organisatie/Vestigingen.tsx` (boekhouderv3: ../apps/web/src/gemeenschap/organisatie/Vestigingen.tsx) (2 treffers)
  - `apps/web/src/paginas/BeveiligingPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/BeveiligingPagina.tsx) (2 treffers)
  - `apps/web/src/paginas/CloudApp.tsx` (boekhouderv3: ../apps/web/src/paginas/CloudApp.tsx) (2 treffers)
- **Modules met eigen script:** `tools/componenten/immersief/nieuw/codeveld.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Controle met status*; geen accent. Na het zesde cijfer meldt het veld zelf dat het controleert en wat de uitkomst is (familie bezig). Nog gelijk te trekken: Focus erft Invoerveld.

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `codeveld·1` | Voortgangslijn | eigen script (noemt `data-cv`, `data-cv-aftel`) | `immersief/nieuw/codeveld.mjs` | Een lijn van 3 px groeit mee met het aantal cijfers (alleen transform) en kleurt rustig groen bij zes cijfers. De tekst 4 van 6 cijfers geeft dezelfde informatie, dus niets hangt alleen aan kleur of beweging. |
| `codeveld·2` | Cijfers zetten zich | eigen script (noemt `data-cv`, `data-cv-spiegel`) | `immersief/nieuw/codeveld.mjs` | Het echte veld blijft de bron (één input, plakken en automatisch invullen werken); een meelezende laag toont de cijfers met een korte opkomst. Een geplakte code zet zich cijfer na cijfer. Het zijn geen losse vakjes: één veld, één cursor. |
| `codeveld·3` | Verlopende code | eigen script (noemt `data-cv`, `data-cv-actie`, `data-cv-tijdtekst`, `data-cv-timer`, `data-cv-verl`) | `immersief/nieuw/codeveld.mjs` | Een balk met een tijdsaanduiding telt per seconde af, alleen als de figuur in beeld is. Bij 0 verschijnt een melding en wordt de balk gedempt; Nieuwe code wist het veld en start opnieuw. De duur is een voorbeeld en geen instelling van het product. |
| `codeveld·4` | Suggestie van het toestel | eigen script (noemt `data-cv`, `data-cv-actie`, `data-cv-meld`) | `immersief/nieuw/codeveld.mjs` | Telefoonvorm: boven het toetsenbord staat een voorstel van het toestel, zoals autocomplete=one-time-code dat oplevert. Tikken vult het veld in één keer (zoals plakken); het voorstel verdwijnt bij een volledige code en Wissen haalt de code weg. |
| `codeveld·5` | Controle met status **(standaard)** | eigen script (noemt `data-cv`, `data-cv-controle`, `data-cv-status-tekst`) | `immersief/nieuw/codeveld.mjs` | Zodra het zesde cijfer er staat, controleert het voorbeeld de code (gesimuleerd, er wordt niets verstuurd): een draaiend icoon, daarna een vinkje of een korte schud met de foutmelding. Het veld is tijdens de controle readOnly, de status staat ook als tekst. |
| `codeveld·6` | Slot opent | eigen script (noemt `data-cv`, `data-cv-meld`) | `immersief/nieuw/codeveld.mjs` | Bij een volledige code opent het slot (een draaiing van de beugel) en kleurt het icoon zacht groen. De melding zegt erbij dat het slot alleen toegang geeft: bevestigen blijft een menselijke handeling. |
| `codeveld·7` | Lichtrand | eigen script (noemt `data-cv`); haken `data-im-spot` | `immersief/nieuw/codeveld.mjs` | De rand rond het veld krijgt bij focus een zachte blauwe gloed (ook zonder muis) en volgt bij hover de aanwijzer; bij zes cijfers wordt hij groen. Het veld zelf, de maat en de tekst blijven gelijk aan het origineel. |
| `codeveld·8` | Cijfertoetsen in telefoonvorm | eigen script (noemt `data-cv`, `data-cv-actie`) | `immersief/nieuw/codeveld.mjs` | Telefoonvorm: het cijfertoetsenbord dat inputmode=numeric oproept, met grote toetsen van 46 px. In dit voorbeeld vult het toetsenpaneel het echte veld; de app toont op een toestel zijn eigen toetsen en het veld blijft ook met een fysiek toetsenbord bruikbaar. |

<a id="commandobalk"></a>

### Commandobalk (`commandobalk`)

- **Soort:** kandidaat-component, bestaat nog niet in `packages/ui`.
- **Catalogus:** [`componenten.html#commandobalk`](componenten.html#commandobalk).
- **Bron in `packages/ui`:** bestaat nog niet in `packages/ui`.
- **Inventaris:** [`COMPONENTEN-STANDAARDISATIE.md`](COMPONENTEN-STANDAARDISATIE.md) (geen eigen paragraaf), prioriteit MIDDEL.
- **Bestaand bouwsel:** `apps/web/src/app/Frame.tsx` (boekhouderv3: ../apps/web/src/app/Frame.tsx).
- **Losse bouwsels (inventaris):** 1 bestanden.
- **Gebruikscontrole:** niveau *telt*; nu 2 bestanden met het patroon `<FormulierWerkbalk\b\|<BestandMenu\b`, basislijn 1.
- **Eerst vervangen:**
  1. `apps/web/src/app/Frame.tsx` (boekhouderv3: ../apps/web/src/app/Frame.tsx)
- **Modules met eigen script:** `tools/componenten/immersief/nieuw/commandobalk.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Overlays uit hun knop*; accent *Bewaren wordt een vinkje*. De commandobalk is vooral een bron van overlays (menu Bestand, Meer acties, geschiedenis), en die variant volgt precies de familieregel overlay: 200-240 ms uit de knop met vervagen en 4% schaal; het accent bevestigt bewaren op de plek van Bestand volgens de familie geslaagd.

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `commandobalk·1` | Overlays uit hun knop **(standaard)** | eigen script (noemt `[hidden]`, `[role=menu]`, `[role=menuitem]`, `data-cb`, `data-cb-actie`, `data-cb-balk`, `data-cb-bewaar`, `data-cb-bulk`, `data-cb-bulkdeel`, `data-cb-formdeel`, `data-cb-geenformdeel`, `data-cb-ges`, `data-cb-gesmeld`, `data-cb-kies`, `data-cb-lijst`, `data-cb-live`, `data-cb-menuknop`, `data-cb-naar`, `data-cb-pop`, `data-cb-redo`, `data-cb-rust`, `data-cb-sluit`, `data-cb-tb`, `data-cb-undo`, `data-cb-veld`, `data-cb-voet`, `nw-commandobalk-i`) | `immersief/nieuw/commandobalk.mjs` | Het menu Bestand groeit in 200 ms uit de hoek van zijn knop (vervagen en 4% schaal), Meer acties uit de rechterhoek en het geschiedenispaneel in 240 ms uit de kant van zijn knop. Sluiten is direct. Eén principe voor alle overlays van de balk, rustig genoeg voor een balk die men de hele dag gebruikt. |
| `commandobalk·2` | Ongedaan maken vloeit aan | eigen script (noemt `[hidden]`, `[role=menu]`, `[role=menuitem]`, `data-cb`, `data-cb-actie`, `data-cb-balk`, `data-cb-bewaar`, `data-cb-bulk`, `data-cb-bulkdeel`, `data-cb-formdeel`, `data-cb-geenformdeel`, `data-cb-ges`, `data-cb-gesmeld`, `data-cb-kies`, `data-cb-lijst`, `data-cb-live`, `data-cb-menuknop`, `data-cb-naar`, `data-cb-pop`, `data-cb-redo`, `data-cb-sluit`, `data-cb-tb`, `data-cb-undo`, `data-cb-veld`, `data-cb-voet`, `data-cb-wat`, `nw-commandobalk-i`) | `immersief/nieuw/commandobalk.mjs` | Ongedaan maken en opnieuw vloeien in 200 ms van grijs naar blauw zodra er iets te doen is, en naast de knop staat welke stap hij terugdraait ('Ongedaan maken: Plaats'); bij een nieuwe stap vloeit de tekst op dezelfde plek over. Op smallere balken verdwijnt de tekst en blijft hij de naam van de knop. Probeer de knoppen of wijzig een veld. |
| `commandobalk·3` | Formulierknoppen schuiven in met lichtlijn | eigen script (noemt `[hidden]`, `[role=menu]`, `[role=menuitem]`, `data-cb`, `data-cb-actie`, `data-cb-balk`, `data-cb-bewaar`, `data-cb-bulk`, `data-cb-bulkdeel`, `data-cb-formdeel`, `data-cb-formwissel`, `data-cb-geenformdeel`, `data-cb-ges`, `data-cb-gesmeld`, `data-cb-kies`, `data-cb-lijst`, `data-cb-live`, `data-cb-menuknop`, `data-cb-naar`, `data-cb-pop`, `data-cb-redo`, `data-cb-sluit`, `data-cb-tb`, `data-cb-undo`, `data-cb-veld`, `data-cb-voet`, `nw-commandobalk-i`) | `immersief/nieuw/commandobalk.mjs` | Decoratief accent: als een formulier zich registreert, tekent de scheidingslijn zich en schuiven de drie formulierknoppen getrapt in (samen 300 ms), terwijl één zachte blauwe lichtlijn eenmaal langs de onderrand gaat. Bij sluiten verdwijnen ze direct. Alleen op een rijke plek en hoogstens één keer per scherm (budgetregel 3). |
| `commandobalk·4` | Balk komt los bij scrollen | eigen script (noemt `[hidden]`, `[role=menu]`, `[role=menuitem]`, `data-cb`, `data-cb-actie`, `data-cb-balk`, `data-cb-bewaar`, `data-cb-bulk`, `data-cb-bulkdeel`, `data-cb-formdeel`, `data-cb-geenformdeel`, `data-cb-ges`, `data-cb-gesmeld`, `data-cb-kies`, `data-cb-lijst`, `data-cb-live`, `data-cb-menuknop`, `data-cb-naar`, `data-cb-pop`, `data-cb-redo`, `data-cb-scroll`, `data-cb-sluit`, `data-cb-tb`, `data-cb-undo`, `data-cb-veld`, `data-cb-voet`, `nw-commandobalk-i`) | `immersief/nieuw/commandobalk.mjs` | In rust ligt de balk vlak op de pagina. Scrolt de inhoud eronder, dan krijgt de balk in 200 ms een zachte schaduw en een vleug blauw, zodat zichtbaar is dat hij blijft staan; terug bovenaan is hij weer vlak. Opnieuw afspelen scrolt het voorbeeld een stukje. |
| `commandobalk·5` | Bewaren wordt een vinkje **(accent)** | eigen script (noemt `[hidden]`, `[role=menu]`, `[role=menuitem]`, `data-cb`, `data-cb-actie`, `data-cb-balk`, `data-cb-bewaar`, `data-cb-bulk`, `data-cb-bulkdeel`, `data-cb-formdeel`, `data-cb-geenformdeel`, `data-cb-ges`, `data-cb-gesmeld`, `data-cb-kies`, `data-cb-lijst`, `data-cb-live`, `data-cb-menuknop`, `data-cb-naar`, `data-cb-oktijd`, `data-cb-pop`, `data-cb-redo`, `data-cb-sluit`, `data-cb-tb`, `data-cb-undo`, `data-cb-veld`, `data-cb-voet`, `nw-commandobalk-i`) | `immersief/nieuw/commandobalk.mjs` | Bewaren (via Bestand of Ctrl+S) bevestigt op de plek van Bestand: een vinkje tekent zich met 'Opgeslagen om 14:32' en na drie seconden staat Bestand er weer. De live-regio zegt hetzelfde. Op de telefoon blijft alleen het vinkje over. Er wordt alleen bewaard, niets verzonden of geboekt. |
| `commandobalk·6` | Telefoon: overloopblad van onderen | eigen script (noemt `[hidden]`, `[role=menu]`, `[role=menuitem]`, `data-cb`, `data-cb-actie`, `data-cb-balk`, `data-cb-bewaar`, `data-cb-bulk`, `data-cb-bulkdeel`, `data-cb-formdeel`, `data-cb-geenformdeel`, `data-cb-ges`, `data-cb-gesmeld`, `data-cb-kies`, `data-cb-lijst`, `data-cb-live`, `data-cb-menuknop`, `data-cb-naar`, `data-cb-pop`, `data-cb-redo`, `data-cb-rust`, `data-cb-sluit`, `data-cb-tb`, `data-cb-undo`, `data-cb-veld`, `data-cb-voet`, `nw-commandobalk-i`) | `immersief/nieuw/commandobalk.mjs` | Op de telefoon (kader tot 360 px breed) blijven Bestand, ongedaan maken, opnieuw en Geschiedenis als knoppen van 44 px; onder 300 px breed verhuist ook Geschiedenis naar het blad. Meer acties schuift in 260 ms als blad met handgreep van onderen in, met Uitleg, Afdrukken en Hulp op duimhoogte. Escape of een tik buiten het blad sluit het. |
| `commandobalk·7` | Telefoon: geschiedenis als stappenlijn | eigen script (noemt `[hidden]`, `[role=menu]`, `[role=menuitem]`, `data-cb`, `data-cb-actie`, `data-cb-balk`, `data-cb-bewaar`, `data-cb-bulk`, `data-cb-bulkdeel`, `data-cb-formdeel`, `data-cb-geenformdeel`, `data-cb-ges`, `data-cb-gesmeld`, `data-cb-kies`, `data-cb-lijst`, `data-cb-live`, `data-cb-menuknop`, `data-cb-naar`, `data-cb-pop`, `data-cb-redo`, `data-cb-rust`, `data-cb-sluit`, `data-cb-tb`, `data-cb-undo`, `data-cb-veld`, `data-cb-voet`, `nw-commandobalk-i`) | `immersief/nieuw/commandobalk.mjs` | De geschiedenis vult op de telefoon het scherm onder de balk als een lijn met stappen. De stip staat bij de huidige stap en glijdt in 240 ms mee bij ongedaan maken, opnieuw, Terug naar hier of Toepassen, zodat zichtbaar is waar u bent. Teruggedraaide stappen zijn doorgestreept, zoals in het product. |
| `commandobalk·8` | Sneltoetsen in beeld | eigen script (noemt `[hidden]`, `[role=menu]`, `[role=menuitem]`, `data-cb`, `data-cb-actie`, `data-cb-balk`, `data-cb-bewaar`, `data-cb-bulk`, `data-cb-bulkdeel`, `data-cb-formdeel`, `data-cb-geenformdeel`, `data-cb-ges`, `data-cb-gesmeld`, `data-cb-kies`, `data-cb-lijst`, `data-cb-live`, `data-cb-menuknop`, `data-cb-naar`, `data-cb-pop`, `data-cb-redo`, `data-cb-sluit`, `data-cb-tb`, `data-cb-toetsen`, `data-cb-undo`, `data-cb-veld`, `data-cb-voet`, `nw-commandobalk-i`) | `immersief/nieuw/commandobalk.mjs` | Houd Ctrl ingedrukt met de focus in de balk, of zet Sneltoetsen tonen aan voor aanraakschermen: onder ongedaan maken en opnieuw verschijnen Ctrl+Z en Ctrl+Y zonder beweging. Die knoppen dragen dezelfde toetsen in aria-keyshortcuts, zodat ook een schermlezer ze noemt. Ctrl+S bewaart en opent Bestand niet; die toets staat daarom in het menu bij Bewaren. |

<a id="commandopalet"></a>

### Commandopalet (`commandopalet`)

- **Soort:** kandidaat-component, bestaat nog niet in `packages/ui`.
- **Catalogus:** [`componenten.html#commandopalet`](componenten.html#commandopalet).
- **Bron in `packages/ui`:** bestaat nog niet in `packages/ui`.
- **Inventaris:** [`COMPONENTEN-STANDAARDISATIE.md`](COMPONENTEN-STANDAARDISATIE.md) §5.4, prioriteit HOOG.
- **Bestaand bouwsel:** `apps/web/src/app/Commandopalet.tsx` (boekhouderv3: ../apps/web/src/app/Commandopalet.tsx).
- **Losse bouwsels (inventaris):** niet geteld (geen zoekpatroon).
- **Gebruikscontrole:** geen regel (geen zoekpatroon in de inventaris).
- **Eerst vervangen:**
  1. `apps/web/src/app/Commandopalet.tsx` (boekhouderv3: ../apps/web/src/app/Commandopalet.tsx)
  2. `apps/mobiel/src/Commandopalet.tsx` (boekhouderv3: ../apps/mobiel/src/Commandopalet.tsx)
- **Modules met eigen script:** `tools/componenten/immersief/nieuw/commandopalet.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Glijdende markering*; geen accent. Het palet wordt vaak gebruikt; één glijdende markering is genoeg (familie actieve plek, budgetregel 10). Nog gelijk te trekken: Het palet opent als overlay zoals Dialoog 'Schalen vanuit de knop', zonder terugwijkende pagina.

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `commandopalet·1` | Glijdende markering **(standaard)** | eigen script (noemt `[hidden]`, `[role=listbox]`, `[role=option]`, `data-recent`, `data-toets`, `nw-commandopalet`) | `immersief/nieuw/commandopalet.mjs` | Eén markering glijdt met de pijltjes of de aanwijzer van optie naar optie (alleen transform), zodat het oog de keuze volgt. Het venster heeft een dunne rand in de blauwe familie. Kies iets: het schuift bovenaan Recent. |
| `commandopalet·2` | Getrapt verschijnen | eigen script (noemt `[hidden]`, `[role=listbox]`, `[role=option]`, `data-recent`, `data-toets`, `data-trap`, `nw-commandopalet`) | `immersief/nieuw/commandopalet.mjs` | Bij elke toetsaanslag komen de treffers kort na elkaar op (25 ms per rij, hoogstens acht), zodat zichtbaar is dat de lijst opnieuw is gefilterd. De focuslijn onder het zoekveld groeit vanuit links. |
| `commandopalet·3` | Treffers oplichten | eigen script (noemt `[hidden]`, `[role=listbox]`, `[role=option]`, `data-markeer`, `data-recent`, `data-toets`, `nw-commandopalet`) | `immersief/nieuw/commandopalet.mjs` | De gevonden letters krijgen een zachte onderstreping die van links aanloopt, en een teller in het zoekveld telt mee. De telling staat voor schermlezers ook in de voet. |
| `commandopalet·4` | Telefoon: blad van onderen | eigen script (noemt `[hidden]`, `[role=listbox]`, `[role=option]`, `data-recent`, `nw-commandopalet`) | `immersief/nieuw/commandopalet.mjs` | Op de telefoon schuift het palet als volledig blad omhoog (450 ms, alleen transform). Sluiten met de knop, Esc of een keuze laat het blad zakken en zet de focus terug op de zoekknop; een keuze verschijnt als korte melding. |
| `commandopalet·5` | Voorbeeldpaneel | eigen script (noemt `[hidden]`, `[role=listbox]`, `[role=option]`, `data-toets`, `data-v`, `data-voorbeeld`, `nw-commandopalet`) | `immersief/nieuw/commandopalet.mjs` | Naast de lijst staat een voorbeeld van de actieve pagina met het kerncijfer en een kleine trend; het wisselt zacht mee met de pijltjes. Onder 620 px komt het voorbeeld onder de lijst. Het paneel is decoratief (aria-hidden); de optie zelf blijft de bron. |
| `commandopalet·6` | Zoeken in gewone taal | eigen script (noemt `[hidden]`, `[role=listbox]`, `[role=option]`, `data-ai`, `data-recent`, `data-toets`, `nw-commandopalet`) | `immersief/nieuw/commandopalet.mjs` | Een zin vindt niets; de AI-knop maakt er een zoekterm van. AI stelt alleen voor: Overnemen zet de term in het zoekveld en de gebruiker kiest zelf het scherm. Tijdens het lezen loopt een rustige lichtbalk (alleen zolang het bezig is). |
| `commandopalet·7` | Levende toetsenhints | eigen script (noemt `[hidden]`, `[role=listbox]`, `[role=option]`, `data-toets`, `data-toetsen`, `nw-commandopalet`) | `immersief/nieuw/commandopalet.mjs` | Sneltoetsen staan als toetsen naast de acties, en de toetsen in de voet geven mee als u ze echt indrukt (pijlen, Enter, Esc). Opnieuw afspelen speelt ↓ ↓ ↑ voor. Alleen sneltoetsen die in de app bestaan. |
| `commandopalet·8` | Telefoon: gelaagde commando's | eigen script (noemt `[hidden]`, `[role=listbox]`, `[role=option]`, `data-niveau-lijst`, `data-recent`, `nw-commandopalet`) | `immersief/nieuw/commandopalet.mjs` | Schermvullend op de telefoon. Kies Relaties…: het zoekveld krijgt een label en de lijst schuift naar de relaties. Backspace in een leeg veld, Esc of de terugknop in het label gaat een laag terug. |

**Met diepte (2).** Lagen, schaduw en hoogte; dezelfde inhoud en bediening als hierboven.

| Code | Variant | Bron | Wat het doet |
|---|---|---|---|
| `commandopalet·D1` | Palet boven een teruggezette pagina | `immersief/diepte/commandopalet.mjs` | Het palet ligt als venster op het hoogste niveau, met een korte en een brede zachte schaduw van boven. De hele app eronder, ook de bovenbalk, wijkt iets terug en verdwijnt achter een sluier, zodat duidelijk is dat alleen het palet nu telt. Esc (in een gevuld zoekveld wist Esc eerst de tekst), de sluitknop, de sluier of een keuze laat het palet kleiner worden en wegvallen; de pagina komt weer naar voren en de focus gaat terug naar Zoeken (ook Ctrl+K opent opnieuw). Gebruik dit voor het globale palet dat de app onderbreekt. |
| `commandopalet·D2` | Uit het zoekveld, actieve regel tilt op | `immersief/diepte/commandopalet.mjs` | Dicht ligt het zoekveld verzonken in de bovenbalk (Opnieuw afspelen toont dat). Bij focus of typen komt het omhoog en wordt het de kop van een zwevend paneel, met een lichte sluier over de pagina; de lijst ligt een tree lager en schuift bij scrollen zichtbaar onder het veld door. De actieve regel tilt op met een eigen schaduw en houdt de blauwe streep, zodat de keuze ook zonder diepte te zien is; klikken drukt haar in. Geen modaal venster: Tab of Esc sluit het paneel en de pagina blijft bruikbaar. Voor zoeken dat bij de bovenbalk hoort. |

<a id="contextmenu"></a>

### Contextmenu (rechtsklik) (`contextmenu`)

- **Soort:** kandidaat-component, bestaat nog niet in `packages/ui`.
- **Catalogus:** [`componenten.html#contextmenu`](componenten.html#contextmenu).
- **Bron in `packages/ui`:** bestaat nog niet in `packages/ui`.
- **Inventaris:** [`COMPONENTEN-STANDAARDISATIE.md`](COMPONENTEN-STANDAARDISATIE.md) (geen eigen paragraaf), prioriteit MIDDEL.
- **Bestaand bouwsel:** geen eenmalig bouwsel (het element is overal los gebouwd).
- **Losse bouwsels (inventaris):** 0 bestanden.
- **Gebruikscontrole:** niveau *meldt*; nu 0 bestanden met het patroon `onContextMenu`, basislijn 0.
- **Modules met eigen script:** `tools/componenten/immersief/nieuw/contextmenu.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Ontvouwen uit de aanwijzer*; geen accent. Volgt de overlay-familieregel (uit de oorsprong, vervagen met kleine schaal in 200 ms), is ondersteunend en subtiel, en beweegt niet bij het volgen van de aanwijzer.

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `contextmenu·1` | Ontvouwen uit de aanwijzer **(standaard)** | eigen script (noemt `[role=menuitem]`, `data-cm`, `data-sluit`, `data-vast`) | `immersief/nieuw/contextmenu.mjs` | Het menu groeit in 200 ms uit de plek van de aanwijzer (kleine schaal en doorzichtigheid) en blijft daarna stil. De variant die elk rijmenu hetzelfde laat openen. Rechtsklik op een rij om het opnieuw te zien. |
| `contextmenu·2` | Markering glijdt naar de rij | eigen script (noemt `[role=menuitem]`, `data-cm`, `data-sluit`, `data-vast`) | `immersief/nieuw/contextmenu.mjs` | Eén blauwe zijlijn glijdt naar de rij waarvoor het menu geldt (alleen transform, 220 ms), zodat bij een tweede rechtsklik zichtbaar is waar het menu naartoe ging. Rechtsklik op een andere rij. |
| `contextmenu·3` | Snelkeuze met letters | eigen script (noemt `[role=menuitem]`, `data-cm`, `data-sluit`, `data-vast`) | `immersief/nieuw/contextmenu.mjs` | De eerste letter van elk item is onderstreept. Typ O, B, K, H of C in het geopende menu: de focus springt erheen en de letter licht kort op. Werkt in elk contextmenu; deze variant maakt het zichtbaar. |
| `contextmenu·4` | Gevaar met tweede stap | eigen script (noemt `[role=menuitem]`, `data-cm`, `data-sluit`, `data-vast`) | `immersief/nieuw/contextmenu.mjs` | Concept verwijderen vraagt een tweede keuze op dezelfde plek: het item vult zich in 200 ms van links en toont de bevestiging in tekst. Esc of een ander item annuleert; er komt geen aparte dialoog. |
| `contextmenu·5` | Telefoon: blad met handgreep | eigen script (noemt `[role=menuitem]`, `data-cm`, `data-sluit`, `data-vast`) | `immersief/nieuw/contextmenu.mjs` | De brede handgreep bovenaan is een echte greep: sleep het blad omlaag om het te sluiten (voorbij ongeveer 70 px), anders veert het terug. Het blad komt in 280 ms van onderen binnen terwijl de achtergrond zacht dimt. Annuleren, Esc of een tik op de achtergrond sluit het ook. |
| `contextmenu·6` | Telefoon: vasthouden met voortgangsbalk | eigen script (noemt `[role=menuitem]`, `data-cm`, `data-druk`, `data-rustbalk`, `data-sluit`, `data-vast`) | `immersief/nieuw/contextmenu.mjs` | In rust staat het blad dicht en toont de rij 2026-0042 het moment halverwege het vasthouden: een dunne balk onder de rij is half gevuld. Houd een rij zelf 500 ms ingedrukt: de balk vult zich, daarna opent het blad en blijft de balk als markering staan. Loslaten of wegschuiven voor het einde annuleert. |
| `contextmenu·7` | Menu met kop van de rij | eigen script (noemt `[role=menuitem]`, `data-cm`, `data-sluit`, `data-vast`) | `immersief/nieuw/contextmenu.mjs` | Bovenin het menu staat welke factuur het betreft (nummer, relatie en bedrag), zodat de context ook zichtbaar is als de rij bedekt wordt. Bij een rechtsklik op een andere rij vloeit de kop in 160 ms over naar die rij. |
| `contextmenu·8` | Glazen paneel met lichtrand | eigen script (noemt `[role=menuitem]`, `data-cm`, `data-sluit`, `data-vast`) | `immersief/nieuw/contextmenu.mjs` | Het paneel is een lichtdoorlatend glas boven de rijen, met bij het openen één lichte veeg langs de bovenrand (600 ms, eenmalig). Puur sfeer: de inhoud en bediening zijn gelijk aan het standaardmenu. |

<a id="controleoverzicht"></a>

### Controleoverzicht vóór verzenden (`controleoverzicht`)

- **Soort:** kandidaat-component, bestaat nog niet in `packages/ui`.
- **Catalogus:** [`componenten.html#controleoverzicht`](componenten.html#controleoverzicht).
- **Bron in `packages/ui`:** bestaat nog niet in `packages/ui`.
- **Inventaris:** [`COMPONENTEN-STANDAARDISATIE.md`](COMPONENTEN-STANDAARDISATIE.md) (geen eigen paragraaf), prioriteit HOOG.
- **Bestaand bouwsel:** geen eenmalig bouwsel (het element is overal los gebouwd).
- **Losse bouwsels (inventaris):** niet geteld (geen zoekpatroon).
- **Gebruikscontrole:** geen regel (geen zoekpatroon in de inventaris).
- **Eerst vervangen:**
  1. `apps/web/src/paginas/BtwIndienen.tsx` (boekhouderv3: ../apps/web/src/paginas/BtwIndienen.tsx)
  2. `apps/web/src/paginas/BtwVoorbereidingAi.tsx` (boekhouderv3: ../apps/web/src/paginas/BtwVoorbereidingAi.tsx)
  3. `data/belasting/btw-controlepunten.csv` (boekhouderv3: ../data/belasting/btw-controlepunten.csv)
- **Modules met eigen script:** `tools/componenten/immersief/nieuw/controleoverzicht.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Vingerafdruk en verse code*; accent *Verzendmoment als tijdlijn*. De bevestiging hoort bij precies deze bytes (I7); de vingerafdruk laat dat zien (familie zware handeling). Nog gelijk te trekken: Wijzigen laat de bevestiging vervallen zoals 'Wijzigen laat de bevestiging vervallen'.

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `controleoverzicht·1` | Totaal overtypen om te bevestigen | eigen script (noemt `[tabindex='-1']`, `data-co`, `data-co-badge`, `data-co-bevestig`, `data-co-blokje`, `data-co-form`, `data-co-klaar`, `data-co-knop`, `data-co-melding`, `data-co-overstand`, `data-co-overtyp`, `data-co-overvak`, `data-co-terug`, `data-co-wijzig`, `nw-controleoverzicht`) | `immersief/nieuw/controleoverzicht.mjs` | De bevestiging is een handeling over precies wat er gaat: de gebruiker typt het totaal van de aangifte over (2.652, 2652 of 2652,00) en vinkt het vakje aan; pas als beide kloppen gaat de knop van het slot. Vasthouden is geen bevestiging voor verzenden (docs/ANIMATIES-FO.md §7.1, I7). Het bedrag wordt in hele centen vergeleken. Wijzigen laat het vinkje vervallen. |
| `controleoverzicht·2` | Controles lopen af | eigen script (noemt `[tabindex='-1']`, `data-co`, `data-co-badge`, `data-co-bevestig`, `data-co-blokje`, `data-co-form`, `data-co-klaar`, `data-co-knop`, `data-co-melding`, `data-co-terug`, `data-co-wijzig`, `nw-controleoverzicht`); haken `data-im-tel` | `immersief/nieuw/controleoverzicht.mjs` | De controles komen één voor één binnen met een vinkje en de teller loopt op tot 21; daarna staat alles stil. Met ↻ speelt het opnieuw. |
| `controleoverzicht·3` | Telefoon: vaste bevestigbalk | eigen script (noemt `[tabindex='-1']`, `data-co`, `data-co-badge`, `data-co-bevestig`, `data-co-blokje`, `data-co-form`, `data-co-klaar`, `data-co-knop`, `data-co-melding`, `data-co-scherm`, `data-co-terug`, `data-co-wijzig`, `nw-controleoverzicht`) | `immersief/nieuw/controleoverzicht.mjs` | Op de telefoon scrolt de inhoud onder een vaste balk met vakje en knop over de volle breedte, zodat bevestigen altijd binnen duimbereik is. De balk vervaagt de inhoud eronder licht. |
| `controleoverzicht·4` | Telefoon: stap voor stap | eigen script (noemt `[tabindex='-1']`, `data-co`, `data-co-badge`, `data-co-bevestig`, `data-co-blokje`, `data-co-form`, `data-co-klaar`, `data-co-knop`, `data-co-melding`, `data-co-nav`, `data-co-scherm`, `data-co-staplabel`, `data-co-stip`, `data-co-terug`, `data-co-volgende`, `data-co-vorige`, `data-co-wijzig`, `nw-controleoverzicht`) | `immersief/nieuw/controleoverzicht.mjs` | Schermvullend op de telefoon: één blok per stap met een voortgangsbalk; vakje en knop verschijnen pas bij de laatste stap. Gegevens zijn verzonnen. |
| `controleoverzicht·5` | Wijzigen laat de bevestiging vervallen | eigen script (noemt `[tabindex='-1']`, `data-co`, `data-co-badge`, `data-co-bevestig`, `data-co-blokje`, `data-co-form`, `data-co-klaar`, `data-co-knop`, `data-co-melding`, `data-co-terug`, `data-co-wijzig`, `nw-controleoverzicht`); haken `data-im-spot` | `immersief/nieuw/controleoverzicht.mjs` | Het vakje staat al aan. Een zacht licht volgt aanwijzer of focus per blok; wie op Wijzigen klikt, ziet het blok gemarkeerd en het vinkje vervallen: bevestigen geldt alleen voor precies deze inhoud. |
| `controleoverzicht·6` | Vingerafdruk en verse code **(standaard)** | eigen script (noemt `[tabindex='-1']`, `data-co`, `data-co-badge`, `data-co-bevestig`, `data-co-blokje`, `data-co-code`, `data-co-form`, `data-co-klaar`, `data-co-knop`, `data-co-melding`, `data-co-terug`, `data-co-wijzig`, `nw-controleoverzicht`) | `immersief/nieuw/controleoverzicht.mjs` | De bevestiging hoort bij precies deze bytes: de vingerafdruk staat erbij en het bericht is in te zien. De knop gaat pas open na het vinkje en zes cijfers van een verse code. Vingerafdruk en bericht zijn verzonnen. |
| `controleoverzicht·7` | Blokkade met route naar herstel | eigen script (noemt `[tabindex='-1']`, `data-co`, `data-co-badge`, `data-co-bevestig`, `data-co-blok`, `data-co-blokje`, `data-co-form`, `data-co-hercontrole`, `data-co-icp`, `data-co-klaar`, `data-co-knop`, `data-co-melding`, `data-co-terug`, `data-co-wijzig`, `nw-controleoverzicht`) | `immersief/nieuw/controleoverzicht.mjs` | Eenentwintig segmenten tonen de stand in één oogopslag; het blokkerende segment knippert twee keer en staat dan stil. Naast de blokkade staat de route naar herstel; Opnieuw controleren verandert in de demo niets aan de uitkomst. |
| `controleoverzicht·8` | Verzendmoment als tijdlijn **(accent)** | eigen script (noemt `[tabindex='-1']`, `data-co`, `data-co-badge`, `data-co-bevestig`, `data-co-blokje`, `data-co-form`, `data-co-klaar`, `data-co-knop`, `data-co-melding`, `data-co-terug`, `data-co-tl`, `data-co-wijzig`, `nw-controleoverzicht`) | `immersief/nieuw/controleoverzicht.mjs` | Boven de knop staat het verloop: gecontroleerd, verzonden, ontvangstbewijs. Na vinkje en klik vullen de stappen zich één voor één en verschijnt het kenmerk. De demo verzendt niets. |

<a id="datumbereik"></a>

### Datumbereik (`datumbereik`)

- **Soort:** kandidaat-component, bestaat nog niet in `packages/ui`.
- **Catalogus:** [`componenten.html#datumbereik`](componenten.html#datumbereik).
- **Bron in `packages/ui`:** bestaat nog niet in `packages/ui`.
- **Inventaris:** [`COMPONENTEN-STANDAARDISATIE.md`](COMPONENTEN-STANDAARDISATIE.md) (geen eigen paragraaf), prioriteit HOOG.
- **Bestaand bouwsel:** [`packages/ui/src/componenten/Datumbereik.tsx`](../packages/ui/src/componenten/Datumbereik.tsx).
- **Losse bouwsels (inventaris):** 39 bestanden.
- **Gebruikscontrole:** niveau *meldt*; nu 0 bestanden met het patroon `(?:[Vv]an\|[Bb]egin\|[Vv]anaf\|[Ss]tart)\w*["'][\s\S]{0,300}?type="date"[\s\S]{0,500}?(?:[Tt]ot\|[Ee]ind\|t\/m)\w*["'][\s\S]{0,300}?type="date"`, basislijn 0.
- **Eerst vervangen:**
  1. [`packages/ui/src/componenten/Datumbereik.tsx`](../packages/ui/src/componenten/Datumbereik.tsx)
  2. `apps/web/src/paginas/kantoor/Acc60Termijnkalender.tsx` (boekhouderv3: ../apps/web/src/paginas/kantoor/Acc60Termijnkalender.tsx)
  3. `apps/web/src/paginas/AuditlogPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/AuditlogPagina.tsx)
- **Modules met eigen script:** `tools/componenten/immersief/nieuw/datumbereik.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Dagenteller met periode in woorden*; geen accent. De periode in woorden vangt een verkeerd ingetypte datum, net als bij het datumveld (familie invoerhulp).

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `datumbereik·1` | Bereikspoor in het boekjaar | eigen script (noemt `[aria-pressed="true"]`, `data-db-sam`, `data-db-spoor`, `data-db-spoortekst`, `data-db-tot`, `data-db-van`, `data-db-voor`, `data-nw-db`, `nw-datumbereik-ic`, `nw-datumbereik-ok`) | `immersief/nieuw/datumbereik.mjs` | Onder de velden een dun spoor van het boekjaar met kwartaalstreepjes; de blauwe vulling schuift en rekt naar de gekozen periode (transform, 500 ms). De zin eronder zegt hetzelfde in tekst, inclusief een deel dat buiten het boekjaar valt. Probeer een chip of typ een datum. |
| `datumbereik·2` | Glijdende markering onder de voorinstelling | eigen script (noemt `[aria-pressed="true"]`, `data-db-pil`, `data-db-sam`, `data-db-tot`, `data-db-van`, `data-db-voor`, `data-nw-db`, `nw-datumbereik-ic`, `nw-datumbereik-ok`) | `immersief/nieuw/datumbereik.mjs` | Een smalle lijn glijdt onder de gekozen chip naar de volgende keuze, ook als de chips over twee regels lopen. Wie zelf een datum typt, ziet de lijn vervagen: het bereik komt dan niet meer uit een voorinstelling. |
| `datumbereik·3` | Verbonden velden met omwisselen | eigen script (noemt `data-db-sam`, `data-db-tot`, `data-db-van`, `data-db-voor`, `data-db-wissel`, `data-nw-db`, `nw-datumbereik-ic`, `nw-datumbereik-omgekeerd`) | `immersief/nieuw/datumbereik.mjs` | Een pijl verbindt vanaf en tot en met; op een smalle kaart wijst hij omlaag. Bij een omgekeerd bereik kleurt de pijl rood, schudt één keer en verschijnt Datums omwisselen: één tik en het bereik klopt. De fout staat ook in tekst bij het tweede veld. |
| `datumbereik·4` | Dagenteller met periode in woorden **(standaard)** | eigen script (noemt `[aria-pressed="true"]`, `data-db-dagen`, `data-db-teller`, `data-db-tot`, `data-db-van`, `data-db-voor`, `data-db-woorden`, `data-nw-db`, `nw-datumbereik-ic`, `nw-datumbereik-ok`) | `immersief/nieuw/datumbereik.mjs` | In plaats van de samenvatting een rustig vlak met het aantal dagen groot en de periode in woorden. Bij elke wijziging rolt het getal zacht omhoog; bij een fout staat er een streep en de reden in tekst. |
| `datumbereik·5` | Telefoon: onderlade met voorinstellingen | eigen script (noemt `[aria-pressed="true"]`, `data-db-annuleer`, `data-db-lade`, `data-db-ladeknop`, `data-db-ladetekst`, `data-db-sam`, `data-db-tel`, `data-db-toepassen`, `data-db-tot`, `data-db-van`, `data-db-voor`, `data-nw-db`, `nw-datumbereik-ic`, `nw-datumbereik-ok`) | `immersief/nieuw/datumbereik.mjs` | Op de telefoon staat de periode als chip in de kop. De lade schuift van onder op met chips en de twee velden onder elkaar; Toepassen staat uit zolang het bereik niet klopt, zet de periode in de kop en geeft de focus terug. Escape of Annuleren sluit zonder wijziging. De lade ligt onder de kop, zodat titel en chip zichtbaar blijven; de actiebalk blijft onderin staan. Geen dimscherm: de lade is niet modaal, dus Tab mag eruit lopen. In rust staat de lade open. |
| `datumbereik·6` | Telefoon: datumtegels | eigen script (noemt `[aria-pressed="true"]`, `data-db-groot`, `data-db-sam`, `data-db-tel`, `data-db-tot`, `data-db-van`, `data-db-voor`, `data-nw-db`, `nw-datumbereik-ok`) | `immersief/nieuw/datumbereik.mjs` | Twee tegels met de datum groot (1 jul, 30 sep) en het veld eronder; de tegel met focus krijgt een blauwe rand en de grote datum rolt bij een wijziging. Op een smal toestel staan de tegels onder elkaar, vanaf 300 px containerbreedte (een breder toestel of tablet) naast elkaar. |
| `datumbereik·7` | Vergelijkingsperiode een jaar eerder | eigen script (noemt `[aria-pressed="true"]`, `data-db-sam`, `data-db-tot`, `data-db-van`, `data-db-vgl`, `data-db-vglblok`, `data-db-vgltekst`, `data-db-voor`, `data-nw-db`, `nw-datumbereik-ic`, `nw-datumbereik-ok`) | `immersief/nieuw/datumbereik.mjs` | Voorstel: met één vinkje rekent het component de vergelijkingsperiode een jaar eerder uit, met dezelfde dagen (29 februari wordt 28 februari). Het blok verschijnt zacht bij aanvinken en verdwijnt bij uitvinken. De rapportbouwer kent al een vergelijking met vorig jaar. |
| `datumbereik·8` | Geldig-vinkje met lichtrand | eigen script (noemt `[aria-pressed="true"]`, `data-db-sam`, `data-db-tot`, `data-db-van`, `data-db-vink`, `data-db-voor`, `data-nw-db`, `nw-datumbereik-ic`, `nw-datumbereik-ok`); haken `data-im-spot` | `immersief/nieuw/datumbereik.mjs` | Zodra het bereik klopt, tekent een vinkje zich in de samenvatting en krijgt de rand een zachte groene tint. Een lichtvlek volgt de aanwijzer alleen bij aanwijzen of focus; in rust is het vlak effen. Maak de einddatum vroeger en het vinkje verdwijnt. Typen werkt als in Datumveld (maskeerDatumInvoer): alle niet-cijfers vallen weg en hoogstens acht cijfers worden dd-mm-jjjj. Het lezen volgt leesDatum (ook 23/11/2026 en 2026-11-23), maar net als in Datumveld maakt het masker van getypte of geplakte tekst eerst cijfers; die andere vormen komen dus alleen binnen als beginwaarde. |

<a id="datumveld"></a>

### Datumveld (`datumveld`)

- **Soort:** bestaand component in `packages/ui`.
- **Catalogus:** [`componenten.html#datumveld`](componenten.html#datumveld).
- **Bron in `packages/ui`:**
  - [`packages/ui/src/componenten/Invoer.tsx`](../packages/ui/src/componenten/Invoer.tsx): `Datumveld`; uitgevoerd via `packages/ui/src/index.ts`.
- **Gebruik in het product:** 165 bestanden importeren het uit `@boekhouder/ui`. Meeste treffers:
  - `apps/web/src/paginas/WagenparkPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/WagenparkPagina.tsx) (10 treffers)
  - `apps/web/src/paginas/LedenContributiePagina.tsx` (boekhouderv3: ../apps/web/src/paginas/LedenContributiePagina.tsx) (9 treffers)
  - `apps/web/src/paginas/VerhuurPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/VerhuurPagina.tsx) (8 treffers)
  - `apps/web/src/paginas/VerkoopkanalenPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/VerkoopkanalenPagina.tsx) (8 treffers)
  - `apps/web/src/paginas/PraktijkControlePagina.tsx` (boekhouderv3: ../apps/web/src/paginas/PraktijkControlePagina.tsx) (7 treffers)
- **Modules met eigen script:** `tools/componenten/immersief/nieuw/datumveld.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Lezing in gewone taal*; geen accent. De datum in gewone taal met weekdag vangt een tikfout zonder beweging (familie invoerhulp). Nog gelijk te trekken: Focus erft Invoerveld; een fout schudt niet (familie fout).

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `datumveld·1` | Spookmasker toont wat nog komt | eigen script (noemt `data-dv`, `data-dv-badge`, `data-dv-demo`, `data-dv-fout`, `data-dv-spook`, `nw-datumveld-nb`) | `immersief/nieuw/datumveld.mjs` | Achter de invoer staat het nog te typen deel zacht grijs (dd-mm-jjjj); met elk cijfer schuift het op en verdwijnt het. De invoer zelf is het gewone veld. Bij focus komt een lichte blauwe gloed. Opnieuw afspelen typt een datum. |
| `datumveld·2` | Dag, maand en jaar vullen zich | eigen script (noemt `data-dv`, `data-dv-badge`, `data-dv-deel`, `data-dv-deel-w`, `data-dv-delen`, `data-dv-demo`, `data-dv-fout`, `nw-datumveld-nb`) | `immersief/nieuw/datumveld.mjs` | Onder het veld vullen drie vakken zich, elk met een dunne voortgangsbalk. Een vak met alle cijfers krijgt een vinkje; bij een fout kleuren alle drie rood. Dit is een visuele aanvulling (aria-hidden); de melding van het veld blijft de bron. |
| `datumveld·3` | Lezing in gewone taal **(standaard)** | eigen script (noemt `data-dv`, `data-dv-badge`, `data-dv-demo`, `data-dv-fout`, `data-dv-lezing`, `data-dv-lezing-d`, `data-dv-lezing-iso`, `nw-datumveld-nb`) | `immersief/nieuw/datumveld.mjs` | Zodra de invoer een geldige datum is, staat eronder de datum uitgeschreven met de weekdag en de ISO-vorm die onGelezen teruggeeft. Een foute of onvolledige datum toont een rustige lege staat. Het is een voorvertoning; het component leest officieel bij verlaten. |
| `datumveld·4` | Het pictogram toont de dag | eigen script (noemt `data-dv`, `data-dv-badge`, `data-dv-demo`, `data-dv-fout`, `data-dv-pict`, `data-dv-pict-dag`, `nw-datumveld-nb`) | `immersief/nieuw/datumveld.mjs` | Het kalenderpictogram schrijft de getypte dag op zijn blad, krijgt een groen vinkje bij een geldige datum en een rood uitroepteken bij een fout. De betekenis staat ook in de tekst eronder; het pictogram is aria-hidden. |
| `datumveld·5` | Fout met een voorstel dat je zelf kiest | eigen script (noemt `[role=alert]`, `data-dv`, `data-dv-badge`, `data-dv-demo`, `data-dv-fout`, `data-dv-gebruik`, `data-dv-uitleg`, `data-dv-voorstel`, `data-dv-voorstel-t`, `nw-datumveld-fout`, `nw-datumveld-fouticoon`, `nw-datumveld-fouttekst`, `nw-datumveld-nb`, `nw-datumveld-uitleg`, `nw-datumveld-uitlegknop`, `nw-datumveld-uitlegnoot`) | `immersief/nieuw/datumveld.mjs` | Bij een onmogelijke datum schudt het veld één keer en staat eronder een voorstel met de laatste dag van die maand. De datum verandert pas als jij op de knop drukt; er wordt nooit stil verbeterd. Opnieuw afspelen typt 31-02-2026. |
| `datumveld·6` | Bereik als spoor | eigen script (noemt `data-dv`, `data-dv-badge`, `data-dv-bereik`, `data-dv-bereik-vak`, `data-dv-bereiktekst`, `data-dv-demo`, `data-dv-fout`, `nw-datumveld-nb`) | `immersief/nieuw/datumveld.mjs` | Een dun spoor toont het toegestane bereik met een tik per maand; de vulling groeit tot de ingevulde datum. Buiten het bereik wordt de vulling zacht oranje en de tekst zegt waar de datum ligt. Opnieuw afspelen typt een datum na het bereik. |
| `datumveld·7` | Telefoon: cijfertoetsen onder het veld | eigen script (noemt `data-dv`, `data-dv-badge`, `data-dv-fout`, `data-dv-kader`, `data-dv-toets`, `nw-datumveld-nb`) | `immersief/nieuw/datumveld.mjs` | Telefoonvorm: de toetsen zijn 48 px hoog en vullen het veld cijfer voor cijfer. Met acht cijfers wordt de datum gelezen en gecontroleerd. Wis maakt leeg, de pijl haalt één cijfer weg. |
| `datumveld·8` | Snelle keuzes typen het veld in | eigen script (noemt `data-dv`, `data-dv-badge`, `data-dv-fout`, `data-dv-snel`, `nw-datumveld-nb`) | `immersief/nieuw/datumveld.mjs` | Onder het veld staan chips van 44 px: Vandaag, Morgen, Eind van de maand en Over 30 dagen (bij een voorbeelddatum van 25-11-2026). Een chip typt de datum cijfer voor cijfer in het veld; de gekozen chip toont een vinkje en aria-pressed. |

**Met diepte (2).** Lagen, schaduw en hoogte; dezelfde inhoud en bediening als hierboven.

| Code | Variant | Bron | Wat het doet |
|---|---|---|---|
| `datumveld·D1` | Kalenderpopover onder het veld | `immersief/diepte/datumveld.mjs` | Voorstel: het echte Datumveld heeft nog geen kalender (open punt). De popover zweeft op niveau 3 onder het veld en schaalt uit de kalenderknop; de gekozen dag ligt een stap hoger (niveau 2, gevuld) en elke dag tilt bij aanwijzen of focus. Vandaag heeft een streepje. Typen blijft de hoofdroute; een onmogelijke datum geeft een foutregel en sluit de popover. Pijltoetsen, PageUp en PageDown lopen door het rooster, Esc sluit. Aanraakdoelen: de dagknoppen halen 44 px breed vanaf een kaartbreedte van ongeveer 385 px; daaronder blijven ze 44 px hoog en 32 tot 41 px breed (WCAG 2.5.8 AA vraagt 24 px). Op 320 px past 7 keer 44 px niet in de kaart: een bewuste uitzondering, ter beoordeling van de operator. |
| `datumveld·D2` | Verzonken veld op een blad dat oprijst | `immersief/diepte/datumveld.mjs` | Het blad ligt op niveau 2; bij focus tilt het naar niveau 3. Het veld is verzonken (binnenschaduw bovenaan). Een geldige datum komt als kaartje omhoog met de uitgeschreven datum; een fout ligt als diepere kuil met tekst en badge. Typ een datum, of een onmogelijke zoals 31-02-2026, en verlaat het veld. |

<a id="datumweergave"></a>

### Datum- en tijdweergave (`datumweergave`)

- **Soort:** kandidaat-component, bestaat nog niet in `packages/ui`.
- **Catalogus:** [`componenten.html#datumweergave`](componenten.html#datumweergave).
- **Bron in `packages/ui`:** bestaat nog niet in `packages/ui`.
- **Inventaris:** [`COMPONENTEN-STANDAARDISATIE.md`](COMPONENTEN-STANDAARDISATIE.md) (geen eigen paragraaf), prioriteit HOOG.
- **Bestaand bouwsel:** geen eenmalig bouwsel (het element is overal los gebouwd).
- **Losse bouwsels (inventaris):** 148 bestanden.
- **Gebruikscontrole:** niveau *telt*; nu 182 bestanden met het patroon `\bformatDatum(?:Tijd)?\(`, basislijn 143.
- **Eerst vervangen:**
  1. [`packages/ui/src/format.ts`](../packages/ui/src/format.ts)
  2. `apps/web/src/app/frame/AutosaveStatus.tsx` (boekhouderv3: ../apps/web/src/app/frame/AutosaveStatus.tsx)
  3. `apps/web/src/gemeenschap/RoomPage.tsx` (boekhouderv3: ../apps/web/src/gemeenschap/RoomPage.tsx)
- **Modules met eigen script:** `tools/componenten/immersief/nieuw/datumweergave.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Details bij aantikken*; geen accent. Een datum beweegt niet uit zichzelf; aantikken toont details als kleine overlay.

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `datumweergave·1` | Relatief of absoluut | CSS + gedeelde haak `data-im-wissel` | `immersief/nieuw/datumweergave.mjs` | De datum blijft de bron; de knop zet de relatieve tekst voorop (in dit voorbeeld is het 19-10-2026). Beide staan altijd op het scherm. |
| `datumweergave·2` | Kalenderblad | alleen CSS | `immersief/nieuw/datumweergave.mjs` | Een visueel blad voor agenda en termijnen; schermlezers krijgen alleen de <time> met dag-maand-jaar. |
| `datumweergave·3` | Details bij aantikken **(standaard)** | eigen script (noemt `data-dw-kaart`) | `immersief/nieuw/datumweergave.mjs` | De datum is een knop (aria-expanded); het paneel toont weekdag, weeknummer en dag van het jaar. Werkt met toets, tik en muis. |
| `datumweergave·4` | Tijdlijn met tussenruimte | alleen CSS | `immersief/nieuw/datumweergave.mjs` | Datums op een lijn met het aantal dagen ertussen, uitgerekend uit de ISO-waarden. Een verwachte gebeurtenis heeft een onderbroken stip en het woord ‘verwacht’. |
| `datumweergave·5` | Termijnbalk | alleen CSS | `immersief/nieuw/datumweergave.mjs` | De balk toont hoeveel van de periode voorbij is, met 19-10-2026 als voorbeeldmoment. De tekst zegt hetzelfde in woorden; te laat is ook een woord, niet alleen een kleur. |
| `datumweergave·6` | Tijdzone wisselen | eigen script (noemt `data-dw-d`, `data-dw-t`, `data-dw-utc`, `data-dw-zone`, `data-dw-zonenaam`) | `immersief/nieuw/datumweergave.mjs` | Het ogenblik blijft hetzelfde, de weergave volgt de gekozen zone; de tweede regel laat zien dat de dag kan verschillen. Standaard altijd Nederlandse tijd. |
| `datumweergave·7` | Rollende cijfers | alleen CSS | `immersief/nieuw/datumweergave.mjs` | Elk cijfer rolt één keer naar zijn plek; de eindstand is de gewone datum. Schermlezers lezen de verborgen tekst, niet de cijferkolommen. |
| `datumweergave·8` | Bereik met duur | alleen CSS | `immersief/nieuw/datumweergave.mjs` | Twee datums met een lijn ertussen en de duur in dagen (begin en eind tellen mee). In een smalle kaart (container query) staan begin en eind onder elkaar met een verticale lijn ertussen; elke datum blijft heel. |

<a id="detailpaneel"></a>

### Detailpaneel (rechterpaneel) (`detailpaneel`)

- **Soort:** kandidaat-component, bestaat nog niet in `packages/ui`.
- **Catalogus:** [`componenten.html#detailpaneel`](componenten.html#detailpaneel).
- **Bron in `packages/ui`:** bestaat nog niet in `packages/ui`.
- **Inventaris:** [`COMPONENTEN-STANDAARDISATIE.md`](COMPONENTEN-STANDAARDISATIE.md) (geen eigen paragraaf), prioriteit MIDDEL.
- **Bestaand bouwsel:** `apps/web/src/app/Frame.tsx` (boekhouderv3: ../apps/web/src/app/Frame.tsx).
- **Losse bouwsels (inventaris):** niet geteld (geen zoekpatroon).
- **Gebruikscontrole:** geen regel (geen zoekpatroon in de inventaris).
- **Eerst vervangen:**
  1. `apps/web/src/app/Frame.tsx` (boekhouderv3: ../apps/web/src/app/Frame.tsx)
  2. `apps/web/src/app/frame/Bovenbalk.tsx` (boekhouderv3: ../apps/web/src/app/frame/Bovenbalk.tsx)
- **Modules met eigen script:** `tools/componenten/immersief/nieuw/detailpaneel.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Schuift van de rand*; accent *Skelet wordt inhoud*. Het paneel komt als overlay uit zijn rand in 240 ms met alleen transform en opacity, en het skelet dat alleen tijdens het laden beweegt is het enige accent dat een echte toestand vertelt.

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `detailpaneel·1` | Schuift van de rand **(standaard)** | eigen script (noemt `data-dp-app`, `data-dp-beweeg`, `data-dp-herspeel`, `data-dp-inhoud`, `data-dp-paneel`, `data-dp-sluit`, `data-dp-toon`, `data-dp-v`, `nw-dp-titel`) | `immersief/nieuw/detailpaneel.mjs` | Het paneel komt in 240 ms uit zijn rand (rechts, of onderaan als het eronder staat) met vervagen en een kleine verschuiving, en gaat er op dezelfde manier in terug. Alleen transform en opacity; het hoofdgebied springt pas als het paneel weg is. Geen doek, geen focusval. Sluiten met Esc, Paneel sluiten en tonen met de knop; Opnieuw afspelen sluit en opent het. |
| `detailpaneel·2` | Inhoud schuift mee | eigen script (noemt `data-dp-app`, `data-dp-beweeg`, `data-dp-herspeel`, `data-dp-inhoud`, `data-dp-paneel`, `data-dp-sluit`, `data-dp-toon`, `data-dp-v`, `nw-dp-titel`) | `immersief/nieuw/detailpaneel.mjs` | Het paneel groeit in 260 ms open en het hoofdgebied schuift mee, in plaats van te springen. Dit animeert de rastersporen van het kader (een layoutbeweging op één klein kader) en is daarom alleen bij openen en sluiten actief; de tekst in het paneel houdt zijn breedte, zodat hij niet herschikt tijdens de beweging. |
| `detailpaneel·3` | Telefoon: lade van onderen | eigen script (noemt `data-dp-app`, `data-dp-beweeg`, `data-dp-herspeel`, `data-dp-inhoud`, `data-dp-paneel`, `data-dp-sluit`, `data-dp-toon`, `data-dp-v`, `nw-dp-titel`) | `immersief/nieuw/detailpaneel.mjs` | Op een telefoon is het paneel een lade met een greeplijntje die over de onderkant van de inhoud komt en 260 ms omhoog schuift. Niet modaal: de inhoud erachter blijft zichtbaar en bereikbaar; geen doek en geen focusval. Dezelfde aside, dezelfde sluitknop en Esc. |
| `detailpaneel·4` | Skelet wordt inhoud **(accent)** | eigen script (noemt `data-dp-app`, `data-dp-inhoud`, `data-dp-laad`, `data-dp-laadherspeel`, `data-dp-melding`, `data-dp-paneel`, `data-dp-sluit`, `data-dp-toon`, `data-dp-v`, `nw-dp-titel`) | `immersief/nieuw/detailpaneel.mjs` | In rust staat de inhoud er. Bij Details opnieuw laden (en bij Opnieuw afspelen) verschijnt een skelet in de maat van de inhoud met een zachte glans die alleen loopt zolang het laadt, daarna vloeit het in 200 ms over in de echte inhoud. Het paneel meldt aria-busy en voor schermlezers Details laden en Details geladen. |
| `detailpaneel·5` | Inhoud vloeit over bij selectie | eigen script (noemt `data-dp-app`, `data-dp-inhoud`, `data-dp-kies`, `data-dp-live`, `data-dp-paneel`, `data-dp-sluit`, `data-dp-sub`, `data-dp-toon`, `data-dp-v`, `nw-dp-titel`) | `immersief/nieuw/detailpaneel.mjs` | Kies een andere factuur: de inhoud van het paneel vloeit in 270 ms over (tekst, bedrag en de kleur van het statuslabel) op dezelfde plek, in plaats van te verdwijnen en terug te komen. Het paneel blijft open en houdt zijn plek; een verborgen melding leest de wissel voor. |
| `detailpaneel·6` | Breedte aanpassen | eigen script (noemt `data-dp-app`, `data-dp-greep`, `data-dp-inhoud`, `data-dp-paneel`, `data-dp-sluit`, `data-dp-toon`, `data-dp-v`, `nw-dp-titel`) | `immersief/nieuw/detailpaneel.mjs` | Naast de inhoud (vanaf 600 px kaderbreedte; eronder valt er niets te slepen) heeft het paneel een greep van 44 px breed die bij aanwijzen en slepen blauw wordt. Sleep met muis of vinger, of gebruik ← en →, Home, End en Enter (terug naar 264 px) op de gefocuste greep: role="separator" met aria-valuenow. Breedte tussen 200 en 360 px. |
| `detailpaneel·7` | Kop komt los bij scrollen | eigen script (noemt `data-dp-app`, `data-dp-inhoud`, `data-dp-paneel`, `data-dp-sluit`, `data-dp-toon`, `data-dp-v`, `nw-dp-titel`) | `immersief/nieuw/detailpaneel.mjs` | De kop met de sluitknop blijft bovenaan staan terwijl de lange inhoud scrolt; pas zodra er gescrold is, komt hij met een zachte schaduwrand los van de inhoud (alleen opacity, 160 ms). Zo blijft Paneel sluiten altijd binnen bereik. Scroll in het paneel om het te zien. |
| `detailpaneel·8` | Lichtstreep bij openen | eigen script (noemt `data-dp-app`, `data-dp-herspeel`, `data-dp-inhoud`, `data-dp-licht`, `data-dp-paneel`, `data-dp-sluit`, `data-dp-toon`, `data-dp-v`, `nw-dp-titel`) | `immersief/nieuw/detailpaneel.mjs` | Decoratief accent: bij het openen met de knop (of met Opnieuw afspelen) strijkt één dunne lichtstreep met een zachte gloed in 1 seconde langs de bovenrand van het paneel en is dan weg. Eén keer per opening en niet bij het opnieuw in beeld komen, alleen transform en opacity, nooit eindeloos. Met Opnieuw afspelen sluit en opent het paneel om het te tonen. |

<a id="documentviewer"></a>

### Documentviewer (pdf en beeld) (`documentviewer`)

- **Soort:** bestaand component in `packages/ui`.
- **Catalogus:** [`componenten.html#documentviewer`](componenten.html#documentviewer).
- **Bron in `packages/ui`:**
  - [`packages/ui/src/componenten/Documentviewer.tsx`](../packages/ui/src/componenten/Documentviewer.tsx): `Documentviewer`, `DOCUMENT_ZOOMSTAPPEN`; uitgevoerd via `packages/ui/src/index.ts`.
- **Gebruik in het product:** 1 bestand importeert het uit `@boekhouder/ui`. Meeste treffers:
  - `apps/web/src/paginas/InkoopScanPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/InkoopScanPagina.tsx) (1 treffer)
- **Modules met eigen script:** `tools/componenten/immersief/nieuw/documentviewer.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Herkomst van de velden*; geen accent. Tonen waar de scan een veld vond maakt het bedrag herleidbaar tot de bron (U6, letterlijkheidsregel). Nog gelijk te trekken: Zoomen vloeiend zoals 'Vloeiend zoomen'.

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `documentviewer·1` | Vloeiend zoomen | eigen script (noemt `[href]`, `[tabindex="0"]`, `data-dv`, `data-m`, `data-pagina`, `nw-documentviewer`) | `immersief/nieuw/documentviewer.mjs` | Bij elke zoomstap glijdt het blad van de oude naar de nieuwe maat (een korte scale-overgang op het blad, daarna de echte breedte); onder het percentage loopt een dun streepje mee tot 300%. Gebruik het waar veel wordt ingezoomd, zoals bij scans. |
| `documentviewer·2` | Leesliniaal | eigen script (noemt `[href]`, `[tabindex="0"]`, `data-dv`, `data-m`, `data-pagina`, `nw-documentviewer`); haken `data-im-spot` | `immersief/nieuw/documentviewer.mjs` | Een zachte band volgt de aanwijzer over het blad en dimt de rest heel licht, zodat je een regel van de factuur naast het formulier vasthoudt. Met de twee knoppen gaat het ook zonder muis: zij verplaatsen de band op de pagina die in beeld is, in kleine stappen. In rust staat de band op de regels van de tabel. |
| `documentviewer·3` | Herkomst van de velden **(standaard)** | eigen script (noemt `[href]`, `[tabindex="0"]`, `data-dv`, `data-dv-mark`, `data-m`, `data-pagina`, `nw-documentviewer`) | `immersief/nieuw/documentviewer.mjs` | Kies een veld en de viewer omcirkelt waar de scan het vond en schuift erheen. Het bedrag staat letterlijk in de tekst (OCR-regel); de viewer toont alleen en rekent niets. |
| `documentviewer·4` | Miniaturen | eigen script (noemt `[href]`, `[tabindex="0"]`, `data-dv`, `data-dv-duim`, `data-m`, `data-pagina`, `nw-documentviewer`) | `immersief/nieuw/documentviewer.mjs` | Paginaminiaturen naast het vlak, op een smalle kaart als rij erboven. De gekozen pagina heeft aria-current en komt een stukje omhoog; schuiven in het vlak werkt de miniatuur bij. |
| `documentviewer·5` | Rechtzetten | eigen script (noemt `[href]`, `[tabindex="0"]`, `data-dv`, `data-pagina`, `nw-documentviewer`) | `immersief/nieuw/documentviewer.mjs` | Een gekantelde scan opent met een hint en een draaiknop die twee keer zacht oplicht. Het blad draait vloeiend in een vierkant vlak, dus niets springt; de melding zegt dat alleen de weergave draait. |
| `documentviewer·6` | Telefoon met volledig scherm | eigen script (noemt `[href]`, `[tabindex="0"]`, `data-dv`, `data-m`, `data-pagina`, `nw-documentviewer`) | `immersief/nieuw/documentviewer.mjs` | Op de telefoon staat het document klein boven de gegevens. Volledig scherm schuift een laag omhoog met de werkbalk onderin, binnen bereik van de duim; sluiten zet de focus terug op de knop, ook met Escape. |
| `documentviewer·7` | Werkbalk in de duimzone | eigen script (noemt `[href]`, `[tabindex="0"]`, `data-dv`, `data-m`, `data-pagina`, `nw-documentviewer`) | `immersief/nieuw/documentviewer.mjs` | De werkbalk zweeft als glazen pil onderin het vlak, compact: zoom, draaien, downloaden en het paginanummer (bladeren gaat met schuiven); tijdens het schuiven zakt hij even weg en komt daarna terug. Vervaging alleen op dat kleine vlak; met de focus erop blijft hij staan. |
| `documentviewer·8` | Spreidweergave | eigen script (noemt `[href]`, `[tabindex="0"]`, `data-dv`, `data-dv-spreid`, `data-m`, `data-pagina`, `nw-documentviewer`) | `immersief/nieuw/documentviewer.mjs` | Twee pagina's naast elkaar of onder elkaar. Bij wisselen glijden de bladen naar hun nieuwe plek (alleen transform); handig om voorwaarden naast de factuur te lezen op een breed scherm. |

**Met diepte (2).** Lagen, schaduw en hoogte; dezelfde inhoud en bediening als hierboven.

| Code | Variant | Bron | Wat het doet |
|---|---|---|---|
| `documentviewer·D1` | Vellen op een ondergrond | `immersief/diepte/documentviewer.mjs` | De pagina's liggen als vellen papier met een zachte schaduw op een verzonken ondergrond; de pagina waar de teller op staat ligt iets hoger. De werkbalk is een losse kaart die boven het vlak zweeft en komt een niveau hoger zodra de pagina eronder doorschuift; Vorige en Volgende pagina leggen de kop van de pagina net onder de werkbalk, en de paginateller zegt waar je bent. Het vlak is zo veel hoger als de werkbalk, zodat er evenveel pagina in beeld is als in het origineel. In een donker kleurschema is het vel lichter dan de ondergrond. Gebruik dit waar lang in een document wordt gelezen en de bediening steeds binnen bereik moet blijven. |
| `documentviewer·D2` | Stapel vellen | `immersief/diepte/documentviewer.mjs` | Een document met meer pagina's ligt als een stapel: het volgende vel steekt rechtsonder iets uit. Volgende pagina pakt het bovenste vel op (hogere schaduw), schuift het opzij en legt het onderop; het andere vel komt boven en de teller zegt welke pagina het is. Alleen het bovenste vel is voor een schermlezer zichtbaar. Gebruik dit voor korte documenten van twee of drie pagina's, zoals een factuur met voorwaarden. |

<a id="expertkaart"></a>

### Expertkaart (aanbod van een expert) (`expertkaart`)

- **Soort:** kandidaat-component, bestaat nog niet in `packages/ui`.
- **Catalogus:** [`componenten.html#expertkaart`](componenten.html#expertkaart).
- **Bron in `packages/ui`:** bestaat nog niet in `packages/ui`.
- **Inventaris:** [`COMPONENTEN-STANDAARDISATIE.md`](COMPONENTEN-STANDAARDISATIE.md) (geen eigen paragraaf), prioriteit MIDDEL.
- **Bestaand bouwsel:** geen eenmalig bouwsel (het element is overal los gebouwd).
- **Losse bouwsels (inventaris):** 2 bestanden.
- **Gebruikscontrole:** niveau *telt*; nu 2 bestanden met het patroon `<ExpertProfielKop\b\|<Aanbodkaart\b`, basislijn 2.
- **Eerst vervangen:**
  1. `apps/web/src/gemeenschap/experthulp/GidsPage.tsx` (boekhouderv3: ../apps/web/src/gemeenschap/experthulp/GidsPage.tsx)
  2. `apps/web/src/gemeenschap/organisatie/AanbodStap.tsx` (boekhouderv3: ../apps/web/src/gemeenschap/organisatie/AanbodStap.tsx)
- **Modules met eigen script:** `tools/componenten/immersief/nieuw/expertkaart.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Optillen als geheel klikbaar*; geen accent. Optillen als geheel klikbaar volgt de familieregel optillen (alleen een klikbaar vlak tilt één stap op, in 180 ms, zonder volgen van de aanwijzer) en is functioneel en subtiel.

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `expertkaart·1` | Optillen als geheel klikbaar **(standaard)** | eigen script (noemt `nw-expertkaart-kaart`) | `immersief/nieuw/expertkaart.mjs` | De kopregel is de enige link en is over de hele kaart uitgerekt; daarom tilt de kaart één stap op: 3 px omhoog met een tweelaagse schaduw die alleen in opacity verschijnt (180 ms). Het werkt ook met het toetsenbord (:focus-within met zichtbare focusrand) en met een tik (1 px). In rust ligt de kaart stil. Niets volgt de aanwijzer. Voorstel, nu niet in het product: de compacte kop heeft daar geen link. Familie optillen: de kandidaat-standaard. |
| `expertkaart·2` | Duur kiezen toont de prijs | eigen script (noemt `data-ek-duur`, `data-ek-m`, `data-ek-uit`, `nw-expertkaart-kaart`) | `immersief/nieuw/expertkaart.mjs` | Kies 15, 30 of 60 minuten en het voorbeeldbedrag eronder licht 800 ms zacht op en wordt in een role="status" voorgelezen. Het bedrag rolt niet en wordt niet berekend: het staat vast per keuze, zoals de server het meegeeft. De keuzerondjes zijn gewone radioknoppen in een fieldset met legend en hebben een raakvlak van 44 px. Voorstel, nu niet in het product: duur kiezen bestaat daar niet. Familie getal (bedrag licht op). |
| `expertkaart·3` | Doorstrepen tekenen zich | eigen script (noemt `nw-expertkaart-kaart`) | `immersief/nieuw/expertkaart.mjs` | Bij het eerste tonen van de korting worden de drie oorspronkelijke prijzen na elkaar doorgestreept: elke streep tekent zich in 300 ms van links naar rechts, met 120 ms tussen de prijzen (samen minder dan 600 ms). Het speelt één keer en niet bij bladeren; de eindtoestand is gelijk aan de toestand Met korting. Zonder bewegingsruimte staan de strepen er meteen. Gebruik Opnieuw afspelen om het te zien. Familie inhoud verschijnt. |
| `expertkaart·4` | Meer diensten klappen uit | eigen script (noemt `data-ek-meer`, `data-ek-tekst`, `nw-expertkaart-kaart`) | `immersief/nieuw/expertkaart.mjs` | De compacte kaart toont drie diensten, zoals de lijst nu doet; een knop + 4 diensten klapt de rest in 250 ms uit (hoogte en doorzichtigheid samen, de pijl draait) zonder de lijst te verlaten. Dicht is de rest ook voor het toetsenbord verborgen (visibility). De knop heeft aria-expanded en aria-controls. Voorstel, nu niet in het product. Familie uitklappen. |
| `expertkaart·5` | Beschikbaarheid wisselt op dezelfde plek | eigen script (noemt `data-ek-slot`, `data-ek-wissel`, `nw-expertkaart-kaart`) | `immersief/nieuw/expertkaart.mjs` | Wordt een expert bezet of weer beschikbaar, dan vloeit het label met de knop of de tekst op zijn plek over (200 ms, alleen opacity en transform) en leest een schermlezer de nieuwe stand voor; de kaart verspringt niet omdat de standen op elkaar liggen. De knop Ververs is alleen een demo van een nieuwe stand. Voorstel, nu niet in het product. Familie toestand. |
| `expertkaart·6` | Prijsopgave schuift uit de kaart | eigen script (noemt `data-ek-blad`, `data-ek-lade`, `data-ek-open`, `data-ek-sluit`, `data-open`, `nw-expertkaart-kaart`) | `immersief/nieuw/expertkaart.mjs` | Op een telefoon past de volledige prijsopgave niet naast de kop. De knop Prijzen bekijken schuift hem als blad over de onderkant van de kaart, even hoog als zijn inhoud (250 ms, vervagen en 16 px omhoog); de kaart erachter is dan gedimd en niet bedienbaar, de focus gaat naar Sluiten en Esc sluit en zet de focus terug. Het blad scrolt zelf als het te hoog is. Voorstel, nu niet in het product. Familie overlay. |
| `expertkaart·7` | Compact en volledig wisselen | eigen script (noemt `data-ek-seg`, `data-ek-vorm`, `data-ek-wortel`, `nw-expertkaart-kaart`) | `immersief/nieuw/expertkaart.mjs` | Eén kaart in twee maten, met een schakelaar waarvan de markering naar de gekozen stand glijdt (250 ms, alleen transform): Volledig laat de afbeelding groeien van 48 naar 64 px en klapt de eigen tekst en de overige diensten open. Zo ziet een ontwerper de compacte en de volledige vorm naast elkaar; in het product is dat nu twee plekken. Familie actieve plek. |
| `expertkaart·8` | Eenmalige lichtrand rond de korting | eigen script (noemt `nw-expertkaart-kaart`) | `immersief/nieuw/expertkaart.mjs` | Bij het eerste tonen loopt één lichtstreep in 600 ms eenmaal langs het kader om de korting en dooft dan; daarna staat alles stil. Het kader blijft met een zachte groene rand zichtbaar. Puur decoratief; gebruik het hoogstens op één kaart per scherm en alleen waar het niveau Rijk geldt (docs/IMMERSIEF-BEELDTAAL.md). Het suggereert geen aanbevolen expert: de volgorde blijft die van de server. Familie sfeer. |

<a id="expertprofiel"></a>

### Expertprofiel (detail van een vermelding) (`expertprofiel`)

- **Soort:** kandidaat-component, bestaat nog niet in `packages/ui`.
- **Catalogus:** [`componenten.html#expertprofiel`](componenten.html#expertprofiel).
- **Bron in `packages/ui`:** bestaat nog niet in `packages/ui`.
- **Inventaris:** [`COMPONENTEN-STANDAARDISATIE.md`](COMPONENTEN-STANDAARDISATIE.md) (geen eigen paragraaf), prioriteit LAAG.
- **Bestaand bouwsel:** `apps/web/src/gemeenschap/experthulp/GidsPage.tsx` (boekhouderv3: ../apps/web/src/gemeenschap/experthulp/GidsPage.tsx).
- **Losse bouwsels (inventaris):** niet geteld (geen zoekpatroon).
- **Gebruikscontrole:** geen regel (geen zoekpatroon in de inventaris).
- **Eerst vervangen:**
  1. `apps/web/src/gemeenschap/experthulp/GidsPage.tsx` (boekhouderv3: ../apps/web/src/gemeenschap/experthulp/GidsPage.tsx)
  2. `apps/web/src/gemeenschap/experthulp/Hulpvragerprofiel.tsx` (boekhouderv3: ../apps/web/src/gemeenschap/experthulp/Hulpvragerprofiel.tsx)
- **Modules met eigen script:** `tools/componenten/immersief/nieuw/expertprofiel.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Skelet in de vorm van het profiel*; geen accent. Het skelet volgt precies de familieregel van bezig: het staat op de plek van het profiel, heeft tekst voor schermlezers en beweegt alleen zolang er geladen wordt; een detailpagina is een rustige plek zonder decoratief accent.

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `expertprofiel·1` | Skelet in de vorm van het profiel **(standaard)** | eigen script (noemt `data-ep-laad`, `data-ep-status`, `data-immersief`) | `immersief/nieuw/expertprofiel.mjs` | Tijdens het laden staat een skelet met de maat van kop, labels, tekst en expertkaarten op de plek van het profiel; de puls loopt alleen zolang er geladen wordt en de inhoud vloeit in 200 ms over. Zo verspringt de pagina niet. Klik Opnieuw laden om het te zien. |
| `expertprofiel·2` | Beoordelingen die uitklappen | eigen script (noemt `data-ep-uk`, `data-immersief`) | `immersief/nieuw/expertprofiel.mjs` | De nieuwste beoordelingen per expert zitten achter een knop met aria-expanded; hoogte en doorzichtigheid veranderen samen in 250 ms en de pijl draait mee. Op een telefoon blijft de lijst van experts zo kort. Een voorstel: het product toont de beoordelingen nu altijd open. |
| `expertprofiel·3` | Vestiging kiezen, experts volgen | eigen script (noemt `[aria-selected='true']`, `[role=tab]`, `[role=tablist]`, `[tabindex='-1']`, `[tabindex]`, `data-immersief`) | `immersief/nieuw/expertprofiel.mjs` | Met meerdere vestigingen kiest men bovenaan een vestiging; de markering glijdt in 200 ms naar het gekozen tabblad en daaronder staan alleen die vestiging en haar experts. Pijltjestoetsen, Home en End werken. Een voorstel: het product toont alle groepen onder elkaar; de zin over Amersfoort is voorbeeldtekst. |
| `expertprofiel·4` | Telefoon: kop die bij scrollen loskomt | eigen script (noemt `[href]`, `[tabindex]`, `data-ep-link`, `data-immersief`) | `immersief/nieuw/expertprofiel.mjs` | Op een telefoon staat alles onder elkaar. Scroll in het scherm: zodra de naam uit beeld gaat, krijgt de vaste balk in 200 ms een lijn en een zachte schaduw en schuift de naam erin. Bericht sturen staat onderaan binnen duimbereik; die knop bestaat in het product alleen als de organisatie een contactpersoon heeft. Een voorstel: het product heeft geen vaste kop of onderbalk; de knop staat daar in de gewone volgorde onder de gegevens. |
| `expertprofiel·5` | Telefoon: expert als blad | eigen script (noemt `[href]`, `data-ep-blad`, `data-ep-link`, `data-ep-sluit`, `data-immersief`) | `immersief/nieuw/expertprofiel.mjs` | Op een telefoon staan de experts als korte, gestapelde kaarten; een tik opent de volledige aanbodkaart met de beoordelingen als blad van onderen (280 ms, met sluier). Zolang het blad open is, blijft de focus erin (Tab en Shift+Tab gaan rond, de lijst erachter is inert); Escape, de sluitknop of een tik op de sluier sluit het blad en de focus gaat terug naar de kaart. Een voorstel; het product toont de volledige kaart direct. |
| `expertprofiel·6` | Vestigingen als route | eigen script (noemt `data-immersief`) | `immersief/nieuw/expertprofiel.mjs` | De vestigingen hangen aan één lijn vanaf de hoofdvestiging (gevulde punt). Bij het eerste tonen tekent de lijn zich eenmaal in 500 ms en vallen de vestigingen kort na elkaar in; daarna staat alles stil, ook als men weg- en terugscrolt; alleen Opnieuw afspelen start het opnieuw. De volgorde en de controlelabels blijven die van de lijst. |
| `expertprofiel·7` | Lichtstreep over de controlelabels | eigen script (noemt `data-immersief`) | `immersief/nieuw/expertprofiel.mjs` | Decoratief accent: bij het eerste tonen gaat één keer een zachte lichtstreep (600 ms) over het blok met de controlelabels, als teken dat er iets is nagekeken. De streep speelt eenmaal per paginabezoek en niet opnieuw bij weg- en terugscrollen en zegt niets dat de labels zelf niet zeggen. Alleen voor een plek met het niveau Rijk. |
| `expertprofiel·8` | Via een tip: rustige foutmelding | eigen script (noemt `data-ep-fout`, `data-ep-tip`, `data-immersief`) | `immersief/nieuw/expertprofiel.mjs` | De melding Je komt hier via een partnertip. (VanTip, alleen in de desktop) met de knop naar de website van de tip. Bezig staat als ring in de knop; mislukt het openen, dan valt De website kon niet worden geopend. in 200 ms zacht in onder de knop. In dit voorbeeld mislukt het openen altijd. De uitlegtekst is ingekort. |

<a id="focusring"></a>

### Focusring (`focusring`)

- **Soort:** kandidaat-component, bestaat nog niet in `packages/ui`.
- **Catalogus:** [`componenten.html#focusring`](componenten.html#focusring).
- **Bron in `packages/ui`:** bestaat nog niet in `packages/ui`.
- **Inventaris:** [`COMPONENTEN-STANDAARDISATIE.md`](COMPONENTEN-STANDAARDISATIE.md) (geen eigen paragraaf), prioriteit MIDDEL.
- **Bestaand bouwsel:** geen eenmalig bouwsel (het element is overal los gebouwd).
- **Losse bouwsels (inventaris):** 82 bestanden.
- **Gebruikscontrole:** niveau *telt*; nu 44 bestanden met het patroon `focus-visible:(outline\|ring)`, basislijn 33.
- **Eerst vervangen:**
  1. `apps/web/src/app/Frame.tsx` (boekhouderv3: ../apps/web/src/app/Frame.tsx)
  2. `apps/web/src/app/IkWil.tsx` (boekhouderv3: ../apps/web/src/app/IkWil.tsx)
  3. `apps/web/src/app/IkWilAanpassen.tsx` (boekhouderv3: ../apps/web/src/app/IkWilAanpassen.tsx)
- **Modules met eigen script:** `tools/componenten/immersief/nieuw/focusring.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Ring met onderlijn in velden*; geen accent. De enkele ring met de groeiende onderlijn volgt de familieregel Focus invoer, is functioneel en beweegt hoogstens subtiel (200 ms, geen aanwijzer, geen glans).

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `focusring·1` | Ring met onderlijn in velden **(standaard)** | eigen script (noemt `data-nw-fr-demo`, `data-nw-fr-item`, `data-nw-fr-start`, `data-nw-fr-status`, `data-nw-fr-volgende`, `nw-fr-toon`) | `immersief/nieuw/focusring.mjs` | Volgt de familieregel Focus invoer: dezelfde ring overal, in een invoerveld met een onderlijn die in 200 ms uitgroeit. Eén ring van 2 px, 2 px afstand; alleen bij toetsenbord. |
| `focusring·2` | Ring binnen de omhulling | eigen script (noemt `data-nw-fr-item`, `data-nw-fr-start`, `data-nw-fr-status`, `data-nw-fr-volgende`, `nw-fr-toon`) | `immersief/nieuw/focusring.mjs` | Dezelfde ene ring, maar met afstand binnen: in een lijst die knipt (overflow: hidden) ligt hij 2 px binnen het element, zodat niets wordt afgesneden. Geen beweging; geen tweede stijl. |
| `focusring·3` | Ring groeit uit | eigen script (noemt `data-nw-fr-item`, `data-nw-fr-start`, `data-nw-fr-status`, `data-nw-fr-volgende`, `nw-fr-toon`) | `immersief/nieuw/focusring.mjs` | De rand schaalt in 180 ms van 93 naar 100 procent en wordt zichtbaar; daarna staat hij stil. Alleen transform en opacity. Zonder beweging blijft een transparante outline voor hoog contrast. |
| `focusring·4` | Ring met toetsaanduiding | eigen script (noemt `data-nw-fr-demo`, `data-nw-fr-item`, `data-nw-fr-start`, `data-nw-fr-status`, `data-nw-fr-volgende`, `nw-fr-toon`) | `immersief/nieuw/focusring.mjs` | Naast de ring noemt een klein etiket de toetsen die het element echt bedienen: een link reageert op Enter, een knop op Enter en Spatie, een selectievakje op Spatie. Het etiket staat in de beschrijving van het element, dus ook een schermlezer hoort het. |
| `focusring·5` | Eén ring glijdt mee | eigen script (noemt `data-nw-fr-glijder`, `data-nw-fr-item`, `data-nw-fr-start`, `data-nw-fr-status`, `data-nw-fr-volgende`, `nw-fr-toon`) | `immersief/nieuw/focusring.mjs` | Volgt de familieregel Actieve plek: één ring glijdt in 220 ms naar het nieuwe item. Zonder script blijft de gewone ring op het item staan. |
| `focusring·6` | Glasvlak met zachte gloed | eigen script (noemt `data-nw-fr-item`, `data-nw-fr-start`, `data-nw-fr-status`, `data-nw-fr-volgende`, `nw-fr-toon`) | `immersief/nieuw/focusring.mjs` | Alleen op een glasvlak: de dubbele ring krijgt een zachte lichtblauwe gloed van 6 px. Het is een sfeerlaag; de ring zelf blijft de bron van leesbaarheid. |
| `focusring·7` | Ring wisselt van kleur bij een fout | eigen script (noemt `data-nw-fr-item`, `data-nw-fr-meldtekst`, `data-nw-fr-start`, `data-nw-fr-veld`, `nw-fr-toon`) | `immersief/nieuw/focusring.mjs` | Volgt de familieregel Fout en herstel: de fout verschijnt na het verlaten van het veld; de ring en de rand vloeien in 200 ms van blauw naar rood en bij herstel terug. Typ een langer IBAN en ga uit het veld. |
| `focusring·8` | Kaartlink tilt één stap op | eigen script (noemt `data-nw-fr-demo`, `data-nw-fr-item`, `data-nw-fr-start`, `data-nw-fr-status`, `data-nw-fr-volgende`, `nw-fr-toon`) | `immersief/nieuw/focusring.mjs` | Volgt de familieregel Optillen en diepte: alleen de klikbare kaart met focus tilt 2 px op, met de ring eromheen en de pijl 3 px op weg. Getoond op telefoonbreedte. |

<a id="gebruikersmenu"></a>

### Gebruikersmenu (`gebruikersmenu`)

- **Soort:** kandidaat-component, bestaat nog niet in `packages/ui`.
- **Catalogus:** [`componenten.html#gebruikersmenu`](componenten.html#gebruikersmenu).
- **Bron in `packages/ui`:** bestaat nog niet in `packages/ui`.
- **Inventaris:** [`COMPONENTEN-STANDAARDISATIE.md`](COMPONENTEN-STANDAARDISATIE.md) (geen eigen paragraaf), prioriteit MIDDEL.
- **Bestaand bouwsel:** geen eenmalig bouwsel (het element is overal los gebouwd).
- **Losse bouwsels (inventaris):** niet geteld (geen zoekpatroon).
- **Gebruikscontrole:** geen regel (geen zoekpatroon in de inventaris).
- **Eerst vervangen:**
  1. `apps/web/src/paginas/CloudaccountKaart.tsx` (boekhouderv3: ../apps/web/src/paginas/CloudaccountKaart.tsx)
- **Modules met eigen script:** `tools/componenten/immersief/nieuw/gebruikersmenu.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Ontvouwen vanuit de initiaal*; geen accent. Het menu komt uit zijn oorsprong in 200 ms met een kleine schaal en verschuiving, precies de familieregel voor overlays, zonder glans of aanwijzer-effect; geen van de andere varianten is zo bijzonder dat het een accent verdient.

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `gebruikersmenu·1` | Ontvouwen vanuit de initiaal **(standaard)** | eigen script (noemt `[href^='#/']`, `[role=menu]`, `[role=menuitem]`, `data-actie`, `data-sluit`, `data-vast`) | `immersief/nieuw/gebruikersmenu.mjs` | Het paneel groeit uit de hoek van de initiaal (kleine schaal en doorzichtigheid, 200 ms) en de rijen komen 30 ms na elkaar op; op de telefoon komt het blad 24 px omhoog. Sluit en open het menu met de initiaal om het opnieuw te zien. Dit volgt de regel van alle menu's. |
| `gebruikersmenu·2` | Telefoon: blad dat u wegveegt | eigen script (noemt `[href^='#/']`, `[role=menu]`, `[role=menuitem]`, `data-actie`, `data-afmeld`, `data-sluit`, `data-vast`) | `immersief/nieuw/gebruikersmenu.mjs` | Het blad schuift van onderen omhoog (280 ms, alleen transform) en volgt de handgreep als u hem omlaag sleept: voorbij 80 px sluit het blad, anders veert het terug. Esc en een tik naast het blad sluiten ook; de rijen zijn 52 px hoog. Beweging alleen tijdens het slepen, op het blad zelf. |
| `gebruikersmenu·3` | Glijdende markering | eigen script (noemt `[href^='#/']`, `[role=menu]`, `[role=menuitem]`, `data-actie`, `data-sluit`, `data-vast`) | `immersief/nieuw/gebruikersmenu.mjs` | Eén zachte markering glijdt naar de rij met de focus of onder de aanwijzer (alleen transform), zodat de plek bij pijltjestoetsen leesbaar blijft. Zonder beweging blijft de rand links als aanwijzing. |
| `gebruikersmenu·4` | Uitloggen met onbewaarde wijzigingen | eigen script (noemt `[href^='#/']`, `[role=menu]`, `[role=menuitem]`, `data-actie`, `data-afmeld`, `data-gm-zeker`, `data-open-start`, `data-sluit`, `data-vast`) | `immersief/nieuw/gebruikersmenu.mjs` | Alleen als er onbewaarde wijzigingen zijn (een voorstel; nu vraagt het product dit niet), vraagt Uitloggen een tweede stap op dezelfde plek: wat er verloren gaat en de veilige keuze Terug en bewaren vooraan. Zonder onbewaard werk meldt de knop meteen af. Esc of Terug sluit de vraag. |
| `gebruikersmenu·5` | Desktop en cloud vloeien over | eigen script (noemt `[href^='#/']`, `[role=menu]`, `[role=menuitem]`, `data-actie`, `data-sluit`, `data-vast`, `data-wissel-item`, `data-wissel-soort`) | `immersief/nieuw/gebruikersmenu.mjs` | De knop Bekijk als cloudversie wisselt het voorbeeld. Badge op de initiaal, plaatsregel en rij (Vergrendelen, een voorstel, of Uitloggen) vloeien in 200 ms over op dezelfde plek in plaats van te verdwijnen en terug te komen. |
| `gebruikersmenu·6` | Vergrendeltijd als vulling | eigen script (noemt `[href^='#/']`, `[role=menu]`, `[role=menuitem]`, `data-actie`, `data-sluit`, `data-vast`) | `immersief/nieuw/gebruikersmenu.mjs` | De rij Vergrendelen toont de ingestelde tijd als vulling: een dunne balk groeit eenmaal tot 15 van de 60 minuten van de ruimste keuze en staat dan stil, met dezelfde informatie in tekst en een verwijzing naar Beveiliging. De rest van de tijd telt niet mee: openen van het menu is invoer en zet de inactiviteitstimer terug. Een voorstel; het is geen bestaand gedrag. |
| `gebruikersmenu·7` | Glansrand rond het paneel | eigen script (noemt `[href^='#/']`, `[role=menu]`, `[role=menuitem]`, `data-actie`, `data-sluit`, `data-vast`) | `immersief/nieuw/gebruikersmenu.mjs` | Decoratief: bij het openen loopt eenmaal een lichte glans langs de rand van het paneel (1,6 s) en dooft dan. Geen eindeloze beweging; gebruik het hooguit voor een bijzonder moment, niet voor elk menu. |
| `gebruikersmenu·8` | Aandachtspunt bij beveiliging | eigen script (noemt `[href^='#/']`, `[role=menu]`, `[role=menuitem]`, `data-actie`, `data-sluit`, `data-vast`) | `immersief/nieuw/gebruikersmenu.mjs` | Een stip op de initiaal en een label bij Beveiliging wijzen op een aandachtspunt, hier op de computer: de grendel met tweede factor (optioneel op de computer) staat uit. Een voorstel; nu toont de bovenbalk dit niet. De stip pulseert twee keer en staat dan stil; de toegankelijke naam noemt het aandachtspunt ook. In de cloud is de tweede factor verplicht, daar bestaat dit punt niet. |

<a id="gegevenslijst"></a>

### Gegevenslijst (`gegevenslijst`)

- **Soort:** bestaand component in `packages/ui`.
- **Catalogus:** [`componenten.html#gegevenslijst`](componenten.html#gegevenslijst).
- **Bron in `packages/ui`:**
  - [`packages/ui/src/componenten/Gegevenslijst.tsx`](../packages/ui/src/componenten/Gegevenslijst.tsx): `Gegevenslijst`; uitgevoerd via `packages/ui/src/index.ts`.
- **Gebruik in het product:** 82 bestanden importeren het uit `@boekhouder/ui`. Meeste treffers:
  - `apps/web/src/paginas/BankMutatieDetails.tsx` (boekhouderv3: ../apps/web/src/paginas/BankMutatieDetails.tsx) (4 treffers)
  - `apps/web/src/paginas/InkoopgoedkeuringPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/InkoopgoedkeuringPagina.tsx) (4 treffers)
  - `apps/web/src/paginas/LeasesPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/LeasesPagina.tsx) (4 treffers)
  - `apps/web/src/paginas/AiCentrum.tsx` (boekhouderv3: ../apps/web/src/paginas/AiCentrum.tsx) (3 treffers)
  - `apps/web/src/paginas/DirecteCloudKaart.tsx` (boekhouderv3: ../apps/web/src/paginas/DirecteCloudKaart.tsx) (3 treffers)
- **Modules met eigen script:** `tools/componenten/immersief/nieuw/gegevenslijst.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Meer tonen*; geen accent. Eerst de hoofdgegevens, de rest achter een knop: progressief en zonder decor (familie uitklappen).

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `gegevenslijst·1` | Spot op de rij | CSS + gedeelde haak `data-im-spot`, `data-im-wissel` | `immersief/nieuw/gegevenslijst.mjs` | Een zachte lichtvlek volgt de aanwijzer over de rij en een blauwe markering schuift in bij focus of een tik; de rij blijft dezelfde dt en dd. |
| `gegevenslijst·2` | Kopieerbare waarden | eigen script (noemt `data-gl-kopieer`, `im-x-gegevenslijst-kw`, `im-x-gegevenslijst-melding`) | `immersief/nieuw/gegevenslijst.mjs` | De waarde is een knop: een klik kopieert, het icoon draait om in een vinkje en een melding bevestigt het. Lukt kopiëren niet, dan staat er een foutmelding en wordt de tekst geselecteerd. |
| `gegevenslijst·3` | Optellende bedragen | CSS + gedeelde haak `data-im-tel` | `immersief/nieuw/gegevenslijst.mjs` | De bedragen tellen rustig op en een balkje toont het aandeel; het aandeel staat ook als tekst. Rekenen doet de rekenkern, dit is alleen weergave. |
| `gegevenslijst·4` | Meer tonen **(standaard)** | eigen script (noemt `data-gl-meer`) | `immersief/nieuw/gegevenslijst.mjs` | De hoofdgegevens staan altijd in beeld; een knop klapt de rest uit in een tweede <dl>, met aria-expanded en aria-controls. |
| `gegevenslijst·5` | Tijdlijn | alleen CSS | `immersief/nieuw/gegevenslijst.mjs` | De gegevens als gebeurtenissen aan een lijn; het laatste punt heeft een rustige ring die toont dat dit de actuele stand is. |
| `gegevenslijst·6` | Statusrijen | alleen CSS | `immersief/nieuw/gegevenslijst.mjs` | Elke status heeft een eigen symbool en tekst, dus de betekenis hangt niet aan kleur; alleen de lopende controle heeft een rustige ring. |
| `gegevenslijst·7` | Inline wijzigen | eigen script (noemt `data-gl-annuleer`, `data-gl-bew`, `data-gl-bewerk`, `data-gl-form`, `data-gl-waarde`, `data-gl-weergave`, `im-x-gegevenslijst-melding`) | `immersief/nieuw/gegevenslijst.mjs` | Een regel gaat open voor bewerking zonder de pagina te verlaten: Enter slaat op, Escape annuleert, een lege waarde geeft een foutmelding en de focus keert terug naar Wijzigen. |
| `gegevenslijst·8` | Voorstel van AI | eigen script (noemt `data-gl-ai`, `data-gl-cur`, `data-gl-neem`, `data-gl-negeer`, `data-gl-voorstel`, `im-x-gegevenslijst-chip`, `im-x-gegevenslijst-melding`) | `immersief/nieuw/gegevenslijst.mjs` | Een lege waarde krijgt een voorstel dat de gebruiker overneemt of negeert; AI vult nooit zelf in en boekt niets (I5 tot en met I7). |

<a id="geplande-ai-taak"></a>

### Geplande AI-taak (`geplande-ai-taak`)

- **Soort:** kandidaat-component, bestaat nog niet in `packages/ui`.
- **Catalogus:** [`componenten.html#geplande-ai-taak`](componenten.html#geplande-ai-taak).
- **Bron in `packages/ui`:** bestaat nog niet in `packages/ui`.
- **Inventaris:** [`COMPONENTEN-STANDAARDISATIE.md`](COMPONENTEN-STANDAARDISATIE.md) (geen eigen paragraaf), prioriteit LAAG.
- **Bestaand bouwsel:** geen eenmalig bouwsel (het element is overal los gebouwd).
- **Losse bouwsels (inventaris):** 5 bestanden.
- **Gebruikscontrole:** niveau *telt*; nu 5 bestanden met het patroon `<PlanKnop\b\|<PlanDialoog\b`, basislijn 4.
- **Eerst vervangen:**
  1. `apps/web/src/paginas/BtwAangiftePagina.tsx` (boekhouderv3: ../apps/web/src/paginas/BtwAangiftePagina.tsx)
  2. `apps/web/src/paginas/DebiteurenPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/DebiteurenPagina.tsx)
  3. `apps/web/src/paginas/GeplandeAiTakenPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/GeplandeAiTakenPagina.tsx)
- **Modules met eigen script:** `tools/componenten/immersief/nieuw/geplande-ai-taak.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Voorstel dat zich aandient*; geen accent. Het AI-voorstel volgt de familieregel ai-voorstel: herkenbaar aan pictogram, herkomstlabel en gestippelde rand, met alleen een eenmalige zachte binnenkomst.

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `geplande-ai-taak·1` | Voorstel dat zich aandient **(standaard)** | eigen script (noemt `data-gat`, `data-gat-blok`, `data-gat-groep`, `data-gat-uitkomst`, `data-gat-v`) | `immersief/nieuw/geplande-ai-taak.mjs` | Familie AI-voorstel. Het voorstel van de run herkent men aan het vaste sterretje, het herkomstlabel (functie en model) en de gestippelde rand, niet aan beweging; alleen bij het verschijnen komt het blok één keer zacht binnen (300 ms). Gezien en Negeren vervangen het blok door de uitkomstregel van de run. Er wordt niets geboekt of verstuurd; dat staat er ook. |
| `geplande-ai-taak·2` | Status die overvloeit | eigen script (noemt `[aria-pressed="true"]`, `data-gat`, `data-gat-badge`, `data-gat-sjabloon`, `data-gat-v`, `data-gat-volgende`, `data-waarde`) | `immersief/nieuw/geplande-ai-taak.mjs` | Familie Toestand wisselt. Kies een status: kleur, pictogram en tekst vloeien op dezelfde plek over (220 ms), de pauzereden (Door u gepauzeerd.) komt erbij en bij Beëindigd vervalt de volgende keer. De kleur, het pictogram en de tekst wisselen in 220 ms met een korte overgang van background-color op één klein label; de pauzereden schuift open met een eenmalige grid-template-rows-overgang van 250 ms. Beide staan elders in de catalogus ook zo (27 en 76 bestanden), en bij verminderde beweging vervallen ze. De wisselknoppen zijn alleen voor deze catalogus; in het product volgt de status uit Pauzeren, Hervatten of het einde van het schema. De wijziging wordt voorgelezen via een statusregel. |
| `geplande-ai-taak·3` | Taak die uitklapt | eigen script (noemt `data-gat`) | `immersief/nieuw/geplande-ai-taak.mjs` | Familie Uitklappen. Op een telefoon staat elke taak ingeklapt op één regel (naam, volgende keer, status); de rest en de acties klappen in 250 ms open terwijl de pijl meedraait. De knop heeft aria-expanded en aria-controls, het ingeklapte deel is niet te bereiken met het toetsenbord. Probeer de tweede taak. |
| `geplande-ai-taak·4` | Komende keren op een lijn | alleen CSS | `immersief/nieuw/geplande-ai-taak.mjs` | Familie Inhoud verschijnt. De volgende vijf uitvoeringen volgens het schema staan op een lijn met de eerstvolgende gemarkeerd. De rijen bouwen zich één keer op bij het eerste tonen (samen onder 600 ms) en nooit bij bladeren. Gebruik Opnieuw afspelen om het te zien. |
| `geplande-ai-taak·5` | Tijd tot de volgende keer | eigen script (noemt `data-gat`, `data-gat-balk`, `data-gat-laatste`, `data-gat-nog`, `data-gat-v`, `data-gat-volgend`, `im-x-geplande-ai-taak-vul`) | `immersief/nieuw/geplande-ai-taak.mjs` | Familie Waarde als vulling. De balk groeit één keer tot het verstreken deel van de periode en verandert daarna alleen als de waarde verandert. De tekst noemt de resterende tijd (ook voor schermlezers via aria-valuetext). De knop schuift de klok in het voorbeeld 30 minuten op; na het einde begint de volgende periode. |
| `geplande-ai-taak·6` | Run die bezig is | eigen script (noemt `data-blok`, `data-gat`, `data-gat-melding`, `data-gat-uitslag`, `data-gat-v`) | `immersief/nieuw/geplande-ai-taak.mjs` | Familie Laden en bezig. Zolang de run duurt staat er op de plek van het voorstel een skelet in dezelfde maat met de tekst AI bereidt het voorstel voor… en een ring in beeld; daarna komt het voorstel één keer zacht binnen. Het beweegt alleen zolang het wacht. De knop is alleen voor deze catalogus; de planner start de run zelf. |
| `geplande-ai-taak·7` | Schema in gewone taal | eigen script (noemt `[aria-pressed="true"]`, `data-gat`, `data-gat-komt`, `data-gat-plannen`, `data-gat-tijd`, `data-gat-v`, `data-gat-zin`) | `immersief/nieuw/geplande-ai-taak.mjs` | Familie Invoerhulp. Bij het kiezen van weekdagen en tijd leest een zin het schema in gewone taal (Elke ma, do om 08:30) en staan de eerstvolgende drie keren eronder; vangt een vergissing in de dag of het uur direct op. Zonder dag of tijd is Plannen uitgeschakeld. Geen beweging: de tekst verandert alleen mee met de invoer. |
| `geplande-ai-taak·8` | Verwijderen met bevestiging | eigen script (noemt `data-gat`, `data-gat-melding`, `data-gat-rij`, `data-gat-vraag`, `im-x-geplande-ai-taak-v8`, `im-x-geplande-ai-taak-wnormaal`) | `immersief/nieuw/geplande-ai-taak.mjs` | Familie Zware handeling. Verwijderen vraagt eerst om bevestiging met de vraag van het product (Eerdere voorstellen verdwijnen ook.); de focus gaat naar Annuleren, Escape annuleert. Na bevestigen krimpt de rij weg (een korte grid-template-rows-overgang van 250 ms op één rij) en meldt een statusregel wat er is gebeurd. Ongedaan maken ontbreekt bewust. |

<a id="gidsvermelding"></a>

### Gidsvermelding (praktijk in de gids) (`gidsvermelding`)

- **Soort:** kandidaat-component, bestaat nog niet in `packages/ui`.
- **Catalogus:** [`componenten.html#gidsvermelding`](componenten.html#gidsvermelding).
- **Bron in `packages/ui`:** bestaat nog niet in `packages/ui`.
- **Inventaris:** [`COMPONENTEN-STANDAARDISATIE.md`](COMPONENTEN-STANDAARDISATIE.md) (geen eigen paragraaf), prioriteit LAAG.
- **Bestaand bouwsel:** `apps/web/src/gemeenschap/experthulp/GidsPage.tsx` (boekhouderv3: ../apps/web/src/gemeenschap/experthulp/GidsPage.tsx).
- **Losse bouwsels (inventaris):** niet geteld (geen zoekpatroon).
- **Gebruikscontrole:** geen regel (geen zoekpatroon in de inventaris).
- **Eerst vervangen:**
  1. `apps/web/src/gemeenschap/experthulp/GidsPage.tsx` (boekhouderv3: ../apps/web/src/gemeenschap/experthulp/GidsPage.tsx)
- **Modules met eigen script:** `tools/componenten/immersief/nieuw/gidsvermelding.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Optillen bij aanwijzen en focus*; accent *Skelet in de maat van de tegel*. De tegel is klikbaar en tilt daarom één stap op (familie optillen, subtiel, geen aanwijzervolgend effect); het skelet voorkomt verspringen bij laden.

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `gidsvermelding·1` | Optillen bij aanwijzen en focus **(standaard)** | alleen CSS | `immersief/nieuw/gidsvermelding.mjs` | De tegel is als geheel klikbaar (de link Bekijken is uitgerekt over de tegel) en tilt daarom één stap op: 3 px omhoog met een tweelaagse schaduw die alleen in opacity verschijnt. De naamlink in de kop blijft apart aanwijsbaar; de rest van de tegel is één raakvlak, dus tekst selecteren in de tegel vervalt (bekend nadeel van het patroon). Het werkt ook met het toetsenbord (:focus-within) en met een tik (:active, 1 px). In rust ligt de tegel stil. Familie optillen: de kandidaat-standaard. |
| `gidsvermelding·2` | Controles in één regel, uitklapbaar | eigen script (noemt `data-gv-uit`) | `immersief/nieuw/gidsvermelding.mjs` | Op een smal scherm kosten vier labels veel hoogte. Deze tegel toont de eerste controle en een knop + 3 meer die de rest in 250 ms laat uitklappen (hoogte en doorzichtigheid samen, de pijl draait). Het paneel is dicht ook echt verborgen voor het toetsenbord. Familie uitklappen. Voorstel: de volledige lijst blijft op de pagina van de praktijk. |
| `gidsvermelding·3` | Beschikbaarheid wisselt op dezelfde plek | eigen script (noemt `data-gv-slot`, `data-gv-wissel`) | `immersief/nieuw/gidsvermelding.mjs` | Wanneer een expert beschikbaar wordt of niet meer, vloeit het label op zijn plek over (200 ms, alleen opacity en transform) en leest een schermlezer de nieuwe tekst voor. Nieuw patroon uit de markt: in het product verschijnt of verdwijnt nu alleen het label Nu beschikbaar. De knop is alleen een demo van een nieuwe stand na verversen. Familie toestand. |
| `gidsvermelding·4` | Experts schuiven eenmalig binnen | alleen CSS | `immersief/nieuw/gidsvermelding.mjs` | Bij het eerste tonen van de tegel schuiven de experts één voor één 8 px omhoog en worden zichtbaar (300 ms per rij, 80 ms tussen de rijen, samen minder dan 600 ms). Het speelt één keer en nooit bij filteren of bladeren. Zonder bewegingsruimte staan ze er meteen. Familie inhoud verschijnt. |
| `gidsvermelding·5` | Skelet in de maat van de tegel **(accent)** | eigen script (noemt `data-gv-sr`, `im-x-gidsvermelding-ladend`) | `immersief/nieuw/gidsvermelding.mjs` | Het skelet heeft de vorm van de tegel (kop, tekst, label, expert), zodat er niets verspringt. Het pulseert tweemaal, gaat dan op dezelfde plek over in de echte tegel en staat daarna stil; de verborgen tekst in de role="status" gaat mee: eerst Gids wordt geladen, na de overgang Gids geladen: 1 organisatie (met minder beweging meteen die laatste). Gebruik Opnieuw afspelen om het te zien. Familie bezig. |
| `gidsvermelding·6` | Filteren laat tegels wegglijden | eigen script (noemt `data-gv-filter`, `data-gv-rij`, `data-gv-telling`) | `immersief/nieuw/gidsvermelding.mjs` | Bij het aanzetten van Nu beschikbaar krimpen de tegels die niet voldoen weg en schuiven de andere omhoog (250 ms); een verborgen tegel is ook voor het toetsenbord weg (inert). In het product haalt de server de gefilterde lijst op; hier is dat lokaal om de beweging te tonen. De telling meldt de nieuwe stand. Familie ordenen. |
| `gidsvermelding·7` | Pijl bij Bekijken schuift mee | alleen CSS | `immersief/nieuw/gidsvermelding.mjs` | De link krijgt een pijl die er altijd staat (dus ook zonder aanwijzer) en bij aanwijzen, focus of tik 4 px opschuift, met een lijn die in 160 ms onder het woord groeit. Niets volgt de aanwijzer. De toegankelijke naam begint met de zichtbare tekst. Familie aanwijzen. |
| `gidsvermelding·8` | Eenmalige lichtrand rond Nu beschikbaar | alleen CSS | `immersief/nieuw/gidsvermelding.mjs` | Alleen een tegel met Nu beschikbaar krijgt een tint in de rand en bij het eerste tonen één lichtstreep die in 600 ms eenmaal langs de rand loopt en dooft. Daarna staat alles stil. Puur decoratief; gebruik het hoogstens op één tegel per scherm en alleen waar het niveau Rijk geldt (zie docs/IMMERSIEF-BEELDTAAL.md). Familie sfeer. |

<a id="handelingregel"></a>

### Handelingregel (`handelingregel`)

- **Soort:** bestaand component in `packages/ui`.
- **Catalogus:** [`componenten.html#handelingregel`](componenten.html#handelingregel).
- **Bron in `packages/ui`:**
  - [`packages/ui/src/componenten/Handelingregel.tsx`](../packages/ui/src/componenten/Handelingregel.tsx): `Handelingregel`, `GRENS_ROUTES`, `TERUGDRAAIKLASSE_LABEL`, `terugdraaiBlokkade`, `handelingTekst`; uitgevoerd via `packages/ui/src/index.ts`.
- **Gebruik in het product:** 0 bestanden importeren `Handelingregel`, `GRENS_ROUTES`, `TERUGDRAAIKLASSE_LABEL`, `terugdraaiBlokkade`, `handelingTekst` uit `@boekhouder/ui`.
- **Modules met eigen script:** `tools/componenten/immersief/nieuw/handelingregel.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Regel die openklapt*; accent *Compensatie schuift onder de handeling*. De regel klapt de wijzigingen open zoals elke uitklapper (familie uitklappen); het accent laat zien dat compenseren een nieuwe handeling is en niets verwijdert (I4), gelijk aan het accent van ai-ronde.

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `handelingregel·1` | Regel die openklapt **(standaard)** | eigen script (noemt `data-nw-hd-wissel`) | `immersief/nieuw/handelingregel.mjs` | De wijzigingen (voor en na) klappen open met een draaiend pijltje, zoals elke uitklapper. |
| `handelingregel·2` | Grens met route | eigen script (noemt `data-nw-hd-wissel`) | `immersief/nieuw/handelingregel.mjs` | Op een grens verdwijnt de terugdraaiknop; de regel noemt de grens en biedt de route als knop. |
| `handelingregel·3` | Compensatie schuift onder de handeling **(accent)** | eigen script (noemt `data-nw-hd-wissel`) | `immersief/nieuw/handelingregel.mjs` | De compenserende handeling schuift onder de oorspronkelijke: zichtbaar dat er niets is verwijderd (I4). |
| `handelingregel·4` | Ongedaan vloeit over | eigen script (noemt `data-nw-hd-wissel`) | `immersief/nieuw/handelingregel.mjs` | Na ongedaan maken vloeit het statuslabel op dezelfde plek over naar Ongedaan gemaakt. |
| `handelingregel·5` | Afhankelijkheden als draad | eigen script (noemt `data-nw-hd-wissel`) | `immersief/nieuw/handelingregel.mjs` | Een gestippelde draad verbindt een handeling met de handeling waarop zij voortbouwt. |
| `handelingregel·6` | Compacte rij | eigen script (noemt `data-nw-hd-wissel`) | `immersief/nieuw/handelingregel.mjs` | Voor lange lijsten: minder ruimte, zonder het uitklappaneel. |
| `handelingregel·7` | Markering bij aanwijzen | eigen script (noemt `data-nw-hd-wissel`) | `immersief/nieuw/handelingregel.mjs` | Aanwijzen of focus kleurt de rand indigo; niets volgt de aanwijzer. |
| `handelingregel·8` | Telefoon: acties als lade | eigen script (noemt `data-nw-hd-wissel`) | `immersief/nieuw/handelingregel.mjs` | Op de telefoon staan de acties in een lade die van onderen opschuift. |

<a id="herkomstlabel"></a>

### Herkomstlabel (`herkomstlabel`)

- **Soort:** bestaand component in `packages/ui`.
- **Catalogus:** [`componenten.html#herkomstlabel`](componenten.html#herkomstlabel).
- **Bron in `packages/ui`:**
  - [`packages/ui/src/componenten/Herkomstlabel.tsx`](../packages/ui/src/componenten/Herkomstlabel.tsx): `Herkomstlabel`, `herkomstTekst`, `bronNaam`, `bronIcoon`, `isAiBron`, `BRON_KOP`, `BRON_UITLEG`; uitgevoerd via `packages/ui/src/index.ts`.
- **Gebruik in het product:** 0 bestanden importeren `Herkomstlabel`, `herkomstTekst`, `bronNaam`, `bronIcoon`, `isAiBron`, `BRON_KOP`, `BRON_UITLEG` uit `@boekhouder/ui`.
- **Modules met eigen script:** `tools/componenten/immersief/nieuw/herkomstlabel.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Herkomst die uitklapt*; geen accent. Volgt ai-label: de herkomst die uitklapt maakt elke handeling herleidbaar, met de familieregel AI-voorstel (vast pictogram, gestippelde paarse rand, geen beweging in rust). Nog gelijk te trekken: Uitklappen zoals Uitklapper 'Zachte hoogte'.

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `herkomstlabel·1` | Herkomst die uitklapt **(standaard)** | eigen script (noemt `data-nw-hd-wissel`) | `immersief/nieuw/herkomstlabel.mjs` | Het label is een knop met een pijltje; de herkomst schuift soepel open. Gestippelde paarse rand voor een AI-bron, zonder beweging in rust. |
| `herkomstlabel·2` | Vijf bronnen naast elkaar | alleen CSS | `immersief/nieuw/herkomstlabel.mjs` | Alle bronnen in één rij, zodat het verschil tussen mens, AI, plugin en MCP-client in één oogopslag te zien is; geen beweging. |
| `herkomstlabel·3` | Kort label in een tabelcel | alleen CSS | `immersief/nieuw/herkomstlabel.mjs` | In een smalle kolom alleen pictogram en kop; de naam blijft voor schermlezers. |
| `herkomstlabel·4` | Herkomst met sessie | eigen script (noemt `data-nw-hd-wissel`, `nw-hd-open`) | `immersief/nieuw/herkomstlabel.mjs` | Het paneel noemt ook de versie van de uitbreiding en de sessie uit het auditlog. |
| `herkomstlabel·5` | Zachte glans bij een nieuwe handeling | alleen CSS | `immersief/nieuw/herkomstlabel.mjs` | Eenmalig trekt een zachte paarse glans over het label als de handeling nieuw is; daarna staat alles stil. |
| `herkomstlabel·6` | Bron als randstreep | alleen CSS | `immersief/nieuw/herkomstlabel.mjs` | Een gestippelde streep links voor een AI-bron en een doorgetrokken streep voor een mens; de tekst noemt de bron. |
| `herkomstlabel·7` | Herkomst wisselt na akkoord | alleen CSS | `immersief/nieuw/herkomstlabel.mjs` | Na akkoord vloeit het label op dezelfde plek over naar door u goedgekeurd, zonder te verdwijnen. |
| `herkomstlabel·8` | Telefoon: herkomst als lade | alleen CSS | `immersief/nieuw/herkomstlabel.mjs` | Op de telefoon schuift de herkomst als lade van onderen op. |

<a id="hulpklassen"></a>

### Hulpklassen voor tekst en zichtbaarheid (`hulpklassen`)

- **Soort:** kandidaat-component, bestaat nog niet in `packages/ui`.
- **Catalogus:** [`componenten.html#hulpklassen`](componenten.html#hulpklassen).
- **Bron in `packages/ui`:** bestaat nog niet in `packages/ui`.
- **Inventaris:** [`COMPONENTEN-STANDAARDISATIE.md`](COMPONENTEN-STANDAARDISATIE.md) (geen eigen paragraaf), prioriteit MIDDEL.
- **Bestaand bouwsel:** geen eenmalig bouwsel (het element is overal los gebouwd).
- **Losse bouwsels (inventaris):** 122 bestanden.
- **Gebruikscontrole:** niveau *telt*; nu 118 bestanden met het patroon `\bsr-only\b\|\btruncate\b\|line-clamp-`, basislijn 89.
- **Eerst vervangen:**
  1. `apps/web/src/app/Commandopalet.tsx` (boekhouderv3: ../apps/web/src/app/Commandopalet.tsx)
  2. `apps/web/src/app/Frame.tsx` (boekhouderv3: ../apps/web/src/app/Frame.tsx)
  3. `apps/web/src/app/LokaleAi.tsx` (boekhouderv3: ../apps/web/src/app/LokaleAi.tsx)
- **Modules met eigen script:** `tools/componenten/immersief/nieuw/hulpklassen.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Meer tonen met zachte hoogte*; geen accent. Afkappen op meerdere regels met een knop is de enige hulpklasse met een eigen beweging en volgt de familieregel Uitklappen (hoogte en pijl in één vloeiende beweging, functioneel en subtiel); de overige varianten tonen hoe verborgen, afgekapte en afgebroken tekst en cijfers leesbaar blijven, zonder decoratie.

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `hulpklassen·1` | Meer tonen met zachte hoogte **(standaard)** | eigen script (noemt `data-hk-zacht`, `im-x-hulpklassen-doos`) | `immersief/nieuw/hulpklassen.mjs` | Volgt de familieregel Uitklappen: drie regels met ellips (line-clamp-3); de knop laat de hoogte in 260 ms vloeiend meegroeien terwijl de pijl draait. Met minder beweging staat de eindtoestand direct. De tekst blijft volledig in de DOM. |
| `hulpklassen·2` | Volledige tekst onder de regel | eigen script (noemt `data-hk-kaartje`, `im-x-hulpklassen-kaartrij`) | `immersief/nieuw/hulpklassen.mjs` | De afgekapte regel is een knop (tik, Enter of Spatie) die de volledige tekst in een kaartje direct onder de regel laat openklappen, in de normale stroom en dus binnen het kader: er ligt niets over andere tekst heen. 220 ms met hoogte en doorzichtigheid; Escape of de focus verlaten sluit het. |
| `hulpklassen·3` | Afbreken bij elke kolombreedte | eigen script (noemt `data-hk-breedte`, `data-hk-uit`, `im-x-hulpklassen-afbreek`, `im-x-hulpklassen-doos`) | `immersief/nieuw/hulpklassen.mjs` | Sleep of gebruik de pijltoetsen: de kolom wordt smaller en lange Nederlandse samenstellingen breken alleen op een lettergreepgrens, met een afbreekstreepje (hyphens met zachte koppeltekens). De tekst verspringt alleen mee met de schuif; er is geen eigen animatie. |
| `hulpklassen·4` | Afdrukvoorbeeld met wegschuivende strook | eigen script (noemt `data-hk-stat`, `data-hk-strook`, `im-x-hulpklassen-doos`, `im-x-hulpklassen-g`, `im-x-hulpklassen-papier`) | `immersief/nieuw/hulpklassen.mjs` | Het vinkje schakelt het afdrukvoorbeeld in: de strook met actieknoppen (print:hidden) schuift in 240 ms weg en is dan ook voor toetsenbord en schermlezer verborgen; de regels en het totaal blijven staan. Zo zie je zonder af te drukken wat op papier komt. |
| `hulpklassen·5` | Wat de schermlezer hoort zichtbaar maken | eigen script (noemt `data-hk-lezer`, `im-x-hulpklassen-doos`) | `immersief/nieuw/hulpklassen.mjs` | Een hulpmiddel voor ontwerpers en testers: de schakelaar zet de sr-only-teksten als gestippelde labels bij de pictogrammen, zodat zichtbaar is wat de schermlezer voorleest. De pictogrammen zijn echte knoppen met de verborgen tekst als naam. Geen informatie hangt aan beweging; het is een controle, geen gebruikersfunctie. |
| `hulpklassen·6` | Beeld met gereserveerde ruimte | eigen script (noemt `data-hk-laden`, `data-hk-stat`, `im-x-hulpklassen-doos`, `im-x-hulpklassen-klaar`, `im-x-hulpklassen-vak`) | `immersief/nieuw/hulpklassen.mjs` | De omlijsting heeft vooraf haar verhouding (16:9 en 1:1), dus er verspringt niets. Opnieuw laden toont het wachten: alleen het vlak zelf pulseert zolang het duurt, daarna vloeit het beeld in 280 ms binnen en staat alles weer zoals in rust. |
| `hulpklassen·7` | Bedragen die oplichten bij wijziging | eigen script (noemt `data-hk-body`, `data-hk-regel`, `data-hk-reset`, `data-hk-start`, `data-hk-totaal`, `im-x-hulpklassen-doos`, `im-x-hulpklassen-g`) | `immersief/nieuw/hulpklassen.mjs` | tabular-nums houdt de kolom recht; bij een wijziging van het totaal licht alleen het totaal 600 ms kort op en rolt niet (bedragen rollen nooit). Alles wordt in gehele centen gerekend. Regel toevoegen staat uit (aria-disabled, de focus blijft) als alle regels er staan; Terugzetten gaat naar de rusttoestand van drie regels. |
| `hulpklassen·8` | Tabelcijfers naast proportionele cijfers | eigen script (noemt `data-hk-bedragen`, `im-x-hulpklassen-doos`, `im-x-hulpklassen-kol`) | `immersief/nieuw/hulpklassen.mjs` | Dezelfde vier bedragen rechts uitgelijnd, links met de gewone cijferbreedte, rechts met tabular-nums: bij tabelcijfers staan de duizendtallen en de komma onder elkaar. Geen beweging; Andere bedragen wisselt alleen de getallen, gerekend in gehele centen. |

<a id="ibanveld"></a>

### IBAN-veld en IBAN-weergave (`ibanveld`)

- **Soort:** bestaand component in `packages/ui`.
- **Catalogus:** [`componenten.html#ibanveld`](componenten.html#ibanveld).
- **Bron in `packages/ui`:**
  - [`packages/ui/src/componenten/IbanVeld.tsx`](../packages/ui/src/componenten/IbanVeld.tsx): `IbanVeld`, `IbanWeergave`, `ibanFout`, `IBAN_FOUTTEKSTEN`; uitgevoerd via `packages/ui/src/index.ts`.
- **Gebruik in het product:** 5 bestanden importeren het uit `@boekhouder/ui`. Meeste treffers:
  - `apps/mobiel/src/MeerSchermen.tsx` (boekhouderv3: ../apps/mobiel/src/MeerSchermen.tsx) (1 treffer)
  - `apps/web/src/paginas/BankrekeningenPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/BankrekeningenPagina.tsx) (1 treffer)
  - `apps/web/src/paginas/cloud/CloudBank.tsx` (boekhouderv3: ../apps/web/src/paginas/cloud/CloudBank.tsx) (1 treffer)
  - `apps/web/src/paginas/cloud/CloudVerkoopfacturen.tsx` (boekhouderv3: ../apps/web/src/paginas/cloud/CloudVerkoopfacturen.tsx) (1 treffer)
  - `apps/web/src/paginas/IbanVeld.tsx` (boekhouderv3: ../apps/web/src/paginas/IbanVeld.tsx) (0 treffers)
- **Omhulsel in de app:** `apps/web/src/paginas/IbanVeld.tsx` (boekhouderv3: ../apps/web/src/paginas/IbanVeld.tsx) voert een eigen `ibanFout` uit rond die van `@boekhouder/ui`; 1 bestand gebruikt dat omhulsel (niet meegeteld hierboven).
- **Modules met eigen script:** `tools/componenten/immersief/nieuw/ibanveld.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Plakken en opschonen*; accent *Vergelijken met de administratie*. Plakken en opschonen helpt bij elke invoer en beweegt niet (familie invoerhulp). Nog gelijk te trekken: Focus erft Invoerveld.

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `ibanveld·1` | Groepschips | eigen script (noemt `data-iv`, `data-iv-badge`, `data-iv-chips`, `data-iv-fout`, `data-iv-fout-t`, `data-iv-hulp`, `data-iv-inp`, `data-iv-ok`, `data-iv-teller`) | `immersief/nieuw/ibanveld.mjs` | Terwijl u typt, verschijnen de groepen van vier als chips onder het veld; de laatste, nog onvolledige groep heeft een stippellijn. Alleen nieuwe chips bewegen. De chips herhalen alleen wat in het veld staat (aria-hidden); de teller eronder is de leesbare melding. |
| `ibanveld·2` | Landherkenning | eigen script (noemt `data-iv`, `data-iv-badge`, `data-iv-fout`, `data-iv-fout-t`, `data-iv-hulp`, `data-iv-inp`, `data-iv-land`, `data-iv-land-code`, `data-iv-land-naam`, `data-iv-ok`, `data-iv-zet`) | `immersief/nieuw/ibanveld.mjs` | De eerste twee letters worden als landcode herkend en met de naam van het land getoond; bij een wisseling is er een korte zachte pop. Onbekende landcodes in dit voorbeeld worden eerlijk gemeld. De knoppen vullen een verzonnen voorbeeld in en tonen zo ook andere lengtes. |
| `ibanveld·3` | Voorcontrole in vijf stappen | eigen script (noemt `data-iv`, `data-iv-badge`, `data-iv-fout`, `data-iv-fout-t`, `data-iv-hulp`, `data-iv-inp`, `data-iv-ok`, `data-iv-sr`, `data-iv-stappen`, `data-s`) | `immersief/nieuw/ibanveld.mjs` | De vijf controles van controleerIban als lijst. Tijdens het typen krijgt elke stap zijn eigen teken (✓, × of een punt voor nog niet beoordeeld) en een verborgen tekst voor schermlezers. De modulo-97-stap wacht tot de vier vormcontroles slagen. Hier staat een IBAN met een fout controlegetal. |
| `ibanveld·4` | Rekeningkaart | eigen script (noemt `data-iv-kl`, `data-iv-kopie`, `data-iv-kopieer`, `data-iv-live`); haken `data-im-spot`, `data-im-tilt` | `immersief/nieuw/ibanveld.mjs` | De weergave als rekeningkaart: blauwe lijn bovenaan, een zacht licht dat met de aanwijzer meebeweegt en een lichte kanteling. Het component eronder is dezelfde weergave met kopieerknop als in de toestanden; het effect is alleen een laag erop en werkt ook zonder aanwijzer. |
| `ibanveld·5` | Plakken en opschonen **(standaard)** | eigen script (noemt `data-iv`, `data-iv-badge`, `data-iv-fout`, `data-iv-fout-t`, `data-iv-hulp`, `data-iv-inp`, `data-iv-ok`, `data-iv-schoon`, `data-iv-wijzig`, `data-iv-zet`) | `immersief/nieuw/ibanveld.mjs` | Voorstel: bij plakken haalt het veld streepjes, punten en spaties weg en zet kleine letters om; wat is aangepast staat doorgestreept of onderstreept erboven, zodat niets stilzwijgend verandert. Nu laat normaliseerIban alleen spaties vallen; een streepje geeft de melding over tekens. De knoppen plakken een voorbeeld, omdat de catalogus het klembord niet mag lezen. |
| `ibanveld·6` | Vergelijken met de administratie **(accent)** | eigen script (noemt `data-iv`, `data-iv-badge`, `data-iv-fout`, `data-iv-fout-t`, `data-iv-hulp`, `data-iv-inp`, `data-iv-ok`, `data-iv-vergelijk`, `data-iv-vergelijk-tekst`) | `immersief/nieuw/ibanveld.mjs` | Een nieuw IBAN van een leverancier wordt per groep van vier naast het bekende IBAN gelegd; afwijkende groepen krijgen rand, teken en tekst. Zo valt een gewijzigd rekeningnummer meteen op. Het veld beoordeelt alleen de vorm: een geldig IBAN is nog niet het IBAN van de leverancier, de mens beslist. |
| `ibanveld·7` | Telefoon met landtoetsen | eigen script (noemt `data-iv`, `data-iv-badge`, `data-iv-fout`, `data-iv-fout-t`, `data-iv-hulp`, `data-iv-inp`, `data-iv-land-zet`, `data-iv-ok`, `data-iv-vereist`, `data-iv-wis`) | `immersief/nieuw/ibanveld.mjs` | Telefoonvorm: toestel van ongeveer 280 px met een balk onder het veld voor de landcode en Wissen, elk 44 px hoog. Bewaren blijft uitgeschakeld tot de voorcontrole slaagt; de kern controleert daarna opnieuw. Vul het nummer aan met NL13 TEST 0123 4567 89 om de knop te activeren. |
| `ibanveld·8` | Kopiëren met of zonder spaties | eigen script (noemt `[type=radio]`, `data-iv-kl`, `data-iv-kopie`, `data-iv-kopieer`, `data-iv-live`) | `immersief/nieuw/ibanveld.mjs` | Een schakelaar kiest hoe het IBAN wordt gekopieerd: in groepen of aaneengesloten. De spaties in de weergave schuiven zacht dicht, zodat u ziet wat op het klembord komt. Het toetsenbord bedient de keuzerondjes met de pijltjes; de knop meldt Gekopieerd en leest dat voor. |

<a id="inhoudsopgave"></a>

### Inhoudsopgave (ankernavigatie) (`inhoudsopgave`)

- **Soort:** kandidaat-component, bestaat nog niet in `packages/ui`.
- **Catalogus:** [`componenten.html#inhoudsopgave`](componenten.html#inhoudsopgave).
- **Bron in `packages/ui`:** bestaat nog niet in `packages/ui`.
- **Inventaris:** [`COMPONENTEN-STANDAARDISATIE.md`](COMPONENTEN-STANDAARDISATIE.md) (geen eigen paragraaf), prioriteit MIDDEL.
- **Bestaand bouwsel:** geen eenmalig bouwsel (het element is overal los gebouwd).
- **Losse bouwsels (inventaris):** niet geteld (geen zoekpatroon).
- **Gebruikscontrole:** geen regel (geen zoekpatroon in de inventaris).
- **Eerst vervangen:**
  1. `apps/web/src/hulp/handleiding.json` (boekhouderv3: ../apps/web/src/hulp/handleiding.json)
  2. [`packages/ui/src/componenten/HulpPaneel.tsx`](../packages/ui/src/componenten/HulpPaneel.tsx)
- **Modules met eigen script:** `tools/componenten/immersief/nieuw/inhoudsopgave.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Glijdende markering*; geen accent. Glijdende markering volgt de familie actieve-plek precies, is functioneel (toont waar u leest) en beweegt één keer subtiel in 220 ms zonder aanwijzervolgend effect; Kop licht op is een eenmalige 0,6 s terugkoppeling maar het niet nodig voor het standaardgedrag, dus geen accent.

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `inhoudsopgave·1` | Glijdende markering **(standaard)** | eigen script (noemt `[aria-current]`, `data-aantal`, `data-gelezen`, `data-nu`, `data-nw-inhoudsopgave`, `data-open`, `data-start`, `data-top`, `nw-inhoudsopgave`, `nw-inhoudsopgave-a`, `nw-inhoudsopgave-knop`, `nw-inhoudsopgave-lijst`, `nw-inhoudsopgave-nu`, `nw-inhoudsopgave-pagina`) | `immersief/nieuw/inhoudsopgave.mjs` | De blauwe streep glijdt in 220 ms naar de sectie die u leest; verder geen effect. Scroll in de pagina of kies een regel. |
| `inhoudsopgave·2` | Knooppunten met leesstand | eigen script (noemt `[aria-current]`, `data-aantal`, `data-gelezen`, `data-nu`, `data-nw-inhoudsopgave`, `data-open`, `data-start`, `data-top`, `nw-inhoudsopgave`, `nw-inhoudsopgave-a`, `nw-inhoudsopgave-knop`, `nw-inhoudsopgave-lijst`, `nw-inhoudsopgave-nu`, `nw-inhoudsopgave-pagina`) | `immersief/nieuw/inhoudsopgave.mjs` | Gelezen secties hebben een gevulde stip en een gevulde lijn, de huidige een ring, de rest een holle stip. Zo ziet u hoe ver u bent. |
| `inhoudsopgave·3` | Groepen klappen open | eigen script (noemt `[aria-current]`, `data-aantal`, `data-gelezen`, `data-nu`, `data-nw-inhoudsopgave`, `data-open`, `data-start`, `data-top`, `nw-inhoudsopgave`, `nw-inhoudsopgave-a`, `nw-inhoudsopgave-knop`, `nw-inhoudsopgave-lijst`, `nw-inhoudsopgave-nu`, `nw-inhoudsopgave-pagina`) | `immersief/nieuw/inhoudsopgave.mjs` | Subkoppen zijn ingeklapt tot u in hun sectie bent; dan klappen ze met hoogte en doorzichtigheid open en draait de pijl. Dichte groepen zijn niet met Tab te bereiken. |
| `inhoudsopgave·4` | Lade op de telefoon | eigen script (noemt `[aria-current]`, `data-aantal`, `data-gelezen`, `data-nu`, `data-nw-inhoudsopgave`, `data-open`, `data-start`, `data-top`, `im-x-inhoudsopgave-lade`, `nw-inhoudsopgave`, `nw-inhoudsopgave-a`, `nw-inhoudsopgave-knop`, `nw-inhoudsopgave-lijst`, `nw-inhoudsopgave-nu`, `nw-inhoudsopgave-pagina`) | `immersief/nieuw/inhoudsopgave.mjs` | Telefoonvorm: een knop onderaan opent een lade die uit de knop omhoog komt (vervagen en schuiven, 240 ms). Kies een regel of druk op Escape om te sluiten; de focus keert terug naar de knop. |
| `inhoudsopgave·5` | Minikaart van de pagina | eigen script (noemt `[aria-current]`, `data-aantal`, `data-gelezen`, `data-nu`, `data-nw-inhoudsopgave`, `data-open`, `data-start`, `data-top`, `nw-inhoudsopgave`, `nw-inhoudsopgave-a`, `nw-inhoudsopgave-knop`, `nw-inhoudsopgave-lijst`, `nw-inhoudsopgave-nu`, `nw-inhoudsopgave-pagina`) | `immersief/nieuw/inhoudsopgave.mjs` | Naast de lijst staat een smalle kaart van de hele pagina: elk blok is een sectie naar lengte en het kader toont wat in beeld is. Handig bij zeer lange pagina's; de kaart is decoratief (aria-hidden). |
| `inhoudsopgave·6` | Zoeken in de koppen | eigen script (noemt `[aria-current]`, `data-aantal`, `data-gelezen`, `data-nu`, `data-nw-inhoudsopgave`, `data-open`, `data-start`, `data-top`, `nw-inhoudsopgave`, `nw-inhoudsopgave-a`, `nw-inhoudsopgave-knop`, `nw-inhoudsopgave-leeg`, `nw-inhoudsopgave-lijst`, `nw-inhoudsopgave-nu`, `nw-inhoudsopgave-pagina`, `nw-inhoudsopgave-telling`, `nw-inhoudsopgave-zoek`) | `immersief/nieuw/inhoudsopgave.mjs` | Een zoekveld filtert de koppen terwijl u typt en meldt het aantal (role="status"). Zonder beweging; bedoeld voor de handleiding met veel hoofdstukken. |
| `inhoudsopgave·7` | Kop licht op na de sprong | eigen script (noemt `[aria-current]`, `data-aantal`, `data-flits`, `data-gelezen`, `data-nu`, `data-nw-inhoudsopgave`, `data-open`, `data-start`, `data-top`, `nw-inhoudsopgave`, `nw-inhoudsopgave-a`, `nw-inhoudsopgave-geland`, `nw-inhoudsopgave-knop`, `nw-inhoudsopgave-lijst`, `nw-inhoudsopgave-nu`, `nw-inhoudsopgave-pagina`) | `immersief/nieuw/inhoudsopgave.mjs` | Na een sprong krijgt de kop een zachte lichtlaag die in 0,6 s eenmaal vervaagt, zodat u ziet waar u bent beland. Bij verminderde beweging staat de laag zonder beweging ongeveer 0,9 s stil en verdwijnt dan. |
| `inhoudsopgave·8` | Lichtveld in de kolom | eigen script (noemt `[aria-current]`, `data-aantal`, `data-gelezen`, `data-nu`, `data-nw-inhoudsopgave`, `data-open`, `data-start`, `data-top`, `nw-inhoudsopgave`, `nw-inhoudsopgave-a`, `nw-inhoudsopgave-knop`, `nw-inhoudsopgave-lijst`, `nw-inhoudsopgave-nu`, `nw-inhoudsopgave-pagina`); haken `data-im-spot` | `immersief/nieuw/inhoudsopgave.mjs` | Decoratief: de kolom staat in een kaart waarin een zacht lichtveld de aanwijzer volgt, bij hover of focus. In rust ziet u alleen de gemarkeerde regel. |

<a id="instellingenrij"></a>

### Instellingenrij (label, uitleg en bediening) (`instellingenrij`)

- **Soort:** kandidaat-component, bestaat nog niet in `packages/ui`.
- **Catalogus:** [`componenten.html#instellingenrij`](componenten.html#instellingenrij).
- **Bron in `packages/ui`:** bestaat nog niet in `packages/ui`.
- **Inventaris:** [`COMPONENTEN-STANDAARDISATIE.md`](COMPONENTEN-STANDAARDISATIE.md) (geen eigen paragraaf), prioriteit MIDDEL.
- **Bestaand bouwsel:** geen eenmalig bouwsel (het element is overal los gebouwd).
- **Losse bouwsels (inventaris):** 8 bestanden.
- **Gebruikscontrole:** niveau *meldt*; nu 3 bestanden met het patroon `function ([A-Z][A-Za-z]*)?Schakelaars?\b`, basislijn 3.
- **Eerst vervangen:**
  1. `apps/web/src/paginas/AiGeheugenPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/AiGeheugenPagina.tsx)
  2. `apps/web/src/paginas/AnimatiesKaart.tsx` (boekhouderv3: ../apps/web/src/paginas/AnimatiesKaart.tsx)
  3. `apps/web/src/paginas/AnoniemeTellingKaart.tsx` (boekhouderv3: ../apps/web/src/paginas/AnoniemeTellingKaart.tsx)
- **Modules met eigen script:** `tools/componenten/immersief/nieuw/instellingenrij.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Vinkje op de plek van de handeling*; geen accent. Deze variant volgt de familieregel Geslaagd en bevestigd precies: een vinkje met tekst op de plek van de handeling, daarna terug naar rust, en een functionele rol met subtiele beweging.

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `instellingenrij·1` | Vinkje op de plek van de handeling **(standaard)** | eigen script (noemt `data-ir`, `data-ir-bed`, `data-ir-fout`, `data-ir-fouttekst-t`, `data-ir-opnieuw`, `data-ir-st`, `data-ir-tekst`) | `immersief/nieuw/instellingenrij.mjs` | Na een gelukte opslag tekent zich een vinkje naast de bediening, met de tekst Bewaard; na enkele seconden keert de rij terug naar rust. Eén vorm voor schakelaar, keuzelijst en knop. Klik of kies om het te zien. |
| `instellingenrij·2` | Knop die het vinkje tekent | eigen script (noemt `data-ir`, `data-ir-bed`, `data-ir-fout`, `data-ir-fouttekst-t`, `data-ir-opnieuw`, `data-ir-st`, `data-ir-tekst`) | `immersief/nieuw/instellingenrij.mjs` | De schakelaar toont de keuze in het element zelf: de knop glijdt in 180 ms en tekent een vinkje; indrukken geeft een korte indruk. Er is geen effect buiten de schakelaar. |
| `instellingenrij·3` | Ring in de schakelaar | eigen script (noemt `data-ir`, `data-ir-bed`, `data-ir-fout`, `data-ir-fouttekst-t`, `data-ir-opnieuw`, `data-ir-st`, `data-ir-tekst`) | `immersief/nieuw/instellingenrij.mjs` | Het wachten staat op de plek van de bediening: de knop van de schakelaar toont een ring zolang de opslag loopt, de keuzelijst toont de ring naast de tekst Bewaren. De ring beweegt alleen zolang het duurt. |
| `instellingenrij·4` | Terugglijden bij een fout | eigen script (noemt `data-ir`, `data-ir-bed`, `data-ir-faal`, `data-ir-fout`, `data-ir-fouttekst-t`, `data-ir-opnieuw`, `data-ir-st`, `data-ir-tekst`) | `immersief/nieuw/instellingenrij.mjs` | De eerste poging op de eerste rij mislukt: de schakelaar glijdt terug naar de bewaarde stand, een rode streep verschijnt links en de melding valt zacht in; Opnieuw proberen slaagt en tekent het vinkje. Niets schudt. |
| `instellingenrij·5` | Stand die overvloeit | eigen script (noemt `data-ir`, `data-ir-bed`, `data-ir-fout`, `data-ir-fouttekst-t`, `data-ir-opnieuw`, `data-ir-st`) | `immersief/nieuw/instellingenrij.mjs` | De stand Aan of Uit vloeit op dezelfde plek over, en het label naast de titel volgt pas de bewaarde stand (niet de gewenste): het wordt dus pas Actief nadat de opslag slaagde. |
| `instellingenrij·6` | Uitleg die uitklapt | eigen script (noemt `data-ir`, `data-ir-bed`, `data-ir-fout`, `data-ir-fouttekst-t`, `data-ir-meer`, `data-ir-opnieuw`, `data-ir-st`, `data-ir-tekst`) | `immersief/nieuw/instellingenrij.mjs` | De uitleg over de gevolgen klapt in één beweging open (hoogte en doorzichtigheid samen) en het pijltje draait mee; ingeklapte inhoud is voor hulpmiddelen niet bereikbaar. |
| `instellingenrij·7` | Hoofdschakelaar met afhankelijke rijen | eigen script (noemt `data-ir`, `data-ir-bed`, `data-ir-fout`, `data-ir-fouttekst-t`, `data-ir-groep`, `data-ir-hoofd`, `data-ir-kind`, `data-ir-opnieuw`, `data-ir-reden`, `data-ir-st`, `data-ir-tekst`) | `immersief/nieuw/instellingenrij.mjs` | Een hoofdschakelaar zet de rijen eronder aan of uit; uit betekent aria-disabled met de reden erbij. Bij aan veegt eenmalig een zachte lichtband over het kader. Decoratief; alleen voor een hoofdinstelling. |
| `instellingenrij·8` | AI-voorstel voor een instelling | eigen script (noemt `data-ir`, `data-ir-bed`, `data-ir-fout`, `data-ir-fouttekst-t`, `data-ir-opnieuw`, `data-ir-pas`, `data-ir-st`, `data-ir-tekst`, `data-ir-voorstel`, `data-ir-vstatus`, `im-x-instellingenrij-voorstel-knoppen`) | `immersief/nieuw/instellingenrij.mjs` | De assistent stelt een wijziging voor met pictogram, herkomstlabel en een gestippelde paarse rand; de instelling verandert pas als jij Toepassen kiest, en daarna loopt zij door dezelfde Bewaren-stappen. Het voorstel komt eenmalig zacht binnen. |

<a id="invoerraster"></a>

### Invoerraster (bewerkbare regels) (`invoerraster`)

- **Soort:** kandidaat-component, bestaat nog niet in `packages/ui`.
- **Catalogus:** [`componenten.html#invoerraster`](componenten.html#invoerraster).
- **Bron in `packages/ui`:** bestaat nog niet in `packages/ui`.
- **Inventaris:** [`COMPONENTEN-STANDAARDISATIE.md`](COMPONENTEN-STANDAARDISATIE.md) (geen eigen paragraaf), prioriteit HOOG.
- **Bestaand bouwsel:** geen eenmalig bouwsel (het element is overal los gebouwd).
- **Losse bouwsels (inventaris):** 18 bestanden.
- **Gebruikscontrole:** niveau *meldt*; nu 18 bestanden met het patroon `<(?:td\|TabelCel)\b[^>]*>\s*<(?:input\|Invoerveld\|Bedragveld\|Getalveld\|Keuzelijst\|select)\b`, basislijn 13.
- **Eerst vervangen:**
  1. `apps/web/src/paginas/FactuurPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/FactuurPagina.tsx)
  2. `apps/web/src/paginas/BudgetPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/BudgetPagina.tsx)
  3. `apps/web/src/paginas/BetaalrunPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/BetaalrunPagina.tsx)
- **Modules met eigen script:** `tools/componenten/immersief/nieuw/invoerraster.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Focusrij en kolomlicht*; geen accent. In een raster vol regels moet de gebruiker zien in welke regel en kolom hij werkt (familie focus). Nog gelijk te trekken: Een totaal dat de rekenkern opnieuw bepaalt licht op zoals Bedrag 'Oplichten bij wijziging'.

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `invoerraster·1` | Focusrij en kolomlicht **(standaard)** | eigen script (noemt `[hidden]`, `data-g`, `data-ir`, `data-ir-status`, `data-ir-tekst`, `data-ir-terug`, `data-ir-toe`, `data-ir-weg`, `nw-ir-bron`, `nw-ir-cl`, `nw-ir-ongedaan`, `nw-ir-rij`, `nw-ir-sjab`, `nw-ir-som`, `nw-ir-tot`) | `immersief/nieuw/invoerraster.mjs` | De regel met de focus krijgt een zachte blauwe band en een balk links, en de kolomkop van het actieve veld kleurt mee met een onderstreep. In rust staat de laatst gebruikte regel (hier regel 1, kolom Aantal) gemarkeerd. Werkt met tik en toetsenbord; op een telefoon licht de kaart op. |
| `invoerraster·2` | Invliegen en ongedaan maken | eigen script (noemt `[hidden]`, `data-g`, `data-ir`, `data-ir-anim`, `data-ir-status`, `data-ir-tekst`, `data-ir-terug`, `data-ir-toe`, `data-ir-weg`, `nw-ir-bron`, `nw-ir-cl`, `nw-ir-ongedaan`, `nw-ir-rij`, `nw-ir-sjab`, `nw-ir-som`, `nw-ir-tot`) | `immersief/nieuw/invoerraster.mjs` | Een nieuwe regel schuift cel voor cel in; een verwijderde regel glijdt weg en Ongedaan maken blijft zeven seconden staan met een aflopende lijn. De lijn staat stil zolang de muis of de focus op de melding staat (WCAG 2.2.1). Daarna is de regel definitief weg en gaat de focus naar de volgende regel of naar Regel toevoegen. |
| `invoerraster·3` | Totaal uit de rekenkern | eigen script (noemt `[hidden]`, `data-g`, `data-ir`, `data-ir-k`, `data-ir-kern`, `data-ir-kern-sel`, `data-ir-status`, `data-ir-tekst`, `data-ir-terug`, `data-ir-weg`, `nw-ir-bron`, `nw-ir-cl`, `nw-ir-ongedaan`, `nw-ir-rij`, `nw-ir-sjab`, `nw-ir-som`, `nw-ir-tot`) | `immersief/nieuw/invoerraster.mjs` | Kies een ander btw-tarief: het totaalblok toont kort dat de rekenkern rekent en de cijfers die veranderen schuiven zacht in. In deze demo is alleen het tarief te wijzigen en zijn de uitkomsten vooraf per regel HALF_UP berekend. De wachttijd van 0,55 s is alleen voor de demo: in het product verschijnt de bezig-toestand alleen zolang een echte aanroep van de rekenkern loopt (§3.11). |
| `invoerraster·4` | Spreadsheetnavigatie | eigen script (noemt `[hidden]`, `data-g`, `data-ir`, `data-ir-nav`, `data-ir-status`, `data-ir-tekst`, `data-ir-terug`, `data-ir-toe`, `data-ir-weg`, `nw-ir-bron`, `nw-ir-cl`, `nw-ir-ongedaan`, `nw-ir-rij`, `nw-ir-sjab`, `nw-ir-som`, `nw-ir-tot`) | `immersief/nieuw/invoerraster.mjs` | Met de pijltoetsen en Enter gaat de focus naar dezelfde kolom in de regel erboven of eronder, zoals in een spreadsheet; een kader glijdt mee naar de actieve cel. Tab blijft gewoon van veld naar veld gaan. |
| `invoerraster·5` | Foutbegeleiding | eigen script (noemt `[aria-invalid=true]`, `[hidden]`, `data-g`, `data-ir`, `data-ir-check`, `data-ir-ga`, `data-ir-status`, `data-ir-tekst`, `data-ir-terug`, `data-ir-weg`, `nw-ir-bron`, `nw-ir-cl`, `nw-ir-foutrij`, `nw-ir-ongedaan`, `nw-ir-rij`, `nw-ir-sjab`, `nw-ir-som`, `nw-ir-tot`) | `immersief/nieuw/invoerraster.mjs` | Na het verlaten van een aantal of prijs controleert het raster de schrijfwijze; een rode lijn tekent zich onder de cel en de foutenbalk bovenaan telt mee, met een knop die naar de cel springt. Herstel 12,5,0 naar 12 om de balk groen te zien worden. |
| `invoerraster·6` | Telefoon: uitklapbare regelkaarten | eigen script (noemt `[hidden]`, `data-ir`, `data-ir-kaart`, `data-ir-kaarten`, `data-ir-status`, `data-ir-veld`, `nw-ir-bron`, `nw-ir-tot`) | `immersief/nieuw/invoerraster.mjs` | Op een telefoon is elke regel een kaart met een samenvatting (aantal × prijs · btw en het bedrag). Tik op de kaart om de velden uit te klappen; er is steeds één kaart open, met aria-expanded. Een wijziging zet het bedrag op wordt herberekend. |
| `invoerraster·7` | Telefoon: wijzigen in een onderlade | eigen script (noemt `[hidden]`, `data-ir`, `data-ir-inert`, `data-ir-open`, `data-ir-pas`, `data-ir-sluit`, `data-ir-status`, `data-ir-veld`, `nw-ir-bron`, `nw-ir-tot`) | `immersief/nieuw/invoerraster.mjs` | De regels staan als rustige lijst; Wijzigen opent een onderlade met de velden (role=dialog, focus in de lade, Esc sluit, de focus gaat terug naar de knop). Toepassen werkt de samenvatting bij en vraagt de rekenkern om het bedrag. |
| `invoerraster·8` | Memoriaal met balans | eigen script (noemt `[hidden]`, `data-g`, `data-ir`, `data-ir-ai`, `data-ir-status`, `data-ir-tekst`, `data-ir-terug`, `data-ir-weg`, `nw-ir-bron`, `nw-ir-cl`, `nw-ir-ongedaan`, `nw-ir-rij`, `nw-ir-som`, `nw-ir-tot`) | `immersief/nieuw/invoerraster.mjs` | Een memoriaal met debet en credit; een weegschaal komt rustig tot stilstand als de rekenkern meldt dat de post in balans is, met de tekst In balans erbij. De assistent stelt voor regel 3 alleen een rekening voor, nooit een bedrag; overnemen vult het veld en boeken blijft een handeling van u. |

<a id="kalender"></a>

### Kalender (maandweergave) (`kalender`)

- **Soort:** bestaand component in `packages/ui`.
- **Catalogus:** [`componenten.html#kalender`](componenten.html#kalender).
- **Bron in `packages/ui`:**
  - [`packages/ui/src/componenten/Kalender.tsx`](../packages/ui/src/componenten/Kalender.tsx): `Kalender`; uitgevoerd via `packages/ui/src/index.ts`.
- **Gebruik in het product:** 0 bestanden importeren `Kalender` uit `@boekhouder/ui`.
- **Modules met eigen script:** `tools/componenten/immersief/nieuw/kalender.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Gekozen dag groeit in*; accent *Maand schuift in de bladerrichting*. 'Gekozen dag groeit in' volgt precies de familieregel Selecteren: de keuze verschijnt in het element zelf in 160 ms, zonder beweging buiten de cel; het bladeren in de bladerrichting is het enige zinvolle accent omdat het de richting toont.

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `kalender·1` | Gekozen dag groeit in **(standaard)** | eigen script (noemt `[tabindex="0"]`, `[tabindex='0']`, `data-kal`, `data-kal-dag`, `data-kal-inhoud`, `data-kal-meld`, `data-kal-nav`, `data-kal-uit`, `data-kol`) | `immersief/nieuw/kalender.mjs` | Het gevulde rondje van de gekozen dag groeit in 160 ms uit de cel; verder beweegt niets. De keuze blijft in het element zelf, zoals de familie Selecteren vraagt. Kandidaat-standaard. |
| `kalender·2` | Maand schuift in de bladerrichting **(accent)** | eigen script (noemt `[tabindex="0"]`, `[tabindex='0']`, `data-kal`, `data-kal-dag`, `data-kal-inhoud`, `data-kal-meld`, `data-kal-nav`, `data-kol`) | `immersief/nieuw/kalender.mjs` | Bij Volgende of Page Down schuift de nieuwe maand van rechts in, bij Vorige van links (240 ms, 18 px), zodat te zien is welke kant men op bladerde. De titel vloeit mee over; de nieuwe maand wordt voorgelezen. |
| `kalender·3` | Dag, week en dagkop lichten mee | eigen script (noemt `[tabindex="0"]`, `[tabindex='0']`, `data-kal`, `data-kal-dag`, `data-kal-inhoud`, `data-kal-meld`, `data-kal-nav`, `data-kol`) | `immersief/nieuw/kalender.mjs` | De dag onder de aanwijzer of met focus kleurt zijn week en zijn dagkop zacht mee, zodat men in een vol raster de weekdag terugvindt; indrukken geeft een korte indruk van 100 ms. Werkt ook met het toetsenbord. |
| `kalender·4` | Dagagenda onder de maand | eigen script (noemt `[tabindex="0"]`, `[tabindex='0']`, `data-kal`, `data-kal-agenda`, `data-kal-dag`, `data-kal-inhoud`, `data-kal-meld`, `data-kal-nav`, `data-kol`) | `immersief/nieuw/kalender.mjs` | Telefoonvorm: de termijnen van de gekozen dag staan onder de maand en vloeien op dezelfde plek over bij een andere dag (220 ms). Zo hoeft de cel op een smal scherm alleen een stip te tonen. |
| `kalender·5` | Kalender als onderlade | eigen script (noemt `[tabindex="0"]`, `[tabindex='0']`, `data-kal`, `data-kal-achter`, `data-kal-dag`, `data-kal-inhoud`, `data-kal-lade-app`, `data-kal-meld`, `data-kal-nav`, `data-kal-neem`, `data-kal-open`, `data-kal-sluit`, `data-kal-veld`, `data-kol`, `im-x-kalender-lade`, `im-x-kalender-sluier`) | `immersief/nieuw/kalender.mjs` | Telefoonvorm: de knop naast het getypte veld schuift de kalender van onderen in (260 ms) met een sluier binnen het kader. Zolang hij open is, is hij modaal: de velden erachter zijn inert en Tab blijft in de lade; Escape, Annuleren of de sluier sluit en zet de focus terug op de knop. Of het Datumveld zo'n kalender krijgt, is nog niet besloten. |
| `kalender·6` | Termijnen in de cel | eigen script (noemt `[tabindex="0"]`, `[tabindex='0']`, `data-kal`, `data-kal-cel`, `data-kal-dag`, `data-kal-inhoud`, `data-kal-meld`, `data-kal-nav`, `data-kol`) | `immersief/nieuw/kalender.mjs` | Desktopvorm over de volle breedte: de termijnen staan als korte regels in de cel en verschijnen bij het eerste tonen eenmaal week voor week (samen onder 600 ms), niet bij bladeren. Onder 560 px kaartbreedte valt de cel terug op de stip. |
| `kalender·7` | Nieuwe termijn vraagt even aandacht | eigen script (noemt `[tabindex="0"]`, `[tabindex='0']`, `data-kal`, `data-kal-dag`, `data-kal-inhoud`, `data-kal-meld`, `data-kal-nav`, `data-kal-status`, `data-kal-voegtoe`, `data-kol`, `nw-kalender-nw`) | `immersief/nieuw/kalender.mjs` | Een net toegevoegde termijn laat zijn stip twee rustige keren opzwellen en staat daarna stil; de tekst onder de kalender zegt waar hij staat. Gebruik dit alleen voor iets dat net is bijgekomen. |
| `kalender·8` | Maandblad met diepte | eigen script (noemt `[tabindex="0"]`, `[tabindex='0']`, `data-kal`, `data-kal-dag`, `data-kal-inhoud`, `data-kal-meld`, `data-kal-nav`, `data-kol`) | `immersief/nieuw/kalender.mjs` | Decoratief: de maand ligt als bovenste blad op een stapel, en bij bladeren valt het nieuwe blad kort van boven in (220 ms). Vertelt niets extra; alleen voor een rustige plek zoals een overzichtspagina. |

<a id="keuzerondjes"></a>

### Keuzerondjes (`keuzerondjes`)

- **Soort:** kandidaat-component, bestaat nog niet in `packages/ui`.
- **Catalogus:** [`componenten.html#keuzerondjes`](componenten.html#keuzerondjes).
- **Bron in `packages/ui`:** bestaat nog niet in `packages/ui`.
- **Inventaris:** [`COMPONENTEN-STANDAARDISATIE.md`](COMPONENTEN-STANDAARDISATIE.md) §5.14, prioriteit MIDDEL.
- **Bestaand bouwsel:** geen eenmalig bouwsel (het element is overal los gebouwd).
- **Losse bouwsels (inventaris):** 53 bestanden.
- **Gebruikscontrole:** niveau *meldt*; nu 8 bestanden met het patroon `type=[{]?["']radio["']`, basislijn 8.
- **Eerst vervangen:**
  1. `apps/mobiel/src/HubActies.tsx` (boekhouderv3: ../apps/mobiel/src/HubActies.tsx)
  2. `apps/web/src/paginas/BtwXbrlKaart.tsx` (boekhouderv3: ../apps/web/src/paginas/BtwXbrlKaart.tsx)
  3. `apps/web/src/paginas/InkoopProjectInstellingen.tsx` (boekhouderv3: ../apps/web/src/paginas/InkoopProjectInstellingen.tsx)
- **Modules met eigen script:** geen.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Tegels met vinkpunt*; geen accent. Het punt dat licht in het gekozen vak springt, is de keuze in het element zelf (familie selecteren). Nog gelijk te trekken: In een gewone lijst zonder tegelvorm; alleen het punt groeit.

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `keuzerondjes·1` | Glijdende markering | alleen CSS | `immersief/nieuw/keuzerondjes.mjs` | Een zachte blauwe markering glijdt van keuze naar keuze; zonder keuze is zij onzichtbaar en de rondjes blijven de bron van waarheid. |
| `keuzerondjes·2` | Segmentbalk | alleen CSS | `immersief/nieuw/keuzerondjes.mjs` | Dezelfde radiogroep als gesegmenteerde balk; een witte pil schuift onder de gekozen optie en de pijltoetsen werken zoals bij gewone keuzerondjes. |
| `keuzerondjes·3` | Rimpel | alleen CSS | `immersief/nieuw/keuzerondjes.mjs` | Bij een keuze dijen twee dunne ringen uit het rondje en verdwijnen; er blijft geen beweging achter. |
| `keuzerondjes·4` | Kaartkeuze met glans | CSS + gedeelde haak `data-im-spot` | `immersief/nieuw/keuzerondjes.mjs` | Kaarten met een blauwe wasbeurt bij de keuze en een lichtvlek die de aanwijzer volgt; vanaf 320px staan de kaarten onder elkaar. |
| `keuzerondjes·5` | Schaal met vullijn | alleen CSS | `immersief/nieuw/keuzerondjes.mjs` | Een geordende reeks: de lijn vult tot de gekozen stap. Alleen voor opties met een volgorde. |
| `keuzerondjes·6` | Uitklappende toelichting | alleen CSS | `immersief/nieuw/keuzerondjes.mjs` | Alleen de uitleg van de gekozen optie is uitgeklapt, ook bij focus; de uitleg blijft voor schermlezers gekoppeld. |
| `keuzerondjes·7` | Live voorbeeld | alleen CSS | `immersief/nieuw/keuzerondjes.mjs` | Onder de groep verschijnt een rekenvoorbeeld van de gekozen methode; de rekenkern bepaalt de cijfers en de keuze geldt per administratie. |
| `keuzerondjes·8` | Tegels met vinkpunt **(standaard)** | alleen CSS | `immersief/nieuw/keuzerondjes.mjs` | Twee kolommen, ook op 320px: de gekozen tegel krijgt een primaire rand en het punt springt licht in; de hele tegel is het rondje. |

<a id="knoppengroep"></a>

### Knoppengroep en segmentknop (`knoppengroep`)

- **Soort:** bestaand component in `packages/ui`.
- **Catalogus:** [`componenten.html#knoppengroep`](componenten.html#knoppengroep).
- **Bron in `packages/ui`:**
  - [`packages/ui/src/componenten/Knoppengroep.tsx`](../packages/ui/src/componenten/Knoppengroep.tsx): `Knoppengroep`, `Knoppenrij`; uitgevoerd via `packages/ui/src/index.ts`.
- **Gebruik in het product:** 1 bestand importeert het uit `@boekhouder/ui`. Meeste treffers:
  - `apps/web/src/paginas/AdministratieFormulier.tsx` (boekhouderv3: ../apps/web/src/paginas/AdministratieFormulier.tsx) (1 treffer)
- **Modules met eigen script:** `tools/componenten/immersief/nieuw/knoppengroep.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Glijdende pil*; geen accent. De pil glijdt naar de gekozen optie, zoals elke actieve plek (familie actieve plek).

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `knoppengroep·1` | Glijdende pil **(standaard)** | alleen CSS | `immersief/nieuw/knoppengroep.mjs` | Een witte pil schuift onder de gekozen optie; de radio's blijven de bron van waarheid en de pijltoetsen werken zoals bij een gewone radiogroep. |
| `knoppengroep·2` | Geordende schaal | alleen CSS | `immersief/nieuw/knoppengroep.mjs` | Voor opties met een volgorde: de lijn vult tot de gekozen horizon en de stappen ervoor kleuren zacht mee. |
| `knoppengroep·3` | Glans en veeg | CSS + gedeelde haak `data-im-spot` | `immersief/nieuw/knoppengroep.mjs` | Een lichtvlek volgt de aanwijzer en bij elke keuze veegt één zachte lichtstreep over de optie; zonder muis blijft alleen de zachte vulling. |
| `knoppengroep·4` | Icoon met uitklappend label | alleen CSS | `immersief/nieuw/knoppengroep.mjs` | Alleen de gekozen optie toont zijn tekst; de andere zijn compact met een icoon. De naam blijft voor schermlezers altijd voorgelezen. |
| `knoppengroep·5` | Meerkeuze met teller | eigen script (noemt `[aria-pressed='true']`, `data-nw-kg-meer`, `data-nw-kg-tl`) | `immersief/nieuw/knoppengroep.mjs` | Een vinkje schuift in bij elke gekozen knop en de teller eronder werkt bij; de teller wordt voorgelezen via aria-live. |
| `knoppengroep·6` | Gesplitste knop met zacht menu | eigen script (noemt `data-nw-kg-split`) | `immersief/nieuw/knoppengroep.mjs` | Het menu klapt in de stroom open en de acties glijden na elkaar in beeld; de gekozen actie wordt de nieuwe hoofdactie. Niets wordt verzonden of geboekt zonder bevestiging. |
| `knoppengroep·7` | Onderbalk op de telefoon | alleen CSS | `immersief/nieuw/knoppengroep.mjs` | Dezelfde vijf plekken als de onderbalk van de metgezel-app (Overzicht, Scannen, Code, Hub, Meer): gelijke raakvlakken van minstens 56px en een lijn die naar de gekozen plek glijdt. De app boekt hier niets. |
| `knoppengroep·8` | Live resultaat | alleen CSS | `immersief/nieuw/knoppengroep.mjs` | De keuze toont direct het bijbehorende voorbeeldbedrag; de cijfers komen uit de rekenkern, de groep kiest alleen de weergave. |

<a id="kop"></a>

### Kop en tekst (`kop`)

- **Soort:** kandidaat-component, bestaat nog niet in `packages/ui`.
- **Catalogus:** [`componenten.html#kop`](componenten.html#kop).
- **Bron in `packages/ui`:** bestaat nog niet in `packages/ui`.
- **Inventaris:** [`COMPONENTEN-STANDAARDISATIE.md`](COMPONENTEN-STANDAARDISATIE.md) §5.6, prioriteit HOOG.
- **Bestaand bouwsel:** geen eenmalig bouwsel (het element is overal los gebouwd).
- **Losse bouwsels (inventaris):** 298 bestanden.
- **Gebruikscontrole:** niveau *telt*; nu 339 bestanden met het patroon `<h[1-6][\s>]`, basislijn 283.
- **Eerst vervangen:**
  1. `apps/mobiel/src/AdministratieKiezer.tsx` (boekhouderv3: ../apps/mobiel/src/AdministratieKiezer.tsx)
  2. `apps/web/src/gemeenschap/organisatie/AdminVestigingen.tsx` (boekhouderv3: ../apps/web/src/gemeenschap/organisatie/AdminVestigingen.tsx)
  3. `apps/web/src/paginas/GegevensImportPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/GegevensImportPagina.tsx)
- **Modules met eigen script:** `tools/componenten/immersief/nieuw/kop.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Ankerlink bij de kop*; accent *Verloop in de tekst*. Een kop beweegt niet; de ankerlink is het enige gedrag met nut.

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `kop·1` | Woord voor woord | alleen CSS | `immersief/nieuw/kop.mjs` | Woorden lichten gespreid op (opacity, transform, kleine vervaging). Speelt opnieuw met de knop; bij verminderde beweging staat alles direct. |
| `kop·2` | Onderstreping die zich tekent | alleen CSS | `immersief/nieuw/kop.mjs` | De lijn onthult zich met scaleX van links naar rechts; de tekst staat er al en verandert niet. |
| `kop·3` | Verloop in de tekst **(accent)** | alleen CSS | `immersief/nieuw/kop.mjs` | Stil verloop binnen de blauwe familie, zonder animatie; groot en vet, dus ruim boven 3:1. Bij geforceerde kleuren effen tekst. |
| `kop·4` | Markering schuift in | alleen CSS | `immersief/nieuw/kop.mjs` | Echt mark-element; de marker is een achtergrondlaag, de tekst blijft donker (contrast boven 14:1). |
| `kop·5` | Regel voor regel onthuld | alleen CSS | `immersief/nieuw/kop.mjs` | Maskerreveal per regel met transform; regels breken af op smalle schermen en blijven binnen de kaart. |
| `kop·6` | Accentbalk groeit | alleen CSS | `immersief/nieuw/kop.mjs` | Voorkop, kop en tekst glijden in naast een balk die van boven naar beneden groeit; geeft hiërarchie aan een sectiekop. |
| `kop·7` | Ankerlink bij de kop **(standaard)** | eigen script (noemt `im-x-kop-ank`, `im-x-kop-ankerkop`, `im-x-kop-status`) | `immersief/nieuw/kop.mjs` | Altijd zichtbare, gedempte knop van 44px: kopieert de link naar deze kop en meldt het resultaat; werkt met toetsenbord, tik en muis. |
| `kop·8` | Kerncijfer in de kop | CSS + gedeelde haak `data-im-tel` | `immersief/nieuw/kop.mjs` | Het bedrag telt rustig op; de eindwaarde staat ook zonder script in de tekst. De balk vult zich naar de verhouding. |

<a id="kopieerknop"></a>

### Kopieerknop (`kopieerknop`)

- **Soort:** bestaand component in `packages/ui`.
- **Catalogus:** [`componenten.html#kopieerknop`](componenten.html#kopieerknop).
- **Bron in `packages/ui`:**
  - [`packages/ui/src/componenten/Knop.tsx`](../packages/ui/src/componenten/Knop.tsx): `Knop`; uitgevoerd via `packages/ui/src/index.ts`.
- **Gebruik in het product:** 540 bestanden importeren het uit `@boekhouder/ui`. Meeste treffers:
  - `apps/mobiel/src/Scannen.tsx` (boekhouderv3: ../apps/mobiel/src/Scannen.tsx) (71 treffers)
  - `apps/mobiel/src/Instellingen.tsx` (boekhouderv3: ../apps/mobiel/src/Instellingen.tsx) (59 treffers)
  - `apps/mobiel/src/Gemeenschap.tsx` (boekhouderv3: ../apps/mobiel/src/Gemeenschap.tsx) (58 treffers)
  - `apps/mobiel/src/Postvak.tsx` (boekhouderv3: ../apps/mobiel/src/Postvak.tsx) (58 treffers)
  - `apps/mobiel/src/Codes.tsx` (boekhouderv3: ../apps/mobiel/src/Codes.tsx) (53 treffers)
- **Modules met eigen script:** `tools/componenten/immersief/nieuw/kopieerknop.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Vinkje tekenen*; geen accent. Het pictogram wordt een getekend vinkje: de vaste vorm van geslaagd in het hele product (familie geslaagd).

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `kopieerknop·1` | Vulbalk met terugtelling | eigen script (noemt `data-nw-kopieer`, `nw-kopieerknop-sr`, `nw-kopieerknop-t`) | `immersief/nieuw/kopieerknop.mjs` | Bij een gelukte kopie schuift een zachte groene vulling van links door de knop en loopt een dunne lijn in 2 seconden terug naar nul: je ziet vanzelf wanneer de knop weer klaar is. Alleen transform en opacity. Klik of gebruik ↻. |
| `kopieerknop·2` | Vinkje tekenen **(standaard)** | eigen script (noemt `data-nw-kopieer`, `nw-kopieerknop-sr`, `nw-kopieerknop-t`) | `immersief/nieuw/kopieerknop.mjs` | Het kopieerpictogram krimpt weg en het vinkje wordt in een ronde markering getekend (stroke-dashoffset). Een mislukking toont een kruisje in een rode ring. Rustig en eenmalig per klik. |
| `kopieerknop·3` | Tekstrol met vaste breedte | eigen script (noemt `data-nw-kopieer`, `nw-kopieerknop-sr`) | `immersief/nieuw/kopieerknop.mjs` | Het label rolt omhoog uit beeld en Gekopieerd rolt erin. Omdat alle labels op één plek gestapeld staan, springt de knop niet van breedte en schuiven buurelementen niet op. De toegankelijke naam komt uit aria-label. |
| `kopieerknop·4` | Markering van de gekopieerde waarde | eigen script (noemt `data-nw-kopieer`, `nw-kopieerknop-sr`, `nw-kopieerknop-t`) | `immersief/nieuw/kopieerknop.mjs` | Na het kopiëren kleurt de waarde zelf als geselecteerde tekst: je ziet precies wat er op het klembord staat. Mislukt het kopiëren, dan krijgt de waarde een golflijn en komt er een aanwijzing om zelf te selecteren. |
| `kopieerknop·5` | Bevestigingsbolletje boven de knop | eigen script (noemt `data-nw-kopieer`, `nw-kopieerknop-sr`, `nw-kopieerknop-t`) | `immersief/nieuw/kopieerknop.mjs` | Naast de wissel in de knop verschijnt een klein bolletje met pijltje erboven. Het bolletje is een visuele extra (aria-hidden); de melding voor een schermlezer komt uit de statusregio in de knop. Het neemt vooraf plaats in, dus er verspringt niets. |
| `kopieerknop·6` | De waarde zelf is de knop | eigen script (noemt `data-nw-kopieer`, `nw-kopieerknop-sr`, `nw-kopieerknop-t`) | `immersief/nieuw/kopieerknop.mjs` | Het hele vak is één aanraakdoel van minstens 56 px; de actie rechts toont de uitkomst met een kleine veer. Op 320 px breekt de waarde af in het vak en blijft de actie zichtbaar. Handig als de waarde zelf het eerste is wat iemand aantikt. |
| `kopieerknop·7` | Rij met bevestiging in de rij | eigen script (noemt `data-nw-kopieer`, `nw-kopieerknop-sr`, `nw-kopieerknop-t`) | `immersief/nieuw/kopieerknop.mjs` | Bij meerdere waarden onder elkaar markeert alleen de gekopieerde rij zich: een groene balk, een lichte achtergrond en het woord Gekopieerd. De knoppen zijn pictogramknoppen van 44 px met een eigen toegankelijke naam per rij. |
| `kopieerknop·8` | Telefoon: brede knop met vervolgstap | eigen script (noemt `data-nw-kopieer`, `nw-kopieerknop-sr`, `nw-kopieerknop-t`) | `immersief/nieuw/kopieerknop.mjs` | In een telefoonkader: de knop heeft de volle breedte, en na de kopie verschijnt onder de knop de volgende stap. De boekhouding verstuurt niets; verzenden blijft een menselijke handeling. De ruimte voor de stap is vooraf gereserveerd. |

<a id="koppeling"></a>

### Koppeling (`koppeling`)

- **Soort:** kandidaat-component, bestaat nog niet in `packages/ui`.
- **Catalogus:** [`componenten.html#koppeling`](componenten.html#koppeling).
- **Bron in `packages/ui`:** bestaat nog niet in `packages/ui`.
- **Inventaris:** [`COMPONENTEN-STANDAARDISATIE.md`](COMPONENTEN-STANDAARDISATIE.md) §5.17, prioriteit MIDDEL.
- **Bestaand bouwsel:** geen eenmalig bouwsel (het element is overal los gebouwd).
- **Losse bouwsels (inventaris):** 130 bestanden.
- **Gebruikscontrole:** niveau *telt*; nu 152 bestanden met het patroon `<a\s[^>]*href=`, basislijn 121.
- **Eerst vervangen:**
  1. `apps/web/src/app/App.tsx` (boekhouderv3: ../apps/web/src/app/App.tsx)
  2. `apps/web/src/paginas/AiCloudWizard.tsx` (boekhouderv3: ../apps/web/src/paginas/AiCloudWizard.tsx)
  3. `apps/web/src/paginas/DashboardOpenstaand.tsx` (boekhouderv3: ../apps/web/src/paginas/DashboardOpenstaand.tsx)
- **Modules met eigen script:** `tools/componenten/immersief/nieuw/koppeling.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Uitgroeiende streep*; geen accent. Een streep die bij aanwijzen of focus uitgroeit is de vaste aanwijsvorm van een link (familie aanwijzen).

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `koppeling·1` | Uitgroeiende streep **(standaard)** | eigen script (noemt `data-nw-demo`, `im-x-koppeling-groei`) | `immersief/nieuw/koppeling.mjs` | Een tweede streep groeit van links naar rechts bij hover, focus of tik; de ruststand (korte streep) is altijd zichtbaar. Alleen transform. |
| `koppeling·2` | Duwende pijl | eigen script (noemt `data-nw-demo`) | `immersief/nieuw/koppeling.mjs` | De pijl geeft twee keer een kleine duw naar rechts als wenk dat dit doorloopt en blijft daarna rustig; Opnieuw afspelen herhaalt het. |
| `koppeling·3` | Externe link | alleen CSS | `immersief/nieuw/koppeling.mjs` | Pilvorm met zacht blauw vlak; het icoon schuift twee keer schuin omhoog en blijft daarna stil. De aanduiding staat ook in verborgen tekst. |
| `koppeling·4` | Markeerstift | eigen script (noemt `data-nw-demo`) | `immersief/nieuw/koppeling.mjs` | Onderliggende markeerstift in de blauwe familie met een lichtveld dat twee keer langsglijdt; goed voor één belangrijke link in een zin. |
| `koppeling·5` | Magneetknop | eigen script (noemt `data-nw-demo`); haken `data-im-magneet`, `data-im-rimpel` | `immersief/nieuw/koppeling.mjs` | Knop-link trekt licht mee met de aanwijzer en geeft een rimpel bij klikken; op touch werkt alleen de rimpel. |
| `koppeling·6` | Gelezen-markering | eigen script (noemt `data-nw-demo`, `data-nw-gelezen`, `im-x-koppeling-status`) | `immersief/nieuw/koppeling.mjs` | Na klikken schuift een vinkje in en wordt de link paars; de statustekst meldt het ook. Opnieuw afspelen zet terug. |
| `koppeling·7` | Voorbeeldkaart | eigen script (noemt `data-nw-demo`, `im-x-koppeling-voorbeeld`) | `immersief/nieuw/koppeling.mjs` | Een kaartje met de bestemming schuift in bij focus of tik, niet alleen bij hover; de kaart is alleen een voorbeeld van de bestemming. |
| `koppeling·8` | Linktegel | eigen script (noemt `data-nw-demo`); haken `data-im-spot` | `immersief/nieuw/koppeling.mjs` | Hele tegel is de link; een zacht lichtveld volgt de aanwijzer en de pijl schuift op. Zonder aanwijzer blijft de tegel rustig. |

<a id="laadindicator"></a>

### Laadindicator (`laadindicator`)

- **Soort:** bestaand component in `packages/ui`.
- **Catalogus:** [`componenten.html#laadindicator`](componenten.html#laadindicator).
- **Bron in `packages/ui`:**
  - [`packages/ui/src/componenten/Laadindicator.tsx`](../packages/ui/src/componenten/Laadindicator.tsx): `Laadindicator`; uitgevoerd via `packages/ui/src/index.ts`.
- **Gebruik in het product:** 20 bestanden importeren het uit `@boekhouder/ui`. Meeste treffers:
  - `apps/web/src/assistent/AssistentAppPagina.tsx` (boekhouderv3: ../apps/web/src/assistent/AssistentAppPagina.tsx) (2 treffers)
  - `apps/web/src/gemeenschap/ActieKaart.tsx` (boekhouderv3: ../apps/web/src/gemeenschap/ActieKaart.tsx) (1 treffer)
  - `apps/web/src/gemeenschap/AssistentPage.tsx` (boekhouderv3: ../apps/web/src/gemeenschap/AssistentPage.tsx) (1 treffer)
  - `apps/web/src/gemeenschap/componenten.tsx` (boekhouderv3: ../apps/web/src/gemeenschap/componenten.tsx) (1 treffer)
  - `apps/web/src/paginas/BackupPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/BackupPagina.tsx) (1 treffer)
- **Modules met eigen script:** `tools/componenten/immersief/nieuw/laadindicator.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Zachte staart*; geen accent. Een rustige ring is de algemene vorm van bezig waar geen skelet past (familie bezig).

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `laadindicator·1` | Zachte staart **(standaard)** | eigen script (noemt `[role=status]`, `im-x-laadindicator-vak`) | `immersief/nieuw/laadindicator.mjs` | Een ring met een vloeiende staart van doorzichtig naar blauw, in plaats van een harde streep. Dezelfde maat als de groot-toestand; alleen een rotatie, ook zichtbaar zonder hover. |
| `laadindicator·2` | Stippen in een assistentbel | eigen script (noemt `[role=status]`, `im-x-laadindicator-vak`) | `immersief/nieuw/laadindicator.mjs` | Drie stippen die om de beurt omhoog komen, voor het wachten op een AI-voorstel. De tekst herinnert eraan dat de assistent alleen voorstelt en nooit boekt. |
| `laadindicator·3` | Zoekende golven | eigen script (noemt `[role=status]`, `im-x-laadindicator-vak`) | `immersief/nieuw/laadindicator.mjs` | Twee ringen die vanuit een punt uitzetten en vervagen, voor wachten op een externe partij (bank, Belastingdienst). Alleen schaal en doorzichtigheid, twee elementen. |
| `laadindicator·4` | Balk bovenin de pagina | eigen script (noemt `[role=status]`, `im-x-laadindicator-vak`) | `immersief/nieuw/laadindicator.mjs` | Een dunne balk die over de bovenrand glijdt wanneer de pagina blijft staan en alleen de gegevens vernieuwen. De inhoud verspringt niet; de balk beweegt alleen met translateX. |
| `laadindicator·5` | Knop die meebeweegt | eigen script (noemt `[role=status]`, `im-x-laadindicator-knop`, `im-x-laadindicator-knoptekst`, `im-x-laadindicator-vak`) | `immersief/nieuw/laadindicator.mjs` | De ring schuift de knop in, de tekst wordt Bezig met opslaan… en daarna verschijnt kort een vinkje. De knop blijft focusbaar en aria-busy staat aan; een tweede klik tijdens het opslaan doet niets. |
| `laadindicator·6` | Stappen die afvinken | eigen script (noemt `[role=status]`, `im-x-laadindicator-vak`) | `immersief/nieuw/laadindicator.mjs` | Voor een lange taak met herkenbare stappen: elke stap draait, krijgt een vinkje en de volgende neemt het over. Zo is zichtbaar wat er gebeurt; de laatste stap blijft draaien tot de taak klaar is. Opnieuw afspelen herstart de reeks. |
| `laadindicator·7` | Kaart wordt vernieuwd | eigen script (noemt `[role=status]`, `data-im-x-ld-vernieuw`, `im-x-laadindicator-kaart`, `im-x-laadindicator-stand`, `im-x-laadindicator-vak`) | `immersief/nieuw/laadindicator.mjs` | Tijdens het vernieuwen wordt de bestaande inhoud zacht gedempt en komt er een kleine ring overheen; het oude cijfer blijft zichtbaar in plaats van een lege kaart. aria-busy staat op de kaart. |
| `laadindicator·8` | Trek om te vernieuwen | eigen script (noemt `[role=status]`, `im-x-laadindicator-trek`, `im-x-laadindicator-trekstuur`, `im-x-laadindicator-vak`) | `immersief/nieuw/laadindicator.mjs` | Het trekgebaar van een telefoon als schuif, zodat het ook met toetsenbord en muis werkt: de ring komt omlaag en draait mee, en bij het einde begint het vernieuwen. De lijst schuift mee met transform. |

<a id="lijst-detail"></a>

### Lijst-detailweergave (`lijst-detail`)

- **Soort:** kandidaat-component, bestaat nog niet in `packages/ui`.
- **Catalogus:** [`componenten.html#lijst-detail`](componenten.html#lijst-detail).
- **Bron in `packages/ui`:** bestaat nog niet in `packages/ui`.
- **Inventaris:** [`COMPONENTEN-STANDAARDISATIE.md`](COMPONENTEN-STANDAARDISATIE.md) (geen eigen paragraaf), prioriteit HOOG.
- **Bestaand bouwsel:** geen eenmalig bouwsel (het element is overal los gebouwd).
- **Losse bouwsels (inventaris):** niet geteld (geen zoekpatroon).
- **Gebruikscontrole:** geen regel (geen zoekpatroon in de inventaris).
- **Eerst vervangen:**
  1. `apps/web/src/paginas/InkoopScanPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/InkoopScanPagina.tsx)
  2. `apps/web/src/paginas/BankMutatiesPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/BankMutatiesPagina.tsx)
  3. `apps/web/src/paginas/BankMutatieDetails.tsx` (boekhouderv3: ../apps/web/src/paginas/BankMutatieDetails.tsx)
- **Modules met eigen script:** `tools/componenten/immersief/nieuw/lijst-detail.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Glijdende markering*; geen accent. Bij het doorlopen van mutaties volgt één markering het gekozen item; het detail wisselt zonder show (familie actieve plek). Nog gelijk te trekken: Hoogstens 250 ms in plaats van 450 ms (budgetregel 6 en 10).

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `lijst-detail·1` | Glijdende markering **(standaard)** | eigen script (noemt `[aria-current="true"]`, `[hidden]`, `data-ld`, `data-ld-item`, `data-ld-paneel`, `data-ld-terug`, `data-ld-titel`, `im-x-lijst-detail-glij`, `im-x-lijst-detail-markering`, `nw-lijst-detail-detail`, `nw-lijst-detail-i`, `nw-lijst-detail-items`, `nw-lijst-detail-lijst`, `nw-lijst-detail-naam`, `nw-lijst-detail-scroll`) | `immersief/nieuw/lijst-detail.mjs` | Een zachtblauwe markering glijdt in 450 ms naar het gekozen item en het detail schuift kort mee in. De markering volgt ook een herschikte lijst (ResizeObserver); op een telefoon is het een gewone keuze met terugknop. |
| `lijst-detail·2` | Telefoon: schuivend scherm | eigen script (noemt `[hidden]`, `data-ld`, `data-ld-item`, `data-ld-paneel`, `data-ld-terug`, `data-ld-titel`, `im-x-lijst-detail-laag`, `nw-lijst-detail-detail`, `nw-lijst-detail-i`, `nw-lijst-detail-items`, `nw-lijst-detail-lijst`, `nw-lijst-detail-naam`, `nw-lijst-detail-scroll`) | `immersief/nieuw/lijst-detail.mjs` | Het detail schuift van rechts over de lijst, die een stukje meeschuift en vervaagt; terug schuift het weer weg. De laag eronder is daarna onzichtbaar en niet bereikbaar met Tab. |
| `lijst-detail·3` | Telefoon: opschuivend blad | eigen script (noemt `[aria-current="true"]`, `[hidden]`, `data-ld`, `data-ld-item`, `data-ld-paneel`, `data-ld-terug`, `data-ld-titel`, `im-x-lijst-detail-blad`, `im-x-lijst-detail-laag`, `nw-lijst-detail-detail`, `nw-lijst-detail-i`, `nw-lijst-detail-items`, `nw-lijst-detail-lijst`, `nw-lijst-detail-naam`, `nw-lijst-detail-scroll`) | `immersief/nieuw/lijst-detail.mjs` | Het detail komt als blad van onderen tot bijna boven in beeld; de lijst wijkt iets terug, schuift het gekozen item naar boven en blijft daarboven zichtbaar (maar inert), met de markering op dat item. Het greepje is decoratie: terug gaat met de knop. |
| `lijst-detail·4` | Bladeren met pijltjes | eigen script (noemt `[aria-current="true"]`, `[hidden]`, `data-ld`, `data-ld-item`, `data-ld-paneel`, `data-ld-positie`, `data-ld-stap`, `data-ld-terug`, `data-ld-titel`, `im-x-lijst-detail-pijl`, `nw-lijst-detail-detail`, `nw-lijst-detail-i`, `nw-lijst-detail-items`, `nw-lijst-detail-lijst`, `nw-lijst-detail-naam`, `nw-lijst-detail-scroll`) | `immersief/nieuw/lijst-detail.mjs` | Met pijl omhoog en omlaag (en Home of End) blijft de focus in de lijst en volgt het detail; het detail komt in van de kant waarheen u bladert. Op een aanraakscherm doen de knoppen Vorige en Volgende hetzelfde. |
| `lijst-detail·5` | Tabverbinding | eigen script (noemt `[aria-current="true"]`, `[hidden]`, `data-ld`, `data-ld-item`, `data-ld-paneel`, `data-ld-terug`, `data-ld-titel`, `nw-lijst-detail-detail`, `nw-lijst-detail-i`, `nw-lijst-detail-items`, `nw-lijst-detail-lijst`, `nw-lijst-detail-naam`, `nw-lijst-detail-scroll`) | `immersief/nieuw/lijst-detail.mjs` | Het gekozen item loopt als tab door in het detailvlak, met afgeronde binnenhoeken; zo is zonder kleur te zien welk item het detail toont. Alleen in een breed kader; smal is het de gewone keuze. |
| `lijst-detail·6` | Geschiedenisstapel | eigen script (noemt `[aria-current="true"]`, `[hidden]`, `data-ld`, `data-ld-item`, `data-ld-kies`, `data-ld-paneel`, `data-ld-stapel`, `data-ld-terug`, `data-ld-titel`, `im-x-lijst-detail-rand`, `im-x-lijst-detail-stapelapp`, `nw-lijst-detail-detail`, `nw-lijst-detail-i`, `nw-lijst-detail-items`, `nw-lijst-detail-lijst`, `nw-lijst-detail-naam`, `nw-lijst-detail-scroll`) | `immersief/nieuw/lijst-detail.mjs` | De twee laatst bekeken mutaties liggen als kaartranden achter het detail; een tik op een rand haalt die mutatie terug. Handig bij vergelijken (bijvoorbeeld een mogelijke dubbele mutatie). |
| `lijst-detail·7` | Opbouwend detail | eigen script (noemt `[aria-current="true"]`, `[hidden]`, `data-centen`, `data-ld`, `data-ld-item`, `data-ld-paneel`, `data-ld-terug`, `data-ld-titel`, `im-x-lijst-detail-bouw`, `nw-lijst-detail-detail`, `nw-lijst-detail-i`, `nw-lijst-detail-items`, `nw-lijst-detail-lijst`, `nw-lijst-detail-naam`, `nw-lijst-detail-scroll`) | `immersief/nieuw/lijst-detail.mjs` | Bij kiezen telt het bedrag op in gehele centen, vult het verwerkingsspoor (ingelezen, beoordeeld, gekoppeld) zich en komen de gegevens na elkaar in. Het spoor is een voorstel; elke stap heeft ook tekst. |
| `lijst-detail·8` | Voorstel naast de lijst | eigen script (noemt `[aria-current="true"]`, `[hidden]`, `data-ld`, `data-ld-item`, `data-ld-paneel`, `data-ld-terug`, `data-ld-titel`, `data-ld-voorstel`, `im-x-lijst-detail-uitleg`, `im-x-lijst-detail-voorstel`, `im-x-lijst-detail-voorstel-app`, `im-x-lijst-detail-vstatus`, `nw-lijst-detail-detail`, `nw-lijst-detail-i`, `nw-lijst-detail-items`, `nw-lijst-detail-lijst`, `nw-lijst-detail-naam`, `nw-lijst-detail-scroll`) | `immersief/nieuw/lijst-detail.mjs` | Een item met een voorstel krijgt een vonkje in de lijst; in het detail glanst het voorstel een keer op. Het voorstel noemt geen bedrag en boekt niets: koppelen bevestigt een mens (I5, I6). Negeren laat de mutatie open. |

**Met diepte (2).** Lagen, schaduw en hoogte; dezelfde inhoud en bediening als hierboven.

| Code | Variant | Bron | Wat het doet |
|---|---|---|---|
| `lijst-detail·D1` | Detailpaneel over de lijst | `immersief/diepte/lijst-detail.mjs` | Het detail is geen ander scherm maar een paneel dat van rechts over de lijst schuift. Achter het paneel ligt een getinte sluier en de lijst eronder is niet meer bedienbaar, zodat duidelijk is wat boven wat ligt. Het paneel ligt op hoogteniveau 4 en heeft een tweelaagse schaduw van boven (contact en omgeving); alleen transform en opacity bewegen. Escape, de sluier of Sluiten sluit het paneel en geeft de focus terug aan de gekozen rij; kies een rij om het te heropenen. In het donkere thema is een hoger vlak ook lichter (paneel boven lijst boven achtergrond) en geeft een fijne lichte bovenrand de hoogte aan, omdat een schaduw op donker nauwelijks zichtbaar is. Gebruik dit op een telefoon of in een smal kader, waar lijst en detail niet naast elkaar passen. |
| `lijst-detail·D2` | Opgetilde rij en detailvel op een stapel | `immersief/diepte/lijst-detail.mjs` | De lijst ligt verzonken in een goot met een fijne binnenschaduw bovenaan; elke mutatie is een kaart op niveau 1. De gekozen mutatie is opgetild naar niveau 2 met een linkerbalk en het label Gekozen uit de lijst, dus de diepte is niet het enige teken. Het detail is een vel op niveau 3 dat op een papierstapel van twee lagen rust (alleen ondergrond, geen geschiedenis en niet bedienbaar). Bij een nieuwe keuze komt het vel zelf, met rand en schaduw, met een subtiele kanteling van 4 graden omhoog; aanwijzen of focus tilt een rij 1 px op via een vooraf geplaatste schaduw die alleen van dekking wisselt. Op een smal kader staat het vel onder de lijst; op een breed kader (vanaf 560 px, de figuur loopt dan over de volle breedte) ernaast. In het donkere thema ligt de goot lager dan de rijen en liggen de rijen lager dan het vel. |

<a id="lijst"></a>

### Lijst (`lijst`)

- **Soort:** kandidaat-component, bestaat nog niet in `packages/ui`.
- **Catalogus:** [`componenten.html#lijst`](componenten.html#lijst).
- **Bron in `packages/ui`:** bestaat nog niet in `packages/ui`.
- **Inventaris:** [`COMPONENTEN-STANDAARDISATIE.md`](COMPONENTEN-STANDAARDISATIE.md) §5.27, prioriteit MIDDEL.
- **Bestaand bouwsel:** geen eenmalig bouwsel (het element is overal los gebouwd).
- **Losse bouwsels (inventaris):** 311 bestanden.
- **Gebruikscontrole:** niveau *telt*; nu 350 bestanden met het patroon `<(ul\|ol)\b`, basislijn 300.
- **Eerst vervangen:**
  1. `apps/mobiel/src/AdministratieKiezer.tsx` (boekhouderv3: ../apps/mobiel/src/AdministratieKiezer.tsx)
  2. `apps/web/src/paginas/BankDownloadHulp.tsx` (boekhouderv3: ../apps/web/src/paginas/BankDownloadHulp.tsx)
  3. `apps/web/src/paginas/InkoopgoedkeuringPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/InkoopgoedkeuringPagina.tsx)
- **Modules met eigen script:** `tools/componenten/immersief/nieuw/lijst.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Gestaffeld inschuiven*; geen accent. Rijen schuiven bij het eerste tonen gestaffeld binnen, zoals de bestaande .anim-lijst-in (familie inhoud verschijnt). Nog gelijk te trekken: Hoogstens acht rijen, alleen bij het eerste tonen, nooit bij filteren (budgetregel 5).

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `lijst·1` | Gestaffeld inschuiven **(standaard)** | alleen CSS | `immersief/nieuw/lijst.mjs` | De rijen schuiven na elkaar rustig binnen (opacity en transform). Opnieuw afspelen toont de volgorde nogmaals. |
| `lijst·2` | Tijdlijn die zich opbouwt | alleen CSS | `immersief/nieuw/lijst.mjs` | Een lijn trekt zich van boven naar beneden en de stappen lichten na elkaar op. Gestippelde stappen wachten op u. |
| `lijst·3` | Zachte spot op de rij | CSS + gedeelde haak `data-im-spot` | `immersief/nieuw/lijst.mjs` | Een lichtblauwe gloed volgt de aanwijzer; bij toetsenbordfocus of aanraking staat de gloed er ook. |
| `lijst·4` | Vinkjes die zich aftekenen | eigen script (noemt `[aria-checked="true"]`, `im-x-lijst-rij`, `im-x-lijst-tel`, `im-x-lijst-vink`) | `immersief/nieuw/lijst.mjs` | Het vinkje wordt getekend en de tekst krijgt een doorhaling die inschuift; de stand staat ook als aria-checked. |
| `lijst·5` | Acties schuiven uit | alleen CSS | `immersief/nieuw/lijst.mjs` | De acties glijden zacht in bij hover, focus of tik; op een aanraakscherm staan ze altijd zichtbaar. |
| `lijst·6` | Glijdende selectie | eigen script (noemt `im-x-lijst-keuze`, `im-x-lijst-kies`, `im-x-lijst-tel`) | `immersief/nieuw/lijst.mjs` | Een zachte markering glijdt naar het gekozen item; de stand staat ook in aria-current en in de tekst eronder. |
| `lijst·7` | Uitklapbare items | alleen CSS | `immersief/nieuw/lijst.mjs` | Echte details en summary; de inhoud schuift zacht binnen en de pijl draait mee. Toetsenbord: Enter of spatie. |
| `lijst·8` | Voorstel van de assistent | eigen script (noemt `im-x-lijst-ja`, `im-x-lijst-nee`, `im-x-lijst-stat`, `im-x-lijst-terug`, `im-x-lijst-voorstel`) | `immersief/nieuw/lijst.mjs` | Een zachte veeg laat zien dat het een voorstel is. Accepteren maakt alleen een concept; boeken doet u zelf. |

<a id="maskerveld"></a>

### Maskerveld (nummerveld met vaste notatie) (`maskerveld`)

- **Soort:** bestaand component in `packages/ui`.
- **Catalogus:** [`componenten.html#maskerveld`](componenten.html#maskerveld).
- **Bron in `packages/ui`:**
  - [`packages/ui/src/componenten/Maskerveld.tsx`](../packages/ui/src/componenten/Maskerveld.tsx): `Maskerveld`; uitgevoerd via `packages/ui/src/index.ts`.
- **Gebruik in het product:** 2 bestanden importeren het uit `@boekhouder/ui`. Meeste treffers:
  - `apps/mobiel/src/MeerSchermen.tsx` (boekhouderv3: ../apps/mobiel/src/MeerSchermen.tsx) (2 treffers)
  - `apps/web/src/paginas/cloud/CloudVerkoopfacturen.tsx` (boekhouderv3: ../apps/web/src/paginas/cloud/CloudVerkoopfacturen.tsx) (2 treffers)
- **Modules met eigen script:** `tools/componenten/immersief/nieuw/maskerveld.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Spookmasker met resterende tekens*; geen accent. Het masker achter de tekens toont wat nog komt, zoals het datumveld (familie invoerhulp). Nog gelijk te trekken: Focus erft Invoerveld.

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `maskerveld·1` | Segmentbalk volgt de opbouw | eigen script (noemt `data-mv-badge`, `data-mv-fout`, `data-mv-fout-t`, `data-mv-hulp`, `data-mv-label`, `data-mv-ok`, `data-mv-seg`, `data-mv-tel`, `data-nw-mv`, `data-nw-mv-inp`) | `immersief/nieuw/maskerveld.mjs` | Onder het veld vult een balk per deel van het Nederlandse btw-id (land, 9 cijfers, B, 2 cijfers) zich terwijl u typt; een deel kleurt groen als het klaar is en rood bij het eerste teken dat er niet hoort. Een andere landcode dimt de balk en meldt dat alleen de algemene vorm telt. De tekst eronder telt de tekens, dus de balk is nooit de enige informatie. |
| `maskerveld·2` | Spookmasker met resterende tekens **(standaard)** | eigen script (noemt `data-mv-badge`, `data-mv-fout`, `data-mv-fout-t`, `data-mv-ghost`, `data-mv-hulp`, `data-mv-label`, `data-mv-ok`, `data-nw-mv`, `data-nw-mv-inp`) | `immersief/nieuw/maskerveld.mjs` | Achter de getypte tekens staat het masker van de notatie (NL, stippen, B, stippen) in dezelfde mono, zodat u ziet hoeveel er nog volgt. Het masker is aria-hidden en een echt veld blijft eronder; het masker krimpt per getypt teken en verdwijnt bij een andere landcode. |
| `maskerveld·3` | Soort wisselt label, regel en opbouw | eigen script (noemt `data-mv-badge`, `data-mv-fout`, `data-mv-fout-t`, `data-mv-hulp`, `data-mv-label`, `data-mv-notatie`, `data-mv-ok`, `data-mv-soort`, `data-nw-mv`, `data-nw-mv-inp`) | `immersief/nieuw/maskerveld.mjs` | Eén veld voor alle drie de soorten: een schuivende keuze met native keuzerondjes (pijltjes en Tab werken) wisselt label, hulptekst, toetsenbord en opbouw. Het veld wordt bij wisselen geleegd, zodat een btw-id nooit als KvK-nummer wordt gecontroleerd. |
| `maskerveld·4` | Elfproef rekent zichtbaar mee | eigen script (noemt `data-mv-badge`, `data-mv-elf`, `data-mv-elf-som`, `data-mv-fout`, `data-mv-fout-t`, `data-mv-hulp`, `data-mv-label`, `data-mv-ok`, `data-nw-mv`, `data-nw-mv-inp`) | `immersief/nieuw/maskerveld.mjs` | Alleen bij het BSN: onder het veld staat bij elk cijfer zijn gewicht (9 tot 2, en min 1 voor het laatste) en het product. De som loopt mee terwijl u typt en na negen cijfers staat er in woorden of de som deelbaar is door 11. Alles is gehele getallen. Het veld zelf keurt niets goed of af: dit blok toont de rekenwijze waarvan de hulptekst zegt dat de desktop haar toepast, en het voorbeeldnummer is verzonnen. Een voorstel. |
| `maskerveld·5` | KvK-nummer in vakjes | eigen script (noemt `data-mv-badge`, `data-mv-cellen`, `data-mv-fout`, `data-mv-fout-t`, `data-mv-geen-opmaak`, `data-mv-hulp`, `data-mv-label`, `data-mv-ok`, `data-nw-mv`, `data-nw-mv-inp`) | `immersief/nieuw/maskerveld.mjs` | Acht vakjes voor de acht cijfers van het KvK-nummer, met een tussenruimte na het vierde. Een leeg vakje toont een bleke nul; het volgende vakje licht op zodra het veld focus heeft. Een teken dat geen cijfer is kleurt rood en de melding eronder zegt het in woorden; een teken te veel verschijnt als één vakje met een plus en het aantal. Onder de vakjes staat een echt invoerveld (de tekst is onzichtbaar), dus plakken, schermlezer en toetsenbord werken gewoon. Alleen de vorm wordt gecontroleerd. |
| `maskerveld·6` | Foutteken aangewezen | eigen script (noemt `data-mv-badge`, `data-mv-fout`, `data-mv-fout-t`, `data-mv-hulp`, `data-mv-label`, `data-mv-ok`, `data-mv-wijs`, `data-mv-wijs-r`, `data-mv-wijs-t`, `data-nw-mv`, `data-nw-mv-inp`) | `immersief/nieuw/maskerveld.mjs` | Onder het veld staat het ingevoerde nummer teken voor teken; het eerste teken dat niet in de notatie past, krijgt een rode streep en de regel eronder noemt de plek en wat er hoort te staan ('Teken 7 past niet; hier hoort een cijfer'). Dat helpt vooral bij een lang nummer waarin een letter O voor een nul is ingetikt. De tekens na de fout zijn gedempt. Werkt voor btw-id, KvK-nummer en BSN; bij een andere landcode zegt de regel eerlijk dat er geen vaste opbouw is. |
| `maskerveld·7` | BSN verbergen en tonen | eigen script (noemt `data-mv-badge`, `data-mv-fout`, `data-mv-fout-t`, `data-mv-geen-opmaak`, `data-mv-hulp`, `data-mv-label`, `data-mv-ok`, `data-mv-oog`, `data-mv-verbergt`, `data-nw-mv`, `data-nw-mv-inp`) | `immersief/nieuw/maskerveld.mjs` | Een gevoelig nummer staat standaard verborgen (type=password); de oogknop is een echte schakelknop met aria-pressed en onthult de cijfers met een korte scherpstelling. Zodra de focus het veld verlaat, verbergt het zich weer. De tekst onder het veld is de huidige uitleg uit het personeelsscherm. |
| `maskerveld·8` | Voorbeeld op de factuur | eigen script (noemt `data-mv-badge`, `data-mv-fout`, `data-mv-fout-t`, `data-mv-hulp`, `data-mv-label`, `data-mv-ok`, `data-mv-uit`, `data-nw-mv`, `data-nw-mv-inp`) | `immersief/nieuw/maskerveld.mjs` | Het veld laat meteen zien hoe het nummer op de factuur komt te staan: in de kop verschijnt elke wijziging in de opgeschoonde vorm met een korte inktbeweging. Zo ziet u een typefout voordat u opslaat. Het blok is een voorbeeld; het echte document maakt de app bij het afdrukken; dit blok is alleen een voorbeeld. |

<a id="meer-uitleg"></a>

### Korte uitleg met ‘meer…’ (`meer-uitleg`)

- **Soort:** bestaand component in `packages/ui`.
- **Catalogus:** [`componenten.html#meer-uitleg`](componenten.html#meer-uitleg).
- **Bron in `packages/ui`:**
  - [`packages/ui/src/componenten/MeerUitleg.tsx`](../packages/ui/src/componenten/MeerUitleg.tsx): `MeerUitleg`; uitgevoerd via `packages/ui/src/index.ts`.
- **Gebruik in het product:** 20 bestanden importeren het uit `@boekhouder/ui`. Meeste treffers:
  - `apps/web/src/paginas/CryptoPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/CryptoPagina.tsx) (3 treffers)
  - `apps/web/src/paginas/AiGeheugenPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/AiGeheugenPagina.tsx) (1 treffer)
  - `apps/web/src/paginas/AiRolbeleidKaart.tsx` (boekhouderv3: ../apps/web/src/paginas/AiRolbeleidKaart.tsx) (1 treffer)
  - `apps/web/src/paginas/AnbiPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/AnbiPagina.tsx) (1 treffer)
  - `apps/web/src/paginas/BinnenkomendPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/BinnenkomendPagina.tsx) (1 treffer)
- **Modules met eigen script:** `tools/componenten/immersief/nieuw/meer-uitleg.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Pijltje dat meedraait*; geen accent. Een pijltje dat meedraait en tekst die zacht uitklapt is de vaste vorm van uitklappen (familie uitklappen).

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `meer-uitleg·1` | Pijltje dat meedraait **(standaard)** | eigen script (noemt `data-mu`, `data-mu-knop`, `data-mu-lab`, `data-mu-verberg`) | `immersief/nieuw/meer-uitleg.mjs` | Een rond pijltje draait mee met de stand en kleurt blauw als de tekst open is; de uitgeklapte tekst schuift zacht naar beneden en wordt zichtbaar. |
| `meer-uitleg·2` | Vervaagde regel in een telefoon | eigen script (noemt `data-mu`, `data-mu-knop`, `data-mu-lab`) | `immersief/nieuw/meer-uitleg.mjs` | De volledige tekst staat er al, maar twee regels zijn zichtbaar en lopen vervaagd uit; ‘meer…’ toont alles. Hier in de telefoonvorm, de knop staat in een eigen rij van 44px. |
| `meer-uitleg·3` | Pil met plusje en rimpel | eigen script (noemt `data-mu`, `data-mu-knop`, `data-mu-lab`, `data-mu-verberg`); haken `data-im-rimpel` | `immersief/nieuw/meer-uitleg.mjs` | De knop is een zachte pil met een plusje dat bij openen in een minteken overgaat; een rimpel loopt over de pil op de plek van de klik of tik. |
| `meer-uitleg·4` | Accentlijn die zich optrekt | eigen script (noemt `data-mu`, `data-mu-knop`, `data-mu-lab`, `data-mu-verberg`) | `immersief/nieuw/meer-uitleg.mjs` | De uitgeklapte tekst staat in een licht blauw vlak; een accentlijn aan de linkerkant trekt zich van boven naar beneden op. Zonder beweging staat de lijn er direct. |
| `meer-uitleg·5` | Scherpstellen | eigen script (noemt `data-mu`, `data-mu-knop`, `data-mu-lab`, `data-mu-verberg`) | `immersief/nieuw/meer-uitleg.mjs` | De uitgeklapte tekst komt zin voor zin uit de vaagte tevoorschijn (opacity en een kleine vervaging op de zinnen), zodat het oog de tekst volgt. Blijvend: de eerste zin staat vetter en donkerder als kernzin, ook zonder beweging. |
| `meer-uitleg·6` | Onderlade in een telefoon | eigen script (noemt `data-mu`, `data-mu-esc`, `data-mu-knop`, `data-mu-lab`, `data-mu-sluit`, `data-mu-verberg`) | `immersief/nieuw/meer-uitleg.mjs` | Op een telefoon schuift de rest van de uitleg als lade omhoog; de achtergrond dimt licht. Bij openen gaat de focus naar ‘Sluiten’ (de lade ligt over ‘meer…’); ‘Sluiten’ en Escape sluiten de lade en zetten de focus terug op ‘meer…’. |
| `meer-uitleg·7` | Samenvatting met aantal punten | eigen script (noemt `data-mu`, `data-mu-knop`, `data-mu-lab`, `data-mu-verberg`) | `immersief/nieuw/meer-uitleg.mjs` | De knop meldt hoeveel punten erachter staan; de uitgeklapte tekst is een kort lijstje met vinkjes dat punt voor punt verschijnt. |
| `meer-uitleg·8` | Kaart met lichtvlek | eigen script (noemt `data-mu`, `data-mu-knop`, `data-mu-lab`, `data-mu-verberg`); haken `data-im-spot` | `immersief/nieuw/meer-uitleg.mjs` | De uitleg staat in een kaart met een zachte lichtvlek die de aanwijzer volgt; de vlek is er alleen bij aanwijzen, focus of tik; de open stand blijft herkenbaar aan de blauwe rand. |

<a id="meldingencentrum"></a>

### Meldingenbel en -centrum (`meldingencentrum`)

- **Soort:** kandidaat-component, bestaat nog niet in `packages/ui`.
- **Catalogus:** [`componenten.html#meldingencentrum`](componenten.html#meldingencentrum).
- **Bron in `packages/ui`:** bestaat nog niet in `packages/ui`.
- **Inventaris:** [`COMPONENTEN-STANDAARDISATIE.md`](COMPONENTEN-STANDAARDISATIE.md) §5.13, prioriteit MIDDEL.
- **Bestaand bouwsel:** `apps/web/src/paginas/MeldingenPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/MeldingenPagina.tsx).
- **Losse bouwsels (inventaris):** niet geteld (geen zoekpatroon).
- **Gebruikscontrole:** geen regel (geen zoekpatroon in de inventaris).
- **Eerst vervangen:**
  1. `apps/web/src/paginas/MeldingenPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/MeldingenPagina.tsx)
  2. `apps/web/src/app/App.tsx` (boekhouderv3: ../apps/web/src/app/App.tsx)
- **Modules met eigen script:** `tools/componenten/immersief/nieuw/meldingencentrum.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Rollende teller*; geen accent. De teller rolt naar de nieuwe stand, zoals elke teller; een slingerende bel is afleidend (ANIMATIES-FO §7.1 #71). Nog gelijk te trekken: Het centrum zelf is modaal (MC-VENSTER-1) en komt binnen zoals Dialoog 'Schalen vanuit de knop'.

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `meldingencentrum·1` | Slingerbel | eigen script (noemt `data-im-x-mc-nieuw`) | `immersief/nieuw/meldingencentrum.mjs` | Bij een nieuwe melding slingert de bel kort uit (één keer, vanuit het ophangpunt) en de teller springt op; een kleine vooruitblik onder de bel noemt de melding en verdwijnt na 4,5 s. Alleen transform en opacity. |
| `meldingencentrum·2` | Popover uit de bel | eigen script (noemt `[aria-expanded="true"]`, `[href]`, `data-im-x-mc-bel`, `im-open`) | `immersief/nieuw/meldingencentrum.mjs` | Het paneel groeit uit de bel (schaal en doorzichtigheid vanaf het ophangpunt) en de meldingen schuiven één voor één in. Tik op de bel om te sluiten en te openen; Escape sluit en geeft de focus terug. |
| `meldingencentrum·3` | Deadline-ring | eigen script (noemt `data-im-x-mc-herinner`) | `immersief/nieuw/meldingencentrum.mjs` | De eerstvolgende aangifte staat vast bovenaan; de ring loopt vloeiend naar het verstreken deel van het tijdvak (een @property-waarde). De termijn komt van de rekenkern; verzenden blijft altijd een handeling van u. |
| `meldingencentrum·4` | Tijdlijn per dag | eigen script (noemt `[tabindex]`, `data-im-x-mc-dag`) | `immersief/nieuw/meldingencentrum.mjs` | Een tijdlijn tekent zich per dag; de daglabels blijven bovenaan staan terwijl u scrolt, met per dag een knop om alles van die dag als gelezen te markeren. Ongelezen punten zijn gevuld én de titel is vet. |
| `meldingencentrum·5` | Telefoon: vegen | eigen script (noemt `data-im-x-mc-gelezen`) | `immersief/nieuw/meldingencentrum.mjs` | Volledig scherm op de telefoon. Veeg een melding naar links om haar als gelezen (of weer ongelezen) te markeren; de eerste melding wijst het gebaar één keer voor. Elke melding heeft dezelfde handeling als knop, voor toetsenbord en schermlezer. |
| `meldingencentrum·6` | Telefoon: lade | eigen script (noemt `[tabindex='-1']`, `[tabindex]`, `data-im-x-mc-bel`, `data-im-x-mc-eerst`, `data-im-x-mc-sluit`) | `immersief/nieuw/meldingencentrum.mjs` | Tik op de bel: de meldingen schuiven als lade van onderen in, met de app gedimd erachter. Sluiten met de knop, een tik op de achtergrond of Escape; de focus gaat terug naar de bel. |
| `meldingencentrum·7` | Rollende teller **(standaard)** | eigen script (noemt `data-im-x-mc-alles`) | `immersief/nieuw/meldingencentrum.mjs` | Alles als gelezen: de teller rolt cijfer voor cijfer terug naar nul en verdwijnt, de ongelezen stippen doven één voor één van boven naar onder. De knop zet het voor de demo terug. |
| `meldingencentrum·8` | Volgorde van de assistent | eigen script (noemt `data-im-x-mc-orden`) | `immersief/nieuw/meldingencentrum.mjs` | De assistent stelt een volgorde voor op titel, ernst en datum; u past haar toe met één klik. De meldingen glijden naar hun plek (FLIP met transform) en krijgen een rangnummer. Er verandert niets aan de meldingen zelf en de termijnen komen van de rekenkern. |

**Met diepte (2).** Lagen, schaduw en hoogte; dezelfde inhoud en bediening als hierboven.

| Code | Variant | Bron | Wat het doet |
|---|---|---|---|
| `meldingencentrum·D1` | Zwevend meldingenpaneel | `immersief/diepte/meldingencentrum.mjs` | Het paneel zweeft op niveau 3 naast en boven de pagina op niveau 1: de blokken blijven links ervan zichtbaar, zodat de laagrelatie in rust te zien is. In het donkere thema zit de hoogte in een lichtere toon en een lichtere rand, omdat een schaduw daar wegvalt. De meldingen zijn kaarten die bij aanwijzen of focus een niveau omhoog komen. Gebruik dit op het bureaublad voor de bel in de kopbalk. Bel, Sluiten of Escape sluit het paneel en zet de focus terug op de bel; Gelezen markeert één melding en verlaagt de teller. |
| `meldingencentrum·D2` | Onderblad met sluier | `immersief/diepte/meldingencentrum.mjs` | Anders dan de lade zonder diepte werkt dit blad met drie lagen: een getinte sluier over de pagina, het blad op niveau 4 en daarin ongelezen meldingen verhoogd en gelezen of eerdere meldingen in een verzonken goot. De teller wordt kritiek bij een ongelezen blokkerende melding. De schaduw van het blad valt omhoog klein en omlaag breed (lichtbron boven); de sluier en de lichtere toon in donker dragen de hoogte. Wat erachter ligt is niet meer te bedienen. Escape, Sluiten of tikken op de sluier sluit het blad en zet de focus terug op de bel. |

<a id="menu"></a>

### Menu (dropdown) (`menu`)

- **Soort:** kandidaat-component, bestaat nog niet in `packages/ui`.
- **Catalogus:** [`componenten.html#menu`](componenten.html#menu).
- **Bron in `packages/ui`:** bestaat nog niet in `packages/ui`.
- **Inventaris:** [`COMPONENTEN-STANDAARDISATIE.md`](COMPONENTEN-STANDAARDISATIE.md) §5.19, prioriteit MIDDEL.
- **Bestaand bouwsel:** `apps/web/src/app/BestandMenu.tsx` (boekhouderv3: ../apps/web/src/app/BestandMenu.tsx).
- **Losse bouwsels (inventaris):** 9 bestanden.
- **Gebruikscontrole:** niveau *meldt*; nu 8 bestanden met het patroon `role=["']menu["']\|aria-haspopup`, basislijn 7.
- **Eerst vervangen:**
  1. `apps/web/src/app/BestandMenu.tsx` (boekhouderv3: ../apps/web/src/app/BestandMenu.tsx)
  2. `apps/web/src/app/Commandopalet.tsx` (boekhouderv3: ../apps/web/src/app/Commandopalet.tsx)
  3. `apps/web/src/app/IkWil.tsx` (boekhouderv3: ../apps/web/src/app/IkWil.tsx)
- **Modules met eigen script:** `tools/componenten/immersief/nieuw/menu.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Ontvouwen vanuit de knop*; geen accent. Het menu groeit uit de hoek van zijn knop (familie overlay). Nog gelijk te trekken: Schaduw van niveau 3 zoals 'Zwevend paneel met hoger submenu'; 280 ms wordt 200 ms.

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `menu·1` | Ontvouwen vanuit de knop **(standaard)** | eigen script (noemt `[aria-expanded=true]`, `[aria-haspopup=menu]`, `[id$='-k']`, `[role=menu]`, `[role=menuitem]`, `[role=none]`) | `immersief/nieuw/menu.mjs` | Het menu groeit vanuit de hoek van de knop (schaal en doorzichtigheid, 280 ms) en de items komen 20 ms na elkaar op; de pijl in de knop draait mee. Sluit en open het met de knop om het opnieuw te zien. |
| `menu·2` | Glijdende markering | eigen script (noemt `[aria-expanded=true]`, `[aria-haspopup=menu]`, `[id$='-k']`, `[role=menu]`, `[role=menuitem]`, `[role=none]`, `data-vast`) | `immersief/nieuw/menu.mjs` | Eén zachte markering glijdt naar het item met de focus of onder de aanwijzer (alleen transform), zodat de positie bij snel pijlen leesbaar blijft. |
| `menu·3` | Snelkeuze met letters | eigen script (noemt `[aria-expanded=true]`, `[aria-haspopup=menu]`, `[id$='-k']`, `[role=menu]`, `[role=menuitem]`, `[role=none]`, `data-vast`) | `immersief/nieuw/menu.mjs` | De eerste letter van elk item is onderstreept. Typ in het geopende menu B, O, N of A: de focus springt erheen en het item licht kort op. Werkt in elk menu; deze variant maakt het zichtbaar. |
| `menu·4` | Gevaar met tweede stap | eigen script (noemt `[aria-expanded=true]`, `[aria-haspopup=menu]`, `[id$='-k']`, `[role=menu]`, `[role=menuitem]`, `[role=none]`, `data-vast`) | `immersief/nieuw/menu.mjs` | Concept verwijderen vraagt een tweede keuze op dezelfde plek: het item wordt rood gevuld vanuit links en vraagt ‘Ja, concept definitief verwijderen’. Esc of een ander item annuleert. Geen extra dialoog, wel een bewuste handeling. |
| `menu·5` | Submenu als schuifpaneel | eigen script (noemt `[aria-expanded=true]`, `[aria-haspopup=menu]`, `[id$='-k']`, `[inert]`, `[role=menu]`, `[role=menuitem]`, `[role=none]`, `data-schuif`, `data-terug`, `data-vast`) | `immersief/nieuw/menu.mjs` | Het submenu schuift het hoofdmenu opzij in plaats van ernaast uit te klappen; het werkt daardoor op elke breedte. Terug bovenaan, pijl links of Esc schuift terug. |
| `menu·6` | Telefoon: blad met handgreep | eigen script (noemt `[aria-expanded=true]`, `[aria-haspopup=menu]`, `[id$='-k']`, `[role=menu]`, `[role=menuitem]`, `[role=none]`, `data-sluit`, `data-vast`) | `immersief/nieuw/menu.mjs` | Het blad veert van onderen omhoog (420 ms, alleen transform) met een handgreep en een gedimde achtergrond. Open en sluit het met de knop met de drie puntjes. |
| `menu·7` | Rijmenu met verankering | eigen script (noemt `[aria-expanded=true]`, `[aria-haspopup=menu]`, `[id$='-k']`, `[role=menu]`, `[role=menuitem]`, `[role=none]`, `data-vast`) | `immersief/nieuw/menu.mjs` | Zolang het menu open is, blijft de rij gemarkeerd met een blauwe zijlijn en wijst een klein puntje van het menu naar de knop, zodat zichtbaar is bij welke factuur de acties horen. |
| `menu·8` | Telefoon: snelmenu uit de plusknop | eigen script (noemt `[aria-expanded=true]`, `[aria-haspopup=menu]`, `[id$='-k']`, `[role=menu]`, `[role=menuitem]`, `[role=none]`) | `immersief/nieuw/menu.mjs` | De zwevende knop Nieuw opent een kort menu dat omhoog uit de knop opkomt, binnen duimbereik; het plusteken draait naar een kruis. Alleen acties die een concept maken; er wordt niets geboekt. |

**Met diepte (2).** Lagen, schaduw en hoogte; dezelfde inhoud en bediening als hierboven.

| Code | Variant | Bron | Wat het doet |
|---|---|---|---|
| `menu·D1` | Zwevend paneel met hoger submenu | `immersief/diepte/menu.mjs` | Het menu zweeft op niveau 3 en schaalt uit de hoek van de knop (260 ms). Het submenu Exporteren als ligt een laag hoger (niveau 4, sterkere schaduw, donkerder rand) over het hoofdmenu; dat zakt weg onder een lichte sluier. De knop tilt bij aanwijzen en focus. Klik op een item, Esc of de knop om te bedienen. |
| `menu·D2` | Rijmenu: rij omhoog, rest onder sluier | `immersief/diepte/menu.mjs` | De factuurrij waarvan het menu openstaat komt een stap omhoog (niveau 2) en het menu zweeft erboven op niveau 3, terwijl de overige rijen onder een lichte sluier liggen. Zo blijft zichtbaar bij welke factuur de acties horen. Kies een andere drie-puntjesknop om de rij te wisselen; Esc of een tik ernaast sluit. |

<a id="onbekend-waarde"></a>

### Onbekende waarde (`onbekend-waarde`)

- **Soort:** kandidaat-component, bestaat nog niet in `packages/ui`.
- **Catalogus:** [`componenten.html#onbekend-waarde`](componenten.html#onbekend-waarde).
- **Bron in `packages/ui`:** bestaat nog niet in `packages/ui`.
- **Inventaris:** [`COMPONENTEN-STANDAARDISATIE.md`](COMPONENTEN-STANDAARDISATIE.md) (geen eigen paragraaf), prioriteit HOOG.
- **Bestaand bouwsel:** geen eenmalig bouwsel (het element is overal los gebouwd).
- **Losse bouwsels (inventaris):** 58 bestanden.
- **Gebruikscontrole:** niveau *telt*; nu 66 bestanden met het patroon `["'>]Onbekend["'<]\|"ONBEKEND"\|\?\?\s*"—"`, basislijn 54.
- **Eerst vervangen:**
  1. `apps/web/src/paginas/KasPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/KasPagina.tsx)
  2. `apps/web/src/paginas/VasteActivaPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/VasteActivaPagina.tsx)
  3. `apps/web/src/gemeenschap/ActieKaart.tsx` (boekhouderv3: ../apps/web/src/gemeenschap/ActieKaart.tsx)
- **Modules met eigen script:** `tools/componenten/immersief/nieuw/onbekend-waarde.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Waarom-uitklap*; geen accent. De reden achter 'Waarom?' maakt een onbekende waarde begrijpelijk zonder beweging (familie uitklappen).

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `onbekend-waarde·1` | Waarom-uitklap **(standaard)** | eigen script (noemt `im-x-onbekend-waarde-waarom`, `nw-onbekend-waarde-glyph`, `nw-onbekend-waarde-onbekend`, `nw-onbekend-waarde-vak`, `nw-onbekend-waarde-w`) | `immersief/nieuw/onbekend-waarde.mjs` | De reden zit achter Waarom? in dezelfde regel. Werkt met tik, Enter en spatie; de knop meldt aria-expanded. |
| `onbekend-waarde·2` | Leeg peilspoor | eigen script (noemt `nw-onbekend-waarde-glyph`, `nw-onbekend-waarde-onbekend`, `nw-onbekend-waarde-tel`, `nw-onbekend-waarde-w`) | `immersief/nieuw/onbekend-waarde.mjs` | Naast een gevuld spoor toont het onbekende kerncijfer een gearceerd, leeg spoor: geen voortgang van nul, maar geen peil. Telefoonvorm. |
| `onbekend-waarde·3` | Hiaten in een tabel | eigen script (noemt `data-onbekend`, `im-x-onbekend-waarde-filter`, `im-x-onbekend-waarde-meld`, `nw-onbekend-waarde-glyph`, `nw-onbekend-waarde-onbekend`, `nw-onbekend-waarde-uitleg`, `nw-onbekend-waarde-vak`, `nw-onbekend-waarde-w`) | `immersief/nieuw/onbekend-waarde.mjs` | Gearceerde cellen en een totaal dat onbekend blijft zolang een regel onbekend is: het totaal telt de onbekende regels niet als nul. |
| `onbekend-waarde·4` | Saldo bepalen | eigen script (noemt `im-x-onbekend-waarde-bepaal`, `im-x-onbekend-waarde-uitkomst`, `nw-onbekend-waarde-glyph`, `nw-onbekend-waarde-groot`, `nw-onbekend-waarde-onbekend`, `nw-onbekend-waarde-uitleg`, `nw-onbekend-waarde-vak`, `nw-onbekend-waarde-w`) | `immersief/nieuw/onbekend-waarde.mjs` | Onbekend wordt pas een bedrag nadat de rekenkern het heeft berekend, in gehele centen. In deze demo wordt de rekenkern nagebootst met vaste bedragen (de vier bedragen staan bij de uitkomst). De knop Uitkomst wissen zet het terug. |
| `onbekend-waarde·5` | Soort kiezen | eigen script (noemt `[aria-pressed=true]`, `data-soort`, `im-x-onbekend-waarde-keuze`, `im-x-onbekend-waarde-tekst`, `im-x-onbekend-waarde-wissel`, `nw-onbekend-waarde-glyph`, `nw-onbekend-waarde-groot`, `nw-onbekend-waarde-onbekend`, `nw-onbekend-waarde-uitleg`, `nw-onbekend-waarde-vak`, `nw-onbekend-waarde-w`) | `immersief/nieuw/onbekend-waarde.mjs` | De drie soorten naast elkaar te vergelijken op dezelfde plek: tekst, pictogram en omtrek wisselen vloeiend. |
| `onbekend-waarde·6` | Lade op de telefoon | eigen script (noemt `im-x-onbekend-waarde-dicht`, `im-x-onbekend-waarde-lade`, `im-x-onbekend-waarde-open`, `nw-onbekend-waarde-glyph`, `nw-onbekend-waarde-onbekend`, `nw-onbekend-waarde-tel`, `nw-onbekend-waarde-uitleg`, `nw-onbekend-waarde-vak`, `nw-onbekend-waarde-w`) | `immersief/nieuw/onbekend-waarde.mjs` | Op een telefoon past de uitleg niet naast de waarde: een lade onderin opent na een tik, sluit met een knop of Escape en geeft de focus terug. |
| `onbekend-waarde·7` | Oorzaakketen | eigen script (noemt `im-x-onbekend-waarde-oorzaak`, `im-x-onbekend-waarde-verbinding`, `nw-onbekend-waarde-glyph`, `nw-onbekend-waarde-onbekend`, `nw-onbekend-waarde-vak`, `nw-onbekend-waarde-w`) | `immersief/nieuw/onbekend-waarde.mjs` | Onbekend plant zich voort: het resultaat wordt niet berekend met kosten van nul. Toon oorzaak markeert de bron en legt het uit. |
| `onbekend-waarde·8` | Geen recht aanvragen | eigen script (noemt `im-x-onbekend-waarde-status`, `im-x-onbekend-waarde-vraag`, `nw-onbekend-waarde-geenrecht`, `nw-onbekend-waarde-glyph`, `nw-onbekend-waarde-vak`, `nw-onbekend-waarde-w`) | `immersief/nieuw/onbekend-waarde.mjs` | De vorm van de gegevens is zichtbaar, de waarden niet. Het aanvragen van toegang is een voorstel dat het product nog niet heeft; de knop laat alleen zien hoe het zou kunnen werken en verstuurt niets. |

<a id="ontwerpschaal"></a>

### Ontwerpschalen (schaduw, afronding, ruimte, lagen) (`ontwerpschaal`)

- **Soort:** kandidaat-component, bestaat nog niet in `packages/ui`.
- **Catalogus:** [`componenten.html#ontwerpschaal`](componenten.html#ontwerpschaal).
- **Bron in `packages/ui`:** bestaat nog niet in `packages/ui`.
- **Inventaris:** [`COMPONENTEN-STANDAARDISATIE.md`](COMPONENTEN-STANDAARDISATIE.md) (geen eigen paragraaf), prioriteit LAAG.
- **Bestaand bouwsel:** geen eenmalig bouwsel (het element is overal los gebouwd).
- **Losse bouwsels (inventaris):** 12 bestanden.
- **Gebruikscontrole:** niveau *telt*; nu 16 bestanden met het patroon `\bshadow-(sm\|md\|lg\|xl\|2xl)\b`, basislijn 9.
- **Eerst vervangen:**
  1. `apps/web/src/app/BestandMenu.tsx` (boekhouderv3: ../apps/web/src/app/BestandMenu.tsx)
  2. `apps/web/src/app/LokaleAi.tsx` (boekhouderv3: ../apps/web/src/app/LokaleAi.tsx)
  3. `apps/web/src/app/formulierWerkbalk.tsx` (boekhouderv3: ../apps/web/src/app/formulierWerkbalk.tsx)
- **Modules met eigen script:** `tools/componenten/immersief/nieuw/ontwerpschaal.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Niveaukiezer*; geen accent. De Niveaukiezer volgt de familieregel Optillen en diepte (rustig vlak, alleen de gekozen stap krijgt schaduw in 200 ms, geen aanwijzereffect); Stapel met diepte is een enkel decoratief accent voor een uitlegscherm.

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `ontwerpschaal·1` | Niveaukiezer **(standaard)** | eigen script (noemt `im-x-os-kaart`) | `immersief/nieuw/ontwerpschaal.mjs` | De kaart blijft op zijn plek; alleen de schaduw vloeit in 200 ms in. Kies met de pijltoetsen of een tik. Dit is de rustige standaard: functioneel, zonder aanwijzereffect. |
| `ontwerpschaal·2` | Tokennaam kopiëren | eigen script (noemt `data-os-kopie`, `data-os-kopie-status`, `im-x-ontwerpschaal-kopie`) | `immersief/nieuw/ontwerpschaal.mjs` | Een tik kopieert var(--naam); op de plek van de knop tekent zich een vinkje en na enkele seconden keert alles terug. Lukt het klembord niet (bijvoorbeeld zonder toestemming), dan zegt de regel eronder dat in gewone taal. |
| `ontwerpschaal·3` | Afronding live | eigen script (noemt `data-os-rand`, `data-os-rand-uit`, `im-x-ontwerpschaal-rand`, `im-x-os-kaart`) | `immersief/nieuw/ontwerpschaal.mjs` | Sleep of gebruik de pijltoetsen: de kaart krijgt de gekozen afronding en de regel eronder noemt de klasse. Het voorbeeld verandert alleen mee met de invoer. De volledig ronde trede gebruikt hier 40 px, zodat de overgang gelijkmatig loopt; de klasse rounded-full is in de app 9999 px. |
| `ontwerpschaal·4` | Ruimte als zone | eigen script (noemt `im-x-os-kaart`) | `immersief/nieuw/ontwerpschaal.mjs` | Kies een tree: de kaart krijgt die binnenruimte en de zone eromheen kleurt zacht blauw, zodat je de maat ziet in plaats van leest. Verspringt direct, zonder animatie. |
| `ontwerpschaal·5` | Lagen uit elkaar | CSS + gedeelde haak `data-im-wissel` | `immersief/nieuw/ontwerpschaal.mjs` | In rust liggen de lagen als een waaier op elkaar, elk met een leesbare rand; de knop schuift ze in 280 ms uit elkaar. Aangeduid met aria-pressed; de lijst blijft onder en boven dezelfde volgorde houden. |
| `ontwerpschaal·6` | Licht en donker naast elkaar | CSS + gedeelde haak `data-im-wissel` | `immersief/nieuw/ontwerpschaal.mjs` | Eén schakelaar wisselt de tokens van licht naar donker; kleuren vloeien in 220 ms over op dezelfde plek. De tekst eronder past mee, zodat het niet alleen aan kleur blijkt. |
| `ontwerpschaal·7` | Stapel met diepte | CSS + gedeelde haak `data-im-tilt`, `data-im-wissel` | `immersief/nieuw/ontwerpschaal.mjs` | Decoratief: vier kaarten tonen de niveaus als echte diepte. De stapel kantelt licht met de aanwijzer; de knop kantelt hem vast voor toetsenbord en aanraking. |
| `ontwerpschaal·8` | Trap bij eerste tonen | eigen script (noemt `data-os-trap`, `im-x-ontwerpschaal-trap`, `im-x-os-trap`) | `immersief/nieuw/ontwerpschaal.mjs` | Bij het eerste tonen komen de vier niveaus na elkaar binnen, samen in ongeveer 700 ms, en staan daarna stil. De knop Toon de niveaus speelt de trap opnieuw af; zonder animatie staan ze er direct. |

<a id="opgemaakte-tekst"></a>

### Opgemaakte leestekst (`opgemaakte-tekst`)

- **Soort:** kandidaat-component, bestaat nog niet in `packages/ui`.
- **Catalogus:** [`componenten.html#opgemaakte-tekst`](componenten.html#opgemaakte-tekst).
- **Bron in `packages/ui`:** bestaat nog niet in `packages/ui`.
- **Inventaris:** [`COMPONENTEN-STANDAARDISATIE.md`](COMPONENTEN-STANDAARDISATIE.md) (geen eigen paragraaf), prioriteit MIDDEL.
- **Bestaand bouwsel:** geen eenmalig bouwsel (het element is overal los gebouwd).
- **Losse bouwsels (inventaris):** niet geteld (geen zoekpatroon).
- **Gebruikscontrole:** geen regel (geen zoekpatroon in de inventaris).
- **Eerst vervangen:**
  1. `apps/web/src/hulp/handleiding.json` (boekhouderv3: ../apps/web/src/hulp/handleiding.json)
  2. `apps/web/src/gemeenschap/PrivacyPage.tsx` (boekhouderv3: ../apps/web/src/gemeenschap/PrivacyPage.tsx)
  3. [`packages/ui/src/componenten/HulpPaneel.tsx`](../packages/ui/src/componenten/HulpPaneel.tsx)
- **Modules met eigen script:** `tools/componenten/immersief/nieuw/opgemaakte-tekst.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Kopanker met kopieerlink*; geen accent. Het kopanker volgt de familieregel geslaagd (vinkje met tekst op de plek van de handeling, daarna terug) en is functioneel en subtiel; het citaat is het enige accent omdat de balk eenmalig groeit en daarna stilstaat.

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `opgemaakte-tekst·1` | Kopanker met kopieerlink **(standaard)** | eigen script (noemt `[id]`, `data-ot-anker`, `data-ot-melding`) | `immersief/nieuw/opgemaakte-tekst.mjs` | Bij elke kop staat een knop van 44 px (ook zonder aanwijzer, op halve sterkte) die de link naar de kop kopieert. Op de plek van de handeling tekent een vinkje zich en staat korte tekst; na enkele seconden keert alles terug. Lukt kopiëren niet, dan staat er Kopiëren mislukt. |
| `opgemaakte-tekst·2` | Meelopende inhoudsopgave | eigen script (noemt `[id]`, `data-ot-scroll`, `data-ot-spring`, `data-ot-toc`) | `immersief/nieuw/opgemaakte-tekst.mjs` | Terwijl de lezer door de tekst scrolt, glijdt de markering in de inhoudsopgave naar de kop die in beeld is; een klik scrolt naar die kop. Op een smalle kaart staat de opgave boven de tekst en markeert alleen de actieve plek. Het scrollen is gewoon scrollen: de pagina zelf beweegt niet. Hetzelfde idee als de variant Glijdende markering van de sectie Inhoudsopgave, hier voor de koppen van één leestekst; in het product is dat één patroon. |
| `opgemaakte-tekst·3` | Leesvoortgang | eigen script (noemt `[id]`, `[role=progressbar]`, `data-ot-pct`, `data-ot-scroll`, `data-ot-voortgang`) | `immersief/nieuw/opgemaakte-tekst.mjs` | Een dunne balk boven de tekst groeit mee met het lezen en een regel noemt het percentage en de resterende leestijd, berekend uit het aantal woorden in het leesgebied (200 woorden per minuut). De balk beweegt alleen terwijl de lezer scrolt; de waarde staat ook als tekst en in aria-valuenow. |
| `opgemaakte-tekst·4` | Afkorting met uitleg | eigen script (noemt `[aria-expanded=true]`, `[id]`, `data-ot-afk`, `data-ot-afkvak`, `data-ot-sluit`) | `immersief/nieuw/opgemaakte-tekst.mjs` | De afkorting is een knop. Een tik of Enter toont de volledige naam en een korte uitleg onder de alinea; de uitleg komt met een korte vervaging en schaal uit zijn knop. Er is steeds één open; Escape of de sluitknop sluit en geeft de focus terug. Werkt dus ook waar title niet te zien is. |
| `opgemaakte-tekst·5` | Leesmaat en lettergrootte | eigen script (noemt `[name$='-breedte']`, `[name$='-groot']`, `data-ot-maatmeld`, `data-ot-maattekst`, `data-ot-maatvak`) | `immersief/nieuw/opgemaakte-tekst.mjs` | De lezer kiest de regelbreedte (ongeveer 50, 68 of 85 tekens) en de lettergrootte (16, 18 of 20 px). De tekst vloeit kort over (150 ms) en een regel noemt wat er nu staat; is het scherm smaller dan de gekozen regelbreedte, dan zegt de regel dat de breedte door het scherm wordt begrensd. Echte keuzerondjes in een fieldset, met toetsenbordbediening met de pijltjestoetsen. |
| `opgemaakte-tekst·6` | Tabel met sorteerkoppen | eigen script (noemt `data-ot-sort`, `data-ot-sortmeld`, `data-ot-sortvak`) | `immersief/nieuw/opgemaakte-tekst.mjs` | Een kopknop sorteert de kolom oplopend of aflopend; aria-sort zegt in welke richting en het pijltje draait mee. De rijen schuiven naar hun nieuwe plek. De sortering rekent met gehele centen en het totaal blijft staan. |
| `opgemaakte-tekst·7` | Citaat met groeiende balk | alleen CSS | `immersief/nieuw/opgemaakte-tekst.mjs` | Eenmaal bij het in beeld komen groeit de accentbalk van boven naar beneden en verschijnt de bron erna. Dit duurt samen hoogstens een halve seconde; daarna staat alles stil. De tekst zelf staat er direct. |
| `opgemaakte-tekst·8` | Tekenende onderlijn | alleen CSS | `immersief/nieuw/opgemaakte-tekst.mjs` | Een kop met een lijn die zich eenmaal tekent (0,6 seconde) en daarna stilstaat. Puur decoratief: zonder de lijn staat dezelfde informatie er nog. Bij verminderde beweging staat de lijn direct. |

<a id="periodekiezer"></a>

### Periodekiezer (`periodekiezer`)

- **Soort:** kandidaat-component, bestaat nog niet in `packages/ui`.
- **Catalogus:** [`componenten.html#periodekiezer`](componenten.html#periodekiezer).
- **Bron in `packages/ui`:** bestaat nog niet in `packages/ui`.
- **Inventaris:** [`COMPONENTEN-STANDAARDISATIE.md`](COMPONENTEN-STANDAARDISATIE.md) (geen eigen paragraaf), prioriteit HOOG.
- **Bestaand bouwsel:** [`packages/ui/src/componenten/Periodekiezer.tsx`](../packages/ui/src/componenten/Periodekiezer.tsx).
- **Losse bouwsels (inventaris):** 29 bestanden.
- **Gebruikscontrole:** niveau *meldt*; nu 37 bestanden met het patroon `<(?:select\|Keuzelijst)\b[^<]*?value=\{\w*(?:[Jj]aar\|[Pp]eriode\|[Tt]ijdvak\|[Mm]aand)\w*\}\|opties=\{[^}]*\b(?:jaren\|boekjaren)\.map\(`, basislijn 28.
- **Eerst vervangen:**
  1. [`packages/ui/src/componenten/Periodekiezer.tsx`](../packages/ui/src/componenten/Periodekiezer.tsx)
  2. `apps/mobiel/src/MeerSchermen.tsx` (boekhouderv3: ../apps/mobiel/src/MeerSchermen.tsx)
  3. `apps/web/src/paginas/VrijwilligersPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/VrijwilligersPagina.tsx)
- **Modules met eigen script:** `tools/componenten/immersief/nieuw/periodekiezer.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Stapper met glijdend jaartal*; geen accent. Het jaartal glijdt in de richting van de stap: men ziet of men vooruit of terug gaat (familie actieve plek). Nog gelijk te trekken: Een afgesloten jaar toont het slot van 'Slot bij afgesloten jaar', zonder klikbeweging.

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `periodekiezer·1` | Stapper met glijdend jaartal **(standaard)** | eigen script (noemt `[disabled]`, `data-x-pk-stap`, `data-x-stap`, `data-x-stapstatus`, `nw-periodekiezer-ic`, `nw-periodekiezer-veld`) | `immersief/nieuw/periodekiezer.mjs` | Pijlknoppen naast de keuzelijst stappen een jaar terug of vooruit; het jaartal glijdt in de richting van de stap. De keuzelijst blijft bruikbaar en de grenzen schakelen de knop uit. |
| `periodekiezer·2` | Jaarstrook | eigen script (noemt `im-x-periodekiezer-beugel`, `nw-periodekiezer-ic`) | `immersief/nieuw/periodekiezer.mjs` | Vier jaren als gesegmenteerde strook (echte radiogroep): een witte pil schuift onder het gekozen jaar. Afgesloten jaren dragen een slot, en de regel eronder zegt in tekst wat dat betekent. |
| `periodekiezer·3` | Maandraster | eigen script (noemt `data-x-mjaar`, `data-x-mstatus`, `im-x-periodekiezer-beugel`, `im-x-periodekiezer-raster`, `nw-periodekiezer-ic`, `nw-periodekiezer-veld`) | `immersief/nieuw/periodekiezer.mjs` | Jaar in een keuzelijst, maanden als raster van radio's dat van zes naar drie kolommen omloopt. De gekozen maand krijgt een zachte vulling die van binnenuit opbloeit; afgesloten maanden tonen een slot. |
| `periodekiezer·4` | Kwartaalspoor | eigen script (noemt `nw-periodekiezer-veld`) | `immersief/nieuw/periodekiezer.mjs` | Btw-tijdvak per kwartaal: een spoor boven de vier kwartalen vult tot het gekozen kwartaal, zodat zichtbaar is hoe ver in het jaar het tijdvak ligt. Welk tijdvak geldt, bepaalt de administratie. |
| `periodekiezer·5` | Uitklappaneel | eigen script (noemt `[aria-pressed="true"]`, `[disabled]`, `data-x-ktekst`, `data-x-paneel`, `data-x-paneelknop`, `data-x-pbadge`, `data-x-pjaar`, `data-x-pjaartekst`, `data-x-pmaand`, `nw-periodekiezer-ic`) | `immersief/nieuw/periodekiezer.mjs` | Eén knop met de periode in tekst; het paneel rijst zacht op met jaarstapper en maandraster. Kiezen sluit het paneel en zet de focus terug op de knop; Escape sluit ook. |
| `periodekiezer·6` | Telefoon: onderlade | eigen script (noemt `data-x-jaartekst`, `data-x-lade`, `data-x-lade-open`, `data-x-lade-sluit`, `data-x-ladejaar`, `data-x-scherm`, `data-x-tel`, `nw-periodekiezer-ic`) | `immersief/nieuw/periodekiezer.mjs` | Op de telefoon staat het jaar als chip in de kop. Tikken schuift een lade omhoog met de jaren en hun status; Toepassen zet het jaar in de kop en de regels. Sluiten met het kruis, het scherm erachter of Escape. |
| `periodekiezer·7` | Telefoon: maandstrook | eigen script (noemt `data-x-maanden`, `data-x-mjaar`, `data-x-mtekst`, `data-x-tel`, `im-x-periodekiezer-beugel`, `nw-periodekiezer-ic`, `nw-periodekiezer-veld`) | `immersief/nieuw/periodekiezer.mjs` | Een veegstrook met de maanden in volle tekst (scroll-snap, zacht vervagende randen) die alleen binnen de strook scrolt; de gekozen maand staat bij openen in beeld en de regel eronder wisselt mee. |
| `periodekiezer·8` | Slot bij afgesloten jaar | eigen script (noemt `data-x-jaar`, `data-x-opennoot`, `data-x-slot`, `data-x-slotnoot`, `im-x-periodekiezer-beugel`, `nw-periodekiezer-ic`, `nw-periodekiezer-veld`) | `immersief/nieuw/periodekiezer.mjs` | Kies een afgesloten jaar en de beugel van het slot klikt dicht, met een rustige melding dat boekingen onwijzigbaar zijn (I4). Bij een open jaar springt de beugel open en verdwijnt de melding. |

<a id="pictogram"></a>

### Pictogram (maat en toegankelijkheid) (`pictogram`)

- **Soort:** kandidaat-component, bestaat nog niet in `packages/ui`.
- **Catalogus:** [`componenten.html#pictogram`](componenten.html#pictogram).
- **Bron in `packages/ui`:** bestaat nog niet in `packages/ui`.
- **Inventaris:** [`COMPONENTEN-STANDAARDISATIE.md`](COMPONENTEN-STANDAARDISATIE.md) (geen eigen paragraaf), prioriteit MIDDEL.
- **Bestaand bouwsel:** geen eenmalig bouwsel (het element is overal los gebouwd).
- **Losse bouwsels (inventaris):** 464 bestanden.
- **Gebruikscontrole:** niveau *telt*; nu 532 bestanden met het patroon `from "lucide-react"`, basislijn 446.
- **Eerst vervangen:**
  1. `apps/web/src/app/frame/Bovenbalk.tsx` (boekhouderv3: ../apps/web/src/app/frame/Bovenbalk.tsx)
  2. [`packages/ui/src/componenten/Knop.tsx`](../packages/ui/src/componenten/Knop.tsx)
  3. `server/chat/resources/views/beheer/partials/icoon.blade.php` (boekhouderv3: ../server/chat/resources/views/beheer/partials/icoon.blade.php)
- **Modules met eigen script:** `tools/componenten/immersief/nieuw/pictogram.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Pictogramwissel in een tekstregel*; geen accent. Een pictogram beweegt alleen als de toestand van de zin verandert (familie toestand).

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `pictogram·1` | Maatkiezer met meetkader | eigen script (noemt `data-nw-pg-doel`, `data-nw-pg-maat`, `data-nw-pg-uitlees`) | `immersief/nieuw/pictogram.mjs` | Tik op een maat en het pictogram krijgt direct die maat; het stippelkader toont het echte vak van het pictogram naast de tekst. Voor wie de vaste maten wil leren zien. |
| `pictogram·2` | Tekenende statuspictogrammen | alleen CSS | `immersief/nieuw/pictogram.mjs` | De lijn van elk pictogram tekent zich één keer, licht gestaffeld, zodra de reeks in beeld komt. Het woord staat er al; de beweging is alleen een accent. |
| `pictogram·3` | Omlijnd en gevuld bij selectie | eigen script (noemt `[role=radio]`, `data-nw-pg-groep`) | `immersief/nieuw/pictogram.mjs` | Een enkelvoudige keuze (radiogroup, pijltjestoetsen): alleen het gekozen onderdeel krijgt een zachte vulling, de rest blijft omlijnd. De keuze staat ook in aria-checked en in de kleur van het label, niet alleen in de vulling. |
| `pictogram·4` | Streekdikte-schuif | eigen script (noemt `data-nw-pg-dikte`, `data-nw-pg-dikte-uit`, `data-nw-pg-rij`) | `immersief/nieuw/pictogram.mjs` | Schuif om te zien hoe dun of dik de vier maten worden. Bij 16 px wordt een streek van 1 al fragiel; daarom ligt de dikte vast op 2. |
| `pictogram·5` | Pictogramwissel in een tekstregel **(standaard)** | eigen script (noemt `data-nw-pg-knoptekst`, `data-nw-pg-live`, `data-nw-pg-regel`, `data-nw-pg-regeltekst`, `data-nw-pg-wissel`) | `immersief/nieuw/pictogram.mjs` | Het pictogram vooraan een gewone tekstregel wisselt mee met de zin: klok wordt vinkje. De tekst en de melding voor schermlezers zeggen hetzelfde; de wissel is alleen een weergave-voorbeeld en boekt niets. |
| `pictogram·6` | Naamcontrole per pictogram | eigen script (noemt `data-nw-pg-insp`, `data-nw-pg-inspdoel`) | `immersief/nieuw/pictogram.mjs` | Een schakelaar laat per pictogram zien of het decoratief is of een naam heeft. Handig bij review: een betekenisdragend pictogram zonder naam valt dan meteen op. |
| `pictogram·7` | Gestaffelde statusreeks | alleen CSS | `immersief/nieuw/pictogram.mjs` | Vier stappen met een pictogram per stap; de lijn groeit tot de huidige stap en de punten verschijnen na elkaar. Het woord en aria-current dragen de betekenis, niet de kleur. |
| `pictogram·8` | Pictogram met statusstip | alleen CSS | `immersief/nieuw/pictogram.mjs` | Een klein stipje met eigen symbool op een los pictogram voor een zin; het pictogram is één role="img" met een volledige naam. De status staat ook in de zin zelf, dus de stip is aanvulling. |

<a id="pictogramknop"></a>

### Pictogramknop (`pictogramknop`)

- **Soort:** kandidaat-component, bestaat nog niet in `packages/ui`.
- **Catalogus:** [`componenten.html#pictogramknop`](componenten.html#pictogramknop).
- **Bron in `packages/ui`:** bestaat nog niet in `packages/ui`.
- **Inventaris:** [`COMPONENTEN-STANDAARDISATIE.md`](COMPONENTEN-STANDAARDISATIE.md) (geen eigen paragraaf), prioriteit MIDDEL.
- **Bestaand bouwsel:** geen eenmalig bouwsel (het element is overal los gebouwd).
- **Losse bouwsels (inventaris):** 20 bestanden.
- **Gebruikscontrole:** niveau *meldt*; nu 0 bestanden met het patroon `<button\b[^>]*>\s*<[A-Z]\w*\s+size=\{\d+\}[^>]*\/>\s*<\/button>`, basislijn 0.
- **Eerst vervangen:**
  1. `apps/web/src/app/Frame.tsx` (boekhouderv3: ../apps/web/src/app/Frame.tsx)
  2. `apps/web/src/app/MenuAanpassen.tsx` (boekhouderv3: ../apps/web/src/app/MenuAanpassen.tsx)
  3. `apps/web/src/app/frame/Bovenbalk.tsx` (boekhouderv3: ../apps/web/src/app/frame/Bovenbalk.tsx)
- **Modules met eigen script:** `tools/componenten/immersief/nieuw/pictogramknop.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Tooltip met sneltoets*; geen accent. Een knop met alleen een pictogram heeft een naam nodig; de tooltip met sneltoets geeft die (familie overlay). Nog gelijk te trekken: Indrukken zoals Knop 'Fysieke druk'; tooltip zoals Tooltip 'Uitgroeien uit de trigger'.

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `pictogramknop·1` | Rimpel en lichtspoor | CSS + gedeelde haak `data-im-spot`, `data-im-rimpel` | `immersief/nieuw/pictogramknop.mjs` | Bij een klik of tik trekt een rimpel uit het midden van het raakpunt en veert het pictogram licht in. Bij focus (en met een muis bij hover) volgt een zachte lichtvlek de aanwijzer. Alles gebeurt binnen de 44 px van de knop. |
| `pictogramknop·2` | Menu wordt kruis | eigen script (noemt `data-pk`, `data-pk-groep`) | `immersief/nieuw/pictogramknop.mjs` | De drie strepen draaien naar een kruis en het label wisselt van Menu openen naar Menu sluiten; aria-expanded volgt. Het paneel schuift over de inhoud en Escape sluit het weer. Past op 320 px: de balk is 44 px hoog. |
| `pictogramknop·3` | Tooltip met sneltoets **(standaard)** | eigen script (noemt `data-pk-tik`) | `immersief/nieuw/pictogramknop.mjs` | De sneltoets staat zichtbaar onder de knop en in aria-keyshortcuts. De tooltip toont de naam bij hover en focus; op aanraking blijft hij na een tik 1,4 seconde staan, daarna verdwijnt hij vanzelf. Escape sluit hem. |
| `pictogramknop·4` | Glijdende selectie | eigen script (noemt `data-pk`, `data-pk-bar`, `data-pk-groep`, `data-pk-uit`) | `immersief/nieuw/pictogramknop.mjs` | Eén blauwe selectie glijdt naar de gekozen knop. Klik of Enter kiest; de pijltjestoetsen, Home en End bewegen de focus door de werkbalk (één tabstop). aria-pressed zegt wat gekozen is, ook zonder het blauwe vlak. |
| `pictogramknop·5` | Meldingenbel met teller | eigen script (noemt `data-pk`, `data-pk-groep`, `data-pk-stand`, `data-pk-telling`) | `immersief/nieuw/pictogramknop.mjs` | Het aantal staat in de knop en in aria-label (Meldingen, 3 ongelezen), niet alleen in het bolletje. Een klik markeert alles als gelezen; een nieuwe melding laat de bel eenmaal wuiven en het bolletje terugspringen. |
| `pictogramknop·6` | Voortgangsring | eigen script (noemt `data-pk`, `data-pk-groep`, `data-pk-ring`, `data-pk-stand`) | `immersief/nieuw/pictogramknop.mjs` | Tijdens het opslaan vult een ring rond de knop zich; de knop meldt aria-busy en een tweede klik doet niets. Aan het eind verschijnt een vinkje en de tekst ernaast zegt het ook. Dit is een demo: er wordt niets opgeslagen. |
| `pictogramknop·7` | Veer met stippen | eigen script (noemt `data-pk`, `data-pk-sw`, `data-pk-tekst`) | `immersief/nieuw/pictogramknop.mjs` | Het pictogram vult zich bij aan en veert eenmaal terug, met zes stippen die kort uitwaaieren. Bij uit is het pictogram weer leeg. De stand staat ook in tekst eronder en in aria-pressed. |
| `pictogramknop·8` | Bevestigingspil | eigen script (noemt `data-pk`, `data-pk-bevestiging`, `data-pk-groep`, `data-pk-item`, `data-pk-status`) | `immersief/nieuw/pictogramknop.mjs` | De bevestiging klapt als een pil uit de knop open, met de keuzes Verwijderen en Annuleren (elk 44 px hoog). Op een smal scherm loopt de pil door naar een tweede regel. Het is een demo: er wordt niets echt verwijderd. |

<a id="privacylabel"></a>

### Privacylabel van een uitbreiding (`privacylabel`)

- **Soort:** kandidaat-component, bestaat nog niet in `packages/ui`.
- **Catalogus:** [`componenten.html#privacylabel`](componenten.html#privacylabel).
- **Bron in `packages/ui`:** bestaat nog niet in `packages/ui`.
- **Inventaris:** [`COMPONENTEN-STANDAARDISATIE.md`](COMPONENTEN-STANDAARDISATIE.md) (geen eigen paragraaf), prioriteit MIDDEL.
- **Bestaand bouwsel:** `apps/web/src/paginas/winkel/Privacylabel.tsx` (boekhouderv3: ../apps/web/src/paginas/winkel/Privacylabel.tsx).
- **Losse bouwsels (inventaris):** 3 bestanden.
- **Gebruikscontrole:** niveau *telt*; nu 3 bestanden met het patroon `<Privacylabel\b`, basislijn 3.
- **Eerst vervangen:**
  1. `apps/web/src/paginas/winkel/Privacylabel.tsx` (boekhouderv3: ../apps/web/src/paginas/winkel/Privacylabel.tsx)
  2. `apps/web/src/paginas/winkel/GeinstalleerdLijst.tsx` (boekhouderv3: ../apps/web/src/paginas/winkel/GeinstalleerdLijst.tsx)
  3. `apps/web/src/paginas/winkel/Toestemming.tsx` (boekhouderv3: ../apps/web/src/paginas/winkel/Toestemming.tsx)
- **Modules met eigen script:** `tools/componenten/immersief/nieuw/privacylabel.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Blokken klappen zacht uit*; accent *Gegevensstroom naar de bestemming*. Zacht uitklappen volgt de familieregel uitklappen en is ondersteunend en subtiel, met alle blokken open in rust; het accent toont eenmalig de richting van de gegevens, met alle informatie ook als tekst.

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `privacylabel·1` | Blokken klappen zacht uit **(standaard)** | eigen script (noemt `data-open`, `data-pl-tog`, `data-start`, `im-x-privacylabel-pan`) | `immersief/nieuw/privacylabel.mjs` | De standaard (familie uitklappen). Elk blok heeft een kopknop met aria-expanded en het aantal punten; hoogte en doorzichtigheid veranderen in 260 ms, de pijl draait mee en ingeklapte inhoud is niet bereikbaar met het toetsenbord. In rust staan alle blokken open, zoals het product ze nu toont; inklappen gebeurt alleen op verzoek van de gebruiker en is in het product nog niet besloten. |
| `privacylabel·2` | Label wisselt op dezelfde plek | eigen script (noemt `data-pl-mw`, `data-pl-w`, `data-pl-wissel`, `data-start`, `im-x-privacylabel-km`, `im-x-privacylabel-kt`) | `immersief/nieuw/privacylabel.mjs` | Een ander voorbeeldlabel vloeit over op dezelfde plek: kleur, pictogram en tekst van de klasse en het kenmerk van de host wisselen in 200 ms en de melding Let op schuift open of dicht (alleen bij Hoog, zoals de host het aanlevert). De drie knoppen zijn alleen voor het voorbeeld; in het product volgt alles uit het label van de host. |
| `privacylabel·3` | Binnen en buiten de EER in twee banen | alleen CSS | `immersief/nieuw/privacylabel.mjs` | De bestemmingen staan gegroepeerd in een baan Binnen de EER en een baan Buiten de EER, elk met tellertje, in een lichte blauwe en aandachtstint. Geen beweging: de indeling is de boodschap, en het land met de EER staat ook als tekst. Naast elkaar vanaf een brede kolom, anders onder elkaar. |
| `privacylabel·4` | Let op met rustige ring | alleen CSS | `immersief/nieuw/privacylabel.mjs` | Bij het verschijnen van de meldingen trekt één zachte ring (twee cycli van 1,3 s, daarna stil) om het pictogram; de familie aandacht. Alleen transform en opacity. De tekst staat er ook zonder beweging en met Alle animaties uit is de ring weg. |
| `privacylabel·5` | Gegevensstroom naar de bestemming **(accent)** | alleen CSS | `immersief/nieuw/privacylabel.mjs` | Het accent. Vanuit Uw administratie groeien eenmaal lijnen naar elke bestemming (samen hoogstens 560 ms): doorgetrokken binnen de EER, gestippeld daarbuiten. Adres, partij, land met EER en klasse staan als tekst bij elke bestemming; de lijn vertelt de richting maar niets dat alleen uit beweging blijkt. |
| `privacylabel·6` | Waarom deze klasse | eigen script (noemt `data-pl-pop`, `data-pl-popw`, `im-x-privacylabel-pop`) | `immersief/nieuw/privacylabel.mjs` | De klasse van een recht is een knop met aria-expanded; de uitleg Waarom deze klasse komt in 220 ms uit het label (vervagen en een kleine verschuiving) en sluit met Escape of een klik elders. Rechten zonder redenen houden een gewoon label. Probeer het bij de rechten met klasse Hoog. |
| `privacylabel·7` | Rechten filteren op klasse | eigen script (noemt `data-pl-f`, `data-pl-filter`, `data-pl-teltxt`) | `immersief/nieuw/privacylabel.mjs` | Knoppen Alle, Hoog, Middel en Laag met aantal. Een rij die afvalt vervaagt in 150 ms en de overige rijen glijden in 220 ms naar hun nieuwe plek (alleen na een eigen handeling); het aantal getoonde rechten wordt voorgelezen. |
| `privacylabel·8` | Herkomststempel met eenmalige glans | alleen CSS | `immersief/nieuw/privacylabel.mjs` | Decoratief en bewust klein. De kop staat in een blauwe band met het stempel Opgesteld door de host, niet door de uitgever; bij het eerste tonen glijdt één zachte glans over de band (1,1 s, eenmaal). Geen woord als veilig of gecontroleerd: het stempel zegt alleen waar het label vandaan komt. |

<a id="qr-code"></a>

### QR-code met alternatieve tekst (`qr-code`)

- **Soort:** bestaand component in `packages/ui`.
- **Catalogus:** [`componenten.html#qr-code`](componenten.html#qr-code).
- **Bron in `packages/ui`:**
  - [`packages/ui/src/componenten/QrCode.tsx`](../packages/ui/src/componenten/QrCode.tsx): `QrCode`, `maakQrModules`, `qrPad`; uitgevoerd via `packages/ui/src/index.ts`.
- **Gebruik in het product:** 2 bestanden importeren het uit `@boekhouder/ui`. Meeste treffers:
  - `apps/web/src/paginas/CloudApp.tsx` (boekhouderv3: ../apps/web/src/paginas/CloudApp.tsx) (1 treffer)
  - `apps/web/src/paginas/medewerkerportaal/MedewerkerPortaal.tsx` (boekhouderv3: ../apps/web/src/paginas/medewerkerportaal/MedewerkerPortaal.tsx) (1 treffer)
- **Modules met eigen script:** `tools/componenten/immersief/nieuw/qr-code.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Koppelverloop met stappen*; geen accent. De fases wachten, gescand en gekoppeld vertellen wat er gebeurt (familie toestand).

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `qr-code·1` | Lichtrand | alleen CSS | `immersief/nieuw/qr-code.mjs` | Een zachte lichtstreep loopt drie keer om het vierkant en blijft daarna rusten; de code zelf wordt niet aangeraakt, dus het contrast blijft intact. De knop Opnieuw afspelen herhaalt de beweging. |
| `qr-code·2` | Zoeker met hoekmarkeringen | CSS + gedeelde haak `data-im-wissel` | `immersief/nieuw/qr-code.mjs` | Vier hoekmarkeringen staan in rust ruim om de code en trekken aan als je op de knop drukt; ze tonen hoe de telefoon de code zoekt. De stand staat ook in aria-pressed. |
| `qr-code·3` | Aftellen met verlopen-stand | eigen script (noemt `data-qr-aftel`, `data-qr-melding`, `data-qr-nieuw`, `data-qr-over`, `data-qr-rest`) | `immersief/nieuw/qr-code.mjs` | Een balk en de tekst tellen af (hier in 30 seconden als demo); bij nul wordt de code gedempt en meldt role=status dat de code is verlopen. De timer loopt alleen terwijl de variant in beeld is. |
| `qr-code·4` | Vergroten voor het scannen | eigen script (noemt `data-groot`, `data-qr-zlive`, `data-qr-zoom`, `data-qr-zoomwrap`, `data-qr-ztip`) | `immersief/nieuw/qr-code.mjs` | Een tik op de code vergroot het vierkant met 16 procent en een zachte schaduw, handig als de telefoon wat verder weg moet. Escape of een tweede tik zet het terug; de stand staat in aria-expanded. |
| `qr-code·5` | Koppelverloop met stappen **(standaard)** | eigen script (noemt `data-qr-fase`, `data-qr-flow`, `data-qr-fover-tekst`, `data-qr-status`, `data-qr-uitleg`, `data-qr-volgende`) | `immersief/nieuw/qr-code.mjs` | Drie fases: wachten, gescand en gekoppeld. De code dimt en een overlay noemt de fase; de knop speelt de stappen na (demo, er wordt niets gekoppeld). De mobiele app boekt niets. |
| `qr-code·6` | Handmatige code onthullen | eigen script (noemt `data-nw-qr-kopie`, `data-qr-hand`, `data-qr-kopie-tekst`, `data-qr-kopieerplek`, `data-qr-live`, `data-qr-onthul`, `data-qr-paneel`, `data-qr-tekst`) | `immersief/nieuw/qr-code.mjs` | De alternatieve invoer staat achter Lukt scannen niet?. Bij openen schuiven de drie groepen van de code na elkaar in beeld; de knop is een echte disclosure met aria-expanded. |
| `qr-code·7` | Stille zone zichtbaar maken | CSS + gedeelde haak `data-im-wissel` | `immersief/nieuw/qr-code.mjs` | Een schakelaar tekent de stille zone over de code. Het is een uitleg voor ontwerpers en beheerders: de zone hoort bij het vierkant en mag nooit worden weggesneden of ingekleurd. |
| `qr-code·8` | Koppelkaart met glans | eigen script (noemt `data-qr-kopieerplek`, `data-qr-tekst`); haken `data-im-spot`, `data-im-tilt` | `immersief/nieuw/qr-code.mjs` | De code staat op een kaart met een zachte lichtvlek die de aanwijzer volgt en een lichte kanteling; de kaart is ook in rust af. De glans ligt op de kaart, nooit over de code. |

<a id="raster"></a>

### Raster, container en stapel (layouthulpen) (`raster`)

- **Soort:** kandidaat-component, bestaat nog niet in `packages/ui`.
- **Catalogus:** [`componenten.html#raster`](componenten.html#raster).
- **Bron in `packages/ui`:** bestaat nog niet in `packages/ui`.
- **Inventaris:** [`COMPONENTEN-STANDAARDISATIE.md`](COMPONENTEN-STANDAARDISATIE.md) (geen eigen paragraaf), prioriteit LAAG.
- **Bestaand bouwsel:** geen eenmalig bouwsel (het element is overal los gebouwd).
- **Losse bouwsels (inventaris):** 305 bestanden.
- **Gebruikscontrole:** niveau *telt*; nu 321 bestanden met het patroon `grid-cols-`, basislijn 274.
- **Eerst vervangen:**
  1. `apps/web/src/app/App.tsx` (boekhouderv3: ../apps/web/src/app/App.tsx)
  2. `apps/web/src/paginas/CloudAanbiedersKaart.tsx` (boekhouderv3: ../apps/web/src/paginas/CloudAanbiedersKaart.tsx)
  3. `apps/web/src/paginas/LedenContributiePagina.tsx` (boekhouderv3: ../apps/web/src/paginas/LedenContributiePagina.tsx)
- **Modules met eigen script:** `tools/componenten/immersief/nieuw/raster.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Plakkende kop die bij scrollen loskomt*; accent *Tegels glijden naar de nieuwe indeling*. Deze variant volgt letterlijk de familieregel van optillen ('een vaste balk komt pas bij scrollen los'): rand en schaduw in 200 ms, alleen opacity, geen aanwijzer-effect, geen eindeloze beweging en geen glans.

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `raster·1` | Plakkende kop die bij scrollen loskomt **(standaard)** | eigen script (noemt `data-imr-plak`) | `immersief/nieuw/raster.mjs` | In rust ligt de kop vlak op de inhoud; zodra het gebied scrolt, komt hij één stap los (rand en schaduw, 200 ms, alleen opacity). Terug bovenaan valt hij weer vlak. Zelfde regel als Paginakop en Bovenbalk. |
| `raster·2` | Voet met totaal dat oplicht | eigen script (noemt `data-imr-c`, `data-imr-n`, `data-imr-som`) | `immersief/nieuw/raster.mjs` | De plakkende voet toont het totaal van de gekozen regels, in gehele centen gerekend. Verandert het, dan licht het bedrag kort op (twee keer 200 ms) en rolt het niet; de eindwaarde staat direct in de tekst. |
| `raster·3` | Tegels glijden naar de nieuwe indeling **(accent)** | eigen script (noemt `data-imr-breedte`, `data-imr-frame`, `data-imr-meet`, `data-imr-tegel`) | `immersief/nieuw/raster.mjs` | Krijgt het raster meer of minder ruimte (zijbalk inklappen, detailpaneel openen), dan glijden de tegels in 260 ms van hun oude naar hun nieuwe plek (FLIP, alleen transform). In rust de telefoonvorm; op een smal scherm is 768 px niet breder dan het beeld. |
| `raster·4` | Detailpaneel naast of als lade eronder | eigen script (noemt `data-imr-details`) | `immersief/nieuw/raster.mjs` | In het product staat het detailpaneel (--spacing-detailpaneel) vanaf 1280 px venster (xl, xl:flex-row in Frame.tsx) naast de inhoud en bij een smaller venster als lade eronder (UI-spec §3.1): het verdwijnt nooit stil. In de catalogus is die drempel geschaald naar de breedte van de figuur (48 rem, md). Openen schuift het in 250 ms uit zijn rand, bij smal van onder. |
| `raster·5` | Stapel bouwt eenmaal op | alleen CSS | `immersief/nieuw/raster.mjs` | Bij het eerste tonen van het scherm komen de blokken van de stapel één keer gestaffeld binnen (elk 300 ms, samen 600 ms), daarna nooit meer bij filteren of bladeren. Het ritme blijft space-y-5. |
| `raster·6` | Cluster dat inklapt tot de eerste regel | eigen script (noemt `data-imr-meer`, `data-imr-meertekst`); haken `data-im-wissel` | `immersief/nieuw/raster.mjs` | Een lange rij filters toont eerst vijf keuzes; 4 meer klapt de rest uit binnen hetzelfde wikkelende cluster (vervagen en een kleine verschuiving, 250 ms) en draait de pijl. Op de telefoon blijft zo de inhoud in beeld. |
| `raster·7` | Glazen kop boven de inhoud | eigen script (noemt `data-imr-plak`) | `immersief/nieuw/raster.mjs` | Decoratief: de plakkende kop is van matglas, zodat de tegels er bij scrollen zacht onderdoor schuiven. Vervaging alleen op de smalle kop; geen beweging. Hoogstens als accent op een dashboard, nooit op een boekscherm. |
| `raster·8` | Kolomhulplijnen bij focus | CSS + gedeelde haak `data-im-wissel` | `immersief/nieuw/raster.mjs` | Decoratief en uitleggend: zodra de focus in het raster staat (of met Kolommen tonen), vervagen de twaalf kolommen en de goot in 250 ms in beeld achter de tegels. Op een smal vlak (onder 40 rem) vier kolommen en elke tegel over de volle breedte; de tekst van 12 geldt dan niet, daarom staat in die vorm 4 van 4. |

<a id="rasterweergave"></a>

### Rasterweergave (tegels in een raster) (`rasterweergave`)

- **Soort:** kandidaat-component, bestaat nog niet in `packages/ui`.
- **Catalogus:** [`componenten.html#rasterweergave`](componenten.html#rasterweergave).
- **Bron in `packages/ui`:** bestaat nog niet in `packages/ui`.
- **Inventaris:** [`COMPONENTEN-STANDAARDISATIE.md`](COMPONENTEN-STANDAARDISATIE.md) (geen eigen paragraaf), prioriteit LAAG.
- **Bestaand bouwsel:** geen eenmalig bouwsel (het element is overal los gebouwd).
- **Losse bouwsels (inventaris):** niet geteld (geen zoekpatroon).
- **Gebruikscontrole:** geen regel (geen zoekpatroon in de inventaris).
- **Eerst vervangen:**
  1. `apps/web/src/paginas/winkel/WinkelOverzicht.tsx` (boekhouderv3: ../apps/web/src/paginas/winkel/WinkelOverzicht.tsx)
  2. `apps/web/src/gemeenschap/experthulp/GidsPage.tsx` (boekhouderv3: ../apps/web/src/gemeenschap/experthulp/GidsPage.tsx)
  3. `apps/web/src/app/IkWil.tsx` (boekhouderv3: ../apps/web/src/app/IkWil.tsx)
- **Modules met eigen script:** `tools/componenten/immersief/nieuw/rasterweergave.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Tegel tilt op*; accent *Skelet gaat over in tegels*. Tegel tilt op volgt de familieregel optillen van een klikbare tegel: in rust stil, bij aanwijzen één stap omhoog, subtiel en zonder effect dat de aanwijzer volgt. Skelet gaat over in tegels is het enige accent: het is functionele terugkoppeling op de plek waar de tegels wachten.

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `rasterweergave·1` | Gestaffeld verschijnen | eigen script (noemt `data-rw`, `data-rw-link`, `data-rw-live`, `nw-rasterweergave-kop`, `nw-rasterweergave-li`, `nw-rasterweergave-t`, `nw-rasterweergave-tk`, `nw-rasterweergave-voet`) | `immersief/nieuw/rasterweergave.mjs` | De tegels komen bij het eerste tonen na elkaar binnen (vervagen en 8 px omhoog), samen onder 600 ms. Bij filteren en bladeren speelt dit niet opnieuw. Opnieuw afspelen toont de volgorde nogmaals. |
| `rasterweergave·2` | Tegel tilt op **(standaard)** | eigen script (noemt `data-rw`, `data-rw-link`, `data-rw-live`, `nw-rasterweergave-kop`, `nw-rasterweergave-li`, `nw-rasterweergave-t`, `nw-rasterweergave-tk`, `nw-rasterweergave-voet`) | `immersief/nieuw/rasterweergave.mjs` | In rust ligt elke tegel stil. Aanwijzen, focus of aanraken tilt de tegel één stap op met een zachte schaduw; de hele tegel is klikbaar via de titel. |
| `rasterweergave·3` | Skelet gaat over in tegels **(accent)** | eigen script (noemt `data-rw`, `data-rw-extra`, `data-rw-link`, `data-rw-live`, `data-rw-meer`, `nw-rasterweergave-kop`, `nw-rasterweergave-li`, `nw-rasterweergave-t`, `nw-rasterweergave-tk`, `nw-rasterweergave-voet`) | `immersief/nieuw/rasterweergave.mjs` | Kies Meer laden: op de plek van de nieuwe tegels verschijnen skeletten in dezelfde maat, de knop toont een ring met tekst, daarna vervagen de tegels erin en gaat de focus naar de eerste nieuwe tegel. |
| `rasterweergave·4` | Filteren met glijdende tegels | eigen script (noemt `[hidden]`, `data-rw`, `data-rw-filter`, `data-rw-leeg`, `data-rw-link`, `data-rw-live`, `nw-rasterweergave-kop`, `nw-rasterweergave-li`, `nw-rasterweergave-t`, `nw-rasterweergave-tk`, `nw-rasterweergave-voet`) | `immersief/nieuw/rasterweergave.mjs` | Bij een filter glijden de overgebleven tegels naar hun nieuwe plek en nieuwe tegels vervagen erin; de telling volgt. Een categorie zonder tegels (Personeel) toont de lege toestand. |
| `rasterweergave·5` | Telling met voortgangsbalk | eigen script (noemt `data-rw`, `data-rw-extra`, `data-rw-link`, `data-rw-live`, `data-rw-meer`, `data-rw-vul`, `nw-rasterweergave-kop`, `nw-rasterweergave-li`, `nw-rasterweergave-t`, `nw-rasterweergave-tk`, `nw-rasterweergave-voet`) | `immersief/nieuw/rasterweergave.mjs` | De balk groeit eenmaal tot het aandeel getoond en beweegt daarna alleen als de telling verandert, bijvoorbeeld na Meer laden. De tekst blijft de bron voor de schermlezer; de balk is alleen een tweede aanwijzing. |
| `rasterweergave·6` | Uitklappen in de tegel (telefoonvorm) | eigen script (noemt `data-rw`, `data-rw-link`, `data-rw-live`, `data-rw-uit`, `nw-rasterweergave-kop`, `nw-rasterweergave-li`, `nw-rasterweergave-t`, `nw-rasterweergave-tk`, `nw-rasterweergave-voet`) | `immersief/nieuw/rasterweergave.mjs` | Op telefoonbreedte: elke tegel klapt ter plaatse open met hoogte en doorzichtigheid in één beweging en de pijl draait mee. De tegels in dezelfde rij blijven even hoog. |
| `rasterweergave·7` | Vinkje tekent zich | eigen script (noemt `data-rw`, `data-rw-gekozen`, `data-rw-kies`, `data-rw-link`, `data-rw-vergelijk`, `nw-rasterweergave-kop`, `nw-rasterweergave-li`, `nw-rasterweergave-t`, `nw-rasterweergave-tk`, `nw-rasterweergave-voet`) | `immersief/nieuw/rasterweergave.mjs` | Kiezen toont de keuze in de tegel zelf: het vinkje tekent zich in 200 ms en de tegel krijgt een blauwe rand. Het keuzevak is een echt selectievakje met een toegankelijke naam; de knop wordt actief vanaf twee tegels. |
| `rasterweergave·8` | AI-voorstel als tegel (telefoonvorm) | eigen script (noemt `data-rw`, `data-rw-link`, `data-rw-live`, `data-rw-weg`, `nw-rasterweergave-kop`, `nw-rasterweergave-li`, `nw-rasterweergave-t`, `nw-rasterweergave-tk`, `nw-rasterweergave-voet`) | `immersief/nieuw/rasterweergave.mjs` | Een voorstel van de assistent herken je aan het vaste pictogram, het label AI-voorstel, de herkomst en een gestippelde paarse rand, niet aan beweging. Het voorstel installeert niets; Niet nu verbergt het. |

<a id="reactiedraad"></a>

### Reactiedraad (`reactiedraad`)

- **Soort:** bestaand component in `packages/ui`.
- **Catalogus:** [`componenten.html#reactiedraad`](componenten.html#reactiedraad).
- **Bron in `packages/ui`:**
  - [`packages/ui/src/componenten/Reactiedraad.tsx`](../packages/ui/src/componenten/Reactiedraad.tsx): `Reactiedraad`, `REACTIEDRAAD_MAX_INSPRINGING`; uitgevoerd via `packages/ui/src/index.ts`.
- **Gebruik in het product:** 0 bestanden importeren `Reactiedraad`, `REACTIEDRAAD_MAX_INSPRINGING` uit `@boekhouder/ui`.
- **Modules met eigen script:** `tools/componenten/immersief/nieuw/reactiedraad.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Antwoordveld klapt uit*; accent *Telefoon: draad als volgend scherm*. Antwoordveld klapt uit volgt precies de regel van de familie uitklappen (hoogte en doorzichtigheid in één beweging van 250 ms, zonder iets dat de aanwijzer volgt, eindeloze beweging of glans) en houdt het antwoord op de plek waar het hoort; het inschuivende volgende scherm is het enige accent, voor diepe takken op een telefoon.

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `reactiedraad·1` | Antwoord glijdt in | eigen script (noemt `data-rd`, `data-rd-form`, `data-rd-max`, `data-rd-reden`, `data-rd-sjabloon`, `data-rd-sr`, `data-rd-status`, `data-rd-teller`, `data-rd-v`, `nw-reactiedraad-acties`, `nw-reactiedraad-fout`, `nw-reactiedraad-item`, `nw-reactiedraad-kop`, `nw-reactiedraad-plaats`, `nw-reactiedraad-reactie`, `nw-reactiedraad-schrijf`, `nw-reactiedraad-tekst`) | `immersief/nieuw/reactiedraad.mjs` | Na Plaatsen controleert het veld dezelfde regels als de server, toont kort bezig en het antwoord glijdt op zijn plek in (200 ms) met een licht dat uitdooft. Focus gaat naar het nieuwe antwoord. Probeer ook een tekst met www.. |
| `reactiedraad·2` | Antwoordveld klapt uit **(standaard)** | eigen script (noemt `data-rd`, `data-rd-form`, `data-rd-max`, `data-rd-reden`, `data-rd-sjabloon`, `data-rd-sr`, `data-rd-status`, `data-rd-teller`, `data-rd-v`, `im-x-reactiedraad-klap`, `nw-reactiedraad-acties`, `nw-reactiedraad-fout`, `nw-reactiedraad-item`, `nw-reactiedraad-kop`, `nw-reactiedraad-plaats`, `nw-reactiedraad-reactie`, `nw-reactiedraad-schrijf`, `nw-reactiedraad-tekst`) | `immersief/nieuw/reactiedraad.mjs` | Reageren klapt het schrijfveld direct onder de reactie uit (hoogte en doorzichtigheid, 250 ms) met aria-expanded; focus in het veld, Annuleren of Escape sluit en zet de focus terug op de knop. |
| `reactiedraad·3` | Takken inklappen | eigen script (noemt `data-rd`, `data-rd-taktekst`, `data-rd-v`, `im-x-reactiedraad-klaar`, `im-x-reactiedraad-klap`, `im-x-reactiedraad-open`, `nw-reactiedraad-acties`, `nw-reactiedraad-item`, `nw-reactiedraad-kop`, `nw-reactiedraad-reactie`, `nw-reactiedraad-tekst`) | `immersief/nieuw/reactiedraad.mjs` | Een tak met antwoorden is in en uit te klappen; de knop noemt het aantal en het pijltje draait mee. Handig bij lange draden op een telefoon. |
| `reactiedraad·4` | Draadlijn licht op | eigen script (noemt `data-rd`, `nw-reactiedraad-acties`, `nw-reactiedraad-item`, `nw-reactiedraad-kop`, `nw-reactiedraad-reactie`, `nw-reactiedraad-tekst`) | `immersief/nieuw/reactiedraad.mjs` | Bij aanwijzen of focus in een tak tekent de lijn links van die tak zich blauw (200 ms) en krijgt de reactie een zachte achtergrond: zo is te zien waar een antwoord bij hoort. Werkt ook met Tab. |
| `reactiedraad·5` | Uitgever uitgelicht | eigen script (noemt `data-rd`, `nw-reactiedraad-acties`, `nw-reactiedraad-item`, `nw-reactiedraad-kop`, `nw-reactiedraad-reactie`, `nw-reactiedraad-tekst`) | `immersief/nieuw/reactiedraad.mjs` | Het antwoord van de uitgever ligt een tonaal niveau hoger met een schild en Reactie van Kaskracht (FO §8.5). Volgens het FO staat er alleen de naam van de uitgever, niet de gebruikersnaam van de vertegenwoordiger (PARTNERGIDS-FO §8.1, dataminimalisatie); de server geeft die gebruikersnaam nu wel mee in author. Geen beweging; alleen vorm en tekst. |
| `reactiedraad·6` | Telefoon: draad als volgend scherm **(accent)** | eigen script (noemt `data-rd`, `data-rd-v`, `im-x-reactiedraad-paneel`, `im-x-reactiedraad-terug`, `nw-reactiedraad-acties`, `nw-reactiedraad-item`, `nw-reactiedraad-kop`, `nw-reactiedraad-reactie`, `nw-reactiedraad-tekst`) | `immersief/nieuw/reactiedraad.mjs` | Op een telefoon wordt een diepere tak geen smalle kolom maar een volgend scherm dat van rechts inschuift (250 ms), met de reactie als citaat bovenaan en Terug. Focus gaat mee en terug; Escape sluit. |
| `reactiedraad·7` | Melden met reden | eigen script (noemt `[type=radio]`, `data-rd`, `data-rd-meldform`, `data-rd-v`, `im-x-reactiedraad-klap`, `nw-reactiedraad-acties`, `nw-reactiedraad-fout`, `nw-reactiedraad-item`, `nw-reactiedraad-kop`, `nw-reactiedraad-reactie`, `nw-reactiedraad-tekst`) | `immersief/nieuw/reactiedraad.mjs` | Melden klapt de redenen van Hub uit plus Beschrijft een werking die de uitbreiding niet heeft. Zonder reden de fout van de server; na versturen tekent op de plek van de knop een vinkje met Gemeld. |
| `reactiedraad·8` | Verwijderd vloeit over | eigen script (noemt `data-rd`, `data-rd-status-draad`, `data-rd-v`, `im-x-reactiedraad-klap`, `nw-reactiedraad-acties`, `nw-reactiedraad-item`, `nw-reactiedraad-kop`, `nw-reactiedraad-reactie`, `nw-reactiedraad-tekst`) | `immersief/nieuw/reactiedraad.mjs` | De schrijver bevestigt eerst; daarna vloeien naam en tekst op dezelfde plek over in (verwijderd) en blijft het antwoord eronder staan. De server kent geen ongedaan maken, dus de vraag komt vooraf. |

<a id="recensie"></a>

### Recensie (één beoordeling met tekst) (`recensie`)

- **Soort:** kandidaat-component, bestaat nog niet in `packages/ui`.
- **Catalogus:** [`componenten.html#recensie`](componenten.html#recensie).
- **Bron in `packages/ui`:** bestaat nog niet in `packages/ui`.
- **Inventaris:** [`COMPONENTEN-STANDAARDISATIE.md`](COMPONENTEN-STANDAARDISATIE.md) (geen eigen paragraaf), prioriteit MIDDEL.
- **Bestaand bouwsel:** geen eenmalig bouwsel (het element is overal los gebouwd).
- **Losse bouwsels (inventaris):** 4 bestanden.
- **Gebruikscontrole:** niveau *telt*; nu 4 bestanden met het patroon `<BeoordelingLijst\b`, basislijn 4.
- **Eerst vervangen:**
  1. `apps/web/src/gemeenschap/experthulp/Beoordelen.tsx` (boekhouderv3: ../apps/web/src/gemeenschap/experthulp/Beoordelen.tsx)
  2. `apps/web/src/gemeenschap/experthulp/GidsPage.tsx` (boekhouderv3: ../apps/web/src/gemeenschap/experthulp/GidsPage.tsx)
  3. `apps/web/src/gemeenschap/experthulp/HulpVragenPage.tsx` (boekhouderv3: ../apps/web/src/gemeenschap/experthulp/HulpVragenPage.tsx)
- **Modules met eigen script:** `tools/componenten/immersief/nieuw/recensie.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Melden klapt open met de vaste redenen*; geen accent. Volgt de familieregel uitklappen (hoogte en doorzichtigheid in één beweging van 260 ms met meedraaiend pijltje), is ondersteunend en subtiel, en heeft geen beweging die de aanwijzer volgt of eindeloos loopt.

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `recensie·1` | Nuttig rolt één op | eigen script (noemt `data-rc`, `data-rc-annuleer`, `data-rc-gemeld`, `data-rc-melden`, `data-rc-n`, `data-rc-nuttig`, `data-rc-paneel`, `data-rc-radio`, `data-rc-reden`, `data-rc-stuur`, `nw-recensie-pil`, `nw-recensie-pil-info`) | `immersief/nieuw/recensie.mjs` | Tik op Nuttig: het aantal rolt in 160 ms een stap omhoog, tik nogmaals en het rolt terug. De telling staat ook als tekst in de knop en de knop toont ✓ en een lichte achtergrond, niet alleen kleur. Eén per lid. De rustigste vorm, bedoeld voor elke recensie in een lijst. |
| `recensie·2` | Melden klapt open met de vaste redenen **(standaard)** | eigen script (noemt `data-rc`, `data-rc-annuleer`, `data-rc-gemeld`, `data-rc-melden`, `data-rc-n`, `data-rc-nuttig`, `data-rc-paneel`, `data-rc-radio`, `data-rc-reden`, `data-rc-stuur`, `nw-recensie-pil`, `nw-recensie-pil-info`) | `immersief/nieuw/recensie.mjs` | Melden klapt de lijst met redenen open (hoogte en doorzichtigheid in één beweging van 260 ms, het pijltje draait mee). Kies een reden, verstuur, en op dezelfde plek verschijnt de bevestiging. Annuleren sluit en geeft de focus terug. |
| `recensie·3` | Verwijderen krimpt weg met ongedaan maken | eigen script (noemt `data-open`, `data-rc`, `data-rc-annuleer`, `data-rc-gemeld`, `data-rc-kern`, `data-rc-melden`, `data-rc-n`, `data-rc-nuttig`, `data-rc-ongedaan`, `data-rc-paneel`, `data-rc-radio`, `data-rc-reden`, `data-rc-stuur`, `data-rc-terug`, `data-rc-vak`, `data-rc-weg`, `nw-recensie-pil`, `nw-recensie-pil-info`) | `immersief/nieuw/recensie.mjs` | Verwijder je eigen recensie: de kaart krimpt in 280 ms weg, de recensie eronder schuift omhoog en op de plek verschijnt Ongedaan maken. Er verdwijnt niets stilzwijgend en de focus gaat mee naar de knop. |
| `recensie·4` | Sterren vullen zich bij verschijnen | eigen script (noemt `data-rc`) | `immersief/nieuw/recensie.mjs` | De gevulde sterren verschijnen één voor één met een kleine schaal, samen in hoogstens 570 ms, alleen wanneer de lijst voor het eerst in beeld komt en nooit bij sorteren of bladeren. De waarde staat direct als tekst; met Alle animaties uit staan alle sterren meteen. |
| `recensie·5` | Lees verder klapt zacht open | eigen script (noemt `data-rc`, `data-rc-label`, `data-rc-meer`, `data-rc-n`, `data-rc-nuttig`, `data-rc-paneel`, `nw-recensie-pil`, `nw-recensie-pil-info`) | `immersief/nieuw/recensie.mjs` | Lange recensies (tot 2.000 tekens) tonen eerst een deel; Lees verder klapt de rest open in één vloeiende beweging en de knop wordt Minder tonen. Niets is afgekapt met een verloop of een puntjesregel. |
| `recensie·6` | Kenmerk met uitleg die uit de pil komt | eigen script (noemt `data-rc`, `data-rc-annuleer`, `data-rc-gemeld`, `data-rc-melden`, `data-rc-n`, `data-rc-nuttig`, `data-rc-paneel`, `data-rc-pil`, `data-rc-pop`, `data-rc-popwrap`, `data-rc-radio`, `data-rc-reden`, `data-rc-stuur`, `nw-recensie-pil`, `nw-recensie-pil-info`) | `immersief/nieuw/recensie.mjs` | De pil is een knop: de uitleg groeit in 220 ms uit de pil (vervagen en een kleine schaal vanuit de hoek), Escape of een tik ernaast sluit hem en de focus keert terug. Op een smalle kaart (onder ongeveer 420 px) klapt de uitleg in de stroom open onder de pil, zodat niets over de tekst eronder valt. De uitleg volgt PLUGINPLATFORM-FO §8.3 punt 5 en P3. |
| `recensie·7` | Versiespoor per hoofdversie | eigen script (noemt `data-rc`, `nw-recensie-pil`, `nw-recensie-pil-info`, `nw-recensie-pil-neutraal`) | `immersief/nieuw/recensie.mjs` | Recensies staan onder hun hoofdversie op een dunne lijn: een gevulde stip voor de huidige en een holle voor een oudere, met de versie in woorden. Geen beweging; het laat in één blik zien welke recensie over welke versie gaat. |
| `recensie·8` | Uitgelichte recensie met één lichtstreep | eigen script (noemt `data-rc`, `data-rc-annuleer`, `data-rc-gemeld`, `data-rc-melden`, `data-rc-n`, `data-rc-nuttig`, `data-rc-paneel`, `data-rc-radio`, `data-rc-reden`, `data-rc-stuur`, `nw-recensie-pil`, `nw-recensie-pil-info`) | `immersief/nieuw/recensie.mjs` | Decoratief accent voor de meest nuttige recensie bovenaan een detailpagina: één zachte lichtstreep loopt eenmaal over de bovenrand (0,9 s) en laat een rustige lijn staan. Hoogstens één per scherm; niet voor lijsten. |

<a id="scheidingslijn"></a>

### Scheidingslijn (`scheidingslijn`)

- **Soort:** kandidaat-component, bestaat nog niet in `packages/ui`.
- **Catalogus:** [`componenten.html#scheidingslijn`](componenten.html#scheidingslijn).
- **Bron in `packages/ui`:** bestaat nog niet in `packages/ui`.
- **Inventaris:** [`COMPONENTEN-STANDAARDISATIE.md`](COMPONENTEN-STANDAARDISATIE.md) (geen eigen paragraaf), prioriteit LAAG.
- **Bestaand bouwsel:** geen eenmalig bouwsel (het element is overal los gebouwd).
- **Losse bouwsels (inventaris):** 2 bestanden.
- **Gebruikscontrole:** niveau *meldt*; nu 2 bestanden met het patroon `<hr\b`, basislijn 2.
- **Eerst vervangen:**
  1. `apps/web/src/paginas/BeveiligingPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/BeveiligingPagina.tsx)
  2. `apps/web/src/paginas/Emailinstellingen.tsx` (boekhouderv3: ../apps/web/src/paginas/Emailinstellingen.tsx)
- **Modules met eigen script:** `tools/componenten/immersief/nieuw/scheidingslijn.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Afsluitlijnen: enkel en dubbel*; geen accent. Een lijn beweegt niet; de enkele en dubbele afsluitlijn hebben boekhoudkundige betekenis.

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `scheidingslijn·1` | Lijn tekent zich vanuit het label | eigen script (noemt `[aria-pressed]`, `[role="separator"]`) | `immersief/nieuw/scheidingslijn.mjs` | Het label verschijnt eerst en de zachtblauwe lijn groeit er links en rechts vanuit. Kiest u de andere methode, dan tekent de lijn zich opnieuw; ook Opnieuw afspelen doet dat. Zonder beweging staat de lijn direct vol. |
| `scheidingslijn·2` | Tijdscheiding met uitklap | alleen CSS | `immersief/nieuw/scheidingslijn.mjs` | De lijn vervaagt aan de uiteinden en draagt een knop met aria-expanded en aria-controls: onder de lijn staat het oudere deel van de lijst, verborgen tot u het opent. Het bedrag blijft bij het euroteken. |
| `scheidingslijn·3` | Segmentknoppen met wijkende lijn | eigen script (noemt `[aria-pressed]`) | `immersief/nieuw/scheidingslijn.mjs` | Tussen de segmenten staat een verticale lijn; naast de gekozen knop verdwijnt zij zacht, zodat de gekozen knop als één vlak leest. De keuze staat ook in aria-pressed en in de tekst eronder. |
| `scheidingslijn·4` | Afscheurstrook | eigen script (noemt `[aria-pressed]`); haken `data-im-wissel` | `immersief/nieuw/scheidingslijn.mjs` | De stippellijn met schaar is de perforatie van een factuur; losmaken laat de strook zacht naar beneden kantelen. Een rustig beeld van wat de lijn betekent; er wordt niets verstuurd of geboekt. |
| `scheidingslijn·5` | Markering voor ongelezen meldingen | eigen script (noemt `[aria-pressed]`); haken `data-im-wissel` | `immersief/nieuw/scheidingslijn.mjs` | De accentlijn met label scheidt gelezen van nieuwe meldingen; na Markeer als gelezen wordt de lijn neutraal en verdwijnen de punten. De assistent stelt alleen voor; de nieuwe meldingen zijn ook voor een schermlezer als nieuw herkenbaar. |
| `scheidingslijn·6` | Tussenvoegen op de lijn | alleen CSS | `immersief/nieuw/scheidingslijn.mjs` | Een ronde knop op de lijn voegt op die plek een conceptregel toe (hoogstens drie in de demo). De lijn kleurt blauw bij aanwijzen en bij focus; de knop heeft een aanraakvlak van 44px. De demo boekt niets. |
| `scheidingslijn·7` | Versleepbare scheiding | eigen script (noemt `[role="separator"]`) | `immersief/nieuw/scheidingslijn.mjs` | Een echte windowsplitter: role="separator" met tabindex, aria-valuenow en pijltoetsen (Home en End naar de uitersten). Op een smalle breedte staan de vlakken onder elkaar en verdeelt de lijn de hoogte. |
| `scheidingslijn·8` | Afsluitlijnen: enkel en dubbel **(standaard)** | eigen script (noemt `[aria-pressed]`); haken `data-im-wissel` | `immersief/nieuw/scheidingslijn.mjs` | Boekhouders trekken een enkele lijn boven een som en een dubbele eronder. Concept toont een stippellijn; Toon als definitief trekt de tweede lijn. De bedragen staan vast; de demo rekent en boekt niets. |

<a id="schermvullende-kaartpagina"></a>

### Schermvullende kaartpagina (`schermvullende-kaartpagina`)

- **Soort:** kandidaat-component, bestaat nog niet in `packages/ui`.
- **Catalogus:** [`componenten.html#schermvullende-kaartpagina`](componenten.html#schermvullende-kaartpagina).
- **Bron in `packages/ui`:** bestaat nog niet in `packages/ui`.
- **Inventaris:** [`COMPONENTEN-STANDAARDISATIE.md`](COMPONENTEN-STANDAARDISATIE.md) (geen eigen paragraaf), prioriteit MIDDEL.
- **Bestaand bouwsel:** geen eenmalig bouwsel (het element is overal los gebouwd).
- **Losse bouwsels (inventaris):** 8 bestanden.
- **Gebruikscontrole:** niveau *meldt*; nu 9 bestanden met het patroon `<main\b[^>]*\b(?:min-h-screen\|h-screen)\b`, basislijn 7.
- **Eerst vervangen:**
  1. `apps/web/src/app/App.tsx` (boekhouderv3: ../apps/web/src/app/App.tsx)
  2. `apps/web/src/app/Foutgrens.tsx` (boekhouderv3: ../apps/web/src/app/Foutgrens.tsx)
  3. `apps/web/src/paginas/KiesWerkwijze.tsx` (boekhouderv3: ../apps/web/src/paginas/KiesWerkwijze.tsx)
- **Modules met eigen script:** `tools/componenten/immersief/nieuw/schermvullende-kaartpagina.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Kaart boven een getinte achtergrond*; geen accent. De kaart ligt stil als los vel op een getinte achtergrond; aanmelden en ontgrendelen gebeuren te vaak voor decor (budgetregel 10).

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `schermvullende-kaartpagina·1` | Lichtvlek volgt de aanwijzer | eigen script (noemt `data-skp-form`, `data-skp-oog`, `data-skp-oogtekst`, `data-skp-ooguit`, `data-skp-status`, `data-skp-toon`, `nw-schermvullende-kaartpagina-app`); haken `data-im-spot` | `immersief/nieuw/schermvullende-kaartpagina.mjs` | Een zachte lichtvlek volgt de aanwijzer over de kaart; bij focus in een veld licht de rand op en loopt er een lijn onder het veld. Zonder aanwijzer verschijnt de vlek in het midden bij focus. |
| `schermvullende-kaartpagina·2` | Zwevende kaart op een stapel | eigen script (noemt `data-skp-form`, `data-skp-oog`, `data-skp-oogtekst`, `data-skp-ooguit`, `data-skp-status`, `data-skp-toon`, `nw-schermvullende-kaartpagina-app`); haken `data-im-tilt` | `immersief/nieuw/schermvullende-kaartpagina.mjs` | Terugkerende gebruiker: de kaart kantelt licht mee met de aanwijzer, met twee kaarten erachter. Bij focus tilt hij 4 px op. Geen kanteling bij verminderde beweging. |
| `schermvullende-kaartpagina·3` | Code met slot dat opent | eigen script (noemt `data-skp-code`, `data-skp-form`, `data-skp-ok`, `data-skp-pinnen`, `data-skp-slot`, `data-skp-status`, `nw-schermvullende-kaartpagina-app`) | `immersief/nieuw/schermvullende-kaartpagina.mjs` | Elke ingetikt cijfer vult een vakje; bij het zesde cijfer opent het slot en wordt Ontgrendelen actief. Demonstratie: er wordt niets gecontroleerd, dat blijft bij het bestaande codeveld. |
| `schermvullende-kaartpagina·4` | Tijdbalk voor automatisch vergrendelen | eigen script (noemt `data-skp-balk`, `data-skp-blijf`, `data-skp-status`, `im-x-schermvullende-kaartpagina-ta`, `im-x-schermvullende-kaartpagina-tb`, `nw-schermvullende-kaartpagina-app`) | `immersief/nieuw/schermvullende-kaartpagina.mjs` | Waarschuwing vlak voor het vergrendelen: een balk loopt langzaam leeg en stopt vlak voor nul, met de tekst ‘Bijna vergrendeld’. Aangemeld blijven start balk en tekst opnieuw. De balk is aanvulling; de tekst en de statusmelding zeggen hetzelfde. Ontwerpvoorstel. |
| `schermvullende-kaartpagina·5` | Foutkaart in drie stappen | eigen script (noemt `data-skp-kopie`, `data-skp-status`, `nw-schermvullende-kaartpagina-app`, `nw-schermvullende-kaartpagina-code`) | `immersief/nieuw/schermvullende-kaartpagina.mjs` | Wat gebeurde er, wat betekent het, wat nu: de stappen verschijnen na elkaar. Een geruststellend label meldt dat de gegevens niet zijn gewijzigd. De foutcode is met één knop te kopiëren. |
| `schermvullende-kaartpagina·6` | Laadstappen die afvinken | eigen script (noemt `nw-schermvullende-kaartpagina-app`) | `immersief/nieuw/schermvullende-kaartpagina.mjs` | Tijdens het openen vinkt de kaart de stappen één voor één af en eindigt op Administratie geopend. Speel opnieuw af met de knop rechtsboven; bij verminderde beweging staat het eindresultaat er direct. |
| `schermvullende-kaartpagina·7` | Werkwijzekaarten met uitklappende punten | eigen script (noemt `data-skp-form`, `data-skp-gekozen`, `data-skp-naam`, `data-skp-optie`, `data-skp-status`, `nw-schermvullende-kaartpagina-app`) | `immersief/nieuw/schermvullende-kaartpagina.mjs` | De gekozen werkwijze krijgt een vinkje en klapt zijn drie punten uit; de knop en de samenvatting volgen de keuze. Uitgeschakelde keuzes tonen hun reden. |
| `schermvullende-kaartpagina·8` | Telefoon: aanmelden als schuifblad | eigen script (noemt `data-skp-form`, `data-skp-oog`, `data-skp-oogtekst`, `data-skp-ooguit`, `data-skp-status`, `data-skp-toon`, `nw-schermvullende-kaartpagina-app`) | `immersief/nieuw/schermvullende-kaartpagina.mjs` | Op een telefoon schuift de kaart als blad onderin in, met een greep en passkey als eerste keuze. Passkey is hier een ontwerpvoorstel; er is nog geen Stitch-ontwerp. |

**Met diepte (2).** Lagen, schaduw en hoogte; dezelfde inhoud en bediening als hierboven.

| Code | Variant | Bron | Wat het doet |
|---|---|---|---|
| `schermvullende-kaartpagina·D1` | Kaart boven een getinte achtergrond **(standaard)** | `immersief/diepte/schermvullende-kaartpagina.mjs` | De pagina krijgt een zachte blauwe tint; de kaart ligt daar als los vel op niveau 3 met een korte contactschaduw en een brede omgevingsschaduw. De invoervelden zijn verzonken met een fijne binnenschaduw bovenaan en de actieknop ligt er juist bovenop en zakt in bij klikken. Bij focus binnen de kaart of bij aanwijzen komt de kaart 3 px omhoog en verschijnt de schaduw van niveau 4, vooraf klaargezet op een pseudo-element zodat alleen opacity en transform bewegen. De tekst onder de knop noemt het niveau, dus de diepte is nooit het enige teken. In een donker thema is de kaart lichter dan de achtergrond met een duidelijke rand. Gebruik dit voor aanmelden, waar de kaart het enige is waar de aandacht heen moet. |
| `schermvullende-kaartpagina·D2` | Vergrendeld: venster voor de pagina | `immersief/diepte/schermvullende-kaartpagina.mjs` | De pagina erachter ligt onder een getinte sluier met een lichte vervaging, de kaart staat er als venster op niveau 4 voor, met een korte, een middelbare en een brede schaduw. Ontgrendelen laat de sluier verdwijnen en de kaart wegzakken; de pagina erachter is vergrendeld voor toetsenbord en schermlezer zolang de kaart voor staat (inert) en komt daarna beschikbaar, waarna de focus naar Vergrendelen gaat. Vergrendelen zet de kaart terug en de focus in het codeveld. Alleen opacity en transform bewegen; bij verminderde beweging wisselt de toestand direct. Demonstratie: er wordt niets gecontroleerd. Gebruik dit wanneer de gebruiker na inactiviteit terugkomt op de plek waar hij was. |

<a id="schuifregelaar"></a>

### Schuifregelaar (`schuifregelaar`)

- **Soort:** kandidaat-component, bestaat nog niet in `packages/ui`.
- **Catalogus:** [`componenten.html#schuifregelaar`](componenten.html#schuifregelaar).
- **Bron in `packages/ui`:** bestaat nog niet in `packages/ui`.
- **Inventaris:** [`COMPONENTEN-STANDAARDISATIE.md`](COMPONENTEN-STANDAARDISATIE.md) (geen eigen paragraaf), prioriteit LAAG.
- **Bestaand bouwsel:** geen eenmalig bouwsel (het element is overal los gebouwd).
- **Losse bouwsels (inventaris):** 0 bestanden.
- **Gebruikscontrole:** niveau *meldt*; nu 0 bestanden met het patroon `type="range"`, basislijn 0.
- **Modules met eigen script:** `tools/componenten/immersief/nieuw/schuifregelaar.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Vulling volgt de greep*; accent *Waardebel boven de greep*. De standaard volgt de familieregel aanwijzen (alleen een indruk van 120 ms bij vastpakken), en de waardebel maakt de waarde leesbaar onder een vinger zonder beweging buiten de schuif.

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `schuifregelaar·1` | Vulling volgt de greep **(standaard)** | eigen script (noemt `[type=range]`, `data-uit`, `nw-schuifregelaar`, `nw-schuifregelaar-spoor`) | `immersief/nieuw/schuifregelaar.mjs` | De standaard: het blauwe deel groeit mee met de greep en de waarde staat als tekst naast de naam. De greep geeft bij het vastpakken een korte indruk (120 ms); verder beweegt er niets. |
| `schuifregelaar·2` | Waardebel boven de greep **(accent)** | eigen script (noemt `[type=range]`, `data-uit`, `nw-schuifregelaar`, `nw-schuifregelaar-spoor`) | `immersief/nieuw/schuifregelaar.mjs` | Een kleine bel boven de greep toont de waarde, ook als een vinger de greep bedekt. In rust staat hij zacht blauw; zodra de schuif focus heeft of wordt gesleept, vult hij zich met de primaire kleur. |
| `schuifregelaar·3` | Stappen met glijdende markering | eigen script (noemt `[type=range]`, `data-uit`, `data-w`, `nw-schuifregelaar`, `nw-schuifregelaar-aan`, `nw-schuifregelaar-nu`, `nw-schuifregelaar-spoor`) | `immersief/nieuw/schuifregelaar.mjs` | Een lichtblauwe pil achter de labels glijdt in 200 ms naar de gekozen stap. Daardoor zie je waar de keuze naartoe ging; met Alle animaties uit staat hij direct op de nieuwe stap. |
| `schuifregelaar·4` | Live voorbeeld onder de schuif | eigen script (noemt `[type=range]`, `data-fs`, `data-uit`, `nw-schuifregelaar`, `nw-schuifregelaar-spoor`) | `immersief/nieuw/schuifregelaar.mjs` | Een voorbeeldregel verandert direct mee met de gekozen lettergrootte, zodat je het effect ziet voordat je opslaat. Het bedrag in het voorbeeld is verzonnen en niet instelbaar; de schuif stelt alleen de weergave in. |
| `schuifregelaar·5` | Greep met zachte ring | eigen script (noemt `[type=range]`, `data-uit`, `nw-schuifregelaar`, `nw-schuifregelaar-spoor`) | `immersief/nieuw/schuifregelaar.mjs` | De greep ligt licht op het spoor met een tweelaagse schaduw en een zachte ring eromheen. Bij focus of vasthouden vult de ring zich naar volle grootte (150 ms); alleen transform en opacity bewegen. |
| `schuifregelaar·6` | Bereik met pagina-overzicht | eigen script (noemt `[type=range]`, `data-rol`, `data-sjabloon`, `data-w`, `nw-schuifregelaar`, `nw-schuifregelaar-aan`, `nw-schuifregelaar-spoor`) | `immersief/nieuw/schuifregelaar.mjs` | Onder het bereik staat een rij kleine pagina's; de gekozen pagina's kleuren mee in 150 ms terwijl een greep wordt verplaatst. De tekst Pagina 4 t/m 9 blijft de bron voor schermlezers. |
| `schuifregelaar·7` | Zoomschuif met knoppen | eigen script (noemt `[type=range]`, `data-stap`, `data-uit`, `nw-schuifregelaar`, `nw-schuifregelaar-spoor`) | `immersief/nieuw/schuifregelaar.mjs` | Alleen het patroon van de knoppen komt overeen met de documentviewer (een knop voor een stap uit, een voor een stap in); het bereik verschilt: hier 50 tot 200% in stappen van 5, daar 50 tot 300% in vaste stappen. De schuif ertussen is voor een groot gebaar. De knoppen zijn 44 px; aan het uiteinde worden ze gedempt (aria-disabled) en blijft de focus behouden. |
| `schuifregelaar·8` | Lichtband bij loslaten | eigen script (noemt `[type=range]`, `data-uit`, `im-x-schuifregelaar-speel`, `im-x-schuifregelaar-v8`, `nw-schuifregelaar`, `nw-schuifregelaar-spoor`) | `immersief/nieuw/schuifregelaar.mjs` | Decoratief: de vulling is een zacht blauw verloop en bij het loslaten van de greep loopt eenmalig een lichtband (700 ms) over het gevulde deel. De waarde en de bediening blijven gelijk; Opnieuw afspelen toont het effect ook zonder te slepen. |

<a id="sectiekop-met-acties"></a>

### Sectiekop met acties of status rechts (`sectiekop-met-acties`)

- **Soort:** bestaand component in `packages/ui`.
- **Catalogus:** [`componenten.html#sectiekop-met-acties`](componenten.html#sectiekop-met-acties).
- **Bron in `packages/ui`:**
  - [`packages/ui/src/componenten/Sectiekop.tsx`](../packages/ui/src/componenten/Sectiekop.tsx): `Sectiekop`; uitgevoerd via `packages/ui/src/index.ts`.
- **Gebruik in het product:** 6 bestanden importeren het uit `@boekhouder/ui`. Meeste treffers:
  - `apps/web/src/paginas/controle/Acc60Eliminatielijst.tsx` (boekhouderv3: ../apps/web/src/paginas/controle/Acc60Eliminatielijst.tsx) (1 treffer)
  - `apps/web/src/paginas/controle/Acc60Gedeeld.tsx` (boekhouderv3: ../apps/web/src/paginas/controle/Acc60Gedeeld.tsx) (1 treffer)
  - `apps/web/src/paginas/kantoor/Acc60Jaarplanning.tsx` (boekhouderv3: ../apps/web/src/paginas/kantoor/Acc60Jaarplanning.tsx) (1 treffer)
  - `apps/web/src/paginas/kantoor/Acc60Maandafsluiting.tsx` (boekhouderv3: ../apps/web/src/paginas/kantoor/Acc60Maandafsluiting.tsx) (1 treffer)
  - `apps/web/src/paginas/kantoor/Acc60Termijnkalender.tsx` (boekhouderv3: ../apps/web/src/paginas/kantoor/Acc60Termijnkalender.tsx) (1 treffer)
- **Modules met eigen script:** `tools/componenten/immersief/nieuw/sectiekop-met-acties.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Inklapbare sectie*; geen accent. De titel is de knop die de sectie inklapt; verder beweegt de kop niet (familie uitklappen). Nog gelijk te trekken: Uitklappen zoals Uitklapper 'Zachte hoogte'.

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `sectiekop-met-acties·1` | Onderlijn die zich tekent | alleen CSS | `immersief/nieuw/sectiekop-met-acties.mjs` | Onder de kop trekt een korte blauwe streep zich uit over een dunne lijn (transform: scaleX, één keer). De lijn zelf staat er al; de kop verandert niet van maat. |
| `sectiekop-met-acties·2` | Levende status | eigen script (noemt `data-sk`, `data-sk-tekst`) | `immersief/nieuw/sectiekop-met-acties.mjs` | In een smalle kaart (zoals hier) staan status en knop onder de titel, in een bredere kaart rechts ervan. Een stip pulseert (transform, opacity) alleen in de toestand bezig. De knop Markeer als klaar zet de status op Bijgewerkt; dan stopt de beweging en wordt de status groen met tekst. |
| `sectiekop-met-acties·3` | Inklapbare sectie **(standaard)** | eigen script (noemt `data-sk`) | `immersief/nieuw/sectiekop-met-acties.mjs` | De titel is de knop (aria-expanded, aria-controls) met een draaiende pijl; de inhoud klapt zacht dicht en is dan ook niet meer met Tab bereikbaar. De telling blijft zichtbaar. |
| `sectiekop-met-acties·4` | Telling met voortgang | CSS + gedeelde haak `data-im-tel` | `immersief/nieuw/sectiekop-met-acties.mjs` | Het getal telt rustig op en een dunne balk vult zich naar de verhouding (twee derde). De eindwaarde staat ook zonder script in de tekst. |
| `sectiekop-met-acties·5` | Lichtvlek bij aanwijzen | CSS + gedeelde haak `data-im-spot` | `immersief/nieuw/sectiekop-met-acties.mjs` | In een smalle kaart staat de knop onder de titel, in een bredere rechts ervan. Alleen bij aanwijzen, aanraken of focus verschijnt een lichtblauwe vlek achter de kop (opacity); in rust staat er een accentstreep links. Werkt ook met toetsenbord. |
| `sectiekop-met-acties·6` | Plakkende kop | alleen CSS | `immersief/nieuw/sectiekop-met-acties.mjs` | De kop blijft bovenaan staan terwijl de lijst scrolt; zodra er onder de kop is gescrold krijgt hij een lijn en een zachte schaduw. Het scrollvak is met toetsenbord te bereiken. |
| `sectiekop-met-acties·7` | Acties schuiven uit | eigen script (noemt `data-sk`, `im-x-sectiekop-extra`) | `immersief/nieuw/sectiekop-met-acties.mjs` | Rust houden in de kop: één knop (aria-expanded) onthult de extra acties met transform en opacity; dicht zijn ze niet focusbaar. Op een telefoon wikkelen ze onder de titel. |
| `sectiekop-met-acties·8` | Weergave wisselen in de kop | eigen script (noemt `data-sk`, `data-sk-uitleg`) | `immersief/nieuw/sectiekop-met-acties.mjs` | Rechts van de titel staat een segmentkeuze als de kaart breed genoeg is (vanaf ongeveer 400 px); in een smalle kaart zoals hier wikkelt zij onder de titel. Zij heeft een glijdende markering (transform); de gekozen waarde wordt benoemd in een statusregel. Knoppen zijn 44 px hoog en met toetsenbord te bedienen. |

<a id="selectievakje"></a>

### Selectievakje (`selectievakje`)

- **Soort:** bestaand component in `packages/ui`.
- **Catalogus:** [`componenten.html#selectievakje`](componenten.html#selectievakje).
- **Bron in `packages/ui`:**
  - [`packages/ui/src/componenten/Selectievakje.tsx`](../packages/ui/src/componenten/Selectievakje.tsx): `Selectievakje`, `SelectievakjeGroep`; uitgevoerd via `packages/ui/src/index.ts`.
- **Gebruik in het product:** 191 bestanden importeren het uit `@boekhouder/ui`. Meeste treffers:
  - `apps/web/src/paginas/AdministratieFormulier.tsx` (boekhouderv3: ../apps/web/src/paginas/AdministratieFormulier.tsx) (10 treffers)
  - `apps/web/src/paginas/RechtsvormWizard.tsx` (boekhouderv3: ../apps/web/src/paginas/RechtsvormWizard.tsx) (5 treffers)
  - `apps/mobiel/src/HubBeheer.tsx` (boekhouderv3: ../apps/mobiel/src/HubBeheer.tsx) (4 treffers)
  - `apps/web/src/gemeenschap/AssistentInstellingen.tsx` (boekhouderv3: ../apps/web/src/gemeenschap/AssistentInstellingen.tsx) (4 treffers)
  - `apps/web/src/gemeenschap/organisatie/OrganisatiePage.tsx` (boekhouderv3: ../apps/web/src/gemeenschap/organisatie/OrganisatiePage.tsx) (4 treffers)
- **Modules met eigen script:** `tools/componenten/immersief/nieuw/selectievakje.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Tekenend vinkje*; geen accent. Het vinkje tekent zich in 0,4 s: de vaste vorm van aanvinken in het hele product (familie selecteren). Nog gelijk te trekken: 0,4 s wordt hoogstens 200 ms (budgetregel 6).

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `selectievakje·1` | Tekenend vinkje **(standaard)** | alleen CSS | `immersief/nieuw/selectievakje.mjs` | Het vinkje wordt in 0,4 s getekend (alleen de lijn die loopt); een rustige bevestiging, werkt ook met het toetsenbord. |
| `selectievakje·2` | Zachte halo | alleen CSS | `immersief/nieuw/selectievakje.mjs` | Bij het aanvinken dijt een lichte ring uit het vakje en verdwijnt; geen blijvend effect, geen loop. |
| `selectievakje·3` | Selectie met som | eigen script (noemt `data-nw-onbepaald`, `data-sv-alles`, `data-sv-groep`, `data-sv-item`, `data-sv-knop`, `data-sv-som`, `data-sv-teller`) | `immersief/nieuw/selectievakje.mjs` | De betaalrun-selectie: kopvakje met onbepaalde stand, teller en een live totaal. De knop blijft uit zonder selectie; er wordt niets zelf betaald. |
| `selectievakje·4` | Veerkracht | alleen CSS | `immersief/nieuw/selectievakje.mjs` | Het vakje veert licht door bij het aanvinken en het vinkje springt erin (transform, 0,5 s). |
| `selectievakje·5` | Kaartrij met glans | CSS + gedeelde haak `data-im-spot` | `immersief/nieuw/selectievakje.mjs` | De hele regel is het vakje: een zachte blauwe baan schuift in vanaf links bij selectie en een lichtvlek volgt de aanwijzer. |
| `selectievakje·6` | Vulling van onderaf | eigen script (noemt `data-nw-onbepaald`) | `immersief/nieuw/selectievakje.mjs` | Het vakje loopt van onderaf vol met een zachte blauwe verloop; ook de onbepaalde stand vult. |
| `selectievakje·7` | Afsluitchecklist met voortgang | eigen script (noemt `data-nw-onbepaald`, `data-sv-alles`, `data-sv-groep`, `data-sv-item`, `data-sv-teller`) | `immersief/nieuw/selectievakje.mjs` | Een voortgangsbalk groeit mee met de afgevinkte stappen en de tellende regel meldt het aantal; de app sluit het jaar nooit zelf af, dat blijft aan u. |
| `selectievakje·8` | Doorhalen | alleen CSS | `immersief/nieuw/selectievakje.mjs` | Takenlijst-stijl: een lijn trekt van links naar rechts door het label en de tekst wordt gedempt; de stand blijft ook als vinkje zichtbaar. |

<a id="sla-over-link"></a>

### Sla-over-link (naar de inhoud) (`sla-over-link`)

- **Soort:** kandidaat-component, bestaat nog niet in `packages/ui`.
- **Catalogus:** [`componenten.html#sla-over-link`](componenten.html#sla-over-link).
- **Bron in `packages/ui`:** bestaat nog niet in `packages/ui`.
- **Inventaris:** [`COMPONENTEN-STANDAARDISATIE.md`](COMPONENTEN-STANDAARDISATIE.md) (geen eigen paragraaf), prioriteit HOOG.
- **Bestaand bouwsel:** geen eenmalig bouwsel (het element is overal los gebouwd).
- **Losse bouwsels (inventaris):** 3 bestanden.
- **Gebruikscontrole:** niveau *meldt*; nu 3 bestanden met het patroon `#hoofdinhoud\|[Nn]aar de inhoud\|focus:not-sr-only`, basislijn 3.
- **Eerst vervangen:**
  1. `apps/web/src/app/Frame.tsx` (boekhouderv3: ../apps/web/src/app/Frame.tsx)
  2. `apps/web/src/app/App.tsx` (boekhouderv3: ../apps/web/src/app/App.tsx)
  3. `apps/web/src/gemeenschap/ChatShell.tsx` (boekhouderv3: ../apps/web/src/gemeenschap/ChatShell.tsx)
- **Modules met eigen script:** `tools/componenten/immersief/nieuw/sla-over-link.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Dubbele focusring*; geen accent. Een dubbele focusring is op elke achtergrond leesbaar (familie focus). Nog gelijk te trekken: De tekst noemt de paginakop zoals 'Met de paginanaam'.

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `sla-over-link·1` | Glijdt uit de balk | eigen script (noemt `[href]`, `data-nw-sol-app`, `data-nw-sol-demo`, `data-nw-sol-link`, `data-nw-sol-status`, `data-var`, `nw-getoond`, `nw-sol-kop`, `nw-sol-main`, `nw-sol-nav`) | `immersief/nieuw/sla-over-link.mjs` | De link glijdt zacht van boven in beeld bij focus; in rust staat hij er al. Alleen transform en opacity. |
| `sla-over-link·2` | Met toetsaanduiding | eigen script (noemt `[href]`, `data-nw-sol-app`, `data-nw-sol-demo`, `data-nw-sol-link`, `data-nw-sol-status`, `data-var`, `nw-getoond`, `nw-sol-kop`, `nw-sol-main`, `nw-sol-nav`) | `immersief/nieuw/sla-over-link.mjs` | Een toetsje Enter vertelt wat de link doet; het toetsje is decoratief en zit niet in de toegankelijke naam. |
| `sla-over-link·3` | Sprongkaart met bestemmingen | eigen script (noemt `[href]`, `data-nw-sol-app`, `data-nw-sol-demo`, `data-nw-sol-link`, `data-nw-sol-status`, `data-var`, `nw-getoond`, `nw-sol-kop`, `nw-sol-main`, `nw-sol-nav`) | `immersief/nieuw/sla-over-link.mjs` | Eén kaartje met drie bestemmingen voor pagina's met meerdere blokken; de lijst is een nav met een eigen naam. |
| `sla-over-link·4` | Doel licht op | eigen script (noemt `[href]`, `data-nw-sol-app`, `data-nw-sol-demo`, `data-nw-sol-link`, `data-nw-sol-status`, `data-var`, `nw-getoond`, `nw-sol-kop`, `nw-sol-main`, `nw-sol-nav`) | `immersief/nieuw/sla-over-link.mjs` | Na het springen pulseert een zachte rand rond het doel en verschijnt U bent hier: ook zichtbaar voor wie de focusring mist. |
| `sla-over-link·5` | Volle strook | eigen script (noemt `[href]`, `data-nw-sol-app`, `data-nw-sol-demo`, `data-nw-sol-link`, `data-nw-sol-status`, `data-var`, `nw-getoond`, `nw-sol-kop`, `nw-sol-main`, `nw-sol-nav`) | `immersief/nieuw/sla-over-link.mjs` | De link beslaat de volle breedte en hoogte van de bovenbalk (56 px): een groot, makkelijk raakbaar doel; het pijltje beweegt twee keer rustig. |
| `sla-over-link·6` | Telefoon: van links uitrollend | eigen script (noemt `[href]`, `data-nw-sol-app`, `data-nw-sol-demo`, `data-nw-sol-link`, `data-nw-sol-status`, `data-var`, `nw-getoond`, `nw-sol-kop`, `nw-sol-main`, `nw-sol-nav`) | `immersief/nieuw/sla-over-link.mjs` | Op 320 px rolt de link van links uit over de volle breedte van de kop, 44 px hoog. |
| `sla-over-link·7` | Met de paginanaam | eigen script (noemt `[href]`, `data-nw-sol-app`, `data-nw-sol-demo`, `data-nw-sol-link`, `data-nw-sol-status`, `data-var`, `nw-getoond`, `nw-sol-kop`, `nw-sol-main`, `nw-sol-nav`) | `immersief/nieuw/sla-over-link.mjs` | De link noemt de paginakop, zodat duidelijk is waar de sprong landt; de zichtbare tekst is de toegankelijke naam. |
| `sla-over-link·8` | Dubbele focusring **(standaard)** | eigen script (noemt `[href]`, `data-nw-sol-app`, `data-nw-sol-demo`, `data-nw-sol-link`, `data-nw-sol-status`, `data-var`, `nw-getoond`, `nw-sol-kop`, `nw-sol-main`, `nw-sol-nav`) | `immersief/nieuw/sla-over-link.mjs` | Een witte binnenrand en een blauwe buitenrand die zacht open schaalt; leesbaar op elke achtergrond en in hoog contrast (forced-colors). |

<a id="statusbalk"></a>

### Statusbalk (`statusbalk`)

- **Soort:** kandidaat-component, bestaat nog niet in `packages/ui`.
- **Catalogus:** [`componenten.html#statusbalk`](componenten.html#statusbalk).
- **Bron in `packages/ui`:** bestaat nog niet in `packages/ui`.
- **Inventaris:** [`COMPONENTEN-STANDAARDISATIE.md`](COMPONENTEN-STANDAARDISATIE.md) §5.3, prioriteit HOOG.
- **Bestaand bouwsel:** `apps/web/src/app/frame/Statusbalk.tsx` (boekhouderv3: ../apps/web/src/app/frame/Statusbalk.tsx).
- **Losse bouwsels (inventaris):** niet geteld (geen zoekpatroon).
- **Gebruikscontrole:** geen regel (geen zoekpatroon in de inventaris).
- **Eerst vervangen:**
  1. `apps/web/src/app/frame/Statusbalk.tsx` (boekhouderv3: ../apps/web/src/app/frame/Statusbalk.tsx)
  2. `apps/web/src/app/frame/Statusitems.tsx` (boekhouderv3: ../apps/web/src/app/frame/Statusitems.tsx)
  3. `apps/web/src/app/frame/PortaalSchil.tsx` (boekhouderv3: ../apps/web/src/app/frame/PortaalSchil.tsx)
- **Modules met eigen script:** `tools/componenten/immersief/nieuw/statusbalk.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Offline-overgang*; geen accent. De overgang naar offline kleurt de balk zacht om en zegt het in tekst (familie toestand). Nog gelijk te trekken: Tijdens het synchroniseren loopt de lijn van 'Synclijn', alleen zolang de sync loopt (budgetregel 4).

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `statusbalk·1` | Synclijn | eigen script (noemt `data-im-x-sb-sync`, `data-im-x-sb-synctekst`, `im-x-statusbalk-synclijn`, `nw-statusbalk`, `nw-statusbalk-app`, `nw-statusbalk-ic`, `nw-statusbalk-info`, `nw-statusbalk-item`, `nw-statusbalk-succes`, `nw-statusbalk-tekst`) | `immersief/nieuw/statusbalk.mjs` | Een dunne lijn over de bovenrand van de balk veegt rustig zolang de sync loopt (een toestand, dus mag hij doorlopen) en trekt bij klaar één keer dicht en vervaagt. De tekst telt mee in een live-regio. |
| `statusbalk·2` | Glazen dok | eigen script (noemt `data-nw-sb-open`, `data-nw-sb-sluit`, `nw-statusbalk`, `nw-statusbalk-app`, `nw-statusbalk-ic`, `nw-statusbalk-info`, `nw-statusbalk-item`, `nw-statusbalk-pop`, `nw-statusbalk-succes`, `nw-statusbalk-tekst`); haken `data-im-spot` | `immersief/nieuw/statusbalk.mjs` | De balk zweeft als matglazen dok boven de inhoud, met een zachte lichtvlek die de aanwijzer volgt en ook bij toetsenbordfocus verschijnt. Vervaging alleen op dit kleine vlak. |
| `statusbalk·3` | Periodeschakelaar (verkenning) | eigen script (noemt `data-im-x-sb-per`, `im-x-statusbalk-dicht`, `im-x-statusbalk-maand`, `im-x-statusbalk-per`, `nw-statusbalk`, `nw-statusbalk-app`, `nw-statusbalk-ic`, `nw-statusbalk-info`, `nw-statusbalk-item`, `nw-statusbalk-sr`, `nw-statusbalk-succes`, `nw-statusbalk-tekst`) | `immersief/nieuw/statusbalk.mjs` | Verkenning, niet in het product: de periode is direct te wisselen met de pijlknoppen; de maand glijdt in de richting van de stap. Perioden tot en met september zijn afgesloten en tonen een slot: daar zijn boekingen onwijzigbaar (I4). |
| `statusbalk·4` | AI-voorstellen | eigen script (noemt `data-nw-sb-open`, `data-nw-sb-sluit`, `nw-statusbalk`, `nw-statusbalk-app`, `nw-statusbalk-ic`, `nw-statusbalk-item`, `nw-statusbalk-pop`, `nw-statusbalk-succes`, `nw-statusbalk-tekst`) | `immersief/nieuw/statusbalk.mjs` | Een stip ademt zacht zolang het lokale model voorstellen klaar heeft. De laag rijst op uit de balk en zegt uitdrukkelijk dat de AI niets zelf boekt (I5, I6). |
| `statusbalk·5` | Offline-overgang **(standaard)** | eigen script (noemt `data-im-x-sb-net`, `data-im-x-sb-wacht`, `im-x-statusbalk-flip`, `im-x-statusbalk-net`, `nw-statusbalk`, `nw-statusbalk-aandacht`, `nw-statusbalk-app`, `nw-statusbalk-ic`, `nw-statusbalk-item`, `nw-statusbalk-succes`, `nw-statusbalk-tekst`) | `immersief/nieuw/statusbalk.mjs` | Zet de verbinding uit: de balk kleurt zacht amber, het verbindingsitem kantelt om naar Offline en de wachtrij verschijnt. Weer aan: de wachtrij telt af tot alles is gesynchroniseerd. |
| `statusbalk·6` | Telefoon: statusstip met lade | eigen script (noemt `data-nw-sb-open`, `data-nw-sb-sluit`, `im-x-statusbalk-ladeapp`, `im-x-statusbalk-scherm`, `nw-statusbalk-aandacht`, `nw-statusbalk-app`, `nw-statusbalk-ic`, `nw-statusbalk-info`, `nw-statusbalk-succes`) | `immersief/nieuw/statusbalk.mjs` | Op de telefoon wordt de statusbalk één stip-regel boven de onderbalk. Tikken schuift een lade omhoog met alle items in volle tekst; de rijen komen kort na elkaar binnen. Sluiten met de knop, het scherm erachter of Escape. |
| `statusbalk·7` | Telefoon: veegstrook | eigen script (noemt `nw-statusbalk-aandacht`, `nw-statusbalk-app`, `nw-statusbalk-ic`, `nw-statusbalk-info`) | `immersief/nieuw/statusbalk.mjs` | Een horizontale strook chips in volle tekst die binnen de balk veegt (scroll-snap, zachte randvervaging), gesorteerd op belang: aandacht eerst. De strook is met het toetsenbord te scrollen; de pagina zelf scrolt niet horizontaal. |
| `statusbalk·8` | Bewaarring | eigen script (noemt `data-im-x-sb-bewaar`, `data-im-x-sb-live`, `data-nw-sb-open`, `data-nw-sb-sluit`, `im-x-statusbalk-bewaar`, `im-x-statusbalk-hist`, `im-x-statusbalk-spoor`, `nw-statusbalk`, `nw-statusbalk-app`, `nw-statusbalk-ic`, `nw-statusbalk-item`, `nw-statusbalk-pop`, `nw-statusbalk-sr`, `nw-statusbalk-succes`, `nw-statusbalk-tekst`) | `immersief/nieuw/statusbalk.mjs` | Bij elke wijziging vult een ring zich (een @property-waarde) en komt er een stip bij op het bewaarspoor. Het item opent de bewaargeschiedenis; het blijft alleen lokaal, niets gaat naar de cloud. |

<a id="statusitem"></a>

### Statusitem (onderdeel van de statusbalk) (`statusitem`)

- **Soort:** bestaand component in `packages/ui`.
- **Catalogus:** [`componenten.html#statusitem`](componenten.html#statusitem).
- **Bron in `packages/ui`:**
  - [`packages/ui/src/componenten/Statusitem.tsx`](../packages/ui/src/componenten/Statusitem.tsx): `Statusitem`; uitgevoerd via `packages/ui/src/index.ts`.
- **Gebruik in het product:** 4 bestanden importeren het uit `@boekhouder/ui`. Meeste treffers:
  - `apps/web/src/app/App.tsx` (boekhouderv3: ../apps/web/src/app/App.tsx) (4 treffers)
  - `apps/web/src/app/frame/Statusbalk.tsx` (boekhouderv3: ../apps/web/src/app/frame/Statusbalk.tsx) (1 treffer)
  - `apps/web/src/paginas/dossier/DossierSchil.tsx` (boekhouderv3: ../apps/web/src/paginas/dossier/DossierSchil.tsx) (1 treffer)
  - `apps/web/src/paginas/medewerkerportaal/PortaalInhoud.tsx` (boekhouderv3: ../apps/web/src/paginas/medewerkerportaal/PortaalInhoud.tsx) (1 treffer)
- **Modules met eigen script:** `tools/componenten/immersief/nieuw/statusitem.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Toestand vloeit over*; geen accent. Het item blijft op zijn plek en vloeit in 200 tot 250 ms over in kleur, pictogram en tekst, precies de familieregel 'toestand', functioneel en subtiel, zonder aanwijzervolgend effect of eindeloze beweging.

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `statusitem·1` | Toestand vloeit over **(standaard)** | eigen script (noemt `data-x-si-stand`, `data-x-si-tekst`, `data-x-si-vloei`) | `immersief/nieuw/statusitem.mjs` | Het item blijft op zijn plek: kleur, pictogram en tekst vloeien in 200 tot 250 ms over in plaats van te verdwijnen en terug te komen. De schermlezer hoort de wijziging via role="status". Dit is de aanbevolen standaard voor elk item dat van stand wisselt. |
| `statusitem·2` | Aanwijzen en indrukken | eigen script (noemt `data-nw-si-demo`) | `immersief/nieuw/statusitem.mjs` | Aanwijzen kleurt de knop zacht blauw en tilt het pictogram één pixel; indrukken geeft een korte indruk van 80 tot 100 ms. Niets volgt de aanwijzer; toetsenbordfocus (:focus-visible) toont dezelfde ondergrond en hetzelfde optillen als hover, naast de focusrand. Alleen voor de items die een knop of koppeling zijn; de versie blijft een stil item. De knop opent hier niets, dus hij heeft geen aria-expanded. |
| `statusitem·3` | Lade komt uit het item | eigen script (noemt `data-x-si-lade`, `im-x-statusitem-lade`) | `immersief/nieuw/statusitem.mjs` | De lade komt uit de knop zelf: vervagen en een kleine schaal en verschuiving vanuit de linkeronderhoek, in 220 tot 260 ms; de pijl draait mee. Esc, een klik ernaast of de knop sluit hem weer en de focus keert terug. In de app is de lade een modaal venster met focusval en een sluier; dit niet-modale voorbeeld toont alleen de herkomst van de beweging. |
| `statusitem·4` | Aandacht bij nieuw | eigen script (noemt `data-x-si-aandacht`, `data-x-si-atekst`, `data-x-si-verbinding`) | `immersief/nieuw/statusitem.mjs` | Zodra het item aandacht vraagt (offline), tekent een zachte rand twee rustige cycli om het item en staat daarna stil. Herstellen zet het item terug op online zonder effect; opnieuw verbreken speelt de twee cycli opnieuw. Nooit een eindeloze puls. |
| `statusitem·5` | Getal rolt | eigen script (noemt `data-nw-si-demo`, `data-x-si-b`, `data-x-si-bl`, `data-x-si-link`, `data-x-si-meld`, `data-x-si-n`) | `immersief/nieuw/statusitem.mjs` | Een aantal dat verandert rolt kort in de richting van de wijziging (omhoog bij meer, omlaag bij minder, 180 ms). Het item blijft op zijn plaats en de aria-label volgt de nieuwe getallen. In de app verdwijnt de koppeling zonder ongelezen meldingen; hier blijft hij met 0 staan. |
| `statusitem·6` | Bezig en klaar | eigen script (noemt `data-x-si-sync`, `data-x-si-syncitem`, `data-x-si-synctekst`) | `immersief/nieuw/statusitem.mjs` | AutosaveStatus kent al een bezig-stand (draaiend Loader2, Opslaan…, daarna Opgeslagen om {tijd}). Deze variant voegt alleen de overgang toe: het ringetje maakt plaats voor een vinkje dat zich tekent, op dezelfde plek. Het ringetje draait alleen zolang het wacht. De wachttijd van bijna twee seconden is kunstmatig. |
| `statusitem·7` | Slot sluit | alleen CSS | `immersief/nieuw/statusitem.mjs` | Decoratief: de beugel van het slot valt dicht en één zachte glansstreep loopt eenmalig over de pil, alleen als het item in beeld komt. Daarna staat alles stil. Hoort bij een bijzonder moment (een beveiligd scherm openen), niet bij elke balk; de pil zelf draagt de betekenis ook zonder beweging. |
| `statusitem·8` | Items schuiven mee | eigen script (noemt `data-nw-si-demo`, `data-x-si-glij`, `data-x-si-nieuwe`, `data-x-si-schuif`, `data-x-si-sr`) | `immersief/nieuw/statusitem.mjs` | Komt er een item bij of valt er een weg, dan glijden de andere items in 260 ms naar hun nieuwe plek (ook naar de volgende regel op een smal scherm), het nieuwe item vervaagt binnen en een verdwijnend item krimpt weg. De balk verspringt zo niet. Een verborgen item (hidden) is ook voor een schermlezer weg; een onzichtbare regio meldt de wijziging. |

<a id="statusregel"></a>

### Statusregel (inline uitkomst van een handeling) (`statusregel`)

- **Soort:** kandidaat-component, bestaat nog niet in `packages/ui`.
- **Catalogus:** [`componenten.html#statusregel`](componenten.html#statusregel).
- **Bron in `packages/ui`:** bestaat nog niet in `packages/ui`.
- **Inventaris:** [`COMPONENTEN-STANDAARDISATIE.md`](COMPONENTEN-STANDAARDISATIE.md) (geen eigen paragraaf), prioriteit HOOG.
- **Bestaand bouwsel:** geen eenmalig bouwsel (het element is overal los gebouwd).
- **Losse bouwsels (inventaris):** 86 bestanden.
- **Gebruikscontrole:** niveau *meldt*; nu 31 bestanden met het patroon `<(?:p\|span)\b[^>]*role="(?:status\|alert)"[^>]*text-status-\|<(?:p\|span)\b[^>]*text-status-[\w-]+[^>]*role="(?:status\|alert)"`, basislijn 30.
- **Eerst vervangen:**
  1. `apps/web/src/paginas/dossier/DossierActies.tsx` (boekhouderv3: ../apps/web/src/paginas/dossier/DossierActies.tsx)
  2. `apps/web/src/gemeenschap/ActieKaart.tsx` (boekhouderv3: ../apps/web/src/gemeenschap/ActieKaart.tsx)
  3. `apps/web/src/paginas/medewerkerportaal/Beveiliging.tsx` (boekhouderv3: ../apps/web/src/paginas/medewerkerportaal/Beveiliging.tsx)
- **Modules met eigen script:** `tools/componenten/immersief/nieuw/statusregel.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Bezig wordt klaar*; geen accent. Eén pictogram voor de hele handeling: de ring sluit zich tot een vinkje (familie bezig en geslaagd).

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `statusregel·1` | Vinkje tekent zich | eigen script (noemt `data-herstel`, `data-nw-sr`, `data-nw-sr-regio`) | `immersief/nieuw/statusregel.mjs` | De ring en het vinkje worden na elkaar getekend, daarna schuift de tekst erbij. Klik op Bewaar (of ↻): de regio blijft staan, de inhoud wordt nieuw. Bij verminderde beweging staat het vinkje er meteen. |
| `statusregel·2` | Verdwijnt zacht, ruimte blijft | eigen script (noemt `data-herstel`, `data-nw-sr`, `data-nw-sr-regio`) | `immersief/nieuw/statusregel.mjs` | Een lijntje onder de tekst telt vier seconden af, waarna de regel vervaagt en de lege regio blijft staan: de layout springt niet. Het timerlijntje en het vervagen stoppen zolang de aanwijzer of de focus bij de regel is. Vanzelf verdwijnen is alleen geschikt voor niet-essentiële bevestigingen en nooit voor een fout of een tekst die iemand nog moet kunnen lezen. Klik op Bewaar of ↻ voor een nieuwe ronde. |
| `statusregel·3` | Foutregel met nadruk | eigen script (noemt `data-herstel`, `data-nw-sr`, `data-nw-sr-regio`) | `immersief/nieuw/statusregel.mjs` | Een lichte rode ondergrond, een accentstreep die inschuift en een pictogram dat één keer schudt. role="alert", alleen voor echte foutteksten: een voortgangstekst als "Opnieuw verbinden…" hoort in een role="status"-regio en niet hier. In deze demo mislukt Opnieuw proberen telkens; in het product wist een geslaagde poging de regel. |
| `statusregel·4` | Bezig wordt klaar **(standaard)** | eigen script (noemt `data-fase`, `data-nw-sr`, `data-nw-sr-regio`) | `immersief/nieuw/statusregel.mjs` | Eén pictogram voor de hele handeling: de ring draait, sluit zich en wordt een vinkje, terwijl de tekst van grijs naar groen gaat. Zo ziet de gebruiker dat het dezelfde handeling is. Klik op Bewaar. |
| `statusregel·5` | Laatste uitkomsten | eigen script (noemt `data-nw-sr`, `data-nw-sr-log`, `data-nw-sr-regio`) | `immersief/nieuw/statusregel.mjs` | De nieuwste uitkomst staat in de regio; de vorige schuift naar een rustige lijst (hoogstens drie), zodat een gemiste melding terug te lezen is. De lijst is niet live. Klik op Bewaar. |
| `statusregel·6` | Toon wisselt zacht | eigen script (noemt `data-nw-sr-regio`, `data-nw-sr-toonkeuze`) | `immersief/nieuw/statusregel.mjs` | Dezelfde regio verandert van kleur en pictogram in plaats van te verdwijnen en terug te komen; de rol blijft status, zodat de wissel niet midden in een zin schreeuwt. Een echte foutregel gebruikt dringend. |
| `statusregel·7` | Automatisch bewaren bij het veld | eigen script (noemt `data-herstel`, `data-nw-sr-regio`, `data-nw-sr-veld`) | `immersief/nieuw/statusregel.mjs` | Typ in het veld: de regel meldt bezig terwijl je typt (met een rustig lopend lijntje) en een moment na de laatste toets bewaard. De regel is met aria-describedby aan het veld gekoppeld. |
| `statusregel·8` | Onder de knop in een telefoonbalk | eigen script (noemt `data-herstel`, `data-nw-sr`, `data-nw-sr-regio`) | `immersief/nieuw/statusregel.mjs` | De vaste actiebalk van een telefoonscherm: de regel staat boven de volle-breedte-knop en schuift omhoog bij elke nieuwe uitkomst. Twee regels ruimte zijn gereserveerd, dus de knop verspringt niet. Klik op de knop. |

<a id="syncstatus"></a>

### Syncstatus (`syncstatus`)

- **Soort:** bestaand component in `packages/ui`.
- **Catalogus:** [`componenten.html#syncstatus`](componenten.html#syncstatus).
- **Bron in `packages/ui`:**
  - [`packages/ui/src/componenten/Syncstatus.tsx`](../packages/ui/src/componenten/Syncstatus.tsx): `Syncstatus`, `syncstand`; uitgevoerd via `packages/ui/src/index.ts`.
- **Gebruik in het product:** 0 bestanden importeren `Syncstatus`, `syncstand` uit `@boekhouder/ui`.
- **Modules met eigen script:** `tools/componenten/immersief/nieuw/syncstatus.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Stand vloeit over*; accent *Aandacht, twee keer*. Stand vloeit over volgt de familieregel toestand (kleur, pictogram en tekst vloeien op dezelfde plek in 250 ms, niets beweegt in rust); het accent is alleen voor het moment dat iets wordt geweigerd of een conflict ontstaat, met hoogstens twee rustige pulsen.

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `syncstatus·1` | Stand vloeit over **(standaard)** | eigen script (noemt `data-start`, `data-sy-kies`, `data-sy-vloei`) | `immersief/nieuw/syncstatus.mjs` | Dezelfde plek, dezelfde maat: kleur, pictogram en tekst vloeien in 250 ms over in plaats van te verdwijnen en terug te komen. Niets beweegt zolang de stand gelijk blijft. De live-regio meldt de nieuwe stand. |
| `syncstatus·2` | Getal rolt mee | eigen script (noemt `data-start`, `data-sy-act`) | `immersief/nieuw/syncstatus.mjs` | Het getal rolt kort omhoog bij meer en omlaag bij minder wachtende wijzigingen (220 ms). Alleen het getal beweegt; de tekst en het pictogram blijven staan. |
| `syncstatus·3` | Vinkje tekent zich | eigen script (noemt `data-naar-wacht`, `data-start`, `data-sy-act`) | `immersief/nieuw/syncstatus.mjs` | Als alles is verstuurd tekent het vinkje zich op de plek van het item en schuift de tijd erbij (ongeveer 700 ms, één keer; onder ongeveer 440 px balkbreedte blijft alleen het vinkje). Daarna staat het stil. De knop is alleen een demo van de overgang; het item zelf verstuurt niets. |
| `syncstatus·4` | Draait alleen tijdens versturen | eigen script (noemt `data-start`, `data-sy-act`) | `immersief/nieuw/syncstatus.mjs` | Het pictogram draait en een dunne lijn over de bovenrand loopt alleen zolang een ronde duurt; daarna staat alles stil op verstuurd of geweigerd. De stand bezig is geen veld van SyncStatus maar het moment van de actie Versturen. |
| `syncstatus·5` | Aandacht, twee keer **(accent)** | eigen script (noemt `data-start`, `data-sy-act`) | `immersief/nieuw/syncstatus.mjs` | Als er iets geweigerd wordt of een conflict ontstaat, geeft een ring twee rustige pulsen om het item en staat daarna stil. Het item schudt niet en pulseert niet eindeloos; het conflict blijft zichtbaar tot de gebruiker kiest. |
| `syncstatus·6` | Lade met details | eigen script (noemt `data-open`, `data-start`, `data-start-open`, `im-x-syncstatus-lade-knop`) | `immersief/nieuw/syncstatus.mjs` | Een pijlknop naast het item opent een lade met de velden van SyncStatus. Zij groeit in 220 ms uit de balk; op telefoonbreedte vult zij de breedte. Escape sluit haar en zet de focus terug op de knop. Het item zelf blijft een gewone link. De lade staat in de tabvolgorde direct na de knop. De namen komen uit de Synchronisatiepagina; Gekoppeld is daar een zin en hier een korte regel. |
| `syncstatus·7` | Meebewegen met de balkbreedte | eigen script (noemt `data-start`) | `immersief/nieuw/syncstatus.mjs` | Dezelfde balk op drie breedtes. Op een telefoon blijven pictogram en getal, op een tablet komt de korte tekst erbij en op een bureaublad ook de tweede stand. De naam voor een schermlezer is overal dezelfde. |
| `syncstatus·8` | Glans bij afronding | eigen script (noemt `data-naar-wacht`, `data-start`, `data-sy-act`) | `immersief/nieuw/syncstatus.mjs` | Decoratief accent: bij het afronden van een ronde veegt één keer een zachte lichtband over het item en kleurt het kort groen op. Het draagt geen informatie; tekst en vinkje zeggen wat er is gebeurd. Gebruik hem hooguit op één plek per scherm. |

<a id="systeembalk"></a>

### Systeembalk (`systeembalk`)

- **Soort:** kandidaat-component, bestaat nog niet in `packages/ui`.
- **Catalogus:** [`componenten.html#systeembalk`](componenten.html#systeembalk).
- **Bron in `packages/ui`:** bestaat nog niet in `packages/ui`.
- **Inventaris:** [`COMPONENTEN-STANDAARDISATIE.md`](COMPONENTEN-STANDAARDISATIE.md) §5.25, prioriteit MIDDEL.
- **Bestaand bouwsel:** geen eenmalig bouwsel (het element is overal los gebouwd).
- **Losse bouwsels (inventaris):** niet geteld (geen zoekpatroon).
- **Gebruikscontrole:** geen regel (geen zoekpatroon in de inventaris).
- **Eerst vervangen:**
  1. `apps/web/src/app/Modusbalk.tsx` (boekhouderv3: ../apps/web/src/app/Modusbalk.tsx)
  2. `apps/web/src/app/Beveiligingsmeldingbalk.tsx` (boekhouderv3: ../apps/web/src/app/Beveiligingsmeldingbalk.tsx)
  3. `apps/web/src/app/NieuweVersie.tsx` (boekhouderv3: ../apps/web/src/app/NieuweVersie.tsx)
- **Modules met eigen script:** `tools/componenten/immersief/nieuw/systeembalk.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Toonwissel*; geen accent. Eén balk die van toon wisselt in plaats van te verdwijnen en terug te komen (familie toestand).

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `systeembalk·1` | Modusrand | eigen script (noemt `[href]`, `data-im-x-syb-klant`, `im-x-systeembalk-klant`, `nw-systeembalk`, `nw-systeembalk-app`, `nw-systeembalk-tekst`) | `immersief/nieuw/systeembalk.mjs` | Een rand in de blauwe familie tekent zich om het hele venster zodra de modus aangaat. Wisselen laat de nieuwe klantnaam omhoog inschuiven, met een live-regio. |
| `systeembalk·2` | Stapel | eigen script (noemt `data-nw-syb-open`, `im-x-systeembalk-deck`, `nw-systeembalk`, `nw-systeembalk-app`, `nw-systeembalk-kritiek`, `nw-systeembalk-tekst`) | `immersief/nieuw/systeembalk.mjs` | Drie balken liggen als een stapel kaarten; alleen de zwaarste is leesbaar. Alle tonen laat de andere twee eronder uitschuiven. |
| `systeembalk·3` | Versiewissel | eigen script (noemt `data-im-x-syb-herlaad`, `data-im-x-syb-vnr`, `data-im-x-syb-vtekst`, `nw-systeembalk`, `nw-systeembalk-app`, `nw-systeembalk-tekst`) | `immersief/nieuw/systeembalk.mjs` | Een dunne lijn toont dat de nieuwe versie is binnengehaald. Herladen rolt het versienummer van 3.4.1 naar 3.5.0 en de balk wordt groen; de demo herlaadt niet echt. Opnieuw afspelen zet hem terug. |
| `systeembalk·4` | Beveiliging met code | eigen script (noemt `data-im-x-syb-bevestig`, `data-im-x-syb-gezien`, `data-im-x-syb-live`, `data-nw-syb-open`, `im-x-systeembalk-code`, `im-x-systeembalk-terug`, `nw-systeembalk`, `nw-systeembalk-app`, `nw-systeembalk-kritiek`, `nw-systeembalk-tekst`) | `immersief/nieuw/systeembalk.mjs` | Een zachte ring rond het schild trekt twee keer de aandacht en stopt. De vingerafdruk komt per groep binnen. Gezien vraagt eerst een code van zes cijfers; daarna schuift de balk weg. |
| `systeembalk·5` | Herverbinden | eigen script (noemt `data-im-x-syb-melding`, `data-im-x-syb-nu`, `data-im-x-syb-sec`, `im-x-systeembalk-aftel`, `im-x-systeembalk-herverbind`, `nw-systeembalk`, `nw-systeembalk-app`, `nw-systeembalk-tekst`) | `immersief/nieuw/systeembalk.mjs` | Een ring loopt in vijftien seconden leeg tot de volgende poging (een @property-waarde, alleen als de variant in beeld is). Nu proberen controleert direct; de stand blijft eerlijk offline. |
| `systeembalk·6` | Telefoon: inschuiven en wegleggen | eigen script (noemt `data-im-x-syb-later`, `im-x-systeembalk-inschuif`, `im-x-systeembalk-pil`, `nw-systeembalk`, `nw-systeembalk-app`, `nw-systeembalk-tekst`) | `immersief/nieuw/systeembalk.mjs` | De balk schuift onder de kop naar binnen, met de acties onder de tekst. Later legt hem weg als pil in de kop; tik de pil om hem terug te halen. |
| `systeembalk·7` | Telefoon: volledig scherm | eigen script (noemt `[tabindex='-1']`, `[tabindex]`, `data-im-x-syb-vol`, `data-im-x-syb-voldicht`, `im-x-systeembalk-vol`, `nw-systeembalk`, `nw-systeembalk-app`, `nw-systeembalk-kritiek`, `nw-systeembalk-tekst`) | `immersief/nieuw/systeembalk.mjs` | Op de telefoon is een kritieke melding één regel; Bekijken schuift een volledig scherm omhoog met alle details en twee duidelijke keuzes. Escape of sluiten brengt de focus terug. |
| `systeembalk·8` | Toonwissel **(standaard)** | eigen script (noemt `data-im-x-syb-toon`, `im-x-systeembalk-iconen`, `im-x-systeembalk-toon`, `nw-systeembalk`, `nw-systeembalk-app`, `nw-systeembalk-tekst`) | `immersief/nieuw/systeembalk.mjs` | Eén balk, vier tonen: de achtergrondlagen vloeien in elkaar over en tekst en pictogram schuiven zacht in. Zo blijft de plek gelijk en verandert alleen de betekenis, met de juiste rol (status of alert). |

<a id="tagveld"></a>

### Tagveld (meerdere waarden als chips) (`tagveld`)

- **Soort:** kandidaat-component, bestaat nog niet in `packages/ui`.
- **Catalogus:** [`componenten.html#tagveld`](componenten.html#tagveld).
- **Bron in `packages/ui`:** bestaat nog niet in `packages/ui`.
- **Inventaris:** [`COMPONENTEN-STANDAARDISATIE.md`](COMPONENTEN-STANDAARDISATIE.md) (geen eigen paragraaf), prioriteit MIDDEL.
- **Bestaand bouwsel:** `apps/web/src/paginas/dossier/OntvangerChips.tsx` (boekhouderv3: ../apps/web/src/paginas/dossier/OntvangerChips.tsx).
- **Losse bouwsels (inventaris):** niet geteld (geen zoekpatroon).
- **Gebruikscontrole:** geen regel (geen zoekpatroon in de inventaris).
- **Eerst vervangen:**
  1. `apps/web/src/paginas/dossier/OntvangerChips.tsx` (boekhouderv3: ../apps/web/src/paginas/dossier/OntvangerChips.tsx)
  2. `apps/web/src/paginas/dossier/DossierSamensteller.tsx` (boekhouderv3: ../apps/web/src/paginas/dossier/DossierSamensteller.tsx)
  3. `apps/web/src/paginas/dossier/DossierDetail.tsx` (boekhouderv3: ../apps/web/src/paginas/dossier/DossierDetail.tsx)
- **Modules met eigen script:** `tools/componenten/immersief/nieuw/tagveld.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Chips glijden in en krimpen weg*; geen accent. Chips glijden in en krimpen weg, zoals een verwijderde chip elders (familie sorteren). Nog gelijk te trekken: Verwijderen zoals Chip 'Zacht verwijderen met herstel'; focus erft Invoerveld.

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `tagveld·1` | Chips glijden in en krimpen weg **(standaard)** | eigen script (noemt `data-nw-tv`, `data-nw-tv-box`, `data-nw-tv-chip`, `data-nw-tv-fout`, `data-nw-tv-inp`, `data-nw-tv-lijst`, `data-nw-tv-live`, `data-nw-tv-x`, `data-nw-tv-zacht`, `data-waarde`) | `immersief/nieuw/tagveld.mjs` | Een nieuwe chip glijdt zacht naar zijn plek, een verwijderde krimpt en vervaagt voor hij verdwijnt; de statusregel meldt elke stap. Bij weinig beweging verschijnt alles direct. |
| `tagveld·2` | Voorstel van de assistent | eigen script (noemt `data-nw-tv`, `data-nw-tv-box`, `data-nw-tv-chip`, `data-nw-tv-fout`, `data-nw-tv-inp`, `data-nw-tv-ja`, `data-nw-tv-lijst`, `data-nw-tv-live`, `data-nw-tv-nee`, `data-nw-tv-st`, `data-nw-tv-x`, `data-waarde`) | `immersief/nieuw/tagveld.mjs` | De assistent stelt adressen voor in een gestippeld kader met een zachte lichtstreep; pas na Toevoegen wordt het een chip. Er wordt niets verzonden of geboekt. |
| `tagveld·3` | Capaciteit met segmenten | eigen script (noemt `data-nw-tv`, `data-nw-tv-aantal`, `data-nw-tv-box`, `data-nw-tv-cap`, `data-nw-tv-chip`, `data-nw-tv-fout`, `data-nw-tv-inp`, `data-nw-tv-lijst`, `data-nw-tv-live`, `data-nw-tv-seg`, `data-nw-tv-x`, `data-waarde`) | `immersief/nieuw/tagveld.mjs` | Vijf segmenten onder het veld vullen zich per chip en een telling zegt 3 van 5; bij het maximum verschijnt ook de tekst Maximum bereikt, zodat de stand niet alleen uit kleur blijkt. |
| `tagveld·4` | Lichtrand volgt de aanwijzer | eigen script (noemt `data-nw-tv`, `data-nw-tv-box`, `data-nw-tv-chip`, `data-nw-tv-fout`, `data-nw-tv-inp`, `data-nw-tv-lijst`, `data-nw-tv-live`, `data-nw-tv-x`, `data-waarde`); haken `data-im-spot` | `immersief/nieuw/tagveld.mjs` | Een dunne lichtrand loopt over de rand van het veld terwijl je de aanwijzer erover beweegt. Met het toetsenbord toont het veld altijd een volle blauwe focusrand van 2px, ook zonder muis. |
| `tagveld·5` | Ingeklapt na verlaten | eigen script (noemt `data-nw-tv`, `data-nw-tv-box`, `data-nw-tv-chip`, `data-nw-tv-fout`, `data-nw-tv-inp`, `data-nw-tv-klap`, `data-nw-tv-lijst`, `data-nw-tv-live`, `data-nw-tv-meer`, `data-nw-tv-x`, `data-waarde`) | `immersief/nieuw/tagveld.mjs` | Zodra het veld de focus verliest, blijven de eerste twee chips staan en vat een knop de rest samen (en 3 anderen); een klik of focus in het veld klapt alles weer uit. De knop heeft aria-expanded en aria-controls. |
| `tagveld·6` | Plakken met uitkomst | eigen script (noemt `data-nw-tv`, `data-nw-tv-box`, `data-nw-tv-chip`, `data-nw-tv-fout`, `data-nw-tv-inp`, `data-nw-tv-lijst`, `data-nw-tv-live`, `data-nw-tv-plak`, `data-nw-tv-plakstrook`, `data-nw-tv-plaktekst`, `data-nw-tv-plakterug`, `data-nw-tv-voorbeeld`, `data-nw-tv-x`, `data-waarde`) | `immersief/nieuw/tagveld.mjs` | Na het plakken van een lijst vat een groene strook samen wat er gebeurde (toegevoegd, dubbel samengevoegd, ongeldig) met Ongedaan maken; de voorbeeldknop doet hetzelfde zonder klembord, ook op een telefoon. |
| `tagveld·7` | Monogram en domein | eigen script (noemt `data-nw-tv`, `data-nw-tv-box`, `data-nw-tv-chip`, `data-nw-tv-fout`, `data-nw-tv-inp`, `data-nw-tv-lijst`, `data-nw-tv-live`, `data-nw-tv-mono`, `data-nw-tv-x`, `data-waarde`) | `immersief/nieuw/tagveld.mjs` | Elke chip krijgt een rond monogram in een zachte blauwtint en een gedempt domein achter de naam, zodat je adressen van dezelfde organisatie in één blik herkent; het monogram is versiering en wordt niet voorgelezen. |
| `tagveld·8` | Eerst markeren, dan verwijderen | eigen script (noemt `data-nw-tv`, `data-nw-tv-box`, `data-nw-tv-chip`, `data-nw-tv-fout`, `data-nw-tv-herstel-tekst`, `data-nw-tv-herstelknop`, `data-nw-tv-herstelstrook`, `data-nw-tv-inp`, `data-nw-tv-lijst`, `data-nw-tv-live`, `data-nw-tv-veilig`, `data-nw-tv-x`, `data-waarde`) | `immersief/nieuw/tagveld.mjs` | Backspace verwijdert niet meteen: de laatste chip wordt eerst gemarkeerd met een duidelijke rand en een melding; pas de tweede keer gaat hij weg, met een strook Ongedaan maken die hem op zijn plek terugzet. |

<a id="tekstvak"></a>

### Tekstvak (`tekstvak`)

- **Soort:** bestaand component in `packages/ui`.
- **Catalogus:** [`componenten.html#tekstvak`](componenten.html#tekstvak).
- **Bron in `packages/ui`:**
  - [`packages/ui/src/componenten/Invoer.tsx`](../packages/ui/src/componenten/Invoer.tsx): `Tekstvak`; uitgevoerd via `packages/ui/src/index.ts`.
- **Gebruik in het product:** 71 bestanden importeren het uit `@boekhouder/ui`. Meeste treffers:
  - `apps/web/src/paginas/BriefEnMemoPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/BriefEnMemoPagina.tsx) (4 treffers)
  - `apps/web/src/paginas/InkoopaanvraagPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/InkoopaanvraagPagina.tsx) (4 treffers)
  - `apps/mobiel/src/Gemeenschap.tsx` (boekhouderv3: ../apps/mobiel/src/Gemeenschap.tsx) (3 treffers)
  - `apps/web/src/paginas/ExterneToegangPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/ExterneToegangPagina.tsx) (3 treffers)
  - `apps/web/src/paginas/PontoKaart.tsx` (boekhouderv3: ../apps/web/src/paginas/PontoKaart.tsx) (3 treffers)
- **Modules met eigen script:** `tools/componenten/immersief/nieuw/tekstvak.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Groeiende focuslijn*; geen accent. De groeiende focuslijn ligt het dichtst bij de focus van het invoerveld (familie focus). Nog gelijk te trekken: De lijn groeit vanuit links en zonder extra ring, gelijk aan Invoerveld 'Groeiende onderlijn'.

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `tekstvak·1` | Zwevend label | eigen script (noemt `data-tv`) | `immersief/nieuw/tekstvak.mjs` | Het label ligt als aanwijzing in het lege vak en schuift bij focus of tekst rustig omhoog (transform). Het blijft een echt label for, ook met schermlezer. |
| `tekstvak·2` | Groeiende focuslijn **(standaard)** | eigen script (noemt `data-tv`) | `immersief/nieuw/tekstvak.mjs` | Bij focus loopt een blauwe lijn van het midden naar de randen en komt een zachte ring om het vak. Alleen transform en kleur; ook zichtbaar met het toetsenbord. |
| `tekstvak·3` | Groeit mee met de tekst | eigen script (noemt `data-tv`, `data-tv-groei`, `data-tv-regels`) | `immersief/nieuw/tekstvak.mjs` | Voorstel voor automatischeHoogte: de hoogte volgt de inhoud tot een maximum. De regelteller meldt het aantal regels; dit is geen tekenteller. |
| `tekstvak·4` | Schrijfpapier met regels | eigen script (noemt `data-tv`) | `immersief/nieuw/tekstvak.mjs` | Voor memo's en dossieraantekeningen: lichte regels lopen mee met de tekst (de achtergrond scrolt mee) en een dunne kantlijn geeft rust. De tekst blijft gewone invoer. |
| `tekstvak·5` | AI-voorstel overnemen | eigen script (noemt `data-tv`, `data-tv-aistatus`, `data-tv-neem`, `data-tv-voorstel`, `data-tv-weiger`) | `immersief/nieuw/tekstvak.mjs` | De assistent stelt alleen een tekst voor; niets wordt zelf ingevuld of verzonden. Overnemen zet de tekst in het vak, waar u hem kunt aanpassen. Het voorstel bevat geen bedragen. |
| `tekstvak·6` | Tekstblokken invoegen | eigen script (noemt `data-tv`, `data-tv-blok`) | `immersief/nieuw/tekstvak.mjs` | Chips van 44 px voegen een vaste zin in op de plek van de cursor en zetten de focus terug in het vak; werkt met aanraking, muis en toetsenbord. |
| `tekstvak·7` | Verplichte toelichting met live controle | eigen script (noemt `data-tv`, `data-tv-eis`, `data-tv-uitleg`) | `immersief/nieuw/tekstvak.mjs` | De statusregel volgt de regel van het product (de reden mag na trim niet leeg zijn; zie AfkeurDialoog) en meldt tijdens het typen of de toelichting is ingevuld; het vinkje komt erbij en de rand wordt groen, de tekst zegt het ook. Er verschijnt geen foutmelding voordat u iets hebt gedaan. |
| `tekstvak·8` | Concept bewaren | eigen script (noemt `data-tv`, `data-tv-bewaar`, `data-tv-bewaarstatus`, `im-x-tekstvak-klaar`) | `immersief/nieuw/tekstvak.mjs` | Een stip en een regel tonen de stand: bezig met bewaren terwijl u typt (de stip pulseert alleen dan), daarna Concept bewaard. De tekst zegt het ook; niets wordt verzonden. |

<a id="teller"></a>

### Teller-badge (`teller`)

- **Soort:** kandidaat-component, bestaat nog niet in `packages/ui`.
- **Catalogus:** [`componenten.html#teller`](componenten.html#teller).
- **Bron in `packages/ui`:** bestaat nog niet in `packages/ui`.
- **Inventaris:** [`COMPONENTEN-STANDAARDISATIE.md`](COMPONENTEN-STANDAARDISATIE.md) §5.23, prioriteit MIDDEL.
- **Bestaand bouwsel:** `apps/web/src/gemeenschap/componenten.tsx` (boekhouderv3: ../apps/web/src/gemeenschap/componenten.tsx).
- **Losse bouwsels (inventaris):** 8 bestanden.
- **Gebruikscontrole:** niveau *meldt*; nu 8 bestanden met het patroon `UnreadPill\|nav-teller\|MeldingenBel`, basislijn 7.
- **Eerst vervangen:**
  1. `apps/web/src/gemeenschap/componenten.tsx` (boekhouderv3: ../apps/web/src/gemeenschap/componenten.tsx)
  2. `apps/mobiel/src/App.tsx` (boekhouderv3: ../apps/mobiel/src/App.tsx)
  3. `apps/web/src/app/App.tsx` (boekhouderv3: ../apps/web/src/app/App.tsx)
- **Modules met eigen script:** `tools/componenten/immersief/nieuw/teller.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Rollend getal*; geen accent. Het getal rolt omhoog of omlaag met de richting van de wijziging (familie getal).

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `teller·1` | Pop en zwaaiende bel | eigen script (noemt `[role=status]`, `data-im-x-teller-nieuw`, `data-im-x-teller-reset`, `im-x-teller-bel`, `im-x-teller-getal`, `im-x-teller-pop`, `im-x-teller-stand`, `im-x-teller-vak`, `nw-teller`, `nw-teller-ikoon`, `nw-teller-op`) | `immersief/nieuw/teller.mjs` | Een nieuwe melding laat de teller kort groeien en terugveren en de bel eenmaal zwaaien. Klik op de knop; de statusregel leest het nieuwe aantal voor en de naam van de knop volgt. |
| `teller·2` | Uitgeklapt overzicht | eigen script (noemt `data-im-x-teller-reset`, `data-im-x-teller-uit`, `im-x-teller-uit`, `im-x-teller-vak`, `nw-teller`, `nw-teller-ikoon`, `nw-teller-op`, `nw-teller-sr`) | `immersief/nieuw/teller.mjs` | De teller opent een zacht overzicht met de verdeling per soort. De knop heeft aria-expanded en aria-controls; Esc of buiten klikken sluit en zet de focus terug. |
| `teller·3` | Zachte puls voor live | eigen script (noemt `[role=status]`, `im-x-teller-vak`, `nw-teller`, `nw-teller-ikoon`, `nw-teller-op`, `nw-teller-punt`, `nw-teller-sr`) | `immersief/nieuw/teller.mjs` | Een stip met een rustige ring die om de 2,4 seconden uitzet, alleen voor iets dat nu live wacht. Alleen schaal en doorzichtigheid; bij minder beweging staat de stip stil. |
| `teller·4` | Verdeling naar ernst | eigen script (noemt `im-x-teller-vak`, `nw-teller`, `nw-teller-sr`) | `immersief/nieuw/teller.mjs` | Onder het totaal laat een dun balkje zien hoe de meldingen over de soorten verdeeld zijn; het groeit één keer in beeld. De verdeling staat ook als tekst en in de spraaktekst, dus niet alleen als kleur. |
| `teller·5` | Onderbalk wist de teller | eigen script (noemt `[role=status]`, `data-im-x-teller-reset`, `im-x-teller-naam`, `im-x-teller-stand`, `im-x-teller-tabs`, `im-x-teller-vak`, `nw-teller`, `nw-teller-punt`, `nw-teller-sr`, `nw-teller-tab`) | `immersief/nieuw/teller.mjs` | Telefoonvorm met dezelfde vijf tabbladen als de metgezel-app, 56 px hoog. Een tabblad kiezen zet aria-current en laat de teller van dat tabblad zacht krimpen en verdwijnen; de andere tellers blijven staan. |
| `teller·6` | Schuif met drempels | eigen script (noemt `[role=status]`, `[type=checkbox]`, `[type=range]`, `data-im-x-teller-reset`, `im-x-teller-schuif`, `im-x-teller-uitvoer`, `im-x-teller-vak`, `nw-teller`, `nw-teller-ikoon`, `nw-teller-op`) | `immersief/nieuw/teller.mjs` | Sleep de schuif om de drempels te zien: bij 0 verdwijnt de badge, vanaf 100 staat er 99+. Met de schakelaar wordt het een stip. Elke wijziging laat de badge kort terugveren; de uitleg eronder wordt voorgelezen. |
| `teller·7` | Gekoppelde tellers | eigen script (noemt `[role=status]`, `data-im-x-teller-alles`, `data-im-x-teller-reset`, `im-x-teller-gekoppeld`, `im-x-teller-kamer`, `im-x-teller-stand`, `im-x-teller-totaal`, `im-x-teller-vak`, `nw-teller`, `nw-teller-sr`) | `immersief/nieuw/teller.mjs` | Een kamer openen markeert hem als gelezen: zijn teller krimpt weg en het totaal bovenin rekent mee en veert terug. Klik op een kamer of op Alles gelezen; opnieuw afspelen zet alles terug. |
| `teller·8` | Rollend getal **(standaard)** | eigen script (noemt `[role=status]`, `data-im-x-teller-reset`, `data-im-x-teller-rol`, `im-x-teller-rol`, `im-x-teller-rolbak`, `im-x-teller-stand`, `im-x-teller-vak`, `nw-teller`, `nw-teller-sr`) | `immersief/nieuw/teller.mjs` | Het getal rolt omhoog bij een nieuw bericht en omlaag bij een gelezen bericht, in plaats van direct te wisselen. Alleen transform en opacity binnen een afgeknipt vakje; de nieuwe stand wordt voorgelezen. |

<a id="terugdraaidialoog"></a>

### Terugdraaidialoog (`terugdraaidialoog`)

- **Soort:** bestaand component in `packages/ui`.
- **Catalogus:** [`componenten.html#terugdraaidialoog`](componenten.html#terugdraaidialoog).
- **Bron in `packages/ui`:**
  - [`packages/ui/src/componenten/Terugdraaibereik.tsx`](../packages/ui/src/componenten/Terugdraaibereik.tsx): `Terugdraaidialoog`, `terugdraaiPlan`, `bereikTitel`; uitgevoerd via `packages/ui/src/index.ts`.
- **Gebruik in het product:** 0 bestanden importeren `Terugdraaidialoog`, `terugdraaiPlan`, `bereikTitel` uit `@boekhouder/ui`.
- **Modules met eigen script:** `tools/componenten/immersief/nieuw/terugdraaidialoog.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Bevestiging noemt elke handeling*; geen accent. Terugdraaien van een bereik is een zware handeling: de bevestiging noemt precies wat er gebeurt (familie zware handeling), zoals 'Bevestiging noemt elke actie' bij ai-ronde.

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `terugdraaidialoog·1` | Bevestiging noemt elke handeling **(standaard)** | alleen CSS | `immersief/nieuw/terugdraaidialoog.mjs` | Het venster noemt elke handeling die wordt teruggedraaid, met bron en tijd; de knop noemt het aantal (I7-stijl bevestiging). |
| `terugdraaidialoog·2` | Grenzen bovenaan | alleen CSS | `immersief/nieuw/terugdraaidialoog.mjs` | Wat een grens raakt staat bovenaan met de route; het venster laat zien dat het alles of niets is. |
| `terugdraaidialoog·3` | Telling die oploopt | alleen CSS | `immersief/nieuw/terugdraaidialoog.mjs` | Het aantal rolt kort in bij het openen; de lijst eronder blijft stil. |
| `terugdraaidialoog·4` | Groepen per bron | alleen CSS | `immersief/nieuw/terugdraaidialoog.mjs` | De handelingen gegroepeerd per bron, voor een terugdraai van alles sinds een datum. |
| `terugdraaidialoog·5` | Tijdlijn van het bereik | alleen CSS | `immersief/nieuw/terugdraaidialoog.mjs` | Het bereik als korte tijdlijn die zich eenmaal opbouwt. |
| `terugdraaidialoog·6` | Venster uit de knop | alleen CSS | `immersief/nieuw/terugdraaidialoog.mjs` | Het venster komt uit de knop Terugdraaien met vervagen en een kleine schaal. |
| `terugdraaidialoog·7` | Bezig in de knop | alleen CSS | `immersief/nieuw/terugdraaidialoog.mjs` | Tijdens het terugdraaien draait een ring in de knop; de tekst blijft staan. |
| `terugdraaidialoog·8` | Telefoon: schermvullend | alleen CSS | `immersief/nieuw/terugdraaidialoog.mjs` | Op de telefoon vult het venster het scherm met de voet onderaan binnen bereik van de duim. |

<a id="themakiezer"></a>

### Themakiezer (licht, donker en meer) (`themakiezer`)

- **Soort:** kandidaat-component, bestaat nog niet in `packages/ui`.
- **Catalogus:** [`componenten.html#themakiezer`](componenten.html#themakiezer).
- **Bron in `packages/ui`:** bestaat nog niet in `packages/ui`.
- **Inventaris:** [`COMPONENTEN-STANDAARDISATIE.md`](COMPONENTEN-STANDAARDISATIE.md) (geen eigen paragraaf), prioriteit LAAG.
- **Bestaand bouwsel:** `apps/web/src/paginas/ThemaKaart.tsx` (boekhouderv3: ../apps/web/src/paginas/ThemaKaart.tsx).
- **Losse bouwsels (inventaris):** 1 bestanden.
- **Gebruikscontrole:** niveau *telt*; nu 1 bestanden met het patroon `<ThemaKaart\b`, basislijn 1.
- **Eerst vervangen:**
  1. `apps/web/src/paginas/ThemaKaart.tsx` (boekhouderv3: ../apps/web/src/paginas/ThemaKaart.tsx)
  2. `apps/web/src/paginas/OverPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/OverPagina.tsx)
- **Modules met eigen script:** `tools/componenten/immersief/nieuw/themakiezer.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Stip groeit*; accent *Markering glijdt mee*. Stip groeit volgt de familieregel selecteren (punt groeit in 160 ms, geen effect buiten het element); de glijdende markering is de enige variant die laat zien waar men naartoe ging.

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `themakiezer·1` | Stip groeit **(standaard)** | eigen script (noemt `[type=radio]`) | `immersief/nieuw/themakiezer.mjs` | Alleen de gekozen kaart reageert: de stip groeit in 160 ms, de rand en de achtergrond vloeien in 180 ms over. Geen effect buiten de kaart; dit is de rustige standaard voor elke radiogroep. Toont zes van de elf keuzes. |
| `themakiezer·2` | Gekozen kaart tilt op | eigen script (noemt `[type=radio]`) | `immersief/nieuw/themakiezer.mjs` | De gekozen kaart tilt één stap op (2px en een zachte tweelaagse schaduw); aanwijzen geeft een halve stap, indrukken zet hem even terug in 100 ms. Alleen opacity en transform bewegen. Toont zes van de elf keuzes. |
| `themakiezer·3` | Live miniatuur | eigen script (noemt `[type=radio]`) | `immersief/nieuw/themakiezer.mjs` | Een miniatuur van het scherm (balk, kaart en knop) neemt bij elke keuze in 250 ms de kleuren van dat thema over, zodat men het effect ziet vóór het toepassen. De miniatuur is aria-hidden; naam en uitleg dragen de keuze. Het vlak vloeit over op dezelfde plek, het verdwijnt niet. |
| `themakiezer·4` | Markering glijdt mee **(accent)** | eigen script (noemt `[type=radio]`) | `immersief/nieuw/themakiezer.mjs` | De primaire rand en de lichte vulling glijden in 300 ms (alleen transform beweegt; de maat springt direct) van de vorige naar de nieuwe keuze, zodat zichtbaar is waar men naartoe ging. Zonder script krijgt de gekozen kaart gewoon zijn eigen rand. Pijltoetsen werken native; de markering volgt ook bij een wijziging van de breedte. |
| `themakiezer·5` | Palet klapt open | eigen script (noemt `[type=radio]`) | `immersief/nieuw/themakiezer.mjs` | In de gekozen kaart klapt onder de uitleg een rij van vijf kleuren open (pagina, kaart, hoofdkleur, tweede kleur en tekst); het palet verschijnt in 220 ms met vervagen en een kleine verschuiving (alleen opacity en transform); de lijst verspringt daarbij één keer. Het kleine kleurvoorbeeld rechts vervalt omdat het palet het vervangt. Het palet is aria-hidden. |
| `themakiezer·6` | Kaart in eigen kleuren | eigen script (noemt `[type=radio]`) | `immersief/nieuw/themakiezer.mjs` | Elke kaart toont zichzelf in de kleuren van zijn thema, zodat de keuze al het eindresultaat laat zien. Aanwijzen tilt 1px en kleurt de rand, indrukken zet terug in 80 ms; niets volgt de aanwijzer. De gekozen kaart heeft een dikke rand in de hoofdkleur van het thema. |
| `themakiezer·7` | Bevestiging met vinkje | eigen script (noemt `[type=radio]`) | `immersief/nieuw/themakiezer.mjs` | Na een keuze tekent onder de lijst een vinkje met de tekst … is gekozen en bewaard (role="status", alleen die tekst wordt voorgelezen); na vier seconden verdwijnt het vinkje en keert de rusttekst terug zonder tweede melding. De regel heeft een vaste hoogte, zodat de pagina niet verspringt. In het product hangt de tekst af van het resultaat van kies en bewaarFout: mislukt bewaren, dan komt de bestaande melding Het thema is nu toegepast, maar de keuze kon niet worden bewaard… in plaats van dit vinkje. |
| `themakiezer·8` | Lichtveeg bij keuze | eigen script (noemt `[type=radio]`) | `immersief/nieuw/themakiezer.mjs` | Decoratief accent: bij het kiezen strijkt één zachte lichtband in 900 ms eenmaal over de gekozen kaart en blijft daarna weg. Geen eindeloze beweging; gebruik hoogstens op een bijzonder moment, zoals de eerste keuze na installatie. |

<a id="tijdlijn"></a>

### Tijdlijn (`tijdlijn`)

- **Soort:** kandidaat-component, bestaat nog niet in `packages/ui`.
- **Catalogus:** [`componenten.html#tijdlijn`](componenten.html#tijdlijn).
- **Bron in `packages/ui`:** bestaat nog niet in `packages/ui`.
- **Inventaris:** [`COMPONENTEN-STANDAARDISATIE.md`](COMPONENTEN-STANDAARDISATIE.md) (geen eigen paragraaf), prioriteit LAAG.
- **Bestaand bouwsel:** geen eenmalig bouwsel (het element is overal los gebouwd).
- **Losse bouwsels (inventaris):** 4 bestanden.
- **Gebruikscontrole:** niveau *meldt*; nu 3 bestanden met het patroon `[Tt]ijdlijn`, basislijn 3.
- **Eerst vervangen:**
  1. `apps/web/src/paginas/ExterneToegangPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/ExterneToegangPagina.tsx)
  2. `apps/web/src/paginas/InkoopgoedkeuringPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/InkoopgoedkeuringPagina.tsx)
  3. `apps/web/src/paginas/WttaPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/WttaPagina.tsx)
- **Modules met eigen script:** `tools/componenten/immersief/nieuw/tijdlijn.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Uitklapbare details*; geen accent. Toelichting per gebeurtenis klapt open zoals elke uitklapper (familie uitklappen).

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `tijdlijn·1` | Tekent zich | eigen script (noemt `nw-tijdlijn`, `nw-tijdlijn-item`, `nw-tijdlijn-laatst`) | `immersief/nieuw/tijdlijn.mjs` | De lijn trekt zich van gebeurtenis naar gebeurtenis en de punten verschijnen een voor een; de eindstand is gewoon de volledige tijdlijn. |
| `tijdlijn·2` | Puls op nu | eigen script (noemt `nw-tijdlijn`, `nw-tijdlijn-item`, `nw-tijdlijn-laatst`) | `immersief/nieuw/tijdlijn.mjs` | Een zachte ring rond de laatste echte gebeurtenis laat zien waar het verloop nu staat; de gepland-stap blijft rustig en gestippeld. |
| `tijdlijn·3` | Stroom langs de lijn | eigen script (noemt `nw-tijdlijn`, `nw-tijdlijn-item`, `nw-tijdlijn-laatst`) | `immersief/nieuw/tijdlijn.mjs` | Een smalle lichtstreep reist langs de afgeronde stukken van de lijn en stopt voor het gestippelde deel dat nog moet komen. |
| `tijdlijn·4` | Uitklapbare details **(standaard)** | eigen script (noemt `data-im-tl-wissel`, `nw-tijdlijn`, `nw-tijdlijn-item`, `nw-tijdlijn-laatst`) | `immersief/nieuw/tijdlijn.mjs` | Elke gebeurtenis klapt zijn toelichting open met een draaiend pijltje; elke knop noemt zijn gebeurtenis voor schermlezers. |
| `tijdlijn·5` | Kaarten met licht | eigen script (noemt `nw-tijdlijn`, `nw-tijdlijn-item`, `nw-tijdlijn-laatst`); haken `data-im-spot` | `immersief/nieuw/tijdlijn.mjs` | Elke gebeurtenis is een kaart waarover een lichtvlek de aanwijzer volgt; bij focus op de knop licht de kaart op, dus het werkt ook zonder muis. |
| `tijdlijn·6` | Horizontaal naar verticaal | eigen script (noemt `nw-tijdlijn`, `nw-tijdlijn-item`, `nw-tijdlijn-laatst`) | `immersief/nieuw/tijdlijn.mjs` | Vanaf 560 px containerbreedte loopt de tijdlijn horizontaal in kolommen; daaronder en op de telefoon wordt hij vanzelf verticaal. |
| `tijdlijn·7` | Tijdschaal | eigen script (noemt `nw-tijdlijn`, `nw-tijdlijn-item`, `nw-tijdlijn-laatst`) | `immersief/nieuw/tijdlijn.mjs` | De afstand tussen gebeurtenissen volgt de verstreken tijd (begrensd) en het tussenliggende aantal dagen staat als label, zodat je het gat van twee weken ziet. |
| `tijdlijn·8` | Filter op soort | eigen script (noemt `data-im-tl-filter`, `data-im-tl-telling`, `im-x-tijdlijn-filter`, `nw-tijdlijn`, `nw-tijdlijn-item`, `nw-tijdlijn-laatst`) | `immersief/nieuw/tijdlijn.mjs` | Drukknoppen met aria-pressed filteren de lijst; de lijn sluit na het filteren netjes af en een live-regel meldt hoeveel gebeurtenissen overblijven. |

<a id="tijdveld"></a>

### Tijdveld (`tijdveld`)

- **Soort:** bestaand component in `packages/ui`.
- **Catalogus:** [`componenten.html#tijdveld`](componenten.html#tijdveld).
- **Bron in `packages/ui`:**
  - [`packages/ui/src/componenten/Tijdveld.tsx`](../packages/ui/src/componenten/Tijdveld.tsx): `Tijdveld`; uitgevoerd via `packages/ui/src/index.ts`.
- **Gebruik in het product:** 7 bestanden importeren het uit `@boekhouder/ui`. Meeste treffers:
  - `apps/web/src/paginas/werkbonplanning/WerkbonplanningPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/werkbonplanning/WerkbonplanningPagina.tsx) (5 treffers)
  - `apps/mobiel/src/Instellingen.tsx` (boekhouderv3: ../apps/mobiel/src/Instellingen.tsx) (2 treffers)
  - `apps/mobiel/src/Werkbonplanning.tsx` (boekhouderv3: ../apps/mobiel/src/Werkbonplanning.tsx) (2 treffers)
  - `apps/web/src/paginas/MeldingsinstellingenPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/MeldingsinstellingenPagina.tsx) (2 treffers)
  - `apps/mobiel/src/Scannen.tsx` (boekhouderv3: ../apps/mobiel/src/Scannen.tsx) (1 treffer)
- **Modules met eigen script:** `tools/componenten/immersief/nieuw/tijdveld.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Uitgesproken tijd*; geen accent. De tijd zoals een mens hem zegt, vangt een tikfout, net als de datum in gewone taal (familie invoerhulp). Nog gelijk te trekken: Focus erft Invoerveld.

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `tijdveld·1` | Klokwijzers | eigen script (noemt `data-tv`, `data-tv-fout`, `data-tv-klok`, `data-tv-veld`) | `immersief/nieuw/tijdveld.mjs` | Een klein klokje naast het veld: uur- en minuutwijzer draaien vloeiend naar de ingevoerde tijd, de kortste weg. Alleen een hulp; de waarde staat altijd als tekst. |
| `tijdveld·2` | Snelkeuze | eigen script (noemt `data-tv`, `data-tv-fout`, `data-tv-kies`, `data-tv-veld`) | `immersief/nieuw/tijdveld.mjs` | Vaste tijden als knoppen onder het veld; de gekozen tijd staat ingedrukt (aria-pressed). Handig voor een dagelijkse taak: een tik in plaats van typen. |
| `tijdveld·3` | Stapknoppen | eigen script (noemt `data-tv`, `data-tv-fout`, `data-tv-stapknop`, `data-tv-veld`); haken `data-im-rimpel` | `immersief/nieuw/tijdveld.mjs` | Min en plus van 44 px aan weerszijden stappen per kwartier, handig met een duim op een telefoon. De rimpel toont de tik; pijlen op het toetsenbord doen hetzelfde. |
| `tijdveld·4` | Uren en minuten apart | eigen script (noemt `data-tv-fout`, `data-tv-m`, `data-tv-seg`, `data-tv-u`, `data-tv-veld`) | `immersief/nieuw/tijdveld.mjs` | Twee vakken in één kader met een vaste dubbele punt: de uren en minuten kunnen niet door elkaar raken. Pijl omhoog en omlaag stappen in uren of per vijf minuten. |
| `tijdveld·5` | Dagbalk stille uren | eigen script (noemt `data-tv`, `data-tv-balk`, `data-tv-balktekst`, `data-tv-fout`, `data-tv-groep`, `data-tv-rol`, `data-tv-veld`) | `immersief/nieuw/tijdveld.mjs` | Een etmaalbalk laat zien wanneer de stille uren lopen, ook over middernacht. De balk beweegt mee met de velden; de zin eronder zegt hetzelfde in woorden. |
| `tijdveld·6` | Uitgesproken tijd **(standaard)** | eigen script (noemt `data-tv`, `data-tv-fout`, `data-tv-uitleg`, `data-tv-veld`) | `immersief/nieuw/tijdveld.mjs` | Onder het veld staat de tijd zoals een mens hem zegt (half tien 's ochtends). Dat vangt een verwisseling van 09:30 en 21:30 op nog voordat u opslaat. |
| `tijdveld·7` | Volgende uitvoering | eigen script (noemt `data-tv`, `data-tv-fout`, `data-tv-v1`, `data-tv-v2`, `data-tv-veld`, `data-tv-volgende`) | `immersief/nieuw/tijdveld.mjs` | Het veld rekent door wanneer de taak voor het eerst loopt (vandaag of morgen, en over hoeveel uur). Het voorbeeldmoment staat vast op 08:18, zodat u het effect kunt nalopen. De taak stelt alleen voor; een mens bevestigt. |
| `tijdveld·8` | Dagdeel | eigen script (noemt `data-tv`, `data-tv-dagdeel`, `data-tv-ddtekst`, `data-tv-fout`, `data-tv-veld`) | `immersief/nieuw/tijdveld.mjs` | Een zon of maan en het dagdeel (ochtend, middag, avond, nacht) naast het veld; de ene kruist zacht over in de andere. Het icoon is een hulp en staat nooit alleen: de tekst noemt het dagdeel. |

<a id="toast"></a>

### Toast (`toast`)

- **Soort:** kandidaat-component, bestaat nog niet in `packages/ui`.
- **Catalogus:** [`componenten.html#toast`](componenten.html#toast).
- **Bron in `packages/ui`:** bestaat nog niet in `packages/ui`.
- **Inventaris:** [`COMPONENTEN-STANDAARDISATIE.md`](COMPONENTEN-STANDAARDISATIE.md) §5.12, prioriteit HOOG.
- **Bestaand bouwsel:** geen eenmalig bouwsel (het element is overal los gebouwd).
- **Losse bouwsels (inventaris):** 214 bestanden.
- **Gebruikscontrole:** niveau *telt*; nu 223 bestanden met het patroon `aria-live\|role=["']status["']`, basislijn 188.
- **Eerst vervangen:**
  1. `apps/mobiel/src/App.tsx` (boekhouderv3: ../apps/mobiel/src/App.tsx)
  2. `apps/web/src/gemeenschap/organisatie/Vestigingen.tsx` (boekhouderv3: ../apps/web/src/gemeenschap/organisatie/Vestigingen.tsx)
  3. `apps/web/src/paginas/GegevensImportPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/GegevensImportPagina.tsx)
- **Modules met eigen script:** `tools/componenten/immersief/nieuw/toast.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Stapel met diepte*; geen accent. Een nieuwe melding ligt vóór de vorige, zodat de volgorde zichtbaar blijft (familie overlay). Nog gelijk te trekken: Binnenkomen met de bestaande .anim-toast; ongedaan maken zoals 'Ongedaan maken met aftelring'.

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `toast·1` | Stapel met diepte **(standaard)** | eigen script (noemt `data-im-x-toast`, `data-im-x-toast-alle`, `data-im-x-toast-rust`) | `immersief/nieuw/toast.mjs` | Nieuwe toasts schuiven vóór de oude; de stapel ligt met diepte over elkaar en waaiert uit bij aanwijzen, focus of de knop Alle meldingen tonen. Uitgewaaierd pauzeren alle timers. |
| `toast·2` | Ongedaan maken met aftelring | eigen script (noemt `data-im-x-toast-archiveer`, `data-im-x-toast-rust`) | `immersief/nieuw/toast.mjs` | Archiveer een factuur: de rij schuift weg en de toast biedt Ongedaan maken met een ring die de resterende 8 seconden aftelt (een @property-waarde). Ongedaan maken zet de rij terug en geeft de focus aan de rij. |
| `toast·3` | Van bezig naar klaar | eigen script (noemt `data-im-x-toast`, `data-im-x-toast-rust`) | `immersief/nieuw/toast.mjs` | Eén toast voor de hele handeling: eerst bezig met een spinner en een voortgangslijn, daarna zet dezelfde toast zich om naar het resultaat met de actie Bekijken en verdwijnt pas dan vanzelf. |
| `toast·4` | Telefoon: boven de onderbalk | eigen script (noemt `data-im-x-toast`, `data-im-x-toast-rust`) | `immersief/nieuw/toast.mjs` | Op de telefoon verschijnt de toast over de volle breedte vlak boven de onderbalk, binnen bereik van de duim. Veeg hem omlaag om te sluiten; vasthouden pauzeert de tijd. De knop × doet hetzelfde. |
| `toast·5` | Kritiek blijft staan | eigen script (noemt `data-im-x-toast`, `data-im-x-toast-rust`) | `immersief/nieuw/toast.mjs` | Een fout tekent een rode lijn langs de rand en het icoon geeft twee rustige golven; daarna is het stil. Hij blijft staan tot u sluit of Opnieuw proberen kiest, dat in dezelfde stapel bezig en daarna het resultaat toont. |
| `toast·6` | Lichtspoor met pauze | eigen script (noemt `data-im-x-toast`, `data-im-x-toast-rust`) | `immersief/nieuw/toast.mjs` | Een zacht lichtspoor glijdt eenmaal over de toast en het vinkje veert in. Aanwijzen of focus zet de tijdlijn stil en toont gepauzeerd; zo leest iedereen de melding in eigen tempo. |
| `toast·7` | Herhalingen samenvoegen | eigen script (noemt `data-im-x-toast`, `data-im-x-toast-rust`) | `immersief/nieuw/toast.mjs` | Dezelfde melding binnen de duur stapelt niet opnieuw: de bestaande toast telt op (× 3) met een kleine sprong en de tijd begint opnieuw. Een andere melding komt er gewoon bij. |
| `toast·8` | Telefoon: eiland met voorstel | eigen script (noemt `data-im-x-toast`, `data-im-x-toast-rust`) | `immersief/nieuw/toast.mjs` | Op de telefoon groeit een voorstel van de assistent bovenin uit een smal eiland tot een kaart; de onderbalk blijft vrij. Het blijft staan tot u kiest (Bekijken of Niet nu); de assistent stelt alleen voor en boekt nooit zelf. |

**Met diepte (2).** Lagen, schaduw en hoogte; dezelfde inhoud en bediening als hierboven.

| Code | Variant | Bron | Wat het doet |
|---|---|---|---|
| `toast·D1` | Hoogte naar urgentie | `immersief/diepte/toast.mjs` | De hoogte volgt het belang: info ligt op niveau 1, een gelukte actie op niveau 2 en een melding die aandacht vraagt op niveau 3 met een bredere schaduw. Bij aanwijzen of focus tilt de toast een niveau op, bij indrukken zakt hij terug. Het niveau staat ook als tekst en pictogram in de melding. Gebruik dit als meldingen van verschillend gewicht samen zichtbaar zijn. |
| `toast·D2` | Oppakken en wegvegen | `immersief/diepte/toast.mjs` | De toast ligt op niveau 2 in een verzonken meldingenband met een fijne binnenschaduw. Bij slepen wordt hij opgepakt: iets groter en met de hoge schaduw. Veeg je ver genoeg, dan vliegt hij weg; anders zakt hij terug. De knop × en Terughalen werken zonder slepen. Gebruik dit op touchschermen waar wegvegen gewoon is, met × als vast alternatief. |

<a id="toestemmingsblok"></a>

### Toestemmingsblok (`toestemmingsblok`)

- **Soort:** kandidaat-component, bestaat nog niet in `packages/ui`.
- **Catalogus:** [`componenten.html#toestemmingsblok`](componenten.html#toestemmingsblok).
- **Bron in `packages/ui`:** bestaat nog niet in `packages/ui`.
- **Inventaris:** [`COMPONENTEN-STANDAARDISATIE.md`](COMPONENTEN-STANDAARDISATIE.md) (geen eigen paragraaf), prioriteit HOOG.
- **Bestaand bouwsel:** geen eenmalig bouwsel (het element is overal los gebouwd).
- **Losse bouwsels (inventaris):** 10 bestanden.
- **Gebruikscontrole:** niveau *telt*; nu 10 bestanden met het patroon `<Toestemming(VanWinkel\|Dialoog)?\b`, basislijn 10.
- **Eerst vervangen:**
  1. `apps/web/src/gemeenschap/AssistentInstellingen.tsx` (boekhouderv3: ../apps/web/src/gemeenschap/AssistentInstellingen.tsx)
  2. `apps/web/src/gemeenschap/AssistentPage.tsx` (boekhouderv3: ../apps/web/src/gemeenschap/AssistentPage.tsx)
  3. `apps/web/src/paginas/AiCentrum.tsx` (boekhouderv3: ../apps/web/src/paginas/AiCentrum.tsx)
- **Modules met eigen script:** `tools/componenten/immersief/nieuw/toestemmingsblok.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Vinkje dat zich tekent*; accent *Installeren met ring en vinkje*. Het tekenende vinkje volgt precies de familieregel selecteren (≤200 ms, binnen het element, geen glans of eindeloze beweging); het ring-en-vinkje op Installeren is de geslaagd-familie op de plek van de handeling en past als enig accent.

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `toestemmingsblok·1` | Vinkje dat zich tekent **(standaard)** | eigen script (noemt `[tabindex]`, `data-tb`, `data-tb-fout`, `data-tb-hoog`, `data-tb-installeer`, `data-tb-insttekst`, `data-tb-ja`, `data-tb-log`, `data-tb-nee`, `data-tb-niet`, `data-tb-opt`, `data-tb-p1`, `data-tb-p2`, `data-tb-reden`, `data-tb-rij`, `data-tb-terug`, `data-tb-verder`, `nw-toestemmingsblok-acties`, `nw-toestemmingsblok-privacy`, `nw-toestemmingsblok-sam`, `nw-toestemmingsblok-stap`, `nw-toestemmingsblok-stapper`) | `immersief/nieuw/toestemmingsblok.mjs` | De standaard. Het vinkje tekent zich in 180 ms in het vakje, de schakelaar glijdt in 150 ms en Verder wisselt rustig van uit naar aan; de reden met het slot valt zacht in als zij terugkomt. Geen effect buiten het element (familie selecteren). |
| `toestemmingsblok·2` | Rij wisselt van toon | eigen script (noemt `[tabindex]`, `data-tb`, `data-tb-fout`, `data-tb-hoog`, `data-tb-installeer`, `data-tb-insttekst`, `data-tb-ja`, `data-tb-log`, `data-tb-nee`, `data-tb-niet`, `data-tb-opt`, `data-tb-p1`, `data-tb-p2`, `data-tb-reden`, `data-tb-rij`, `data-tb-terug`, `data-tb-verder`, `nw-toestemmingsblok-acties`, `nw-toestemmingsblok-privacy`, `nw-toestemmingsblok-sam`, `nw-toestemmingsblok-stap`, `nw-toestemmingsblok-stapper`) | `immersief/nieuw/toestemmingsblok.mjs` | Elk recht met klasse Hoog staat in een aandachtsrij met Nog bevestigen; na het vinkje vloeit de rij in 200 ms over naar blauw met Bevestigd op dezelfde plek. Kleur én tekst, nooit alleen kleur. |
| `toestemmingsblok·3` | Teller van bevestigingen | eigen script (noemt `[tabindex]`, `data-tb`, `data-tb-fout`, `data-tb-hoog`, `data-tb-installeer`, `data-tb-insttekst`, `data-tb-ja`, `data-tb-log`, `data-tb-nee`, `data-tb-niet`, `data-tb-opt`, `data-tb-p1`, `data-tb-p2`, `data-tb-reden`, `data-tb-rij`, `data-tb-tel`, `data-tb-terug`, `data-tb-verder`, `nw-toestemmingsblok-acties`, `nw-toestemmingsblok-privacy`, `nw-toestemmingsblok-sam`, `nw-toestemmingsblok-stap`, `nw-toestemmingsblok-stapper`) | `immersief/nieuw/toestemmingsblok.mjs` | Boven de rechten staat 0 van 2 bevestigd; het getal rolt kort (180 ms) in de richting van de wijziging en wordt voorgelezen (aria-live). |
| `toestemmingsblok·4` | Verder legt uit wat ontbreekt | eigen script (noemt `[tabindex]`, `data-tb`, `data-tb-fout`, `data-tb-hoog`, `data-tb-installeer`, `data-tb-insttekst`, `data-tb-ja`, `data-tb-log`, `data-tb-nee`, `data-tb-niet`, `data-tb-opt`, `data-tb-p1`, `data-tb-p2`, `data-tb-reden`, `data-tb-rij`, `data-tb-terug`, `data-tb-verder`, `nw-toestemmingsblok-acties`, `nw-toestemmingsblok-privacy`, `nw-toestemmingsblok-sam`, `nw-toestemmingsblok-stap`, `nw-toestemmingsblok-stapper`) | `immersief/nieuw/toestemmingsblok.mjs` | Verder staat met aria-disabled in plaats van disabled, zodat ook een toetsenbord- of schermlezergebruiker hem bereikt. Een tik markeert zacht de rechten die nog open staan, zet de reden in een aandachtsvlak en zet de focus op het eerste open vinkje. Er wordt niets doorgelaten. |
| `toestemmingsblok·5` | Live samenvatting naast de keuzes | eigen script (noemt `[tabindex]`, `data-tb`, `data-tb-fout`, `data-tb-hoog`, `data-tb-installeer`, `data-tb-insttekst`, `data-tb-ja`, `data-tb-livelijst`, `data-tb-log`, `data-tb-nee`, `data-tb-niet`, `data-tb-opt`, `data-tb-p1`, `data-tb-p2`, `data-tb-reden`, `data-tb-rij`, `data-tb-terug`, `data-tb-verder`, `im-x-toestemmingsblok-ja`, `im-x-toestemmingsblok-nee`, `im-x-toestemmingsblok-pil`, `nw-toestemmingsblok-acties`, `nw-toestemmingsblok-privacy`, `nw-toestemmingsblok-sam`, `nw-toestemmingsblok-stap`, `nw-toestemmingsblok-stapper`) | `immersief/nieuw/toestemmingsblok.mjs` | Bij genoeg breedte (container vanaf 640 px) staat naast de keuzes een vaste kolom Wat u nu toestaat; een schakelaar verplaatst het recht in 220 ms naar zijn nieuwe plek (FLIP, alleen transform). Smaller staat de kolom eronder. Stap 2 blijft de controle vóór Installeren. |
| `toestemmingsblok·6` | Glijdende stapmarkering | eigen script (noemt `[tabindex]`, `data-tb`, `data-tb-fout`, `data-tb-hoog`, `data-tb-installeer`, `data-tb-insttekst`, `data-tb-ja`, `data-tb-log`, `data-tb-nee`, `data-tb-niet`, `data-tb-opt`, `data-tb-p1`, `data-tb-p2`, `data-tb-reden`, `data-tb-rij`, `data-tb-terug`, `data-tb-verder`, `nw-toestemmingsblok-acties`, `nw-toestemmingsblok-privacy`, `nw-toestemmingsblok-sam`, `nw-toestemmingsblok-stap`, `nw-toestemmingsblok-stapper`) | `immersief/nieuw/toestemmingsblok.mjs` | Een lijn onder de stapper glijdt in 250 ms naar Installeren; de inhoud van de stap schuift 8 px mee in de richting van de stap en vloeit in. Vink beide rechten aan en ga verder, en weer terug. |
| `toestemmingsblok·7` | Installeren met ring en vinkje **(accent)** | eigen script (noemt `[tabindex]`, `data-tb`, `data-tb-fout`, `data-tb-hoog`, `data-tb-installeer`, `data-tb-insttekst`, `data-tb-ja`, `data-tb-log`, `data-tb-nee`, `data-tb-niet`, `data-tb-opt`, `data-tb-p1`, `data-tb-p2`, `data-tb-reden`, `data-tb-rij`, `data-tb-terug`, `data-tb-verder`, `nw-toestemmingsblok-acties`, `nw-toestemmingsblok-privacy`, `nw-toestemmingsblok-sam`, `nw-toestemmingsblok-stap`, `nw-toestemmingsblok-stapper`) | `immersief/nieuw/toestemmingsblok.mjs` | Stap 2: tijdens het installeren draait een ring in de knop (alleen zolang het duurt); daarna tekent zich een vinkje met Geïnstalleerd en na 3 s keert de knop terug. De knop staat zolang op aria-disabled, zodat de focus erop blijft; zonder beweging staat het vinkje er direct. Een volgende poging toont de fout, die zacht invalt. |
| `toestemmingsblok·8` | Onderblad op de telefoon | eigen script (noemt `[aria-expanded]`, `[role=dialog]`, `[tabindex]`, `data-tb`, `data-tb-blad`, `data-tb-fout`, `data-tb-hoog`, `data-tb-installeer`, `data-tb-insttekst`, `data-tb-ja`, `data-tb-log`, `data-tb-nee`, `data-tb-niet`, `data-tb-opt`, `data-tb-p1`, `data-tb-p2`, `data-tb-reden`, `data-tb-rij`, `data-tb-terug`, `data-tb-verder`, `im-x-toestemmingsblok-achter`, `im-x-toestemmingsblok-blad`, `im-x-toestemmingsblok-open`, `im-x-toestemmingsblok-sluit`, `im-x-toestemmingsblok-tel`, `nw-toestemmingsblok-acties`, `nw-toestemmingsblok-privacy`, `nw-toestemmingsblok-sam`, `nw-toestemmingsblok-stap`, `nw-toestemmingsblok-stapper`) | `immersief/nieuw/toestemmingsblok.mjs` | De telefoonvorm: het blok komt als onderblad uit de onderrand (260 ms) met een lichte sluier; de inhoud scrolt en de knoppen staan vast onderaan, onder elkaar. Sluiten met ×, Escape of de knop Installeren op de pagina erachter; de focus gaat mee, en bij Verder naar de kop van het blad. |

<a id="toets"></a>

### Toetsaanduiding (`toets`)

- **Soort:** bestaand component in `packages/ui`.
- **Catalogus:** [`componenten.html#toets`](componenten.html#toets).
- **Bron in `packages/ui`:**
  - [`packages/ui/src/componenten/Kbd.tsx`](../packages/ui/src/componenten/Kbd.tsx): `Kbd`; uitgevoerd via `packages/ui/src/index.ts`.
- **Gebruik in het product:** 4 bestanden importeren het uit `@boekhouder/ui`. Meeste treffers:
  - `apps/web/src/app/BestandMenu.tsx` (boekhouderv3: ../apps/web/src/app/BestandMenu.tsx) (3 treffers)
  - `apps/web/src/app/Commandopalet.tsx` (boekhouderv3: ../apps/web/src/app/Commandopalet.tsx) (2 treffers)
  - `apps/web/src/app/frame/Bovenbalk.tsx` (boekhouderv3: ../apps/web/src/app/frame/Bovenbalk.tsx) (1 treffer)
  - `apps/web/src/paginas/InkoopPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/InkoopPagina.tsx) (1 treffer)
- **Modules met eigen script:** `tools/componenten/immersief/nieuw/toets.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Windows of Mac*; geen accent. De toetsnamen volgen het systeem; een toetsaanduiding hoeft niet te bewegen.

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `toets·1` | Toetsaanslag | eigen script (noemt `data-x-toets-cap`, `data-x-toets-druk`) | `immersief/nieuw/toets.mjs` | Probeer drukt de doppen na elkaar in en laat ze weer los. Het effect speelt alleen op een klik of via Opnieuw afspelen; in rust staat alles stil. |
| `toets·2` | Typ mee | eigen script (noemt `data-x-toets-st`, `data-x-toets-t`, `data-x-toets-typ`) | `immersief/nieuw/toets.mjs` | Focus het kader en druk op Ctrl en K, of tik de twee toetsen. Beide toetsen samen geven Gelukt. Er wordt niets uitgevoerd; het is alleen een oefening. |
| `toets·3` | Windows of Mac **(standaard)** | eigen script (noemt `[aria-pressed='true']`, `data-w`, `data-x-toets-os`) | `immersief/nieuw/toets.mjs` | Een schakelaar wisselt de toetsnamen (Ctrl of ⌘, Shift of ⇧). Ook de voorleestekst wisselt mee (Control of Command). |
| `toets·4` | Toetsenreeks | eigen script (noemt `data-x-toets-reeksstatus`, `data-x-toets-stap-i`, `data-x-toets-volgende`, `data-x-toets-vul`) | `immersief/nieuw/toets.mjs` | Sommige sneltoetsen zijn een reeks: eerst de ene toets, dan de andere. De stappen tonen waar u bent en een balk groeit mee. Een voorbeeld; geen echte sneltoets van het product. |
| `toets·5` | Actieve regel in een lijst | eigen script (noemt `[role='listbox']`, `[role='option']`, `data-x-toets-gekozen`, `data-x-toets-lijst`, `data-x-toets-opt`) | `immersief/nieuw/toets.mjs` | Met de pijltjestoetsen of een tik kiest u een regel. De regel krijgt een balk, de dop kleurt mee en de gekozen opdracht wordt voorgelezen. |
| `toets·6` | Spiekbriefje met filter | eigen script (noemt `data-x-toets-aantal`, `data-x-toets-filter`, `data-x-toets-leeg`, `data-x-toets-rij`) | `immersief/nieuw/toets.mjs` | Een overzicht met een filter. Wat niet past verdwijnt echt uit de lijst; het aantal getoonde sneltoetsen wordt voorgelezen. |
| `toets·7` | Tip met eenmalige glans | eigen script (noemt `data-x-toets-kaart`, `data-x-toets-sluit`, `data-x-toets-terug`) | `immersief/nieuw/toets.mjs` | Een tip toont de aanduiding met één zachte glans bij verschijnen. Verberg sluit de tip en Tip weer tonen brengt hem terug. |
| `toets·8` | Op het toetsenbord | eigen script (noemt `[aria-pressed='true']`, `data-t`, `data-x-toets-kies`, `data-x-toets-uitleg`) | `immersief/nieuw/toets.mjs` | Een klein toetsenbord laat zien waar de toetsen liggen. Kies een sneltoets en de bijbehorende toetsen komen omhoog; de uitleg eronder wordt voorgelezen. |

<a id="tooltip"></a>

### Tooltip en uitlegpopover (`tooltip`)

- **Soort:** kandidaat-component, bestaat nog niet in `packages/ui`.
- **Catalogus:** [`componenten.html#tooltip`](componenten.html#tooltip).
- **Bron in `packages/ui`:** bestaat nog niet in `packages/ui`.
- **Inventaris:** [`COMPONENTEN-STANDAARDISATIE.md`](COMPONENTEN-STANDAARDISATIE.md) §5.20, prioriteit MIDDEL.
- **Bestaand bouwsel:** `apps/web/src/hulp/Begrip.tsx` (boekhouderv3: ../apps/web/src/hulp/Begrip.tsx).
- **Losse bouwsels (inventaris):** 1 bestanden.
- **Gebruikscontrole:** niveau *meldt*; nu 1 bestanden met het patroon `role=["']tooltip["']`, basislijn 1.
- **Eerst vervangen:**
  1. `apps/web/src/hulp/Begrip.tsx` (boekhouderv3: ../apps/web/src/hulp/Begrip.tsx)
- **Modules met eigen script:** `tools/componenten/immersief/nieuw/tooltip.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Uitgroeien uit de trigger*; geen accent. De bel groeit uit de trigger, zoals elke overlay uit zijn oorsprong komt (familie overlay). Nog gelijk te trekken: De knop zelf tilt niet op; aanwijzen van een knop volgt Knop.

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `tooltip·1` | Uitgroeien uit de trigger **(standaard)** | eigen script (noemt `data-tt`, `data-tt-bel`) | `immersief/nieuw/tooltip.mjs` | De bel groeit zacht uit de trigger en de knop tilt iets op, bij hover en bij toetsenbordfocus. Met verminderde beweging verschijnt hij direct. Tik op een knop op een telefoon. |
| `tooltip·2` | Btw-berekening | eigen script (noemt `data-open`, `data-tt`, `data-tt-bel`, `data-tt-knop`, `data-tt-pop`, `data-tt-sluit`) | `immersief/nieuw/tooltip.mjs` | Uitleg met een mini-berekening: een verdeelstreepje groeit in als het paneel opengaat. Het tarief komt uit de gegevens van de factuur; het paneel rekent zelf niets en toont alleen de berekening van de rekenkern. |
| `tooltip·3` | Glans | eigen script (noemt `data-tt`, `data-tt-bel`, `data-vast`, `nw-tooltip-toon`); haken `data-im-spot` | `immersief/nieuw/tooltip.mjs` | Een lichte, blauwe bel met een lichtvlek die de aanwijzer volgt (een klein verloop dat meeschuift, geen transform; het wordt alleen herschilderd bij aanwijzen of focus). In rust is de bel egaal. |
| `tooltip·4` | Sneltoets | eigen script (noemt `data-tt`, `data-tt-bel`, `data-vast`, `data-zijde`, `nw-tooltip-toon`) | `immersief/nieuw/tooltip.mjs` | De bel toont naast de naam de sneltoets als toetsen. Zo leer je het toetsenbord kennen zonder een handleiding; ook zichtbaar bij focus. |
| `tooltip·5` | Begrippen in tekst | eigen script (noemt `data-open`, `data-tt`, `data-tt-bel`, `data-tt-boven`, `data-tt-een`, `data-tt-knop`, `data-tt-pop`, `data-tt-sluit`, `data-vast`) | `immersief/nieuw/tooltip.mjs` | Vakwoorden in lopende tekst krijgen een onderlijning die zich vult bij hover, focus en geopende uitleg. Klikken of tikken opent de uitleg; Escape sluit. |
| `tooltip·6` | Voorstel van de assistent | eigen script (noemt `data-tt`, `data-tt-actie`, `data-tt-ai`, `data-tt-bel`, `data-tt-knop`, `data-tt-pop`, `data-tt-sluit`, `data-tt-stand`) | `immersief/nieuw/tooltip.mjs` | Een uitlegpopover met acties: de assistent stelt voor, jij beslist. Klaarzetten legt het voorstel alleen vast als open punt; de tekst zegt steeds dat er niets is geboekt. |
| `tooltip·7` | Lade op de telefoon | eigen script (noemt `data-tt-bel`, `data-tt-knop`, `data-tt-pop`, `data-tt-sluit`) | `immersief/nieuw/tooltip.mjs` | Op een telefoon wordt de uitleg een lade van onderen binnen een mini-appkader, met een scrim erachter. Dezelfde knop, dezelfde Escape en een sluitknop van 44px. |
| `tooltip·8` | Hint bij een veld | eigen script (noemt `data-ok`, `data-tt`, `data-tt-bel`, `data-tt-iban`, `data-tt-ibanuit`, `nw-tooltip-toon`) | `immersief/nieuw/tooltip.mjs` | De hint hoort bij het veld: hij verschijnt bij focus, staat vol breedte onder het veld en controleert het controlegetal (modulo 97) terwijl je typt. De rand kleurt met de uitkomst, de tekst zegt het ook. |

**Met diepte (2).** Lagen, schaduw en hoogte; dezelfde inhoud en bediening als hierboven.

| Code | Variant | Bron | Wat het doet |
|---|---|---|---|
| `tooltip·D1` | Zwevende tooltip | `immersief/diepte/tooltip.mjs` | De knoppen liggen op niveau 1 en tillen bij aanwijzen of focus op naar niveau 2; de bel zweeft op niveau 3 met een pijl en een zachte schaduw van boven. De schaduw staat vooraf op een laag die alleen in helderheid verandert. Escape sluit de bel (WCAG 1.4.13). Gebruik dit voor korte beschrijvingen bij pictogramknoppen. |
| `tooltip·D2` | Uitleg boven een sluier | `immersief/diepte/tooltip.mjs` | Een uitlegpopover legt de rest van de kaart onder een lichte sluier: het veld ligt op niveau 2 en het paneel op niveau 3, terwijl de andere velden verzonken blijven. Klik buiten het paneel, op de sluitknop of Escape sluit; de focus keert terug naar de term. Gebruik dit voor langere uitleg die je bewust opent. |

<a id="uitbreidingskop"></a>

### Detailkop van een uitbreiding (`uitbreidingskop`)

- **Soort:** kandidaat-component, bestaat nog niet in `packages/ui`.
- **Catalogus:** [`componenten.html#uitbreidingskop`](componenten.html#uitbreidingskop).
- **Bron in `packages/ui`:** bestaat nog niet in `packages/ui`.
- **Inventaris:** [`COMPONENTEN-STANDAARDISATIE.md`](COMPONENTEN-STANDAARDISATIE.md) (geen eigen paragraaf), prioriteit MIDDEL.
- **Bestaand bouwsel:** `apps/web/src/paginas/winkel/WinkelDetail.tsx` (boekhouderv3: ../apps/web/src/paginas/winkel/WinkelDetail.tsx).
- **Losse bouwsels (inventaris):** niet geteld (geen zoekpatroon).
- **Gebruikscontrole:** geen regel (geen zoekpatroon in de inventaris).
- **Eerst vervangen:**
  1. `apps/web/src/paginas/winkel/WinkelDetail.tsx` (boekhouderv3: ../apps/web/src/paginas/winkel/WinkelDetail.tsx)
- **Modules met eigen script:** `tools/componenten/immersief/nieuw/uitbreidingskop.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Kop die bij scrollen loskomt*; accent *Slot dat opengaat*. De standaard volgt de familieregel optillen (balk komt pas bij scrollen los, in rust beweegt niets); het slot dat opengaat toont de toestandswissel als enige duidelijke bevestiging van een opgeloste blokkade.

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `uitbreidingskop·1` | Kop die bij scrollen loskomt **(standaard)** | eigen script (noemt `data-uk`, `data-uk-actie`, `data-uk-inst`, `data-uk-scroll`, `data-uk-uitkomst`) | `immersief/nieuw/uitbreidingskop.mjs` | Standaard (familie optillen): in rust beweegt niets; pas bij scrollen komt een compacte balk met de naam en de installeerknop los (200 ms, alleen transform en opacity), zodat de hoofdactie bereikbaar blijft. Dezelfde regel als de Paginakop. De balk is met het toetsenbord bereikbaar zodra hij zichtbaar is; op smalle breedte staat er Installeren en blijft de naam leesbaar. |
| `uitbreidingskop·2` | Slot dat opengaat **(accent)** | eigen script (noemt `data-uit`, `data-uk`, `data-uk-actie`, `data-uk-inst`, `data-uk-laag`, `data-uk-reden`, `data-uk-uitkomst`) | `immersief/nieuw/uitbreidingskop.mjs` | Accent (familie toestand): valt de blokkade weg, dan gaat het slot open, kleurt de knop zacht om naar primair en vloeit de melding op dezelfde plek over (250 ms). Kies Voorbeeld: blokkade opgelost. Installeren begint daarna nog steeds pas met een klik van een mens. |
| `uitbreidingskop·3` | Redenen met teller | eigen script (noemt `data-uk`, `data-uk-actie`, `data-uk-getal`, `data-uk-inst`, `data-uk-klaarpil`, `data-uk-reden`, `data-uk-redentekst`, `data-uk-srtel`, `data-uk-uitkomst`) | `immersief/nieuw/uitbreidingskop.mjs` | Familie getal: de knop toont hoeveel redenen er nog zijn en de redenen zijn genummerd. Kies Catalogus vernieuwen bij de eerste reden: het nummer wordt een vinkje en de teller rolt naar 1. De tweede reden kan de gebruiker niet zelf oplossen, dus de knop blijft uit. |
| `uitbreidingskop·4` | Beoordeling klapt uit | eigen script (noemt `data-uk`, `data-uk-actie`, `data-uk-inst`, `data-uk-paneel`) | `immersief/nieuw/uitbreidingskop.mjs` | Familie uitklappen: Meer over de beoordeling laat in één vloeiende beweging het niveau, de gevarenklasse en de datum van de laatste beoordeling zien, met de regel dat aantallen en waarderingen iets zeggen over nut en niets over veiligheid. Bedienbaar met toetsenbord (aria-expanded, aria-controls). |
| `uitbreidingskop·5` | Geweigerde klik leidt naar de reden | eigen script (noemt `data-uk`, `data-uk-actie`, `data-uk-inst`, `data-uk-wijs`) | `immersief/nieuw/uitbreidingskop.mjs` | Familie fout: de knop is aria-disabled in plaats van disabled, dus bereikbaar met het toetsenbord. Een klik schudt hem kort (280 ms), geeft de reden de focus en laat haar rand kort oplichten; zonder bewegingsvoorkeur blijft alleen de focus. Kies Installeren in …. |
| `uitbreidingskop·6` | Vooruitblik op de stappen | eigen script (noemt `data-uk-actie`, `data-uk-inst`) | `immersief/nieuw/uitbreidingskop.mjs` | Familie invoerhulp, zonder beweging: onder de knop staan de twee stappen die erna komen, Toestaan en Installeren, met één zin dat er pas wordt geïnstalleerd na Installeren. Zo is vooraf duidelijk dat de knop niets in één klik doet. |
| `uitbreidingskop·7` | Statuswissel in de kop | eigen script (noemt `data-aan`, `data-uit`, `data-uk`, `data-uk-actie`, `data-uk-inst`, `data-uk-laag`, `data-uk-pl`, `data-uk-reden`, `data-uk-regio`, `data-uk-stand`, `data-uk-uitkomst`) | `immersief/nieuw/uitbreidingskop.mjs` | Familie toestand: wisselt de status, dan vloeien de pillen, het slot in de knop en de melding op dezelfde plek over in plaats van te verdwijnen en terug te komen. Kies een Voorbeeldstand; een echte status volgt altijd uit de gegevens, nooit uit een klik van de gebruiker. |
| `uitbreidingskop·8` | Lichtvlek op de kop | eigen script (noemt `data-uk-actie`, `data-uk-inst`); haken `data-im-spot` | `immersief/nieuw/uitbreidingskop.mjs` | Decoratief accent (familie sfeer): een zachte blauwe lichtvlek volgt de aanwijzer over de kop; met het toetsenbord of een tik is zij er ook. Alleen opacity beweegt. Volgens het bewegingsbudget nooit een standaard en niet voor invoer- of boekschermen. |

<a id="uitbreidingstegel"></a>

### Uitbreidingstegel (winkel) (`uitbreidingstegel`)

- **Soort:** kandidaat-component, bestaat nog niet in `packages/ui`.
- **Catalogus:** [`componenten.html#uitbreidingstegel`](componenten.html#uitbreidingstegel).
- **Bron in `packages/ui`:** bestaat nog niet in `packages/ui`.
- **Inventaris:** [`COMPONENTEN-STANDAARDISATIE.md`](COMPONENTEN-STANDAARDISATIE.md) (geen eigen paragraaf), prioriteit MIDDEL.
- **Bestaand bouwsel:** `apps/web/src/paginas/winkel/WinkelOverzicht.tsx` (boekhouderv3: ../apps/web/src/paginas/winkel/WinkelOverzicht.tsx).
- **Losse bouwsels (inventaris):** 1 bestanden.
- **Gebruikscontrole:** niveau *telt*; nu 1 bestanden met het patroon `<UitbreidingKaart\b`, basislijn 1.
- **Eerst vervangen:**
  1. `apps/web/src/paginas/winkel/WinkelOverzicht.tsx` (boekhouderv3: ../apps/web/src/paginas/winkel/WinkelOverzicht.tsx)
- **Modules met eigen script:** `tools/componenten/immersief/nieuw/uitbreidingstegel.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Optillen bij aanwijzen en focus*; geen accent. De tegel is klikbaar en tilt in rust stil één stap op bij aanwijzen of focus (familie optillen, ondersteunend, subtiel), zonder aanwijzervolgend effect, eindeloze beweging of glans; er is geen accent nodig.

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `uitbreidingstegel·1` | Optillen bij aanwijzen en focus **(standaard)** | eigen script (noemt `data-ut-demo`, `data-ut-melding`, `data-ut-open`, `data-ut-wortel`) | `immersief/nieuw/uitbreidingstegel.mjs` | De tegel ligt in rust stil. Bij aanwijzen, focus (ook op Bekijken) of tik tilt hij één stap op, met een zachte schaduw en een iets blauwere rand in 200 ms; indrukken zet hem terug. Niets volgt de aanwijzer. Opnieuw afspelen toont het effect ook zonder muis. |
| `uitbreidingstegel·2` | Pillen vloeien over bij een andere stand | eigen script (noemt `[type="radio"]`, `data-ut-melding`, `data-ut-open`, `data-ut-radios`, `data-ut-wortel`) | `immersief/nieuw/uitbreidingstegel.mjs` | Een stand kiezen laat de pillen rechtsboven op dezelfde plek overvloeien (Geïnstalleerd, Update beschikbaar) en de rand van de tegel kleurt mee, in 200 ms. De stand staat altijd in tekst; Opnieuw afspelen gaat naar de volgende stand. |
| `uitbreidingstegel·3` | Let op: halo bij verschijnen | eigen script (noemt `data-ut-melding`, `data-ut-open`, `data-ut-wortel`) | `immersief/nieuw/uitbreidingstegel.mjs` | Bij een hoge gevarenklasse geeft de pil Let op twee rustige halo's als de tegel in beeld komt en staat daarna stil. Geen eindeloze puls, en de betekenis staat in de tekst Let op: Gevarenklasse Hoog. |
| `uitbreidingstegel·4` | Telefoon: details klappen open | eigen script (noemt `data-open`, `data-ut-meer`, `data-ut-meerwortel`, `data-ut-melding`, `data-ut-open`, `data-ut-wortel`) | `immersief/nieuw/uitbreidingstegel.mjs` | Op een telefoon blijft de tegel kort; Meer over … klapt een paneel met versie, categorie en beoordeling open, met een pijl die meedraait (aria-expanded en aria-controls), in 260 ms. Het paneel staat gesloten niet in de leesvolgorde. |
| `uitbreidingstegel·5` | Raster filtert en schuift | eigen script (noemt `data-ut-aantal`, `data-ut-filter`, `data-ut-lijst`, `data-ut-open`, `data-ut-wortel`) | `immersief/nieuw/uitbreidingstegel.mjs` | Een filter (Alle, Geïnstalleerd, Update beschikbaar) laat de tegels naar hun nieuwe plek glijden; de statusregel meldt x van y uitbreidingen, zoals het winkeloverzicht. Op een smalle breedte één kolom, daarboven twee. Verdwijnende tegels verdwijnen direct; blijvende glijden in 260 ms. |
| `uitbreidingstegel·6` | Telefoon: onderlade met kerngegevens | eigen script (noemt `data-open`, `data-ut-detail`, `data-ut-dl`, `data-ut-frame`, `data-ut-inh`, `data-ut-lade`, `data-ut-melding`, `data-ut-open`, `data-ut-sheet`, `data-ut-sluier`, `data-ut-sluit`, `data-ut-titel`, `data-ut-wortel`) | `immersief/nieuw/uitbreidingstegel.mjs` | Voorstel voor een telefoon: Bekijken opent hier een lade onderin met de kerngegevens van precies die tegel (niveau, kenmerk, laatste beoordeling, en de gevarenklasse alleen als zij hoog is, zoals de tegel zelf) vóór de volledige detailpagina. Escape, Sluiten of tikken op de sluier sluit haar; de lade is modaal (aria-modal), Tab blijft binnen de lade en de focus gaat terug naar de knop. De tegels erachter zijn dan niet bedienbaar (inert). |
| `uitbreidingstegel·7` | Gegevens ophalen met skelet | eigen script (noemt `data-ut-melding`, `data-ut-ophaalknop`, `data-ut-ophaalwortel`, `data-ut-ophalen`, `data-ut-wortel`) | `immersief/nieuw/uitbreidingstegel.mjs` | Voorstel: Bekijken op een tegel zonder opgehaald pakket haalt eerst de gegevens op; er komt geen aparte knop bij. Tijdens het ophalen staat er een skelet in de maat van de tegel met de tekst Gegevens worden opgehaald… (aria-busy; de knop blijft in beeld met aria-disabled en houdt de focus); daarna vloeit de echte tegel erin en meldt de statusregel het resultaat. Het skelet beweegt alleen zolang het ophalen duurt. |
| `uitbreidingstegel·8` | Glanslijn bij een update | eigen script (noemt `data-ut-melding`, `data-ut-open`, `data-ut-wortel`) | `immersief/nieuw/uitbreidingstegel.mjs` | Heeft een uitbreiding een update, dan veegt eenmaal een lichte glanslijn over de tegel als hij in beeld komt, en opnieuw bij aanwijzen, focus of tik. Het is puur sfeer; de update blijkt uit de pil Update beschikbaar. |

<a id="uitklapper"></a>

### Uitklapper (`uitklapper`)

- **Soort:** bestaand component in `packages/ui`.
- **Catalogus:** [`componenten.html#uitklapper`](componenten.html#uitklapper).
- **Bron in `packages/ui`:**
  - [`packages/ui/src/componenten/Uitklapper.tsx`](../packages/ui/src/componenten/Uitklapper.tsx): `Uitklapper`; uitgevoerd via `packages/ui/src/index.ts`.
- **Gebruik in het product:** 44 bestanden importeren het uit `@boekhouder/ui`. Meeste treffers:
  - `apps/web/src/paginas/WinstberekeningPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/WinstberekeningPagina.tsx) (3 treffers)
  - `apps/mobiel/src/Codes.tsx` (boekhouderv3: ../apps/mobiel/src/Codes.tsx) (2 treffers)
  - `apps/mobiel/src/HulpScherm.tsx` (boekhouderv3: ../apps/mobiel/src/HulpScherm.tsx) (2 treffers)
  - `apps/web/src/paginas/AdministratieFormulier.tsx` (boekhouderv3: ../apps/web/src/paginas/AdministratieFormulier.tsx) (2 treffers)
  - `apps/web/src/paginas/BetaallinkKaart.tsx` (boekhouderv3: ../apps/web/src/paginas/BetaallinkKaart.tsx) (2 treffers)
- **Modules met eigen script:** `tools/componenten/immersief/nieuw/uitklapper.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Zachte hoogte*; geen accent. Hoogte en doorzichtigheid in één vloeiende beweging: de vaste vorm van uitklappen (familie uitklappen).

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `uitklapper·1` | Zachte hoogte **(standaard)** | alleen CSS | `immersief/nieuw/uitklapper.mjs` | De inhoud groeit en vervaagt in één vloeiende beweging (::details-content, interpolate-size). Zonder die ondersteuning klapt het blok gewoon open; bij verminderde beweging direct. |
| `uitklapper·2` | Accentlijn | alleen CSS | `immersief/nieuw/uitklapper.mjs` | Een blauwe lijn trekt zich langs de open uitklapper en het chevron krijgt een gevulde cirkel: de open plek is ook zonder muis meteen te vinden. |
| `uitklapper·3` | Afsluitstappen | eigen script (noemt `data-stap`, `data-uk-klaar`, `data-uk-stappen`, `data-uk-voortgang`) | `immersief/nieuw/uitklapper.mjs` | Elke stap heeft een nummer dat een vinkje wordt; markeren sluit de stap, opent de volgende en laat de voortgangsbalk zachtjes meegroeien. Opnieuw afspelen zet alles terug. |
| `uitklapper·4` | Spotlight | CSS + gedeelde haak `data-im-spot` | `immersief/nieuw/uitklapper.mjs` | Een zachte lichtvlek volgt de aanwijzer op de kaart; ook bij focus of tik op de kaart verschijnt hij, zodat het effect niet aan de muis hangt. Groep: één tegelijk open. |
| `uitklapper·5` | Alles openen | eigen script (noemt `data-uk-alles`, `data-uk-groep`, `data-uk-telling`) | `immersief/nieuw/uitklapper.mjs` | Meerdere tegelijk open, met een plus die een min wordt en knoppen om alles in één keer te openen of te sluiten; de teller meldt het via een live-regio. |
| `uitklapper·6` | Tijdlijn | alleen CSS | `immersief/nieuw/uitklapper.mjs` | Auditspoor als lijst: een lijn met punten, het open punt pulseert twee keer zacht om te laten zien waar je bent. Alleen het actieve punt beweegt; de rest staat stil. |
| `uitklapper·7` | Bedragen met aandeel | CSS + gedeelde haak `data-im-tel` | `immersief/nieuw/uitklapper.mjs` | De kop toont het bedrag dat optelt en een aandeelstreepje; de posten schuiven één voor één in zodra het blok opengaat. Het bedrag staat ook als tekst, niet alleen in de balk. |
| `uitklapper·8` | Zoeken in uitleg | eigen script (noemt `data-uk-geen`, `data-uk-zoek`, `data-uk-zoekgroep`, `data-uk-zoektel`) | `immersief/nieuw/uitklapper.mjs` | Typen filtert de lijst, opent de treffers en meldt het aantal aan schermlezers; wissen zet alles weer dicht. Werkt met toetsenbord en op een telefoon. |

<a id="veldgroep"></a>

### Veldgroep (`veldgroep`)

- **Soort:** kandidaat-component, bestaat nog niet in `packages/ui`.
- **Catalogus:** [`componenten.html#veldgroep`](componenten.html#veldgroep).
- **Bron in `packages/ui`:** bestaat nog niet in `packages/ui`.
- **Inventaris:** [`COMPONENTEN-STANDAARDISATIE.md`](COMPONENTEN-STANDAARDISATIE.md) §5.8, prioriteit HOOG.
- **Bestaand bouwsel:** [`packages/ui/src/componenten/Veldgroep.tsx`](../packages/ui/src/componenten/Veldgroep.tsx).
- **Losse bouwsels (inventaris):** 104 bestanden.
- **Gebruikscontrole:** niveau *meldt*; nu 27 bestanden met het patroon `<fieldset\b`, basislijn 25.
- **Eerst vervangen:**
  1. [`packages/ui/src/componenten/Veldgroep.tsx`](../packages/ui/src/componenten/Veldgroep.tsx)
  2. `apps/mobiel/src/HubActies.tsx` (boekhouderv3: ../apps/mobiel/src/HubActies.tsx)
  3. `apps/web/src/paginas/BtwCodesPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/BtwCodesPagina.tsx)
- **Modules met eigen script:** `tools/componenten/immersief/nieuw/veldgroep.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Inklapbare groep*; geen accent. Een inklapbare groep met samenvatting houdt een lang formulier overzichtelijk (familie uitklappen, U4). Nog gelijk te trekken: Uitklappen zoals Uitklapper 'Zachte hoogte'.

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `veldgroep·1` | Vulgraad | eigen script (noemt `[role=status]`, `data-vg-voortgang`, `im-x-veldgroep-voortgang`) | `immersief/nieuw/veldgroep.mjs` | De groep telt tijdens het typen hoeveel velden zijn ingevuld, met een balk en tekst; de tekst staat in een beleefde live-regio. |
| `veldgroep·2` | Focuslicht | eigen script (noemt `im-x-veldgroep-licht`) | `immersief/nieuw/veldgroep.mjs` | Zodra de focus in de groep komt, licht de rand van de hele groep zacht op en kleurt de legenda mee; werkt ook met toetsenbord en tik. |
| `veldgroep·3` | Inklapbare groep **(standaard)** | eigen script (noemt `data-vg-kop`) | `immersief/nieuw/veldgroep.mjs` | De legenda is een knop met aria-expanded; dichtgeklapt staat de samenvatting van de waarden erbij. |
| `veldgroep·4` | Controle met schudden | eigen script (noemt `[role=status]`, `data-vg-check`, `data-vg-controleer`, `im-x-veldgroep-check`, `nw-vg-fout`) | `immersief/nieuw/veldgroep.mjs` | Zonder keuze verschijnt de groepsfout, de groep schudt kort en de focus gaat naar het eerste vakje; met een keuze verdwijnt de fout. De tekst draagt de boodschap, het schudden niet. |
| `veldgroep·5` | Segmentkeuze | alleen CSS | `immersief/nieuw/veldgroep.mjs` | Een radiogroep als segmentbalk waarvan de pil naar de gekozen optie glijdt; pijltoetsen werken zoals bij elke radiogroep. |
| `veldgroep·6` | Schakelbare groep | eigen script (noemt `data-vg-schakel`) | `immersief/nieuw/veldgroep.mjs` | Een vakje in de legenda zet de hele groep aan of uit (disabled op de fieldset); de velden vervagen rustig en de uitleg wisselt mee. |
| `veldgroep·7` | Stappenrail | eigen script (noemt `[role=status]`, `data-vg-volgende`, `im-x-veldgroep-rail`) | `immersief/nieuw/veldgroep.mjs` | Elke groep is een stap; alleen de huidige stap is bewerkbaar (disabled op de rest), een afgeronde stap krijgt een vinkje en de focus gaat naar de volgende. |
| `veldgroep·8` | Live voorbeeld | eigen script (noemt `data-vg-live`, `data-vg-naam`, `data-vg-uit`, `im-x-veldgroep-voorbeeld`) | `immersief/nieuw/veldgroep.mjs` | Naast de groep staat het adresblok zoals het op de factuur komt; het ververst bij elke toets, op een telefoon onder de velden. |

<a id="verbindingsstatus"></a>

### Verbindingsstatus (online, offline, verbinden) (`verbindingsstatus`)

- **Soort:** bestaand component in `packages/ui`.
- **Catalogus:** [`componenten.html#verbindingsstatus`](componenten.html#verbindingsstatus).
- **Bron in `packages/ui`:**
  - [`packages/ui/src/componenten/Verbindingsstatus.tsx`](../packages/ui/src/componenten/Verbindingsstatus.tsx): `Verbindingsstatus`; uitgevoerd via `packages/ui/src/index.ts`.
- **Gebruik in het product:** 1 bestand importeert het uit `@boekhouder/ui`. Meeste treffers:
  - `apps/web/src/app/frame/Statusitems.tsx` (boekhouderv3: ../apps/web/src/app/frame/Statusitems.tsx) (1 treffer)
- **Omhulsel in de app:** `apps/web/src/gemeenschap/componenten.tsx` (boekhouderv3: ../apps/web/src/gemeenschap/componenten.tsx) voert een eigen `Verbindingsstatus` uit rond die van `@boekhouder/ui`; 3 bestanden gebruiken dat omhulsel (niet meegeteld hierboven).
- **Modules met eigen script:** `tools/componenten/immersief/nieuw/verbindingsstatus.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Toestand vloeit over*; geen accent. Toestand vloeit over volgt de familieregel Toestand wisselt (zelfde plek, kleur, pictogram en tekst in 200 ms) en is functioneel en subtiel; er is geen variant die een accent verdient.

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `verbindingsstatus·1` | Toestand vloeit over **(standaard)** | eigen script (noemt `[role="group"]`, `data-nw-vs-item`, `data-nw-vs-zet`, `data-vs-anim`, `data-vs-stapel`) | `immersief/nieuw/verbindingsstatus.mjs` | Dezelfde plek verandert van kleur, pictogram en tekst in plaats van te verdwijnen en terug te komen: het pictogram wisselt in 200 ms, de tekst schuift er 3 px in. Kies een stand (of ↻); bij Offline verbindt de Hub opnieuw. Bij verminderde beweging wisselt alles direct. |
| `verbindingsstatus·2` | Balk kleurt mee | eigen script (noemt `[role="group"]`, `data-doel`, `data-nw-vs-item`, `data-nw-vs-zet`, `data-vs-anim`, `data-vs-stapel`) | `immersief/nieuw/verbindingsstatus.mjs` | De hele statusbalk krijgt een zachte aandachts- of infotint zodra iets niet in orde is en wordt weer neutraal als het herstelt, zodat het ook in de ooghoek opvalt. Zichtbaar op desktop en in het telefoonkader eronder; de tekst en het pictogram blijven de drager, de tint is een extra. Kies Offline of Verbinden. Bij Offline verbindt de Hub opnieuw, zoals realtime.ts doet; de Hub-knoppen zijn dan niet te kiezen. |
| `verbindingsstatus·3` | Signaalbalkjes | eigen script (noemt `[role="group"]`, `data-nw-vs-item`, `data-nw-vs-zet`, `data-vs-anim`, `data-vs-stapel`) | `immersief/nieuw/verbindingsstatus.mjs` | Een eigen pictogram van drie balkjes: ze zijn vol bij online, vullen zich om beurten terwijl het (opnieuw) verbindt, staan leeg met een streep bij offline en laten er één over bij niet beschikbaar. De beweging loopt alleen zolang het verbinden duurt; het woord blijft de drager. |
| `verbindingsstatus·4` | Ring sluit zich | eigen script (noemt `data-nw-vs-item`, `data-nw-vs-reeks`, `data-vs-anim`, `data-vs-stapel`) | `immersief/nieuw/verbindingsstatus.mjs` | Eén pictogram voor de hele handeling: de ring draait zolang het (opnieuw) verbindt, sluit zich en wordt een vinkje, terwijl de kleur van blauw of oranje naar groen vloeit. Klik op een van de twee knoppen; de knoppen zijn alleen voor de catalogus. |
| `verbindingsstatus·5` | Weer online bevestigd | eigen script (noemt `[role="group"]`, `data-nw-vs-item`, `data-nw-vs-zet`, `data-vs-anim`, `data-vs-herstel`, `data-vs-stapel`) | `immersief/nieuw/verbindingsstatus.mjs` | Komt het netwerk terug na offline, dan tekent een vinkje zich met Weer online, en na ruim drie seconden staat er weer gewoon Online. Zo mist niemand dat het herstelde. Kies Offline en daarna Online. De bevestiging zegt niets over de sync. |
| `verbindingsstatus·6` | Uitleg schuift open | eigen script (noemt `data-nw-vs-uitleg`) | `immersief/nieuw/verbindingsstatus.mjs` | Op een aanraakscherm is een title onzichtbaar. Hier is het item een knop (aria-expanded, aria-controls) en klapt de uitleg in 250 ms onder het item open; de pijl draait mee. Escape of een klik elders sluit weer. Past op 320 px, want de uitleg schuift naar beneden in plaats van opzij. |
| `verbindingsstatus·7` | Golven bij verbinden | eigen script (noemt `[role="group"]`, `data-nw-vs-item`, `data-nw-vs-zet`, `data-vs-anim`, `data-vs-stapel`) | `immersief/nieuw/verbindingsstatus.mjs` | Alleen decoratie: twee zachte ringen lopen twee keer uit het pictogram bij een wissel naar (opnieuw) verbinden en houden dan op; het draaiende pictogram blijft de aanwijzer zolang het duurt. Ze gebruiken alleen transform en opacity, stoppen bij verminderde beweging en voegen niets toe dat de tekst niet al zegt. |
| `verbindingsstatus·8` | Netwerk en Hub in één pil | eigen script (noemt `[role="group"]`, `data-doel`, `data-nw-vs-item`, `data-nw-vs-zet`, `data-nw-vs-zin`, `data-vs-anim`, `data-vs-stapel`) | `immersief/nieuw/verbindingsstatus.mjs` | In de kop van een telefoonscherm staan netwerk en Hub als twee delen van één pil; de pil kleurt zacht mee met het slechtste deel. Eén gewone zin eronder (de enige live-regio) zegt in woorden wat dat betekent, bijvoorbeeld dat berichten via de server blijven werken. Kies Offline (de Hub verbindt dan opnieuw en de Hub-knoppen zijn niet te kiezen) of Niet beschikbaar. |

<a id="vergelijkcode"></a>

### Vergelijkcode (`vergelijkcode`)

- **Soort:** bestaand component in `packages/ui`.
- **Catalogus:** [`componenten.html#vergelijkcode`](componenten.html#vergelijkcode).
- **Bron in `packages/ui`:**
  - [`packages/ui/src/componenten/Vergelijkcode.tsx`](../packages/ui/src/componenten/Vergelijkcode.tsx): `Vergelijkcode`, `vergelijkcodeGroepen`; uitgevoerd via `packages/ui/src/index.ts`.
- **Gebruik in het product:** 0 bestanden importeren `Vergelijkcode`, `vergelijkcodeGroepen` uit `@boekhouder/ui`.
- **Modules met eigen script:** geen.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Rustig raster*; accent *Groep onder de aanwijzer*. Vergelijken vraagt dat niets verschuift; daarom geen beweging als standaard. Het accent helpt het oog de plek vast te houden bij een lange code (familie aanwijzen).

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `vergelijkcode·1` | Rustig raster **(standaard)** | alleen CSS | `immersief/nieuw/vergelijkcode.mjs` | Het raster zelf, zonder beweging of effect. De standaard: vergelijken vraagt dat niets verschuift. |
| `vergelijkcode·2` | Groepnummers | alleen CSS | `immersief/nieuw/vergelijkcode.mjs` | Een klein nummer boven elke groep, zodat twee mensen aan de telefoon kunnen zeggen welke groep zij lezen. Het nummer staat niet in de leesboom. |
| `vergelijkcode·3` | Groep onder de aanwijzer **(accent)** | alleen CSS | `immersief/nieuw/vergelijkcode.mjs` | De groep onder de muis krijgt een lichte tint; zo houdt het oog de plek vast. Geen effect op aanraakschermen. |
| `vergelijkcode·4` | Afwisselende groepen | alleen CSS | `immersief/nieuw/vergelijkcode.mjs` | Elke tweede groep op een lichte ondergrond, zodat groepen ook bij een grotere afstand gescheiden blijven. |
| `vergelijkcode·5` | Met kopieerknop | alleen CSS | `immersief/nieuw/vergelijkcode.mjs` | Een kopieerknop in de kop, voor wie de code in een eigen overzicht bewaart. Vergelijken gebeurt nog steeds op de twee schermen. |
| `vergelijkcode·6` | Twee codes naast elkaar | alleen CSS | `immersief/nieuw/vergelijkcode.mjs` | Bij een vergelijking op één scherm staan de twee codes naast elkaar, elk met een eigen naam; onder 17rem breed onder elkaar. |
| `vergelijkcode·7` | Bevestigd | alleen CSS | `immersief/nieuw/vergelijkcode.mjs` | Nadat de gebruiker bevestigt dat de codes gelijk zijn: een groene rand en een regel met tekst. De tekst draagt de betekenis, de kleur is extra. |
| `vergelijkcode·8` | Rustig verschijnen | alleen CSS | `immersief/nieuw/vergelijkcode.mjs` | De groepen verschijnen kort na elkaar door alleen de dekking te veranderen; de cijfers bewegen niet. Uit bij minder beweging. |

<a id="wachtwoordveld"></a>

### Wachtwoordveld (`wachtwoordveld`)

- **Soort:** bestaand component in `packages/ui`.
- **Catalogus:** [`componenten.html#wachtwoordveld`](componenten.html#wachtwoordveld).
- **Bron in `packages/ui`:**
  - [`packages/ui/src/componenten/Wachtwoordveld.tsx`](../packages/ui/src/componenten/Wachtwoordveld.tsx): `Wachtwoordveld`; uitgevoerd via `packages/ui/src/index.ts`.
- **Gebruik in het product:** 37 bestanden importeren het uit `@boekhouder/ui`. Meeste treffers:
  - `apps/web/src/gemeenschap/e2ee/SleutelKaart.tsx` (boekhouderv3: ../apps/web/src/gemeenschap/e2ee/SleutelKaart.tsx) (6 treffers)
  - `apps/web/src/paginas/medewerkerportaal/MedewerkerPortaal.tsx` (boekhouderv3: ../apps/web/src/paginas/medewerkerportaal/MedewerkerPortaal.tsx) (5 treffers)
  - `apps/web/src/paginas/KoppelingenPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/KoppelingenPagina.tsx) (4 treffers)
  - `apps/web/src/app/App.tsx` (boekhouderv3: ../apps/web/src/app/App.tsx) (3 treffers)
  - `apps/web/src/paginas/BackupPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/BackupPagina.tsx) (3 treffers)
- **Modules met eigen script:** `tools/componenten/immersief/nieuw/wachtwoordveld.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Vloeiende sterktebalk*; geen accent. Een sterktebalk die vloeiend vult, met een woord bij elk niveau, vertelt waar het wachtwoord staat (familie vulling). Nog gelijk te trekken: Focus erft Invoerveld.

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `wachtwoordveld·1` | Vloeiende sterktebalk **(standaard)** | eigen script (noemt `data-wv`, `data-wv-input`, `data-wv-kaal`, `data-wv-kopie`, `data-wv-kopietekst`, `data-wv-label`, `data-wv-maak`, `data-wv-meter`, `data-wv-tip`, `data-wv-toon`, `data-wv-toontekst`) | `immersief/nieuw/wachtwoordveld.mjs` | Een doorlopende balk met vier mijlpalen vult zich met een zachte beweging (transform) en kleurt mee met het niveau. Het niveau staat ook als woord in de chip, dus kleur is nooit het enige signaal. |
| `wachtwoordveld·2` | Eisen als lijstje | eigen script (noemt `data-wv`, `data-wv-eis`, `data-wv-eisstatus`, `data-wv-eistel`, `data-wv-input`, `data-wv-kopie`, `data-wv-kopietekst`, `data-wv-label`, `data-wv-maak`, `data-wv-meter`, `data-wv-tip`, `data-wv-toon`, `data-wv-toontekst`, `im-x-wachtwoordveld-ok`) | `immersief/nieuw/wachtwoordveld.mjs` | Naast de meter staan vier hulpregels die één voor één een vinkje krijgen. Ze zijn hulp, geen wet: de meter beslist. Elke regel heeft ook een verborgen tekst voldaan of nog niet voldaan voor schermlezers. |
| `wachtwoordveld·3` | Tonen met aftelbalk | eigen script (noemt `data-wv`, `data-wv-auto`, `data-wv-autotekst`, `data-wv-input`, `data-wv-toon`, `data-wv-toontekst`) | `immersief/nieuw/wachtwoordveld.mjs` | Een tik op Tonen laat het wachtwoord vijf seconden zien; een dunne balk telt rustig af en daarna wordt het weer verborgen (ook zodra de figuur uit beeld raakt). Bij verminderde beweging blijft alleen de tekst met de seconden over. Zo blijft het niet per ongeluk zichtbaar. Verbergen kan altijd eerder. |
| `wachtwoordveld·4` | Sterktering in het veld | eigen script (noemt `data-wv`, `data-wv-input`, `data-wv-label`, `data-wv-meter`, `data-wv-tip`, `data-wv-toon`, `data-wv-toontekst`) | `immersief/nieuw/wachtwoordveld.mjs` | Een kleine ring links in het veld loopt vol terwijl u typt en neemt de kleur van het niveau over. De tekstregel eronder noemt het niveau en de eerste tip, dus de ring is een aanvulling en geen vervanging. |
| `wachtwoordveld·5` | Voorstellen om uit te kiezen | eigen script (noemt `data-wv`, `data-wv-input`, `data-wv-keuze`, `data-wv-keuzemelding`, `data-wv-keuzetekst`, `data-wv-label`, `data-wv-meter`, `data-wv-nieuwe`, `data-wv-tip`, `data-wv-toon`, `data-wv-toontekst`, `data-wv-voorstellen`) | `immersief/nieuw/wachtwoordveld.mjs` | In plaats van één knop toont de generator drie voorstellen; u kiest er zelf een, het veld toont het gekozen wachtwoord en de meter reageert. Niets wordt opgeslagen of verstuurd: de voorstellen komen uit crypto.getRandomValues in de browser. |
| `wachtwoordveld·6` | Waarschuwing bij Caps Lock | eigen script (noemt `data-caps`, `data-wv`, `data-wv-caps`, `data-wv-capstekst`, `data-wv-input`, `data-wv-toon`, `data-wv-toontekst`) | `immersief/nieuw/wachtwoordveld.mjs` | Terwijl u typt leest het veld de stand van Caps Lock af (getModifierState) en toont een rustige waarschuwing met een kort opwippend icoon. Met de knop Opnieuw afspelen ziet u de waarschuwing zonder toetsenbord (die knop is er niet bij verminderde beweging); de melding verdwijnt vanzelf na 3 seconden of zodra de figuur uit beeld is. |
| `wachtwoordveld·7` | Herhaling met live controle | eigen script (noemt `data-wv`, `data-wv-input`, `data-wv-paar`, `data-wv-paartekst`, `data-wv-toon`, `data-wv-toontekst`) | `immersief/nieuw/wachtwoordveld.mjs` | Het herhaalveld vergelijkt tijdens het typen met het eerste veld. Bij verschil blijft de melding zacht (oranje met een streepje, geen fout); bij een gelijke invoer verschijnt een vinkje en kleurt de rand groen. Zonder kleur blijft de tekst de boodschap. |
| `wachtwoordveld·8` | Slot dat meebeweegt | eigen script (noemt `data-wv`, `data-wv-input`, `data-wv-slottekst`, `data-wv-toon`, `data-wv-toontekst`) | `immersief/nieuw/wachtwoordveld.mjs` | Een slot-icoon links in het veld volgt de stand van Tonen/Verbergen: de beugel gaat omhoog als het wachtwoord zichtbaar is. De zin eronder zegt hetzelfde in woorden, voor wie het icoon niet ziet. |

<a id="zijmenu"></a>

### Zijmenu (`zijmenu`)

- **Soort:** kandidaat-component, bestaat nog niet in `packages/ui`.
- **Catalogus:** [`componenten.html#zijmenu`](componenten.html#zijmenu).
- **Bron in `packages/ui`:** bestaat nog niet in `packages/ui`.
- **Inventaris:** [`COMPONENTEN-STANDAARDISATIE.md`](COMPONENTEN-STANDAARDISATIE.md) §5.1, prioriteit HOOG.
- **Bestaand bouwsel:** `apps/web/src/app/frame/Hoofdnavigatie.tsx` (boekhouderv3: ../apps/web/src/app/frame/Hoofdnavigatie.tsx).
- **Losse bouwsels (inventaris):** niet geteld (geen zoekpatroon).
- **Gebruikscontrole:** geen regel (geen zoekpatroon in de inventaris).
- **Eerst vervangen:**
  1. `apps/web/src/app/frame/Hoofdnavigatie.tsx` (boekhouderv3: ../apps/web/src/app/frame/Hoofdnavigatie.tsx)
  2. `apps/web/src/gemeenschap/ChatShell.tsx` (boekhouderv3: ../apps/web/src/gemeenschap/ChatShell.tsx)
  3. `apps/mobiel/src/App.tsx` (boekhouderv3: ../apps/mobiel/src/App.tsx)
- **Modules met eigen script:** `tools/componenten/immersief/nieuw/zijmenu.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Glijdende markering*; geen accent. Eén vlak glijdt naar het gekozen scherm, zoals de tabs en de paginering (familie actieve plek). Nog gelijk te trekken: Gelijk aan het bestaande .anim-nav-balkje; één vorm kiezen bij de overname.

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `zijmenu·1` | Glijdende markering **(standaard)** | eigen script (noemt `[aria-current="page"]`, `[aria-labelledby]`, `[hidden]`, `[href]`, `data-zm-app`, `data-zm-groep`, `data-zm-inklap`, `data-zm-item`, `data-zm-leeg`, `data-zm-nav`, `data-zm-q`, `data-zm-status`, `data-zm-telling`, `data-zm-teltekst`, `data-zm-titel`, `data-zm-zoek`, `data-zm-zoekknop`, `im-x-zijmenu-glij`, `im-x-zijmenu-pil`, `nw-zijmenu-item`, `nw-zijmenu-label`, `nw-zijmenu-lijst`, `nw-zijmenu-sectie`) | `immersief/nieuw/zijmenu.mjs` | Eén zacht vlak glijdt naar het gekozen scherm in plaats van te verspringen; klapt de groep van het actieve scherm dicht, dan verdwijnt het vlak. Kies een scherm met muis, tik of Enter. |
| `zijmenu·2` | Rail met zwevende uitklap | eigen script (noemt `[aria-current="page"]`, `[aria-labelledby]`, `[hidden]`, `[href]`, `data-zm-app`, `data-zm-groep`, `data-zm-item`, `data-zm-nav`, `data-zm-teltekst`, `data-zm-titel`, `nw-zijmenu-item`, `nw-zijmenu-label`, `nw-zijmenu-lijst`, `nw-zijmenu-sectie`); haken `data-im-wissel` | `immersief/nieuw/zijmenu.mjs` | De rail houdt de inhoud breed; bij aanwijzen of toetsenbordfocus zweeft het volle menu over de pagina zonder dat de inhoud verschuift. Menu vastzetten houdt het open (aria-pressed). |
| `zijmenu·3` | Levende tellers | eigen script (noemt `[aria-current="page"]`, `[aria-labelledby]`, `[hidden]`, `[href]`, `data-zm-app`, `data-zm-groep`, `data-zm-inklap`, `data-zm-item`, `data-zm-live`, `data-zm-nav`, `data-zm-plus`, `data-zm-status`, `data-zm-teltekst`, `data-zm-titel`, `nw-zijmenu-item`, `nw-zijmenu-label`, `nw-zijmenu-lijst`, `nw-zijmenu-sectie`); haken `data-im-tel` | `immersief/nieuw/zijmenu.mjs` | Tellers tellen op wanneer het menu in beeld komt; een nieuwe scan rolt de teller omhoog en veegt een zachte glans over het item, en de schermlezer hoort het via aria-live. Te beoordelen zijn AI-voorstellen: de AI boekt niets zelf. |
| `zijmenu·4` | Telefoon: lade met diepte | eigen script (noemt `[aria-current="page"]`, `[aria-labelledby]`, `[hidden]`, `[href]`, `data-zm-dicht`, `data-zm-groep`, `data-zm-item`, `data-zm-lade`, `data-zm-leeg`, `data-zm-nav`, `data-zm-open`, `data-zm-q`, `data-zm-tel`, `data-zm-telling`, `data-zm-teltekst`, `data-zm-titel`, `data-zm-zoek`, `data-zm-zoekknop`, `im-x-zijmenu-lade`, `nw-zijmenu-item`, `nw-zijmenu-label`, `nw-zijmenu-lijst`, `nw-zijmenu-sectie`, `nw-zijmenu-sluit`, `nw-zijmenu-tbalk`, `nw-zijmenu-tinhoud`) | `immersief/nieuw/zijmenu.mjs` | De lade komt met afgeronde rand en zachte schaduw; de pagina wijkt iets terug en de items komen trapsgewijs binnen. Menuknop, Esc, achtergrond en sluitknop werken; de focus blijft in de lade. |
| `zijmenu·5` | Telefoon: onderbalk met glijder | eigen script (noemt `[aria-current="page"]`, `[aria-labelledby]`, `[href]`, `data-zm-blad`, `data-zm-bladdicht`, `data-zm-dicht`, `data-zm-item`, `data-zm-nav`, `data-zm-onder`, `data-zm-tel`, `data-zm-titel`, `im-x-zijmenu-blad`, `im-x-zijmenu-onderkader`, `im-x-zijmenu-opil`, `nw-zijmenu-label`, `nw-zijmenu-onder`, `nw-zijmenu-sluit`, `nw-zijmenu-tbalk`, `nw-zijmenu-tinhoud`) | `immersief/nieuw/zijmenu.mjs` | De pil achter het pictogram glijdt naar het gekozen item. Dezelfde vijf items als de metgezel-app. Meer opent een blad van onderen met schermen uit het Meer-scherm van de app als tegels (alleen lezen, MOB-5); Esc, de sluitknop of de achtergrond sluit het. |
| `zijmenu·6` | Trapsgewijs openklappen | eigen script (noemt `[aria-current="page"]`, `[aria-labelledby]`, `[hidden]`, `[href]`, `data-zm-app`, `data-zm-groep`, `data-zm-inklap`, `data-zm-item`, `data-zm-nav`, `data-zm-status`, `data-zm-teltekst`, `data-zm-titel`, `nw-zijmenu-item`, `nw-zijmenu-label`, `nw-zijmenu-lijst`, `nw-zijmenu-sectie`) | `immersief/nieuw/zijmenu.mjs` | Een dichte caption toont hoeveel schermen erachter zitten; bij openen komen de items één voor één binnen en draait het pijltje. Alleen transform en opacity bewegen. |
| `zijmenu·7` | Leidraad naar het actieve scherm | eigen script (noemt `[aria-current="page"]`, `[aria-labelledby]`, `[hidden]`, `[href]`, `data-zm-app`, `data-zm-groep`, `data-zm-inklap`, `data-zm-item`, `data-zm-nav`, `data-zm-status`, `data-zm-teltekst`, `data-zm-titel`, `im-x-zijmenu-draad`, `nw-zijmenu-item`, `nw-zijmenu-label`, `nw-zijmenu-lijst`, `nw-zijmenu-sectie`) | `immersief/nieuw/zijmenu.mjs` | Een dunne lijn groeit van de caption tot het actieve scherm en eindigt in een stip; groepen zonder het actieve scherm staan iets terug. Laat zien waar u bent, ook als het menu lang is. |
| `zijmenu·8` | Zoeken met markering | eigen script (noemt `[aria-current="page"]`, `[aria-labelledby]`, `[hidden]`, `[href]`, `data-zm-app`, `data-zm-groep`, `data-zm-inklap`, `data-zm-item`, `data-zm-leeg`, `data-zm-nav`, `data-zm-q`, `data-zm-status`, `data-zm-telling`, `data-zm-teltekst`, `data-zm-titel`, `data-zm-zoek`, `data-zm-zoekknop`, `nw-zijmenu-item`, `nw-zijmenu-label`, `nw-zijmenu-lijst`, `nw-zijmenu-sectie`) | `immersief/nieuw/zijmenu.mjs` | Het menu filtert terwijl u typt; de gevonden letters worden onderstreept gemarkeerd en de telling wordt voorgelezen. Typ bijv. aangifte of loonstrook (geen treffer: verwijzing naar het commandopalet). |

**Met diepte (2).** Lagen, schaduw en hoogte; dezelfde inhoud en bediening als hierboven.

| Code | Variant | Bron | Wat het doet |
|---|---|---|---|
| `zijmenu·D1` | Zwevende zijbalk, actief scherm opgetild | `immersief/diepte/zijmenu.mjs` | De zijbalk zweeft als paneel boven de ondergrond en de pagina ligt er als vel naast; het zoekveld is een verzonken kuil. Het actieve scherm is een opgetilde tegel (met streep, kleur en aria-current=page, dus niet alleen schaduw). Schermen tillen op bij aanwijzen of focus en zakken in bij klikken; kies je een scherm, dan komt die tegel omhoog. Groepen, zoeken en Menu inklappen werken zoals in de toestanden. Voor de desktopvorm vanaf 1024 px. |
| `zijmenu·D2` | Rail met zwevend groepspaneel | `immersief/diepte/zijmenu.mjs` | De rail ligt een laag boven de pagina. Een groepsknop opent een paneel dat vanuit die knop naast de rail openschaalt, boven een lichte sluier; de knop van de open groep is ingedrukt (aria-expanded, kleur en vet) en de groep met het huidige scherm heeft een streep. Esc of een klik op de pagina sluit het paneel en de focus gaat terug naar de knop; Tab voorbij de groep sluit het ook. Voor de railvorm van 600 tot 1023 px, waar het volle menu niet past. |

<a id="zoekveld"></a>

### Zoekveld (`zoekveld`)

- **Soort:** bestaand component in `packages/ui`.
- **Catalogus:** [`componenten.html#zoekveld`](componenten.html#zoekveld).
- **Bron in `packages/ui`:**
  - [`packages/ui/src/componenten/Zoekveld.tsx`](../packages/ui/src/componenten/Zoekveld.tsx): `Zoekveld`; uitgevoerd via `packages/ui/src/index.ts`.
- **Gebruik in het product:** 9 bestanden importeren het uit `@boekhouder/ui`. Meeste treffers:
  - `apps/web/src/paginas/AiRolbeleidKaart.tsx` (boekhouderv3: ../apps/web/src/paginas/AiRolbeleidKaart.tsx) (1 treffer)
  - `apps/web/src/paginas/BegrippenPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/BegrippenPagina.tsx) (1 treffer)
  - `apps/web/src/paginas/MedewerkersPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/MedewerkersPagina.tsx) (1 treffer)
  - `apps/web/src/paginas/RekeningschemaPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/RekeningschemaPagina.tsx) (1 treffer)
  - `apps/web/src/paginas/RollenPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/RollenPagina.tsx) (1 treffer)
- **Modules met eigen script:** `tools/componenten/immersief/nieuw/zoekveld.mjs`.
- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *Aantal als pil in het veld*; geen accent. Het aantal treffers in het veld zegt meteen of er iets is gevonden (familie invoerhulp). Nog gelijk te trekken: Focus erft Invoerveld in plaats van een gloeiende rand.

**Varianten (8).**

| Code | Variant | Overnemen vraagt | Bron | Wat het doet |
|---|---|---|---|---|
| `zoekveld·1` | Gloeiende rand bij focus | eigen script (noemt `[type=search]`, `data-zv`, `data-zv-aantal`, `data-zv-leeg`, `data-zv-lijst`, `data-zv-q`, `data-zv-wis`) | `immersief/nieuw/zoekveld.mjs` | Bij focus draait een zachte blauwe rand langzaam rond en komt er een lichte gloed. Zonder focus is het gewoon het standaardveld. |
| `zoekveld·2` | Lichtstreep tijdens het zoeken | eigen script (noemt `[type=search]`, `data-zv`, `data-zv-aantal`, `data-zv-leeg`, `data-zv-lijst`, `data-zv-q`, `data-zv-wis`, `nw-zoekveld-dim`) | `immersief/nieuw/zoekveld.mjs` | Onder het veld glijdt een dunne lichtstreep zolang er gezocht wordt; daarna vervaagt die. De spinner van het standaardontwerp vervalt. |
| `zoekveld·3` | Suggesties in een telefoonkader | eigen script (noemt `[type=search]`, `data-zv`, `data-zv-aantal`, `data-zv-leeg`, `data-zv-lijst`, `data-zv-q`, `data-zv-wis`) | `immersief/nieuw/zoekveld.mjs` | Het resultaatpaneel schuift zacht open zodra er tekst staat en klapt dicht bij een leeg veld; de items komen kort na elkaar binnen. Telefoonvorm. |
| `zoekveld·4` | Zoekicoon wordt spinner en vinkje | eigen script (noemt `[type=search]`, `data-zv`, `data-zv-aantal`, `data-zv-leeg`, `data-zv-lijst`, `data-zv-q`, `data-zv-wis`) | `immersief/nieuw/zoekveld.mjs` | De loep gaat tijdens het zoeken over in een draaiende boog en na een treffer in een tekenend vinkje; bij nul resultaten blijft de loep staan. |
| `zoekveld·5` | Zacht licht volgt de aanwijzer | eigen script (noemt `[type=search]`, `data-zv`, `data-zv-aantal`, `data-zv-leeg`, `data-zv-lijst`, `data-zv-q`, `data-zv-wis`); haken `data-im-spot` | `immersief/nieuw/zoekveld.mjs` | Bij aanwijzen en bij focus verschijnt een lichte gloed die de muis binnen het veld volgt; bij focus zonder muis staat die gecentreerd en in rust is er geen vlek. Geen informatie hangt eraan. |
| `zoekveld·6` | Aantal als pil in het veld **(standaard)** | eigen script (noemt `[type=search]`, `data-zv`, `data-zv-aantal`, `data-zv-leeg`, `data-zv-lijst`, `data-zv-pil`, `data-zv-q`, `data-zv-wis`) | `immersief/nieuw/zoekveld.mjs` | Rechts in het veld staat het aantal treffers als pil; bij elke wijziging veert de pil kort. De tekst in de live-regio blijft de bron voor schermlezers. |
| `zoekveld·7` | Telefoon: Annuleer en recente zoekopdrachten | eigen script (noemt `[type=search]`, `data-zv`, `data-zv-aantal`, `data-zv-annuleer`, `data-zv-leeg`, `data-zv-lijst`, `data-zv-q`, `data-zv-recent`, `data-zv-wis`) | `immersief/nieuw/zoekveld.mjs` | Bij focus schuift Annuleer in naast het veld en verschijnen recente zoekopdrachten als chips van 44 px; Annuleer wist en sluit het toetsenbord. Telefoonvorm. |
| `zoekveld·8` | Soort kiezen met glijdende markering | eigen script (noemt `[type=search]`, `data-zv`, `data-zv-aantal`, `data-zv-leeg`, `data-zv-lijst`, `data-zv-q`, `data-zv-scope`, `data-zv-wis`) | `immersief/nieuw/zoekveld.mjs` | Onder het veld beperkt een groep keuzerondjes (Alles, Inkoop, Verkoop) het zoeken; de markering glijdt naar de keuze en de pijltjestoetsen werken gewoon. |
