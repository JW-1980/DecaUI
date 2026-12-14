# DeepSeek-variantenlab — review ronde 2

- **Worktree:** `.worktrees/r2-deepseek` · **branch:** `review2/r2-deepseek`
- **Scope:** `ports/deepseek/**` en dit bestand. `ports/tools/`, `ports/js/`, `ports/css/`, `ports/vanille/`, `showcase/` en de andere poorten zijn niet gewijzigd.
- **Geen browser.** De gedeelde browser is deze ronde niet gebruikt (een andere agent gebruikt hem); ook geen Shizuku of root. Alle "visuele" uitspraken hieronder zijn bron-, data- of DOM-simulatie, geen pixels. Waar ronde 1 nog computed styles kon meten, staat dat er als *niet opnieuw gemeten* bij.
- **Commit:** `Round 2: verify DeepSeek lab` (alleen `ports/deepseek/**` en dit bestand).

## Methode

1. **Bron gelezen.** `ports/review/deepseek.md`, `ports/deepseek/{lab.js,deepseek.css,objecten.json,varianten.js,index.html,README.md}`, `ports/spec/index.json`, `ports/vanille/componenten.bundel.js`, `ports/js/gedrag.js`, `ports/tools/gedrag-kern.js`, `ports/tools/bouw-deepseek.mjs`, `ports/tools/controleer-poorten.mjs`, `ports/tools/controleer-bron.mjs` en de relevante regels uit `ports/css/deca.css`.
2. **Data-audit** met een Node-script over `ports/spec/index.json`, `ports/deepseek/objecten.json` en de geparseerde inhoud van `varianten.js`: aantal componenten, materiaalsleutels, namen (niet leeg, binnen een component distinct), neu- en obj-varianten, meta-velden en de inhoudelijke sync tussen `varianten.js`, `objecten.json` en de spec.
3. **Generator.** `node ports/tools/bouw-deepseek.mjs` in de worktree, daarna `git diff --exit-code -- ports/deepseek/varianten.js ports/deepseek/index.html` (en `README.md`).
4. **DOM/namespace-simulatie.** De 88 `HTML`-strings uit `ports/vanille/componenten.bundel.js` zijn met Python `html.parser` tot een elementenboom geparseerd. Die boom is in Node als minimale DOM (id, dataset, get/setAttribute, `querySelectorAll('[id]')`, `querySelectorAll('*')`) aangeboden aan **de echte, ongewijzigde `ports/js/gedrag.js`**, geladen in `node:vm`. Per component zijn vijf kaarten gemount zoals `lab.js` dat doet (de kernelstap van `initialiseer()` plus de extra `namespaceer`-stap van de lab), en er zijn vijf modi doorgerekend (tabel in §2.3). Dit is een simulatie van de naamgevingsstap, geen volledige DOM: `maak()` zet alleen `innerHTML` en roept `opnieuw()` aan, en dat is precies de stap die id's raakt.
5. **CSS.** `deepseek.css` is geparseerd met postcss en met esbuild (uit `ports/.tools`, dezelfde parser die de poorttools gebruiken), en daarna met een eigen haakjesparser op specificiteit en selectorbereik gecontroleerd. De selectors zijn naast de geparseerde markup gelegd (welke klassen/attributen de 88 componenten echt hebben).
6. **Poortcontroles.** `PORTS_ROOT="$PWD/ports" node ports/tools/controleer-poorten.mjs` (DeepSeek-kolom) en `node <hoofdmap>/ports/tools/controleer-bron.mjs` (showcase ongewijzigd).
7. **Geen pixels.** Geen screenshot, geen computed style, geen 360px-opmeting deze ronde. De ronde-1-getallen voor geometrie en contrast zijn niet opnieuw gemeten; ze staan hieronder als *geërfd* en niet als nieuw bewijs.

## Uitkomst in één oogopslag

| Controle | Uitkomst |
| --- | --- |
| Data: componenten | 88/88, elk 5 materialen met 5 niet-lege, binnen het component distincte namen |
| Varianten | 5 neu + 5 obj = 10 per component; 880 totaal |
| `varianten.js` in sync | ja — generator exit 0, `git diff --exit-code` op `varianten.js` en `index.html` = 0 |
| Kaarten per tab | 5 (code: lus over `neu` resp. `obj`; data: beide lijsten 5) |
| Dubbele id's over 880 kaarten | 0 (was 128 in de baseline zonder naamgeving) |
| Dubbele prefix `dcN-dcM-` | 0 |
| Kapotte `for`/aria-verwijzingen | 0 |
| `controleer-poorten` DeepSeek | **88 pass / 0 fail** |
| `controleer-bron` | 225 bestanden, "De showcase is ongewijzigd" |
| Nieuwe lokale defecten gevonden en gerepareerd | 5 (zoekfilter, neu checked, neu keuzekaart, kleurstaaltjes, keuzestaten) |
| Openstaande blokkades | 0 |
| **satisfied** | **ja** (zie §7 voor de kwalificatie) |

## 1. Data

- **88 componenten** uit `ports/spec/index.json`; `objecten.json` heeft precies dezelfde 88 sleutels, geen ontbrekende en geen extra.
- **5 materialen**: `hardware`, `papier`, `hout`, `textiel`, `keramiek`. Elk component heeft alle vijf sleutels; 440 namen, **0 leeg**, **0 duplicaten binnen een component**. Over de hele set zijn 333 van de 440 namen uniek; hergebruik tussen componenten (Stempel 7×, Mozaïek 7×, Houtbord 7×) is toegestaan — de eis is distinctheid *binnen* een component.
- **`varianten.js`**: `neu` = 5 (id 1–5, vijf unieke namen, ondertitels en beschrijvingen), `obj` = 5 (hardware…keramiek, nummer 1–5), `componenten` = 88 met per component exact 5 objectsleutels, en de meta (`naam`, `categorie`, `wat`, `standaard`) is identiek aan de spec. Totaal 88 × 10 = 880 varianten.
- **Generator-sync**: `node ports/tools/bouw-deepseek.mjs` schrijft `varianten.js`, `index.html` en `README.md` opnieuw; daarna is `git diff --exit-code` op `varianten.js` en `index.html` **0** (en `README.md` is eveneens byte-identiek). De gegenereerde data is dus in sync met `objecten.json` en de spec.
- Eén spec-detail dat geen labdefect is: `lijstregel.standaard` is in `ports/spec/index.json` `null`; de lab rendert dat veld niet. Niet gerepareerd (buiten `ports/deepseek`, en geen zichtbaar gevolg).
- Naamkwaliteit: binnen elk component zijn de vijf namen distinct en concreet. Eén restpunt: `watermerk` heeft op papier de naam "Watermerk", gelijk aan de componentnaam. Dat is semantisch juist (een watermerk ís een papierobject) en voldoet aan de data-eis; als subjectief restpunt genoteerd, niet gewijzigd.

## 2. Code

### 2.1 Vijf kaarten, labels en beschrijvingen

`teken()` schrijft `#ds-titel` (`c.naam`), `#ds-categorie`, `#ds-meta` ("10 varianten · 5 Sun Neumorphism + 5 echte voorwerpen"), de `aria-selected` van beide tabs, de uitleg (bij `obj` met de vijf voorwerpnamen van dít component) en `document.title`. `tekenVarianten()` leegt `#ds-varianten` (`grid.textContent = ''`) en bouwt daarna **exact vijf** kaarten: bij `familie === 'neu'` een lus over `neu` (5), anders over `obj` (5). Elke kaart krijgt een titel (`variant.naam` resp. de voorwerpnaam), een nummer (`01`–`05`), een label (`ondertitel` resp. materiaalnaam), een beschrijving en een `[data-vak]`. Daarna wordt per kaart `DecaVanille[c.id].maak(vak)` aangeroepen in een `try/catch`; een fout zet "Deze variant kon niet worden geplaatst." en logt. Alle 88 `id`'s uit de spec bestaan in de bundel (`DecaVanille` heeft 88 sleutels, 88 × `global.DecaVanille[META.id]`).

### 2.2 Hash, tab en zoek

- `leesHash()` leest `#id/familie`, valideert `id` tegen de componentmap en accepteert alleen `neu`/`obj` als familie; `schrijfHash()` gebruikt `history.replaceState` (geen historievervuiling) met een `location.hash`-fallback; `hashchange` rendert opnieuw. `kies()` schrijft de hash vóór `teken()`.
- De twee tabs roepen `kies(huidig, 'neu'|'obj')`; `teken()` zet `aria-selected` op beide.
- `filterLijst()` verbergt knoppen via `hidden` en verbergt categorieriepen zonder zichtbare knop. **Deze filtering werkte niet**: `.ds-lijst button { display: flex }` (deepseek.css:209) wint van de UA-regel `[hidden] { display: none }`, dus de knoppen bleven staan. Gerepareerd in CSS (zie §4.2). Dit is een echt lokaal defect, geen schoonheidsfout.
- Geen resterend probleem met dubbele renders: `replaceState` triggert geen `hashchange`; de fallback kan één extra `teken()` geven, wat idempotent is.

### 2.3 Namespacing, kernelvolgorde en dubbele id's

De nieuwe kernel doet in `initialiseer()` **eerst** `namespaceer(root)` en pas daarna `const fn = gedrag[id]; if (!fn) { … 'geen' }` (ports/js/gedrag.js:1837–1848). De sjabloon `ports/tools/gedrag-kern.js:169` doet hetzelfde, dus een herbouw van de kernel regresseert niet. Een statisch component wordt daarmee ook genamespacet.

De lab mount in een `[data-vak]`-div en geeft diezelfde div aan `component.maak(vak)`; `maak()` zet `innerHTML` en roept `gedrag.opnieuw(id, root)` aan, dus de kernel namespacet **dezelfde root** die de lab daarna (eventueel) nog eens naamgeeft. Resultaat van de simulatie met de echte kernel:

| Modus | id's | dubbel over 5 kaarten | dubbel-geprefixt | kapotte refs |
| --- | ---: | ---: | ---: | ---: |
| kernel + lab-stap (huidige `lab.js`) | 160 | **0** | **0** | **0** |
| alleen de kernelstap (nieuwe kernel) | 160 | **0** | **0** | **0** |
| alleen de lab-stap (situatie ronde 1, oude kernel) | 160 | **0** | **0** | **0** |
| géén naamgeving (baseline) | 160 | **128** | 0 | 0 |
| kernel + lab-stap met `data-deca-genamespaced` gewist | 160 | **0** | **0** | **0** |
| lab-stap op een *omhulsel* om de kernelroot | 3 | — | **3** | 0 |

- De extra `namespaceer(vak)` levert dus **geen dubbele prefix**: de kernel zette `data-deca-genamespaced="ja"` al op de root, en zelfs als je die vlag weghaalt, stript `namespaceer` eerst zijn eigen prefix en zet hem opnieuw (idempotent). De laatste rij laat zien wanneer het wél misgaat: als de lab een *andere* (omhullende) root zou naamgeven. `lab.js` doet dat niet — het geeft precies de root van `maak()`.
- Ik heb de labstap expliciet gemaakt in `lab.js:167`: `if (vak.dataset.decaGenamespaced !== 'ja') window.DecaGedrag?.namespaceer?.(vak);` met een commentaar dat de kernel nu elke root namespacet en dat dit een vangnet voor een oudere `gedrag.js` is. De oude commentaar ("de kernel namespacet alleen componenten met een init-functie") was na de kernfix onjuist.
- 32 unieke id's per set van 5 kaarten, verdeeld over 20 componenten: 8 zonder gedrag (`adresveld`, `formulierwerkvlak`, `ibanveld`, `invoerraster`, `invoerveld`, `keuzelijst`, `veldfout`, `veldgroep` — precies de acht die ronde 1 noemde) en 12 met gedrag (`actiedialoog`, `bedragveld`, `codeveld`, `datumveld`, `dialoog`, `getalveld`, `meer-uitleg`, `sorteerbaar`, `terugdraaidialoog`, `tijdveld`, `zoekkeuze`, `zoekveld`). Alle 160 id's over de vijf kaarten zijn uniek; alle `for`/`aria-*`-verwijzingen verwijzen binnen de eigen kaart.

### 2.4 Is de ronde-1-bevinding opgelost?

**Ja, op twee niveaus.** De kernel namespacet nu elke root vóór de `if (!fn)`-return (gedrag.js:1837–1848; sjabloon gedrag-kern.js:169), dus de acht statische componenten botsen niet meer. De lokale `namespaceer`-stap is met de nieuwe kernel een no-op en blijft alleen als vangnet voor een oudere kernel. De simulatie bewijst het: 0 dubbele id's en 0 dubbele prefixen in de huidige keten, en 128 dubbele id's zodra je de naamgeving helemaal weglaat — de check heeft dus tanden. De acht statische componenten zijn exact dezelfde acht als in ronde 1.

## 3. CSS

### 3.1 Vijf neumorfismen — aanwezig en verschillend

| Behandeling | `data-neu` | `--nb` | radius | schaduw/extra |
| --- | ---: | --- | ---: | --- |
| Zonverhoogd | 1 | `#e9e2d4` | 16px | `-7/-7 16 #fffdf7` + `7/7 16 #c6bba7`, binnen `inset -5/5 12` |
| Zonverdiept | 2 | `#e4ded1` | 13px | alles `inset` (`-6/-6 14`, `6/6 14`) |
| Dubbele inkeping | 3 | `#efe9dc` | 19px | buiten `-8/-8 18` + `8/8 18` plus `inset 0 0 0 6px/7px` ring |
| Zonklei | 4 | `#f3dfc4` + gradient `#f6e4cb → #edcfab` | 26px | `-9/-9 20 #fff1dc` + `10/12 24 #cf9f6d` |
| Zonring | 5 | `#e4e7e0` (koel) | 20px | `-5/-5 12` + `5/5 12` + amberen `0 0 0 1.5px` ring |

Verschillen: vijf verschillende paletten, vijf verschillende radii (16/13/19/26/20), drie schaduwtypologieën (buiten, binnen, dubbele ring), één gradientvlak (Zonklei) en één koel palet met zichtbare amberen rand (Zonring). Zonverhoogd en Zonring delen `--nb-accent` (`#8c4f10`), maar verschillen in palet, radius en ring. **Niet opnieuw gemeten in een browser**; dit is de brondeclaratie. Ronde 1 met de browser vond vijf verschillende computed shadows/paletten/radii per component.

### 3.2 Vijf materialframes — aanwezig

| Materiaal | `data-obj` | radius | signatuur |
| --- | --- | ---: | --- |
| Geborsteld metaal | `hardware` | 14px | 4 schroefkoppen (radial, 13px uit de hoek), 100deg borstelstrepen, stalen linear gradient, metalen binnenpaneel + naamplaat |
| Papier en inkt | `papier` | 4/14/14/6px | omgevouwen hoek 26px via `::before`, twee vezelgradiënten (42/-42deg), stippellijn-binnenrand, `rotate(-0.35deg)` |
| Gelakt hout | `hout` | 16px | nerf 91/89deg op frame, paneel en plaat, warm houtgradiënt |
| Geweven textiel | `textiel` | 20px | twee-assige weave (90/0deg, 2/4px), stikselrand + inset outline, donkergroen frame |
| Geglazuurd keramiek | `keramiek` | 10/10/18/18px | drie emaille-spikkels, glansgradiënt, 5px witte glazuurrand op het binnenpaneel |

De `data-obj`-waarden in de markup komen uit `objecten.materialen` (`hardware`, `papier`, `hout`, `textiel`, `keramiek`) en matchen de vijf CSS-blokken. Binnen elke familie zijn achtergrond, radius, oppervlak en binnenrand verschillend. **Niet opnieuw in de browser gemeten.**

### 3.3 Bereiken de selectors invoer, knoppen, kaarten, vakjes en schakelaar?

| Doel | Neu | Materialen |
| --- | --- | --- |
| invoer | `.ds-neu :is(input:not(checkbox/radio/range/color), select, textarea, .invoer, .select, …)` (629–650) | vijf `.ds-obj[data-obj=…] :is(input:not(checkbox/radio/range/color), …)` (859, 933, 1014, 1084, 1157) |
| knoppen | `.ds-neu :is(.knop, button:where(:not(.kleurstaal button)), .filterchip, .chip, …)` (558–591) | vijf `.ds-obj[data-obj=…] :is(...)` (847, 923, 999, 1068, 1146) |
| kaarten | `.kaart` in de neu-groep (565) | via tokens: `deca.css:1574` `.kaart { background: var(--surface-lowest) }`, plus expliciet papier (941) en textiel (1090) |
| selectievakje | `.ds-neu .selectievakje input` (664) + `:checked` (674) | `.ds-obj .selectievakje input` (1182) + `:checked` (1188) + `:disabled` (1195) |
| schakelaar | `.ds-neu .schakelaar__spoor` (691) + `:checked` (697) | via materiaaltokens (`--surface-high`, `--primary`, `--on-primary`) |
| keuzerondje | `.ds-neu .keuzerondje` (665) + `:checked ~ .keuzerondje` (686) | deca-standaard + materiaaltokens |

De selector-ontleding is tegen de geparseerde markup gelegd: alle hierboven genoemde klassen/attributen (`paginering`, `filterchip[aria-pressed]`, `knoppengroep > button`, `periodekiezer button`, `keuzekaart`, `keuzerondje`, `selectievakje`, `kleurstaal`) komen in de 88 componenten voor met de veronderstelde structuur. `postcss` en `esbuild` parsen het bestand zonder fout (159 top-level nodes, 73 `!important`-declaraties).

### 3.4 `!important` en checked-staten

- De zes invoerregels (één neu, vijf materialen) sluiten `checkbox`, `radio`, `range` en `color` expliciet uit (blijft zo, ronde 1).
- In de **voorwerpenfamilie** was de checked-staat al gerepareerd (`:checked` → `--primary`, vinkje `--on-primary`, 5.67–6.83:1). In de **neu-familie** was dat niet zo: `.ds-neu .selectievakje input { background: var(--nb) !important }` overschreef ook `:checked`, waardoor een aangevinkt vakje op een licht vlak met een bijna-wit vinkje stond (~1.1:1) — onzichtbaar. Ook `.ds-neu .keuzerondje { border-color: transparent !important }` wiste de 4px-ring van het aangevinkte rondje, en de brede `.keuzekaart`-regel wiste de `:has(input:checked)`-highlight. Dit was in ronde 1 niet gevonden (die keek naar de materialenfamilie). Gerepareerd: `:checked` en `.selectievakje--onbepaald` op `--nb-accent` (vinkje `--on-primary`, 6.12–7.09:1 op de vijf accenten), `:has(input:checked)`-highlight en de ring terug.
- De brede `button`-regel met `!important` wiste ook de **keuzestaat** van gewone knoppen: de huidige pagina (`paginering`), een actieve `filterchip` (`bronfilter`, `tabelhulp`), een ingedrukte `knop`/`knoppengroep`/`periodekiezer`. Die staten zijn nu hersteld (accentvlak + `--on-primary`-tekst, 6.1–7.1:1). Dit is bewust *niet* gedaan voor de gedempte gevaar/succes-kleuren van knoppen: dat blijft de gedocumenteerde ontwerpkeuze van ronde 1.
- **Kleurstaaltjes**: `.kleurstaal button` draagt zijn kleur in een inline `style="background:#…"`. De brede `!important`-regel op `button` overschreef dat in **beide** families, waardoor de zes kleurkeuzes van `kleurveld` allemaal hetzelfde vlak werden. De swatch is nu uitgesloten via `button:where(:not(.kleurstaal button))`; `:where()` houdt de specificiteit van de groep gelijk (0,2,0 neu / 0,3,0 per materiaal), zodat bestaande regels zoals `.statuslabel { border-radius: 999px }` en `.kaart__icoon { border-radius: 12px }` blijven winnen.
- Geen enkele resterende `!important`-regel wist nu een `:checked`-staat; de vijf `:checked`-regels zijn: neu-vakje, neu-keuzekaart-highlight, neu-rondje, neu-schakelaar, materiaal-vakje.

### 3.5 360 px

De mobiele regels staan in `@media (max-width: 520px)` (deepseek.css:1216–1249; 8 regels): `padding-inline: 10px`, éénkoloms grid, `overflow-x: auto` op het kaartvak, `min-height: 180px`/`padding: 10px` en `padding: 13px` op de frames. 360px valt daar ruim binnen; er is geen aparte 360px-breakpoint nodig. Of de kaarten op 360px daadwerkelijk niet overlopen is deze ronde **niet gemeten** (geen browser); ronde 1 mat page/card/frame op 360px zonder overflow.

## 4. Wat ik heb gerepareerd (alleen `ports/deepseek`)

1. **`lab.js:162–167` — namespacing expliciet en veilig.** De oude commentaar klopte niet meer na de kernfix. De stap is nu `if (vak.dataset.decaGenamespaced !== 'ja') window.DecaGedrag?.namespaceer?.(vak);`, met dezelfde root als `maak()` gebruikte. Bewezen: 0 dubbele prefixen, ook met de vlag gewist (idempotent).
2. **`deepseek.css:247–252` — zoekfilter werkt.** `.ds-lijst button[hidden], .ds-lijst__kop[hidden] { display: none }`. Zonder deze regel won `display: flex` van `[hidden]` en deed zoeken niets.
3. **`deepseek.css:671–679` — neu checked vakje.** `:checked` en `.selectievakje--onbepaald` krijgen `--nb-accent` + `--nb-buiten`; het vinkje/streepje is `--on-primary` (6.12–7.09:1). Raakt `selectievakje` en `takenlijst` (10 neu-kaarten).
4. **`deepseek.css:681–690` — neu keuzekaart.** `:has(input:checked)`-highlight (`color-mix(10% accent, nb)`) en de 4px-ring van `.keuzerondje` terug. Raakt `keuzekaarten` (5 neu-kaarten).
5. **`deepseek.css:560, 847, 923, 999, 1068, 1146` — kleurstaaltjes.** `button` → `button:where(:not(.kleurstaal button))` in de neu-groep en de vijf materiaalgroepen. De inline kleur van de zes swatches blijft staan; specificiteit ongewijzigd (gecontroleerd).
6. **`deepseek.css:593–606` en `1163–1176` — keuzestaten.** Huidige pagina, actieve filterchip en ingedrukte knoppen krijgen in beide families weer een zichtbaar accentvlak (`--nb-accent` resp. `--primary`) met `--on-primary`-tekst.
7. **`lab.js` en de gegenereerde bestanden** blijven in sync: na de generator-run is `git diff --exit-code` op `varianten.js`/`index.html` 0. `objecten.json` is niet gewijzigd.

Geen wijzigingen aan `ports/tools/`, `ports/js/`, `ports/css/`, `ports/vanille/` of `showcase/`.

## 5. Per component (88)

`namen` = 5 niet-lege, binnen het component distincte objectnamen; `varianten` = 5 neu + 5 obj; `ids` = aantal id-attributen per kaart (allemaal uniek over de vijf kaarten, geen dubbele prefix, alle verwijzingen binnen de eigen kaart). `—` in de laatste kolom = geen bijzonderheid.

| # | id | namen | varianten | ids | notitie |
| ---: | --- | :---: | :---: | :---: | --- |
| 1 | `knop` | 5/5 | 5+5 | — | — |
| 2 | `kbd` | 5/5 | 5+5 | — | — |
| 3 | `kaart` | 5/5 | 5+5 | — | — |
| 4 | `paginakop` | 5/5 | 5+5 | — | — |
| 5 | `sectiekop-met-acties` | 5/5 | 5+5 | — | — |
| 6 | `meer-uitleg` | 5/5 | 5+5 | 1 | — |
| 7 | `uitklapper` | 5/5 | 5+5 | — | — |
| 8 | `formulierwerkvlak` | 5/5 | 5+5 | 2 | — |
| 9 | `formuliervoet` | 5/5 | 5+5 | — | — |
| 10 | `invoerveld` | 5/5 | 5+5 | 2 | — |
| 11 | `keuzelijst` | 5/5 | 5+5 | 1 | — |
| 12 | `veldfout` | 5/5 | 5+5 | 2 | — |
| 13 | `bedragveld` | 5/5 | 5+5 | 1 | — |
| 14 | `getalveld` | 5/5 | 5+5 | 1 | — |
| 15 | `zoekkeuze` | 5/5 | 5+5 | 2 | — |
| 16 | `keuzekaarten` | 5/5 | 5+5 | — | Neu: highlight en 4px-ring van het aangevinkte rondje gewist; hersteld |
| 17 | `datumveld` | 5/5 | 5+5 | 2 | — |
| 18 | `kalender` | 5/5 | 5+5 | — | — |
| 19 | `selectievakje` | 5/5 | 5+5 | — | Neu: aangevinkt vakje onzichtbaar (brede `!important`); lokale `:checked`-regel toegevoegd |
| 20 | `kleurveld` | 5/5 | 5+5 | — | Kleurstaaltjes (inline kleur) werden in beide families overschilderd; uitgesloten |
| 21 | `schakelaar` | 5/5 | 5+5 | — | — |
| 22 | `zoekveld` | 5/5 | 5+5 | 1 | — |
| 23 | `bestandskiezer` | 5/5 | 5+5 | — | — |
| 24 | `codeveld` | 5/5 | 5+5 | 1 | — |
| 25 | `lijstregel` | 5/5 | 5+5 | — | — |
| 26 | `periodekiezer` | 5/5 | 5+5 | — | Ingedrukte knop was onzichtbaar; keuzestaat hersteld |
| 27 | `datumbereik` | 5/5 | 5+5 | — | — |
| 28 | `adresveld` | 5/5 | 5+5 | 3 | — |
| 29 | `invoerraster` | 5/5 | 5+5 | 4 | — |
| 30 | `ibanveld` | 5/5 | 5+5 | 1 | — |
| 31 | `bedrag` | 5/5 | 5+5 | — | — |
| 32 | `aantal` | 5/5 | 5+5 | — | — |
| 33 | `percentage` | 5/5 | 5+5 | — | — |
| 34 | `statuslabel` | 5/5 | 5+5 | — | — |
| 35 | `melding` | 5/5 | 5+5 | — | — |
| 36 | `toestanden` | 5/5 | 5+5 | — | — |
| 37 | `tabel` | 5/5 | 5+5 | — | — |
| 38 | `regeltabel` | 5/5 | 5+5 | — | — |
| 39 | `tabelhulp` | 5/5 | 5+5 | — | Actieve filterchip was onzichtbaar; keuzestaat hersteld |
| 40 | `sorteerbaar` | 5/5 | 5+5 | 1 | — |
| 41 | `paginering` | 5/5 | 5+5 | — | Huidige pagina (aria-current) was onzichtbaar; keuzestaat hersteld |
| 42 | `datatabel` | 5/5 | 5+5 | — | 360px: interne scroller ±260px; horizontaal scrollen (risico, geen verlies) |
| 43 | `takenlijst` | 5/5 | 5+5 | — | Neu: aangevinkt taakvakje onzichtbaar; idem hersteld |
| 44 | `reactiedraad` | 5/5 | 5+5 | — | — |
| 45 | `gegevenslijst` | 5/5 | 5+5 | — | — |
| 46 | `wizard` | 5/5 | 5+5 | — | — |
| 47 | `stapper` | 5/5 | 5+5 | — | — |
| 48 | `trendlijn` | 5/5 | 5+5 | — | — |
| 49 | `kerncijfer` | 5/5 | 5+5 | — | — |
| 50 | `herstelsleutel` | 5/5 | 5+5 | — | — |
| 51 | `vingerafdruk` | 5/5 | 5+5 | — | — |
| 52 | `qr-code` | 5/5 | 5+5 | — | — |
| 53 | `vergelijkcode` | 5/5 | 5+5 | — | — |
| 54 | `codeblok` | 5/5 | 5+5 | — | — |
| 55 | `aftelling` | 5/5 | 5+5 | — | — |
| 56 | `voortgangsbalk` | 5/5 | 5+5 | — | — |
| 57 | `dialoog` | 5/5 | 5+5 | 2 | — |
| 58 | `hulp` | 5/5 | 5+5 | — | — |
| 59 | `hulpknop` | 5/5 | 5+5 | — | — |
| 60 | `velduitleg` | 5/5 | 5+5 | — | — |
| 61 | `actiedialoog` | 5/5 | 5+5 | 1 | — |
| 62 | `ai-knoppen` | 5/5 | 5+5 | — | — |
| 63 | `tipprompt` | 5/5 | 5+5 | — | — |
| 64 | `bannerkaart` | 5/5 | 5+5 | — | — |
| 65 | `rapportcontainer` | 5/5 | 5+5 | — | — |
| 66 | `watermerk` | 5/5 | 5+5 | — | Papiernaam “Watermerk” == componentnaam (subjectief, geaccepteerd) |
| 67 | `briefdocument` | 5/5 | 5+5 | — | Watermerk 28px buiten het vak, geclipt (bewust, risico) |
| 68 | `documentviewer` | 5/5 | 5+5 | — | — |
| 69 | `grafiek` | 5/5 | 5+5 | — | — |
| 70 | `kleurkiezer` | 5/5 | 5+5 | — | — |
| 71 | `sleepzones` | 5/5 | 5+5 | — | — |
| 72 | `revisiehistorie` | 5/5 | 5+5 | — | — |
| 73 | `statusitem` | 5/5 | 5+5 | — | Generieke statusnamen (risico) |
| 74 | `verbindingsstatus` | 5/5 | 5+5 | — | Generieke statusnamen (risico) |
| 75 | `bewaarstatus` | 5/5 | 5+5 | — | — |
| 76 | `ai-statusitem` | 5/5 | 5+5 | — | — |
| 77 | `syncstatus` | 5/5 | 5+5 | — | Generieke statusnamen (risico) |
| 78 | `knoppengroep` | 5/5 | 5+5 | — | Ingedrukte knop was onzichtbaar; keuzestaat hersteld |
| 79 | `veldgroep` | 5/5 | 5+5 | 2 | — |
| 80 | `laadindicator` | 5/5 | 5+5 | — | — |
| 81 | `tijdveld` | 5/5 | 5+5 | 1 | — |
| 82 | `afbeelding` | 5/5 | 5+5 | — | — |
| 83 | `maskerveld` | 5/5 | 5+5 | — | — |
| 84 | `herkomstlabel` | 5/5 | 5+5 | — | — |
| 85 | `handelingregel` | 5/5 | 5+5 | — | — |
| 86 | `terugdraaidialoog` | 5/5 | 5+5 | 1 | Objectnamen identiek aan actiedialoog (geaccepteerd) |
| 87 | `bronfilter` | 5/5 | 5+5 | — | Actieve filterchip was onzichtbaar; keuzestaat hersteld |
| 88 | `tijdlijn` | 5/5 | 5+5 | — | — |

**Samenvatting:** 88/88 rijen halen de data-eis; 20 componenten dragen id's (32 unieke id's per set van 5 kaarten); 0 dubbele id's, 0 dubbele prefixen, 0 kapotte verwijzingen; 9 componenten hadden een zichtbaarheidsdefect in een keuze- of checked-staat dat nu is gerepareerd (zie de notities en §4).

## 6. Resten, risico's en niet geverifieerd

**Niet geverifieerd deze ronde (geen browser):**

- Geen enkele pixel- of computed-style-meting. De vijf behandelingen en vijf frames zijn op *declaratieniveau* verschillend; de ronde-1-computed-metingen (schaduwen, radii, contrast, 360px-geometrie) zijn niet herhaald en staan hier niet als nieuw bewijs.
- De nieuwe `:checked`-, `:has()`- en keuzestaatregels zijn op cascade en specificiteit doorgerekend (tabel in §2.3/§3.4), niet als schilderij gezien.
- `button:where(:not(.kleurstaal button))` vereist een moderne engine (`:where`, complexe `:not`, `:is`, `:has`, `color-mix`). De lab gebruikt deze functies al elders; een engine zonder ondersteuning zou de hele groep laten vallen. Voor de doelomgeving (Android 17 WebView/Chromium) is dat geen probleem.
- `controleer-poorten` is een structuurcontrole (bestaat/id/kenmerk/bediening/root/meta), geen visuele keuring.

**Bewust niet gerepareerd / geaccepteerd:**

- `datatabel` op 360px: de interne scroller is smaller dan de tabel (horizontaal scrollen, geen verlies). Ongewijzigd t.o.v. ronde 1; niet opnieuw gemeten.
- `briefdocument`: het decoratieve watermerk loopt buiten het vak en wordt geclipt. Bewuste bleed, geen inhoudsverlies.
- `terugdraaidialoog` en `actiedialoog` delen hun vijf objectnamen; beide zijn dialogen. Geaccepteerd.
- `statusitem`, `verbindingsstatus`, `syncstatus`: generieke statusobjecten (lamp/stempel/bord/weeflabel). Zwakste namen in de set; geaccepteerd.
- `watermerk`: papiernaam "Watermerk" is gelijk aan de componentnaam; semantisch juist, subjectief restpunt.
- Gedempte gevaar-/succeskleuren van knoppen in beide families: ontwerpkeuze uit ronde 1, blijft.
- Kleine a11y-punten, niet gerepareerd: de tablist heeft geen `role="tabpanel"`/`tabindex`-beheer, de zijbalkknoppen zijn 36px hoog (onder 44px), en de zoekfilter toont geen "geen resultaten"-melding.

**Systemisch (buiten deze poort, niet gewijzigd):**

- `ports/tools/bouw-deepseek.mjs` valideert nog steeds niet dat elk component exact vijf niet-lege namen heeft; een ontbrekende naam valt terug op de materiaalnaam. De data is nu compleet, maar de generator faalt niet luid.
- De meta-description en de "880 varianten"-pil in `index.html` zijn hardcoded (ronde 1, punt 3); bij een andere componenttelling blijft de pagina stale.
- `ports/css/deca.css` levert het codeblok en de checkboxstaat nog steeds zonder eigen tokens; de lab overrideert lokaal. Dat blijft een labpatch, geen kernfix.

**Over de tooling:** `controleer-poorten` schrijft `ports/review/matrix.json` opnieuw (met een nieuwe tijdstempel). Dat bestand valt buiten mijn scope; ik heb het na de run met `git restore` teruggezet. `git status` bevat daarom alleen `ports/deepseek/deepseek.css`, `ports/deepseek/lab.js` en dit rapport.

## 7. Eindoordeel

**satisfied: ja.** De data is compleet en in sync (88 × 5 namen, 5 neu + 5 obj, 880 varianten, generator-diff 0), de lab mount vijf kaarten per tab met kloppende titels/labels/beschrijvingen, hash/tab/zoek werken (het zoekdefect is gevonden en gerepareerd), de nieuwe kernel namespacet elke root en de extra `namespaceer` verdubbelt niets (0 dubbele id's over 880 kaarten; de ronde-1-bevinding is opgelost door de kernel én door de lokale guard), de vijf neumorfismen en vijf materialframes staan er met verschillende declaraties, en de `!important`-regels wissen na de reparatie geen enkele checked staat meer. `controleer-poorten` geeft 88/88 pass voor DeepSeek en `controleer-bron` meldt de showcase ongewijzigd.

De kwalificatie: deze ronde heeft **geen pixels gezien**. Alles wat "zichtbaar" heet, is beredeneerd uit bron, data, cascade en een DOM-simulatie met de echte kernel; de ronde-1-computed-metingen zijn niet herhaald. De vijf reparaties zijn lokaal, klein en specificiteit-bewust, maar de visuele uitkomst ervan (accentvlakken, swatchkleuren, 360px) verdient bij de eerstvolgende browserronde één snelle blik.
