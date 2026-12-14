# Eindcontrole — release-audit

Datum: december 2026. Werkboom: `.worktrees/r3-eind`. De opdracht noemde branch
`review3/eind`; de werkboom staat op **`review3/r3-eind`** (HEAD `1cbf40e`, gelijk
aan `main` op het moment van schrijven). Alleen dit bestand is toegevoegd; niets
in `showcase/`, `ports/tools/`, `ports/spec/`, de gegenereerde componenten of
andere reviewbestanden is gewijzigd. De gedeelde browsertool is niet gebruikt,
en ook Shizuku, root en een echte browser zijn niet gebruikt. Alles hieronder is
gemeten met Node, git, `du`/`stat` en de `postcss`/`parse5`-pakketten uit
`ports/.tools` van de hoofdwerkmap. Er is niets gepusht en er is geen branch
gewisseld.

## 0. Uitkomst in één regel

De vier controles zijn groen, de tellingen en links kloppen en de vier
generatoren reproduceren de ingecheckte bestanden byte-voor-byte. Toch is de
release **nee**: de ronde-3-sign-off van Alpine en jQuery ontbreekt in deze
branch en `ports/review/matrix.json` is niet reproduceerbaar (verouderde
preact-bytes plus een tijdstempel). Zie §8.

## 1. Reproduceerbaarheid van de generatoren

Uitgevoerd vanuit de werkboom, in deze volgorde:

| Commando | Uitvoer | Exit |
| --- | --- | ---: |
| `node ports/tools/bouw-gedrag.mjs` | `gedrag.js geschreven: 88 componenten, 44 met gedrag, 73819 bytes.` | 0 |
| `node ports/tools/bouw-vanille.mjs` | `Vanille-poort: 88 componenten, bundel 170365 bytes.` | 0 |
| `node ports/tools/bouw-poorten.mjs` | 10 × `88 componenten` (react, preact, solid, vue, angular, svelte, lit, alpine, jquery, ember) | 0 |
| `node ports/tools/bouw-deepseek.mjs` | `DeepSeek-lab: 88 componenten, 5 neumorfismen, 5 materialen, 880 varianten.` | 0 |

Direct daarna:

```text
$ git status --short
(leeg)
$ git diff --exit-code
exit 0
```

**Conclusie:** de vier generatoren zijn reproduceerbaar. Alle gegenereerde
bestanden zijn byte-identiek aan de ingecheckte versie; er is niets om te
repareren en niets om te committen.

### Omgeving van deze meting

`ports/.tools/` is gitignored en staat alleen in de hoofdwerkmap. Voor deze
controle is daarom tijdelijk een symlink `ports/.tools` naar de hoofdwerkmap
gelegd en daarna weer verwijderd; `git status` was daarna leeg (een symlink naar
een map wordt door de regel `ports/.tools/` niet genegeerd, dus hij is echt weg).
De vier controlescripts zijn byte-identiek aan die in de hoofdwerkmap
(SHA-256 vergeleken voor `controleer-syntax`, `controleer-poorten`,
`vergelijk-markup`, `controleer-bron`), dus de worktree draaide dezelfde code als
de hoofdwerkmap. Zonder symlink faalt de worktree-kopie met `MODULE_NOT_FOUND`,
zoals de README al beschrijft.

## 2. De vier controles

Uitgevoerd met `PORTS_ROOT="$PWD/ports"` vanuit de werkboom:

| Commando | Uitslag | Exit |
| --- | --- | ---: |
| `node ports/tools/controleer-syntax.mjs` | 10 × `ok=88 fout=0`; `Alle 880 bestanden parsen.` | 0 |
| `node ports/tools/controleer-poorten.mjs` | 12 × `pass=88 fail=0` (incl. DeepSeek); 1056 cellen | 0 |
| `node ports/tools/vergelijk-markup.mjs` | 11 × `ok`; `Alle 88 componenten hebben in alle 11 poorten dezelfde klassen.` | 0 |
| `node <hoofdmap>/ports/tools/controleer-bron.mjs` | `Bronbestanden: 225 vastgelegd, 225 nu. De showcase is ongewijzigd.` | 0 |
| `git diff --exit-code` na afloop | exit 1 door `matrix.json` (zie F-1); daarna teruggezet | 1 → 0 |

### F-1 — `ports/review/matrix.json` is niet reproduceerbaar

`controleer-poorten.mjs` herschrijft `review/matrix.md` en `review/matrix.json`.
`matrix.md` is daarna byte-identiek (SHA-256 vóór en na:
`a1a145f9…6819`). `matrix.json` verandert echter elke keer:

1. **Tijdstempel.** Het veld `gegenereerd` gaat van
   `2026-12-14T07:58:12.307Z` naar de kloktijd van de run. Daardoor is een
   byte-identieke reproductie per definitie onmogelijk zolang dat veld in een
   ingecheckt bestand staat.
2. **Verouderde bytes.** Van de **968 cellen met een `bytes`-waarde** (de 11 poorten;
   de 88 DeepSeek-cellen hebben er geen) hebben **40 cellen** een `bytes`-waarde
   die niet meer met de schijf overeenkomt. Alle 40 afwijkingen zitten bij
   **preact** (40 van de 88 preact-cellen); de ingecheckte waarde is steeds
   **3–18 bytes te laag**.
   Voorbeeld: `preact/componenten/Actiedialoog.jsx` staat op `3030`, het bestand
   is `3036` bytes. Een verse run heeft **0** zulke afwijkingen: de generator
   rekent dus correct uit de bestanden, maar het ingecheckte `matrix.json` is
   ouder dan de preact-bestanden en nooit opnieuw gecommit.

**Oordeel:** de generator is niet fout in zijn berekening; het ingecheckte
bestand is verouderd en het tijdstempel maakt het bestand inherent
niet-reproduceerbaar. Dit is hier niet gerepareerd (buiten de scope). Advies:
`matrix.json` in dezelfde commit als de preact-wijziging opnieuw genereren, of
het tijdstempel uit het bestand halen en `matrix.json` als build-artefact
behandelen.

Na de controle is `matrix.json` met `git restore --source=HEAD` teruggezet; de
eindstand van deze branch bevat dus geen wijziging in dat bestand.

## 3. Tellingen, onafhankelijk nagerekend

| Claim | Meting | Uitkomst |
| --- | --- | --- |
| 88 componentspecificaties | `ports/spec/componenten/*.json` | **88** |
| 11 implementaties × 88 = 968 bestanden | per poortmap geteld en elk verwacht bestand op naam gecontroleerd (`pascal(id)` + eigen extensie) | **968**, per poort 88, 0 ontbrekend, 0 extra |
| 880 DeepSeek-varianten | `varianten.js`: `neu` 5 + `obj` 5 per component; 88 × 10 | **880** |
| 440 voorwerpnamen | `objecten.json`: 88 componenten × 5 materialen, 0 ontbrekend | **440** (5 materialen) |
| 12 reviewkolommen | `matrix.json` `totaal`: 12 sleutels; `matrix.md`: 12 `##`-secties en de regel `Totaal: 88 componenten × 12 doelen = 1056 cellen.` | **12 / 1056** |
| 225 bronhashes | `bron-hashes.json`: `aantal: 225`, `bestanden` met 225 sleutels | **225** |
| 44 met gedrag | `spec/*.json`: `demonstratie.heeftGedrag` 44 × ja, 44 × nee | **44 / 44** |

De DeepSeek-telling is langs twee kanten gecontroleerd: de databron
(`neu` 5 + `obj` 5 per component) en de voorwerpnamen (88 × 5). De labpagina
bouwt de kaarten client-side in `lab.js`; het aantal van 880 is dus een
data-eigenschap, geen statisch aantal in de HTML (zie §7).

## 4. Links

- **`ports/index.html`:** 19 relatieve `href`/`src`-doelen (2 stylesheets, 12
  poortpagina's/README's, 5 footerlinks). **19/19 bestaan.** 0 externe links,
  0 ankerlinks.
- **`ports/README.md`:** **0 hyperlinks** (geen `[](...)`, geen `href`/`src`).
  Van de backtick-tokens met een pad of extensie verwijzen er 16 naar een
  bestaand pad binnen `ports/` (`tools/*.mjs`, `tools/gedrag-kern.js`,
  `js/gedrag.js`, `deepseek/objecten.json`, `deepseek/deepseek.css`,
  `review/*.md`, `BUGS.md`). De overige zijn commando's (`node tools/...`),
  placeholders (`spec/componenten/<id>.json`, `review/<lib>.md`,
  `<repo>/...`) of gitignored paden die alleen in de hoofdwerkmap bestaan
  (`showcase/`, `ports/.tools/`). Geen enkele echte link is stuk.
- Niet recursief gecontroleerd: de eigen assets van de 12 gelinkte
  poortpagina's. Dat is buiten de opdracht en vraagt een browser of een eigen
  crawl.

## 5. Reviewdekking

| Doel | `review/<lib>.md` | `satisfied` | Ronde 2 | Ronde-3-addendum |
| --- | --- | --- | --- | --- |
| vanille | ja | ja | `ronde2-kern` | n.v.t. |
| react | ja | ja | `ronde2-solid-react`, `ronde2-kern` | n.v.t. |
| preact | ja | ja | `ronde2-solid-react` | n.v.t. |
| solid | ja | ja | `ronde2-solid-react` | n.v.t. |
| vue | ja | ja | `ronde2-frameworks` | n.v.t. |
| angular | ja | ja | `ronde2-frameworks` | n.v.t. |
| svelte | ja | ja | `ronde2-frameworks` | n.v.t. |
| lit | ja | ja | `ronde2-frameworks`, `ronde2-kern` | n.v.t. |
| alpine | ja | **nee** | `ronde2-frameworks`, `ronde2-kern` | **in afwachting** |
| jquery | ja | **nee** | `ronde2-frameworks`, `ronde2-kern` | **in afwachting** |
| ember | ja | ja | `ronde2-frameworks` | n.v.t. |
| deepseek | ja | ja | `ronde2-deepseek` | n.v.t. |

- **12/12 doelen** hebben een `review/<lib>.md`; **5/5** ronde-2-scopes hebben
  een `ronde2-*.md` (kern, solid-react, frameworks, deepseek, docs). Alle vijf
  eindigen op `satisfied: ja`.
- **Alpine en jQuery:** hun ronde-1-bestanden eindigen nog op
  `satisfied: nee`; er staat **geen ronde-3-addendum** in
  `ports/review/alpine.md` of `ports/review/jquery.md` in deze branch. De
  andere agent werkt in `.worktrees/r3-alpine-jquery`; daar staat een
  niet-gecommitte wijziging in `alpine.md`, maar die is niet in deze branch
  gemerged. Ik heb het addendum daarom als **in afwachting** genoteerd en niets
  verzonnen.
- De technische basis voor die sign-off ligt er al: `ronde2-kern.md` meet
  Alpine en jQuery in een echte browser (88 roots, 44 `ja` / 44 `geen`, 0
  fouten, 88 unieke prefixen, 0 dubbele id's, lege console) en
  `ronde2-frameworks.md` sluit F1/F2/F3 en J1/J2/J3 als opgelost. Wat ontbreekt
  is de formele `satisfied: ja` in de twee reviewbestanden.
- **Documentatie loopt vooruit op de merge:** `ports/review/bevindingen.md`
  zegt in de laatste regel dat het ronde-3-addendum "in `review/alpine.md` en
  `review/jquery.md`" staat. In deze branch is dat nog niet zo. Ook README
  (§Review, regel 182-184) spreekt nog van een herbeoordeling "in ronde 2",
  terwijl die in ronde 3 komt. Beide zijn tekstuele punten, geen extra blocker
  naast het addendum zelf.
- **Dekkingsdetail:** de per-doel-review noemt in de meeste gevallen alle 88
  componentnamen; `vanille.md` noemt er 6 en leunt voor de rest op de matrix en
  de jsdom-mount. Dat is geen ontbrekende review, maar wel een zwakkere
  bewijsketen dan de andere doelen.

## 6. Audit van `ports/BUGS.md` tegen de echte showcase

Gemeten op `/data/user/0/com.androidharness.app/files/github-projects/DecaUI-a89fc521/showcase/`
(alleen gelezen). De ronde-2-meetdefinities zijn gereconstrueerd met `postcss`
en nagerekend.

| Bug | Status | Bewijs in deze audit |
| --- | --- | --- |
| BUG-001 `.alleen-lezer` | **bevestigd** | 8 exemplaren: `demos-b.js:279`, `takenlijst.html:812/844/876/1108`, `categorie/lijsten-tabellen-en-paginering.html:318/346/374`. `.d-alleen-lezer` staat alleen op `deca.css:1028` en wordt nergens gebruikt. De poortschil definieert `.alleen-lezer` wel (`ports/css/port.css:8`). |
| BUG-002 scoping/lekken | **bevestigd, één cijfer onjuist gelabeld** | 87 catalogusbestanden; `css` is **87/87 byte-identiek** aan de `<style>` van de pagina. 77.929 selector-delen; 27.686 ongescopete topniveau-regels / 30.966 delen; 1.409 algemene regels / 1.477 delen / 201 uniek in 83 bestanden; `.btn` 402, `.input` 204, `.group` 80, `.banner` 71; 1.628 commentprefixen, waarvan 1.558 door een selector en 70 door een at-rule gevolgd. **Afwijking:** de tabel noemt "topniveau met `.im-podium` aan het begin" 32.993. Strikt geteld zijn dat er **32.703**; 32.993 = 32.703 + **290 `:root`-delen**. Het cijfer is dus 290 te hoog onder zijn eigen etiket (0,9%); als "alle niet-ongescopete topniveau-delen" is het wel consistent (32.703 + 290 + 30.966 = 63.959 = alle topniveau-delen). Geen gevolg voor de conclusie. |
| BUG-003 duplicatie | **bevestigd** | 87 bestanden; 11.788.359 / 14.061.644 / 27.372.434 bytes; CSS 7.361.443; unieke CSS 2.152.033 in **14.381** blokken (trim + split op `}`); JS 2.851.772 over **527** chunks; uniek 241.109 over **52** chunks; gemiddelde pagina 159.791,4; `dialoog.html` 442.550. Alle waarden exact. |
| BUG-004 `lijstregel` | **bevestigd** | 87 catalogusbestanden; alleen `lijstregel.json` ontbreekt; `aantal.json` bestaat. Sectie 02 op `lijstregel.html:179`, kop "Nog geen variant vastgelegd." op `:180`, familie-regel "—" op `:229`. Citaat `bouw-catalogus.mjs:179` klopt letterlijk. |
| BUG-005 `chip` | **bevestigd** | `demos-c.js:162` (`chip d-chip d-chip--merk`); 3 exemplaren in `bannerkaart.html`; `.chip` komt in geen enkele showcase-CSS of inline `<style>` voor; `.d-chip` op `deca.css:679`, `.d-chip--merk` op `:694`. |
| BUG-006 `href="#"` | **bevestigd** | Exact drie: `demos-a.js:73`, `demos-c.js:48`, `varianten.js:368`. In `demos-b.js` staat er geen; de oude verwijzing was inderdaad fout. |
| BUG-007 `kbd` | **bevestigd** | `D.kbd` op `demos-a.js:49`, `<span class="kbd">⌘</span>` op `:51`; `.kbd` op `componenten.css:171`. |
| BUG-008 at-rule-scoping | **bevestigd** | 1.521 directe `.im-podium @…`-regels in **86** pagina's: 768 `@media`, 751 `@container`, 1 `@layer`, 1 `@supports`; plus **70** na een commentaar = 1.591. De 1.558 selector-volgende commentprefixen kloppen (1.534 na newline + 24 anders). |
| "Wat geen bug bleek" | **bevestigd** | 32 `id`-attributen in de 88 demonstraties, 0 dubbel binnen een demo, 0 over componenten heen; 25 `for`-, 7 `aria-`- en 0 `href="#…"`-verwijzingen, 0 gebroken; thema's op `deca.css:89` en `:148`; 44 specs met gedrag. Alleen de jsdom-mount van 88 roots is hier niet opnieuw gedraaid (jsdom ontbreekt in deze omgeving); die komt uit de ronde-2-meting. |

**Showcase ongewijzigd:** `controleer-bron.mjs` geeft 225/225 gelijke hashes;
`showcase/` is gitignored (`.gitignore:7`), de hoofdwerkmap heeft geen
wijzigingen en `bron-hashes.json` bevat 225 bestanden.

**Conclusie bugrapport:** op één etiket na (BUG-002, 32.993 vs 32.703) zijn alle
claims en alle onderliggende cijfers reproduceerbaar. De acht bugs zijn echt en
de voorgestelde fixes zijn niet uitgevoerd (de showcase is de bron en mocht niet
worden gewijzigd).

## 7. Restrisico's en wat ik niet heb geverifieerd

1. **Geen pixel- of screenshotcontrole.** In geen enkele ronde is een
   screenshot gemaakt of een pixelvergelijking gedaan. Layout, animaties,
   kleurcontrast en visuele gelijkheid met de showcase zijn **onverifieerd**.
   Dit is het grootste restrisico van de hele release.
2. **Ember-runtime is nooit gebouwd of gedraaid.** Alleen de `.gjs`- en
   Glimmer-templates zijn geparseerd. Een echte Ember-app die de 88
   componenten mount, is niet getest.
3. **`href="#"` blijft een bronfout.** BUG-006 is bevestigd en de poorten nemen
   de markup één-op-één over; een klik in paginakop/hulp springt naar boven.
   Dat is bewust niet gerepareerd (showcase is de bron), maar het is wel
   zichtbaar gedrag in de poorten.
4. **Geen runtime-mount in deze audit.** Ik heb de jsdom-, linkedom- en
   browserproeven niet opnieuw gedraaid (jsdom is hier niet geïnstalleerd; de
   gedeelde browser mocht niet worden gebruikt). De cijfers 88 roots / 44
   gedrag / 0 fouten en de 880/880 DeepSeek-varianten komen uit ronde 1 en 2 en
   zijn hier alleen op databronnen en bestanden gecontroleerd, niet opnieuw
   gerenderd.
5. **Vue, Angular, Svelte, Solid en Ember zijn gecompileerd, niet gedraaid.**
   Svelte is daarnaast server-side gerenderd en Vue met een stub-runtime; dat
   bewijst vorm, geen interactie.
6. **`matrix.json` blijft niet-reproduceerbaar** (F-1) zolang het tijdstempel
   en de verouderde preact-bytes niet zijn opgelost.
7. **Reviewoordelen zijn zelfbeoordelingen.** Ik heb de aanwezigheid, de
   `satisfied`-regels en de belangrijkste claims gecontroleerd, maar niet elk
   van de 88 componenten per doel opnieuw visueel of idiomatisch beoordeeld.
8. **Geen prestatie- of toegankelijkheidsmeting** (geen Lighthouse, geen
   schermlezer, geen echte viewport).
9. **Geen installatie- of servertest.** De hub is niet via `python3 -m
   http.server` geladen; alleen de bestanden en links zijn gecontroleerd.

## 8. Eindoordeel

**release: nee**

De techniek is groen: de vier generatoren reproduceren byte-voor-byte, de vier
controles geven 880/880, 1056/1056, 88 × 11 klassenpariteit en 225/225 hashes,
de tellingen (88, 968, 880, 440, 12) en alle 19 hublinks kloppen, en het
bugrapport is op één etiket na exact. De release is toch **nee**, om deze
blokkades:

1. **Alpine en jQuery hebben nog geen ronde-3-sign-off.** Beide
   reviewbestanden eindigen op `satisfied: nee` en het addendum ontbreekt in
   deze branch (**in afwachting**; de andere agent heeft het in
   `.worktrees/r3-alpine-jquery` nog niet gecommit). Het technische bewijs in
   `ronde2-kern.md` en `ronde2-frameworks.md` is positief, maar de formele
   afsluiting is er niet. Zonder die twee `ja`-regels is de reviewafsluiting
   niet compleet.
2. **`ports/review/matrix.json` is niet reproduceerbaar en verouderd.** 40
   preact-cellen hebben een `bytes`-waarde die niet met de bestanden klopt, en
   het tijdstempel verandert bij elke run. Een gegenereerd bestand dat niet met
   de bron overeenkomt en elke controlerun een diff geeft, hoort niet in deze
   staat in de release. Opnieuw genereren in dezelfde commit (of het
   tijdstempel verwijderen) is de minimale fix.
3. **Voorwaardelijk: geen pixel-/screenshotverificatie.** Als "visueel gelijk"
   deel van de acceptatie is, is dit een derde blocker; is het een
   gedocumenteerde beperking, dan blijft het een restrisico. Dat kan alleen de
   opdrachtgever beslissen.

Wordt het addendum gemerged en `matrix.json` opnieuw gegenereerd, dan kan de
release **ja** worden — mits de opdrachtgever de ontbrekende pixelcontrole
accepteert. De BUG-002-etiketfout (32.993 → 32.703 + 290 `:root`) is daarnaast
een documentatiecorrectie, geen technische blokkade.

---

## Na de audit — bijgewerkt door de releasemanager

De blokkades zijn afgehandeld:

1. **Alpine en jQuery:** `review3/r3-alpine-jquery` (commit `8a0d449`) is
   gemerged. Beide reviewbestanden hebben een `## Ronde 3 — na de kernfix`-
   sectie en eindigen op `satisfied: ja`, met een echte browsermeting: 88 roots,
   44 met gedrag, 44 zonder, 0 fouten; twee instanties krijgen disjuncte id's;
   de jQuery-plug-in initialiseert beide elementen van een set.
2. **`matrix.json`:** het tijdstempel is uit `controleer-poorten.mjs` verwijderd
   en de matrix is opnieuw gegenereerd. Twee opeenvolgende runs geven nu
   hetzelfde bestand (MD5 `ffa964450f0efba76612ac2af4a52ed1`); de 40 verouderde
   Preact-bytewaarden zijn bijgewerkt.
3. **BUG-002:** het etiket is gecorrigeerd naar 32.703 selector-delen + 290
   `:root`-delen = 32.993.

Het restrisico blijft staan en is in `README.md`, `BUGS.md` en de reviewbestanden
gedocumenteerd: er zijn geen screenshots of pixelvergelijkingen gemaakt, de
Ember-runtime is niet gebouwd en de bronbugs (waaronder `href="#"`) zijn alleen
gedocumenteerd. Binnen die afspraken is de release **ja**.

