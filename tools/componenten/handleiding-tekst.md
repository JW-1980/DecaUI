<!-- Bron van de vaste hoofdstukken van docs/IMMERSIEF-HANDLEIDING.md. genereer-handleiding.mjs voegt deze tekst
     in en haalt dit commentaar weg. Links zijn relatief aan docs/ (de plek van het gegenereerde document). -->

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
het gegenereerde bestand. `pnpm componenten:handleiding` controleert dat het document actueel is (alleen in boekhouderv3; in DecaUI: `npm run handleiding`, weigert hier zonder apps/).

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
   operator (`ACCEPTED`, `ACCEPTED WITH NOTES` of `REJECTED`) vast in [`design/REVIEW.md`](../design/REVIEW.md).
   Stitch is niet meer verplicht; wordt het als hulpmiddel gebruikt, dan geldt
   [`STITCH_POLICY.md`](../STITCH_POLICY.md). Zonder geaccepteerd ontwerp wordt niets gebouwd.
3. **Besluit vastleggen waar nodig.** Raakt de variant een productbrede keuze (beweging, glas, kleur, de rol van
   AI), leg dan een besluit vast in [`BESLUITEN.md`](BESLUITEN.md) met de plaatshouder `## NIEUW.` (§0.7 D4,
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
     09-11-2026, [`ANIMATIES-FO.md`](ANIMATIES-FO.md)). Het contract: `<html class="animaties-uit">` zet alles uit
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
   `pnpm componenten:controleer`, `pnpm componenten:gebruik` (alleen in boekhouderv3; in DecaUI: `npm run handleiding`, weigert hier zonder apps/),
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

**De gebruikscontrole** (`pnpm componenten:gebruik` (alleen in boekhouderv3; in DecaUI: `npm run handleiding`, weigert hier zonder apps/), bron `tools/componenten/controleer-gebruik.mjs`) kent drie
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
