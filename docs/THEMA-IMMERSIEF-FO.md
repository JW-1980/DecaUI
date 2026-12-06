# Thema's en immersieve componenten — functioneel ontwerp (THEMA-IMMERSIEF-1)

**Status.** Contract en themalaag `GEBOUWD` in `packages/ui/src/tokens.css` (25-11-2026); de immersieve varianten zelf
blijven `ONTWERP` (catalogus `docs/componenten.html`, bronnen in `tools/componenten/immersief/`). De instelling
*Immersie* in §8 is een voorstel met status `ONTWERP`.
**Besluit.** THEMA-IMMERSIEF-1 (`docs/BESLUITEN.md`): het principe is een besluit van de operator (25-11-2026, het citaat
in §1); de uitwerking in dit ontwerp is van de regisseur namens de operator, ter bevestiging (THEMA-IMMERSIEF-2). Vult
THEMA-1e en THEMA-1f aan. De open vragen staan in §10.
**Raakt.** `packages/ui/src/tokens.css`, `apps/web/src/app/kleurcontrast.ts`, `apps/web/src/paginas/EigenThemaKaart.tsx`,
`design/DESIGN.md` §3.6.

## 1. Aanleiding en principe

De componentcatalogus heeft sinds 25-11-2026 69 componenten met elk acht immersieve varianten: verlopen, gloed,
matglas en beweging bovenop het lichte standaardpalet. De operator schreef op 25-11-2026:

> "Also think about our theming feature and make it compatible with these new immersive standardized components. The
> components always go above the the theming. So don't make big changes to the (immersive) standardized components but
> make the changes to the theming feature"

**Principe: het component gaat boven het thema.** Een immersief component houdt zijn ontwerp (vorm, maat, effect en
beweging). De themafunctie past zich aan:

1. het thema **levert** de kleuren die het component nodig heeft (immersietokens, §3.2), afgeleid van zijn eigen
   kleurtokens, zodat elk vast thema en het eigen thema met het component samengaat;
2. het thema **wijkt**: zijn eigen effectregels (verloop, schaduw, optillen, verschijnen) gelden niet binnen het
   component, zodat effecten niet stapelen (§4);
3. **alleen toegankelijkheid en de voorkeuren van de gebruiker** gaan boven het component: glas uit, Hoog contrast,
   minder doorzichtigheid, geforceerde systeemkleuren, de animatievoorkeur en afdrukken zetten de effecten uit (§5).
   Dat is de enige plek waar het thema boven het component gaat, omdat het anders een eigen keuze van de gebruiker
   of een wettelijke toegankelijkheidseis (WCAG 2.1 §1.4.3, §1.4.11, §2.3.3) zou overrulen.

## 2. Waar thema en immersieve laag botsten (inventaris 25-11-2026)

De inventaris is met een script over de 74 bronbestanden van `tools/componenten/immersief/` gemaakt (geteld, niet
geschat).

| Botsing | Bewijs | Gevolg zonder deze wijziging |
|---|---|---|
| **Effecten stapelen.** De thema's *Levendig*, *Verloop Licht* en *Nocturne Ledger* zetten effecten op `[data-kaart]`, `.bg-primary`, knoppen, tabelrijen en vensters | `tokens.css`, blokken *Effecten van het thema Levendig*, *Verlopen en diepte per thema (THEMA-3c)* en *Effecten van de thema's Verloop Licht en Nocturne Ledger*; in Chromium krijgt een gewone kaart in *Levendig* `linear-gradient(90deg, rgb(75, 43, 179), rgb(15, 110, 120))` (`e2e/immersief.spec.ts`) | Een immersieve kaart met een eigen accentrand of gloed krijgt er de themaband, de kaartschaduw en het optillen bij; een immersieve knop krijgt het lopende themaverloop over zijn eigen verloop |
| **Vaste lichte kleuren op een donker thema** | `#fff` 135×, `#316bf3` 98×, `#00288e` 47×, `#7c3aed` 31×, lichte tinten (`#eef3ff`, `#f3f6ff`, `#f6f8ff`, `#f7f9ff`, `#eef2ff`, `#f1f5ff`, `#dfe8ff`, `#dbe6ff`), 175× `rgba()`, waarvan het meest `rgba(49,107,243,.14)` (gloed) en `rgba(255,255,255,.75)` (glas) | Een vaste kleur volgt geen enkel thema: lichte vlekken in *Donker*, *Marine*, *Nocturne* en *Hoog contrast*. Een stylesheet kan een vaste kleur niet hertinten; alleen een token kan dat |
| **Matglas tegenover de glasvoorkeur en Hoog contrast** | 10× `backdrop-filter` in 5 varianten (`statusbalk`, `bovenbalk`, `deel-b` kop van een tabel, voet, sluier), telkens met een vaste doorschijnende witte kleur; de bestaande glasregels werken alleen op `.glas-paneel` en `.glas-deklaag` | Glas uit, Hoog contrast, minder doorzichtigheid en geforceerde kleuren zouden het glas van een immersief component niet uitzetten |
| **Beweging tegenover de animatievoorkeur** | 328 `@keyframes`, 85× `infinite`, 31× `@property`; de catalogus volgt `prefers-reduced-motion` (`runtime.mjs`), de app volgt bewust haar eigen schakelaar (ANIM-1, besluit operator 09-11-2026); de aanwijshaken `data-im-tilt` en `data-im-magneet` zetten `--rx`/`--ry` en `translate` in de inline stijl | CSS-animaties stoppen al via `html.animaties-uit *`, maar kantelen en meeschuiven niet; de categorie *Premium* raakte de immersieve beweging niet |

## 3. Het contract

### 3.1 Markering

Een component dat een immersieve variant toont, zet **`data-immersief`** (zonder waarde) op zijn wortelelement. Alles
binnen dat element hoort bij het component. Er is nog geen component in `packages/ui` of `apps/` dat het attribuut
draagt (gezocht op 25-11-2026); het contract is klaar voor de eerste overname.

### 3.2 Immersietokens

De tokens staan in `tokens.css` in het blok `:root, [data-immersief]` (na de `--ai-*`-tokens). Het zijn geen
`@theme`-tokens: er hoort geen hulpklasse bij en het eigen thema hoeft ze niet te kiezen, want ze volgen uit zijn
kleuren. De afleiding staat ook op `[data-immersief]` zelf, omdat een eigen eigenschap `var()` uitrekent op het element
waar zij staat; zo volgt een component ook een vlak dat de kleurtokens lokaal overschrijft (papier, `.vast-thema`).

| Token | Rol | Afleiding (sRGB) | Licht | Afwijking |
|---|---|---|---|---|
| `--immersie-accent-1` | diepe stop van een verloop | `var(--immersie-thema-accent-1, var(--color-primary))` | `#00288e` | — |
| `--immersie-accent-2` | heldere stop | `var(--immersie-thema-accent-2, var(--color-secondary))` | `#316bf3` | licht: `secondary-container` |
| `--immersie-accent-3` | de vleug | `var(--immersie-thema-accent-3, var(--color-tertiary))` | `#7c3aed` | licht: vast `#7c3aed` (geen token in het lichte blok) |
| `--immersie-op-accent` | tekst en pictogram op elk punt van het verloop | `var(--immersie-thema-op-accent, var(--color-on-primary))` | `#ffffff` | — |
| `--immersie-glans` | schuivende glans op een accentvlak (decoratief) | `op-accent` 35% | wit 35% | Hoog contrast: doorzichtig |
| `--immersie-gloed` | gloed en lichtvlek (`--mx`/`--my`) | `accent-2` 16% | `#316bf3` 16% | Hoog contrast: doorzichtig |
| `--immersie-gloed-sterk` | sterke gloed | `var(--immersie-thema-gloed-sterk, accent-2 35%)` | `#316bf3` 35% | *Donker* en *Verloop Licht* 32%, *Marine en amber* en *Nocturne Ledger* 26%, *Warm Oranje* 22%; Hoog contrast: doorzichtig |
| `--immersie-schaduw` | getinte schaduw | `overlay` 14% | `#0c1938` 14% | Hoog contrast: doorzichtig |
| `--immersie-glas` | matglasvlak, altijd met `backdrop-filter` | `var(--immersie-thema-glas, surface-container-lowest 72%)` | wit 72% | *Donker*, *Kleurenblindvriendelijk* en *Verloop Licht* 74%, *Marine en amber* en *Nocturne Ledger* 80%, *Warm Oranje* 84%; effen bij §5 |
| `--immersie-rand` | decoratieve accentrand | `accent-2` 45% met `surface-container-lowest` | `#a2bcfa` (afgerond) | Hoog contrast: `outline` |

Een thema wijkt alleen af via de ruwe variabelen `--immersie-thema-accent-1/-2/-3`, `--immersie-thema-op-accent`,
`--immersie-thema-glas` en `--immersie-thema-gloed-sterk`. De stops staan op `:root`, en een papiervlak
(`.rapportdocument`, `.sjabloon-document-preview`) zet de lichte stops terug. De dekking van glas en sterke gloed staat
op `:root` **en** op `[data-immersief]`, zodat de menging op het component zelf wordt uitgerekend: zo volgt ook het glas
een vlak dat de kleurtokens lokaal overschrijft (op papier in een donker thema is het glas wit, met de dekking van het
thema). De waarden staan ook in `IMMERSIE_THEMA_DEKKING` in `kleurcontrast.ts`; de test eist dat beide gelijk zijn. Het
eigen thema zet geen ruwe variabele: daar geldt de afleiding (72% en 35%).

**Gemeten** (WCAG 2.1 §1.4.3; 4,5:1, Hoog contrast 7:1), in `apps/web/src/app/immersieTokens.test.ts`, voor elk vast
thema:

- `op-accent` op elke stop en op het zwakste van 21 punten van elk verloop tussen twee stops (in sRGB, zoals een verloop
  van hexkleuren wordt geïnterpoleerd);
- `on-surface` en `on-surface-variant` op het glas boven `surface`, `surface-container-lowest`,
  `surface-container-highest`, elke stop en de uitersten **zwart en wit**. Matglas (bovenbalk, statusbalk, tabelkop)
  ligt boven inhoud die eronder schuift, zoals een foto, een donkere grafiek of het witte papier van een rapport in een
  donker thema; zwart en wit begrenzen alles wat eronder kan liggen. Dat is dezelfde methode als het glas van `Dialoog`
  (`glasContrast.test.ts`);
- `on-surface` en `on-surface-variant` op de zachte en de sterke gloed boven `surface`, `surface-container-lowest` en
  `surface-container-low`: een lichtvlek (`data-im-spot`) ligt in de varianten onder tekst.

De zwakste secundaire tekst, vóór → na de afwijkende dekking (gemeten 25-11-2026):

| Thema | Glas boven zwart of wit | Sterke gloed |
|---|---|---|
| Licht (standaard) | 4,69 (72%, ongewijzigd) | 5,37 (35%, ongewijzigd) |
| *Donker* | 4,38 → 4,73 (74%) | 4,38 → 4,71 (32%) |
| *Kleurenblindvriendelijk* | 4,49 → 4,75 (74%) | 4,61 (35%) |
| *Marine en amber* | 3,61 → 4,78 (80%) | 3,68 → 4,63 (26%) |
| *Levendig* | 4,56 (72%) | 4,86 (35%) |
| *Verloop Licht* | 4,37 → 4,62 (74%) | 4,39 → 4,62 (32%) |
| *Nocturne Ledger* | 3,65 → 4,86 (80%) | 3,72 → 4,77 (26%) |
| *Warm Oranje* | 3,30 bij 72%, 4,31 bij de eerdere 82% → 4,54 (84%) | 3,75 → 4,53 (22%) |

De zachte gloed (16%) haalt de eis in elk thema (zwakste: *Warm Oranje* 4,93:1). Glans, schaduw en rand liggen niet
onder tekst en worden niet als tekst gemeten; zij zijn nooit de enige drager van betekenis.

### 3.3 Van vaste kleur naar token (voor de overname en het themavoorbeeld van de catalogus)

Het thema kan een vaste kleur niet hertinten. Het contract vraagt daarom bij de overname één mechanische stap: elke
vaste kleur hieronder wordt het token ernaast. In het lichte standaardthema is dat voor de stops, de tekst op accent,
glas, gloed, glans en schaduw **pixelgelijk** (bewezen in de test hierboven en in Chromium); de ontwerpen veranderen dus
niet. De catalogus gebruikt eigen korte namen (`--primary`, `--surface-lowest`, …) voor de `--color-*`-tokens.

| Vaste kleur in de varianten | Token | Gelijk in licht? |
|---|---|---|
| `#00288e` | `--immersie-accent-1` | ja |
| `#316bf3` | `--immersie-accent-2` | ja |
| `#7c3aed` | `--immersie-accent-3` | ja |
| `#fff` als tekst of pictogram op een accent | `--immersie-op-accent` | ja |
| `#fff` als vlak | `--color-surface-container-lowest` | ja |
| `rgba(255,255,255,.7–.8)` met `backdrop-filter` | `--immersie-glas` | ja bij `.72`; `.74`–`.8` wordt `.72` |
| `rgba(49,107,243,.14–.18)` | `--immersie-gloed` | ja bij `.16` |
| `rgba(49,107,243,.22–.35)` | `--immersie-gloed-sterk` | ja bij `.35` |
| `rgba(0,40,142,.08–.12)`, `rgba(12,25,56,.10–.16)`, `#0f2a5c14`–`#0f2a5c26` | `--immersie-schaduw` | ja bij `rgba(12,25,56,.14)` |
| `rgba(255,255,255,.35)` op een accent | `--immersie-glans` | ja |
| `#7fa3f5`, `#9db8f7`, `#9db8f2`, `#b9c9f2`, `#c9d6f5`, `#b4c8f6` (randen) | `--immersie-rand` | nee, binnen dezelfde familie |
| `#f3f6ff`, `#eef3ff`, `#f6f8ff`, `#f7f9ff`, `#eef2ff`, `#f1f5ff` | `--color-surface-container-low` (`#eff4ff`) | nee, minder dan 3 % per kanaal |
| `#dfe8ff`, `#dbe6ff`, `#dce9ff` | `--color-surface-container-high` (`#dce9ff`) | bijna |
| `#0051d5` | `--color-secondary` | ja |
| `#1e40af` | `--color-primary-container` | ja |
| `#047857`, `#b45309`, `#b91c1c` | `--color-status-succes-tekst`, `-aandacht-tekst`, `-kritiek-tekst` | ja |
| `#4c1d95` (violette tekst, 4×) | `ONBEKEND`: geen token; zie vraag Q4 (§10) | — |
| `#000` in `mask`/`mask-image` | blijft: een masker is geen kleur | — |

**Gloed onder tekst.** Een gloed of lichtvlek mag onder tekst liggen op de pagina (`surface`), een kaart
(`surface-container-lowest`) of een zacht getint vlak (`surface-container-low`), met `--immersie-gloed` of
`--immersie-gloed-sterk`; daarvoor is gemeten (§3.2). Op matglas, een sterker getint vlak of een accentvlak ligt geen
gloed onder tekst; daar is niet gemeten. De overname controleert dat per variant.

## 4. Het thema wijkt

Elke effectregel in de drie effectblokken van `tokens.css` eindigt op `:where(:not([data-immersief], [data-immersief] *))`
(35 selectoren). Daarmee gelden verloop, kaartschaduw, optillen, indrukken, oplichten van tabelrijen, het
verschijnen van vensters, de focusgloed van invoer en de hero-verlopen niet op of in een immersief component.
`:where()` voegt geen specificiteit toe, dus de volgorde tussen deze regels en de hulpklassen blijft gelijk. De
**kleurtokens** van het thema gelden wel: een `.bg-primary`-knop in een immersief component heeft in *Levendig* de
violette hoofdkleur, zonder het themaverloop (gemeten in Chromium). Het paginacanvas van een thema (de achtergrond van
`:root`) is geen componenteffect en blijft.

## 5. Voorkeuren en toegankelijkheid gaan vóór het effect

De regels staan in `tokens.css` onderaan, werken op `[data-immersief]` en alles daarbinnen, en gebruiken `!important`
omdat de eigen opmaak van het component anders wint. Zij zetten alleen effecten uit, geen kleur of indeling.

| Signaal | Wat uitgaat | Hoe |
|---|---|---|
| Schakelaar *Animaties* uit (`html.animaties-uit`, ANIM-1, KEUZE-1-A6/B2) | **alle** beweging, ook binnen een immersief component (ook functionele, zoals een laadspinner), kantelen en meeschuiven | basisregel plus een regel op `[data-immersief]`: duur 0,01 ms, één herhaling; `--rx`/`--ry: 0deg` op `[data-im-tilt]`, `translate: none` op `[data-im-magneet]` |
| Glas uit (`data-glas="uit"`) en het thema *Hoog contrast* | `backdrop-filter`; `--immersie-glas` wordt effen | regel op `:root:is([data-glas="uit"], [data-theme="high-contrast"])` |
| `prefers-reduced-transparency: reduce` | idem | mediaregel |
| `forced-colors: active` | `backdrop-filter`; glas wordt `Canvas` | mediaregel |
| Browser zonder `backdrop-filter` | glas wordt effen | `@supports not` |
| Afdrukken | beweging, vervaging, schaduw, tekstschaduw, filter; lichte stops; gloed, glans en schaduw doorzichtig; glas wit | `@media print` |

**Eén schakelaar (besluit operator KEUZE-1-A6/B2, 25-11-2026; vervangt THEMA-IMMERSIEF-2 op dit punt).** Er is
geen categorie *Premium* en geen extra *premiumEffecten* meer: de schakelaar *Animaties* (standaard aan) zet alle
beweging aan of uit, ook de immersieve laag. Staat hij uit, dan staat ook een laadspinner of voortgangsanimatie binnen
een immersief component stil; het contract vraagt daarom dat zo'n toestand ook zonder beweging herkenbaar is (tekst,
`aria-busy` of `role="progressbar"`). Een animatie springt alleen naar haar eindtoestand als zij
`animation-fill-mode: forwards` of `both` heeft; zonder vulmodus keert zij na de ene korte herhaling terug naar de
begintoestand, dus het contract vraagt voor een verschijnanimatie een begintoestand die zichtbaar is. Vraag Q2 (§10) is
hiermee vervallen.

`prefers-reduced-motion` volgt de app bewust **niet** (besluit operator 09-11-2026, ANIM-1, `docs/ANIMATIES-FO.md`); de
immersieve laag volgt daarom de eigen schakelaar. De catalogus zelf (`runtime.mjs`) volgt wel het systeem; dat is
alleen de catalogus. Een component dat een vaste doorschijnende kleur houdt in plaats van `--immersie-glas`, blijft
doorschijnend als het glas uit staat; daarom vraagt §3.3 het token voor elk glasvlak.

## 6. Eigen thema, papier, vergrendelschermen en de mobiele app

- **Eigen thema (THEMA-1d).** `kleurcontrast.ts` rekent de afleiding na (`immersieKleuren`, `meetImmersie`,
  `immersieTekortkomingen`) met `color-mix` volgens CSS Color 5 in sRGB (voorvermenigvuldigde dekking). De editor
  noemt een tekort op een immersief vlak in dezelfde melding als de gewone combinaties (bijvoorbeeld *Tekst en
  pictogrammen op Accentverloop, derde kleur: 1,9:1, vereist 4,5:1*) en blokkeert niet, ook niet bij een volledig
  onzichtbaar immersief vlak (ratio 1:1); een gewone combinatie onder 3:1 blokkeert wel. Tekst op de diepe accentkleur
  is in het eigen thema `on-primary` op `primary`; staat die al bij de gewone tekorten, dan noemt de melding hem niet
  nog eens (`zonderDubbeleTelling`). Het eigen thema meet glas en gloed met de standaarddekking (72% en 35%), want het
  zet geen `--immersie-thema-*`. De test legt de TypeScript-
  afleiding naast de stylesheet, ook voor willekeurige kleuren; de e2e-test legt haar naast wat Chromium berekent.
  **De noodgrens groeit niet mee**: er is nog geen immersief component in het product, dus een onleesbaar immersief vlak
  maakt de app (en de editor om het te herstellen) niet onbedienbaar. Dit wordt opnieuw beoordeeld bij de eerste
  overname (vraag Q6, §10).
- **Papier op het scherm** (rapport, sjabloonvoorbeeld) houdt de lichte stops, ook in een donker thema; het glas is
  daar wit met de dekking van het thema (bijvoorbeeld 74% in *Donker*), wat het contrast alleen verhoogt.
- **Afdrukken** blijft licht en zonder effecten (§5).
- **Vergrendelschermen (THEMA-1i)** zijn niet gewijzigd. Er staat geen immersief component op; zou er een komen, dan
  rekent het zijn tokens uit het vaste blok van `.vast-thema` (in licht dan `secondary`/`tertiary`, niet de
  ontwerpkleuren `#316bf3`/`#7c3aed`).
- **Mobiele app.** `apps/mobiel/src/tokens.css` importeert `@boekhouder/ui/tokens.css`; de app krijgt de tokens en de
  regels dus vanzelf. Zij heeft geen immersief component en gebruikt `.kaart` in plaats van `[data-kaart]`; er is niets
  in `apps/mobiel` gewijzigd. `@boekhouder/weergave` kiest alleen het tokenblok en is niet gewijzigd.

## 7. Verworpen alternatieven

| Alternatief | Waarom niet |
|---|---|
| Alle varianten herschrijven naar de bestaande tokens | Verworpen door de operator ("don't make big changes to the components"); het zou ook het ontwerp veranderen (de stops `#316bf3` en `#7c3aed` zijn geen bestaand lichte token) |
| Het thema uitzetten binnen een immersief component (lichte tokens forceren) | Een licht component midden in een donker of hoog-contrastscherm: verblindend, en in strijd met de keuze van de gebruiker en met Hoog contrast (toegankelijkheid) |
| Themaeffecten uitzetten met een cascadelaag of `!important` op het component | Een laag verandert de volgorde tegenover de hulpklassen; `!important` in het component is een wijziging van het component. `:where(:not(…))` in de themaregels doet precies het nodige zonder specificiteit |
| De immersietokens als `@theme`-tokens | Dan zou het eigen thema ze moeten bevatten (`KLEURTOKENS`, de opstartcontrole in `index.html`) en elk bewaard eigen thema ongeldig worden; hulpklassen zijn niet nodig |
| Een vaste kleurwaarde per thema voor elk token | Tien tokens × tien thema's met de hand, en het eigen thema zou niets krijgen; afleiden met een uitzondering waar de meting faalt is kleiner en toetsbaar |
| `prefers-reduced-motion` volgen | In strijd met ANIM-1 (besluit operator 09-11-2026); zie vraag Q1 (§10) |
| Eén hogere glasdekking voor alle thema's (bijvoorbeeld de 88% van `.glas-paneel`) | Verandert het lichte standaardthema, dat met 72% de eis al haalt (THEMA-1f, §3.2); per thema de kleinste dekking die de eis haalt houdt het ontwerp het dichtst bij de varianten |
| De sterke gloed alleen toestaan waar geen tekst staat | De varianten leggen een lichtvlek juist onder tekst (`data-im-spot` op kaarten en tegels); een lagere dekking per thema houdt het effect en haalt de eis |

## 8. Voorstel: instelling *Immersie* (`ONTWERP`)

Een keuze *Immersie: uit / rustig / volledig* onder *Instellingen → Over → Weergave*: *uit* = alleen de kleurtokens
(geen gloed, glas of beweging), *rustig* = verlopen en glas zonder beweging, *volledig* = alles. **Niet gebouwd**: een
nieuwe instelling vraagt eerst een geaccepteerd Stitch-ontwerp (`CLAUDE.md` §4.12). **Aanbeveling: nu niet bouwen.** De
bestaande schakelaars dekken het al: *Animaties* (beweging, KEUZE-1-A6/B2) en *Glas effect* (glas).
Pas bij de eerste overname van immersieve componenten in het product opnieuw beoordelen.

## 9. Gebouwd en open

**Gebouwd (25-11-2026).** Tokens, de wijkregels (35 selectoren), de neutraliseerregels, de meting voor het eigen thema
en de melding in de editor; de afwijkende dekking van glas en sterke gloed per thema na de meting boven zwart en wit en
op de gloed (review THEMA-02/THEMA-03). Er is nog geen component in het product dat `data-immersief` draagt: gebouwd
zijn het contract en de themalaag. Tests (de eerste test leest elke effectregel van de drie thema's uit de stylesheet en
eist de uitzondering, en elke neutraliseerregel wordt per voorkeur gecontroleerd) `apps/web/src/app/immersieTokens.test.ts`, `apps/web/src/app/Thema.test.tsx`
(beschrijving *eigen thema en immersieve vlakken*) en `apps/web/e2e/immersief.spec.ts` (Chromium, harnas).

**Open (`ONTWERP` of niet getest).**
- De overname van immersieve varianten in `packages/ui` (met de stap van §3.3) — vraagt per component een geaccepteerd
  Stitch-ontwerp.
- `prefers-reduced-transparency` is in Chromium niet als media-emulatie getest; de regel staat er, de werking is
  `ONBEKEND`.
- Een echte `forced-colors`-run op Windows is niet gedaan; getest is alleen de emulatie van Chromium.
- Gradiënten met vaste kleuren blijven bij afdrukken staan zolang een component het token niet gebruikt.
- Gloed boven matglas, een sterker getint vlak of een accentvlak is niet gemeten (§3.3: daar geen gloed onder tekst).

## 10. Open vragen voor de operator

Per vraag de aanbeveling en de standaardkeuze; zolang de operator niet beslist, geldt de standaardkeuze.

| # | Vraag | Waarom het ertoe doet | Aanbeveling | Standaardkeuze |
|---|---|---|---|---|
| Q1 | Moet de immersieve laag `prefers-reduced-motion` van het systeem volgen? | De catalogus volgt het systeem, de app bewust niet (ANIM-1, 09-11-2026); een gebruiker met die systeeminstelling ziet in de app wel beweging tot hij *Alle animaties uit* of *Premium* uitzet | ANIM-1 volgen: geen systeemvoorkeur, de eigen schakelaars van de app gelden | De app volgt `prefers-reduced-motion` niet (zoals nu) |
| Q2 | **Vervallen door KEUZE-1-A6/B2 (één schakelaar *Animaties*).** Blijft de categorie *Premium* de schakelaar voor alle beweging in een immersief component, ook functionele beweging (spinner), terwijl de andere categorieën er niets uitzetten? | Een spinner staat stil bij *Premium uit*; *Micro-animaties uit* zet een knopovergang in een immersief component niet uit (§5) | Ja voor nu; bij de overname per animatie de categorie vastleggen (bijvoorbeeld een attribuut voor functionele beweging) en dan de regel verfijnen | Immersief = Premium, inclusief functionele beweging |
| Q3 | Mogen de lichte tinten van de varianten (`#f3f6ff`, `#eef3ff`, `#dfe8ff` …) bij de overname op de bestaande tokens (`surface-container-low`, `-high`) worden gezet? | Minder dan 3% per kanaal verschil in licht (§3.3); zonder token volgen ze geen thema | Ja: bestaande tokens gebruiken | Bestaande tokens, zoals §3.3 |
| Q4 | Wat wordt `#4c1d95` (violette tekst, 4× in de varianten), waarvoor geen token bestaat? | Zonder token volgt die tekst geen donker thema en kan zij onleesbaar worden | Bij de overname vervangen door `--color-on-surface` of `--immersie-accent-1`, afhankelijk van de rol; geen nieuw token | `ONBEKEND`: blijft vast tot de overname van dat component |
| Q5 | Wordt de instelling *Immersie* (uit / rustig / volledig) gebouwd? | Nieuwe instelling vraagt een Stitch-ontwerp (§4.12); de bestaande schakelaars dekken beweging en glas al | Nu niet; opnieuw beoordelen bij de eerste overname (§8) | `ONTWERP`, niet gebouwd |
| Q6 | Moet de noodgrens van het eigen thema (blokkeren onder 3:1) ook immersieve vlakken omvatten? | Nu meldt de editor een onzichtbaar immersief vlak alleen (§6); na de eerste overname kan tekst op zo'n vlak wegvallen | Bij de eerste overname van een immersief component de noodgrens uitbreiden met `op-accent` op de stops | Alleen melden, niet blokkeren, tot de eerste overname |
| Q7 | Worden `prefers-reduced-transparency` en echte Windows-`forced-colors` getest vóór de eerste overname? | Chromium emuleert `prefers-reduced-transparency` niet en `forced-colors` alleen als emulatie (§9); de werking is `ONBEKEND` | Ja: een handmatige proef op Windows 11 (Contrastthema's) en, zodra beschikbaar, in een browser die `prefers-reduced-transparency` ondersteunt | Status `ONBEKEND` in §9 tot die proef |
