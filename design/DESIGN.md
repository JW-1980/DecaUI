---
name: Boekhouder v3
status: VASTGESTELD
vastgesteld: 2026-10-15
bron: Stitch-ontwerpsysteem "Helder Boekhouding" (asset 76aa24271a544789b770283a78972ce8), goedgekeurd door de operator
colors:
  # Material-tokens — zo gebruikt door het goedgekeurde scherm (tailwind.config in de HTML)
  surface: '#f8f9ff'
  surface-dim: '#cbdbf5'
  surface-bright: '#f8f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#eff4ff'
  surface-container: '#e5eeff'
  surface-container-high: '#dce9ff'
  surface-container-highest: '#d3e4fe'
  on-surface: '#0b1c30'
  on-surface-variant: '#444653'
  inverse-surface: '#213145'
  inverse-on-surface: '#eaf1ff'
  outline: '#757684'
  outline-variant: '#c4c5d5'
  surface-tint: '#3755c3'
  primary: '#00288e'
  on-primary: '#ffffff'
  primary-container: '#1e40af'
  on-primary-container: '#a8b8ff'
  inverse-primary: '#b8c4ff'
  secondary: '#0051d5'
  on-secondary: '#ffffff'
  secondary-container: '#316bf3'
  on-secondary-container: '#fefcff'
  tertiary: '#273548'
  on-tertiary: '#ffffff'
  tertiary-container: '#3e4c60'
  on-tertiary-container: '#aebcd4'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  background: '#f8f9ff'
  on-background: '#0b1c30'
  surface-variant: '#d3e4fe'
  # Semantische statusset — zo gebruikt door het goedgekeurde scherm (Tailwind-standaardpalet)
  status-succes-tekst: '#047857'
  status-succes-vlak: '#ecfdf5'
  status-succes-rand: '#a7f3d0'
  status-aandacht-tekst: '#b45309'
  status-aandacht-vlak: '#fffbeb'
  status-aandacht-rand: '#fde68a'
  status-kritiek-tekst: '#b91c1c'
  status-kritiek-vlak: '#fef2f2'
  status-kritiek-rand: '#fecaca'
  status-info-tekst: '#1d4ed8'
  status-info-vlak: '#eff6ff'
  status-info-rand: '#bfdbfe'
typography:
  headline-lg: { fontFamily: Inter, fontSize: 24px, fontWeight: '600', lineHeight: 32px, letterSpacing: -0.015em }
  headline-md: { fontFamily: Inter, fontSize: 20px, fontWeight: '600', lineHeight: 28px, letterSpacing: -0.01em }
  headline-sm: { fontFamily: Inter, fontSize: 16px, fontWeight: '600', lineHeight: 24px, letterSpacing: -0.005em }
  title-lg: { fontFamily: Inter, fontSize: 18px, fontWeight: '600', lineHeight: 24px }
  title-md: { fontFamily: Inter, fontSize: 14px, fontWeight: '600', lineHeight: 20px }
  title-sm: { fontFamily: Inter, fontSize: 13px, fontWeight: '600', lineHeight: 18px }
  body-lg: { fontFamily: Inter, fontSize: 15px, fontWeight: '400', lineHeight: 22px }
  body-md: { fontFamily: Inter, fontSize: 13px, fontWeight: '400', lineHeight: 18px }
  body-sm: { fontFamily: Inter, fontSize: 12px, fontWeight: '400', lineHeight: 16px }
  label-lg: { fontFamily: Inter, fontSize: 14px, fontWeight: '500', lineHeight: 20px, letterSpacing: 0.01em }
  label-md: { fontFamily: Inter, fontSize: 12px, fontWeight: '500', lineHeight: 16px, letterSpacing: 0.01em }
  label-sm: { fontFamily: Inter, fontSize: 11px, fontWeight: '600', lineHeight: 14px, letterSpacing: 0.02em }
  numeric-table: { fontFamily: Inter, fontSize: 13px, fontWeight: '500', lineHeight: 18px }
  numeric-stat: { fontFamily: Inter, fontSize: 26px, fontWeight: '600', lineHeight: 32px, letterSpacing: -0.025em }
rounded: { sm: 0.125rem, DEFAULT: 0.25rem, md: 0.375rem, lg: 0.5rem, xl: 0.75rem, full: 9999px }
spacing: { gutter: 1rem, gutter-compact: 0.5rem, margin: 1.5rem, margin-panel: 1rem, space-xs: 0.25rem, space-sm: 0.5rem, space-md: 0.75rem, space-lg: 1rem, space-xl: 1.5rem }
---

# DESIGN.md — ontwerpsysteem Boekhouder v3

**Status: VASTGESTELD** (operator, 2026-10-15). Dit is het ontwerpsysteem voor alle schermen en voor
`packages/ui`. Elk ontwerp van Claude (ONTWERP-REGIE-1, `CLAUDE.md` §4.12), elke Stitch-run als hulpmiddel
(`STITCH_POLICY.md` §4.7) en elke implementatie gebruikt deze waarden.

## 1. Herkomst en wat hier canoniek is

Stitch leverde bij het eerste scherm een voorstel met **twee kleurenlijsten die elkaar tegenspreken**:
Material-tokens in de frontmatter (`primary #00288e`, `surface #f8f9ff`) en Slate-waarden in de
beschrijvende tekst (`primair #1e40af`, `canvas #f8fafc`). Het goedgekeurde scherm gebruikt
**aantoonbaar** de Material-tokens voor vlakken, tekst en knoppen (`bg-primary` 14×,
`bg-primary-container` 11×) en het Tailwind-standaardpalet voor statussen.

**Canoniek is wat het goedgekeurde scherm gebruikt** — de frontmatter hierboven. De beschrijvende
tekst van het oorspronkelijke voorstel (`design/stitch/ontwerpsysteem-voorstel-stitch.md`) is
achtergrond en geen specificatie waar hij afwijkt.

## 2. Gemeten contrast (WCAG 2.1 AA)

Gemeten op de werkelijk gebruikte combinaties (2026-10-15):

| Combinatie | Contrast | Eis | |
|---|---|---|---|
| `on-surface` op `surface` | 16,34:1 | 4,5 | ✔ |
| `on-surface-variant` op wit | 9,35:1 | 4,5 | ✔ |
| Placeholder (`on-surface-variant` op `surface-container-low`) | 8,48:1 | 4,5 | ✔ |
| `primary` op wit / wit op `primary` | 12,40:1 | 4,5 | ✔ |
| Wit op `primary-container` | 8,72:1 | 4,5 | ✔ |
| Focus `secondary` op wit | 6,69:1 | 3 | ✔ |
| Statussen: aandacht / succes / kritiek / info (tekst op vlak) | 4,84 · 5,21 · 5,91 · 6,16 | 4,5 | ✔ |
| **Invoerrand `outline-variant` op `surface-container-low`** | **1,55:1** | 3 | ✘ |
| Invoerrand `outline` op `surface-container-low` | 4,07:1 | 3 | ✔ |

## 3. Bindende regels

| # | Regel | Reden |
|---|---|---|
| D-1 | **Invoervelden, selects en checkboxen gebruiken `outline` (`#757684`) als rand**, niet `outline-variant`. `outline-variant` alleen voor decoratieve scheidingslijnen en kaartranden. Een **keuzekaart** (radiokaart) is een bedieningselement: haar rand is `outline`, ook als zij niet gekozen is, en de randdikte verandert niet bij selectie (anders verspringt de inhoud) | WCAG 1.4.11: de rand die een bedieningselement herkenbaar maakt vraagt 3:1. Geen nieuwe kleur nodig; het scherm blijft visueel vrijwel gelijk |
| D-2 | Een bedrag of vergelijking breekt nooit af binnen het getal of los van het teken (`− 6,2%`, `+ € 4.120,00` blijven één eenheid; `white-space: nowrap` op de waarde) | REVIEW R1 |
| D-VENSTER | Een venster (`WizardVenster`, `Dialoog`) is op een breed scherm zelf een klein podium: rond vlak met de rand, het verloop en de schaduw van het podium; de kaarten erin liggen vlak, zonder accentlijn; de accentlijn onder de kop vervalt. Een venster staat in een portal buiten `[data-weergave="podium"]`, daarom staat de regel apart in `packages/ui/src/podium.css`. Op een telefoon vult het venster het scherm en blijft het vlak | VENSTER-PODIUM-1 |
| D-3 | (ZACHTGLAS-2, 29-11-2026: in het thema *zacht glas* mogen kerncijfers in de tekstletter, stevig en strak, met `tabular-nums`; zie ZACHTGLAS-7.) Bedragen en kerncijfers staan in `Inter` met `font-variant-numeric: tabular-nums` (sinds DESIGN-PODIUM-1, 30-11-2026; vroeger `JetBrains Mono` in kolommen en kerncijfers). `JetBrains Mono` blijft voor codes die de gebruiker overtypt (`--font-code`) en in het thema Nocturne | REVIEW R2, DESIGN-PODIUM-1, ZACHTGLAS-2 |
| D-4 | Status heeft altijd **icoon + tekstlabel + kleur** — nooit kleur alleen | UI-spec §2.1, WCAG 1.4.1 |
| D-5 | Bedragen in NL-notatie `€ 1.234,56`, rechts uitgelijnd in tabellen; datums `dd-mm-jjjj` | UI-spec §6 |
| D-6 | Vaste indeling: bovenbalk, linkerzijbalk, hoofdgebied, rechterzijbalk "Details", statusbalk (ZACHTGLAS-3, 29-11-2026: in het thema *zacht glas* staat *Details* standaard dicht en mag de statusbalk lichter) | UI-spec §3 |
| D-6a | De bovenbalk is **één rij als zwevende band** (afgerond, 88% `surface-container-lowest`, zachte schaduw) boven zijbalk en podium, met 20 px afstand tot het podium: merk, Bestand en de formulierknoppen, zoeken, de schermknoppen. Icoonknoppen in de kop hebben geen rand; er is geen aparte commandobalk meer. In de zijbalk staat één rij *Menu* met menu inklappen, menu aanpassen en alles dicht/open | ONTWERP-REGIE-1, kop B (30-11-2026, `design/REVIEW.md`) |
| D-7 | Inloggen heet **"Inloggen"** (niet "Aanmelden"), uitloggen **"Uitloggen"** (niet "Afmelden"); besluit PK-14 van 04-11-2026 vervangt de eerdere regel *Aanmelden/Afmelden* (en daarmee REVIEW R5) | UI-spec U1, `docs/BESLUITEN.md` §76 |
| D-8 | Vlakdiepte via `surface-container-*`-tinten en 1px-randen; schaduwen alleen voor menu's, dialogen en uitschuifpanelen (uitzondering ZACHTGLAS-1, 29-11-2026: in het thema *zacht glas* ook zachte schaduwen onder gewone panelen) | voorstel §Elevation |
| D-9 | **Glas en matglas zijn ook onder gewone inhoud toegestaan (besluit GLAS-2, 29-11-2026, verruimt GLAS-1; nog `ONTWERP`, de waarden volgen uit de gekozen richting).** De zin *nooit glas achter lopende tekst* hieronder is daarmee vervallen; de schakelaar en de uitzonderingen blijven gelden. Bestaande uitwerking voor het venster van `Dialoog` (besluit GLAS-1, 10-11-2026): het venster is `surface-container-lowest` op 88% dekking met een `backdrop-filter` van 24 px en de deklaag eronder 6 px. Nooit glas achter lopende tekst op de pagina zelf. Uit met *Instellingen → Over → Glas effect*; altijd uit in het thema Hoog contrast, bij `prefers-reduced-transparency`, bij geforceerde systeemkleuren en zonder ondersteuning voor `backdrop-filter` (dan effen) | WCAG 1.4.3, gemeten in `apps/web/src/app/glasContrast.test.ts`; `TRENDS-2026-2027.md` §4 |

### 3.1 Donker thema en hoog contrast (V102)

De lichte tokens hierboven blijven de basis. `packages/ui/src/tokens.css` bevat sinds V102 twee
aanvullende tokenblokken: `:root[data-theme="dark"]` en `:root[data-theme="high-contrast"]`. Beide
overschrijven **alle** kleurtokens, zodat geen vlak per ongeluk licht blijft. Het zijn afgeleiden van
de bestaande tokens, geen zelfstandig Stitch-ontwerp: er is geen aparte ontwerprun voor deze twee
thema's geweest. De donkere variant gebruikt blauwgrijze vlakken en lichte accenten; hoog contrast
gebruikt zwarte vlakken, witte tekst en felle accenten (geel, cyaan, groen, lichtrood).

De gebruikte tekst- en niet-tekstcombinaties worden bij elke testrun uit dit bestand gemeten in
`apps/web/src/app/tokensContrast.test.ts`: licht en donker halen WCAG AA (4,5:1 tekst, 3:1
niet-tekst), hoog contrast haalt AAA (7:1 tekst). Playwright controleert dezelfde thema's met
`axe-core` inclusief kleurcontrast op de kernschermen (`apps/web/e2e/thema.spec.ts`). Afdrukken
blijft altijd licht: de `@media print`-reset zet alle vlakken op wit en alle tekst op zwart.

Het thema staat al vóór de bundel in `apps/web/index.html`: een klein inline script leest de
opgeslagen keuze en `prefers-color-scheme`, zet `data-theme` en voorkomt daarmee een lichte flits bij
het opstarten. Het papieren rapport (`.rapportdocument`) houdt de lichte tokenwaarden, ook op een
donker scherm; de rest van de interface volgt het gekozen thema.

### 3.2 Tekstgrootte (TEKST-1, 25-10-2026)

De typografie hierboven staat in px en geldt bij de stand **Standaard (100%)**. In
`packages/ui/src/tokens.css` staan dezelfde waarden in rem (16 px = 1 rem; bijvoorbeeld body-md
13 px = 0,8125 rem), zodat ze met de tekstgrootte van de gebruiker (115/130/150%) en met de
lettergrootte van de browser meeschalen. Bij 100% is de weergave pixel voor pixel gelijk. Afdrukken
blijven op de standaardgrootte.

### 3.3 Zebra en de thema's van THEMA-1 (25-10-2026)

Het lichte basisblok krijgt één token erbij: `tabel-zebra` (`#f0f4fd`), de achtergrond van elke even tabelrij; de
overige lichte waarden blijven gelijk. `tokens.css` bevat drie extra tokenblokken, `colorblind`, `navy` en `vivid`,
en een eigen thema (`custom`) dat de app uit gevalideerde gebruikerskleuren opbouwt. De kleuren zijn afgeleid van de
Stitch-ontwerpen in `design/REVIEW.md` Deel S (§143–§146, alle ACCEPTED WITH NOTES); de meting in
`apps/web/src/app/tokensContrast.test.ts` geldt voor elk blok (AA; hoog contrast AAA) en bewaakt ook dat de zebra
zichtbaar maar licht blijft (contrast met de kaart tussen 1,05 en 1,6). Stitch verving in §143 het primaire blauw door
`#00175c` (bekende afwijking R5); de implementatie houdt `#00288e`.

Een geselecteerde of gemarkeerde tabelrij (`data-gemarkeerd`) krijgt een balk van 4 px in `primary` op de eerste cel
(THEMA-1h). Onder een eigen thema gebruiken de vergrendelschermen (`.vast-thema`) het lichte of donkere blok (THEMA-1i).

### 3.4 Thema Verloop voor de browserversie (besluit THEMA-2a en THEMA-2b, 02-11-2026)

> **Bijgewerkt door besluit THEMA-3f (02-11-2026).** De keuzes *Verloop (licht)* en *Verloop (donker)* en het blok
> `gradient-dark` zijn opgegaan in **Verloop Licht** (blok `gradient`) en **Nocturne Ledger** (blok `nocturne`), met de
> tokenwaarden, verlopen (`--weergave-*`) en lettertypen van THEMA-3 en LETTER-1 (`docs/THEMA-MOBIEL-FO.md` §13–§14). De
> verloophero, de lopende verloopknop en de micro-animaties hieronder gelden nu voor die twee thema's; de hero onder
> Nocturne Ledger gebruikt de stops die hieronder bij "donker" staan. De tokentabel hieronder is historie.

De operator gaf op 02-11-2026 opdracht voor een nieuw thema voor de browserversie, in de kleuren van
de desktop-app, kleurrijker door kleurverlopen en micro-animaties, met een lichte én een donkere
variant. Het onderzoek staat in [`TRENDS-2026-2027.md`](TRENDS-2026-2027.md); dit is de bindende
uitwerking.

**Twee tokenblokken, geen inversie.** `packages/ui/src/tokens.css` bevat
`:root[data-theme="gradient"]` (licht) en `:root[data-theme="gradient-dark"]` (donker). Beide
overschrijven elk kleurtoken en worden apart gemeten volgens dezelfde regels als de andere thema's
(AA voor tekst, 3:1 voor niet-tekst). De gebruiker kiest ze in *Instellingen → Over → Weergave* als
**Verloop (licht)** en **Verloop (donker)**. Omdat de desktopclient dezelfde webclient laadt, zijn
de thema's daar ook beschikbaar; de opdracht kwam vanuit de browserversie.

| Token | Licht (`gradient`) | Donker (`gradient-dark`) |
|---|---|---|
| `surface` | `#f6f7ff` | `#0b1020` |
| `surface-container-lowest` | `#ffffff` | `#070b16` |
| `surface-container-low` | `#eef1ff` | `#121a30` |
| `surface-container` | `#e4e9ff` | `#18223c` |
| `on-surface` | `#0b1230` | `#e6ebff` |
| `primary` | `#00288e` | `#aac7ff` |
| `secondary` | `#0051d5` | `#8fd6e8` |
| `tertiary` | `#0b6b6e` | `#d6c2ff` |
| `tabel-zebra` | `#f0f3ff` | `#141d33` |

De volledige set staat in `tokens.css`; deze tabel noemt alleen de kenmerkende waarden.

**Verlopen.** Alleen op het scherm, en alleen op: de paginaachtergrond (zachte radiale tinten), de
gevulde hoofdknop (`primary → secondary → tertiary`), de kaartkop (`[data-kaart]`), de stapindicator
van de onboarding en de decoratieve hero van de aanmeldschermen. **Geen lange leestekst op een
verloop**: de hero bevat een merkteken, de productnaam, hoogstens één korte regel, drie steekwoorden
en één voetregel, met dekkend witte tekst. Elke stop van de knop én van de hero haalt 4,5:1 tegen die
tekst; beide worden in `apps/web/src/app/tokensContrast.test.ts` uit de stylesheet gelezen en gemeten.
Halfdoorzichtige tekst is op een verloop niet toegestaan, omdat de menging het contrast verlaagt.

**Hero buiten Verloop.** De klassen `verloop-hero` en `verloop-rijzen` zijn niet aan het thema
gebonden: buiten `gradient` en `nocturne` is de hero een gewoon vlak in de kleuren van het gekozen
thema (dus leesbaar in licht, donker, hoog contrast, kleurenblind en een eigen thema). De
verlopen en de beweging gelden alleen onder de twee Verloop-thema's.

**Micro-animaties.** 120–300 ms, alleen `transform`, `opacity`, `background-position` en
`box-shadow`: knop licht op bij aanwijzen en veert terug bij indrukken, kaarten krijgen een
verlooprand, een venster verschijnt met een korte verschuiving, een tabelrij licht op. Alles staat
uit bij `prefers-reduced-motion: reduce` (de basisregel in `tokens.css` zet de duur op 0,01 ms) en
op papier. Beweging is nooit de enige betekenisdrager (D-4).

**Afdrukken en papieren documenten.** De afdrukreset in `tokens.css` zet ook deze twee thema's op wit
met zwarte tekst; `.rapportdocument`, `.factuurdocument` en de sjabloonvoorbeeld blijven de lichte
tokenwaarden houden. De vergrendelschermen volgen de bestaande regel (THEMA-1i): die gelden alleen
onder het eigen thema.

**Waar het thema als eerste is toegepast.** Het aanmeldscherm van de cloudomgeving, het aanmeld- en
registratiescherm van de Hub en de onboarding (welkomstscherm, werkwijzekeuze en het
administratieformulier) gebruiken de verloophero en de micro-animaties; de rest van de app volgt het
gekozen thema via dezelfde tokens. De ontwerpen staan in `design/REVIEW.md` Deel Y (§170–§173 en
§175).

**Wat niet is overgenomen.** Glassmorphism, scroll-jacking, parallax, cursoreffecten en een
OKLCH/P3-kleurenlaag — zie `TRENDS-2026-2027.md` §4. Zij leveren geen aantoonbaar voordeel op en
schaden contrast of prestaties.


### 3.4b Thema Warm Oranje (THEMA-ORANJE-1, 14-11-2026)

Licht, plat thema `:root[data-theme="orange"]` naar de schermvoorbeelden van de operator: crèmewit canvas `#f8f6f3`,
witte kaarten, hoofdkleur `#c2410c` (witte tekst 5,2:1), primary-container `#9a3412` met witte tekst, secundaire
tekst `#6b5a4c`, Manrope voor alles. Contrast wordt gemeten door `tokensContrast.test.ts` en `aiKleuren.test.ts`.

### 3.4c Thema Zacht glas (GLAS-2 en ZACHTGLAS-1 t/m ZACHTGLAS-9, 29-11-2026)

Extra thema `:root[data-theme="zachtglas"]` (keuze `zacht-glas`, *Instellingen → Over → Weergave*); de bestaande thema's
blijven de standaard. Ontwerp: Stitch-voorstel `premium-25-huis-zand-glas-blauw-gloed` (register: `design/REVIEW.md`,
sectie *Zand met glas en gloed in het huisblauw*), gekozen door de operator na meerdere rondes.

- **Ondergrond.** Een zandverloop (`#d9cfbf`, `#e8e0d2`, `#f4f0e8`) met drie zachte gloeden in blauw (`--weergave-pagina`,
  hoogstens 45% dekking). Zijbalk, bovenbalk en statusbalk hebben geen eigen kleur en liggen op dezelfde ondergrond.
- **Glas.** Kaarten (`[data-kaart]`, 62%), zijbalk, detailpaneel, bovenbalk, commandobalk en statusbalk (40%) zijn matglas:
  `--color-surface-container-lowest` op een deel van zijn dekking met `backdrop-filter`. Menu's, invoervelden en vensters
  blijven effen; `Dialoog` houdt zijn eigen glas (GLAS-1, D-9). Uit met *Instellingen → Over → Glas effect*, bij
  `prefers-reduced-transparency`, bij geforceerde systeemkleuren en zonder `backdrop-filter`; de gloed blijft dan staan.
  De kleurtokens zijn effen waarden, zodat de contrasttest werkt en de menu's ondoorzichtig blijven.
- **Kleur.** Hoofdkleur het huisblauw `#00288e` (wit erop 12,4:1); knoppen en actieve menuregel een verloop van `#1e40af` naar
  `#316bf3` (wit erop 8,7:1 en 4,6:1); secundair `#0051d5`. Statuskleuren zoals elders; de aandachtstekst is `#a94c08` (4,5:1 op de zebra).
- **Letters (ZACHTGLAS-8).** Tekst en labels Inter; koppen en bedragen Plus Jakarta Sans met tabelcijfers (gemeten: zonder
  `tnum` negen verschillende cijferbreedtes, met `tnum` alle tien 600; de interface zet `tnum` overal aan). Pakket
  `@fontsource-variable/plus-jakarta-sans` 5.3.0 (OFL-1.1), mee geleverd in web en mobiel (LT-5).
- **Indeling (ZACHTGLAS-3).** Het paneel *Details* staat in dit thema standaard dicht; *Details tonen* brengt het terug.
  Alleen de beginstand verandert (`Frame.tsx`).
- **Contrast.** `apps/web/src/app/zachtGlasContrast.test.ts` rekent met de ongunstigste ondergrond (donkerste zand, sterkste
  gloed vol, de op een na sterkste op 30%) en eist 4,5:1 voor gewone tekst, secundaire tekst en links direct op de gloed en op
  het glas van kaart en balken; `tokensContrast.test.ts` en `aiKleuren.test.ts` meten het tokenblok. Axe in een echte browser
  (Chromium, 29-11-2026, drie schermen) meldt geen overtredingen.
- **Niet overgenomen uit het ontwerp:** een tweede lettertype voor lopende tekst, kleinere menuregels (blijft 44 px, aanraakdoel)
  en een enkele bovenbalk (de commandobalk met *Bestand* en *Hulp* blijft, nu als glas zonder eigen vlak).

### 3.4d Thema Loop (THEMA-LOOP-1, 30-11-2026)

Extra thema `:root[data-theme="loop"]` (keuze `loop`, *Instellingen → Over → Weergave*); het klassieke thema *Licht* blijft
de standaard. Kleuren en vormen zijn gelezen uit de gepubliceerde stylesheet van watvindenwijvan.nl (skin "loop").

- **Kleur.** Papier `#dcdad6`, witte verhoogde vlakken, inkt `#0b0b0d`, violet `#5338f0` als hoofdkleur en `#3a20c9` als
  secundaire kleur, `#aa2739` als foutkleur (`#b42b3d` van de site haalt 4,49:1 op het papier). De statusranden en de tertiaire kleuren zijn door ons afgeleid van de statuskleuren van die stijl;
  `tokensContrast.test.ts` toetst ze.
- **Vormen.** Kaarten en Ik-wil-tegels 24 px, invoervelden 14 px, ronde knoppen; de grote vlakken (kopbalk, commandobalk,
  zijbalk, statusbalk) zijn vierkant en staan met witruimte op het papier, kop en commandobalk vormen één blok. Alles
  themagebonden onderaan `tokens.css`, alleen op het scherm.
- **Letters.** Geist (`@fontsource-variable/geist` 5.3.0, OFL-1.1) voor tekst en koppen, JetBrains Mono voor bedragen.

> **Integratie 30-11-2026.** Op de tak `thema-loop` is een tweede uitwerking van hetzelfde thema gebouwd (Geist ook voor
> bedragen, zwevende balken met vervaging, merkverloop als band). Bij het samenvoegen is de uitwerking van `main` behouden;
> van de tak zijn alleen de toelating van Geist voor *cijfers* (gemeten met fontTools) en de extra contrasttests
> overgenomen. Zie `VOORTGANG.md`.

### 3.5 De toverstafknop (besluit AI-KLEUR-1, 05-11-2026)

De AI-knop (`AiToverknop`) is paars, zodat hij opvalt tussen de blauwe knoppen, maar dieper dan Tailwind purple-600,
zodat hij de hoofdknop niet overstemt. Paars en blauw liggen voor protanopie en deuteranopie dicht bij elkaar; daarom
draagt de knop altijd het toverstaficoon en de tekst "AI", en de niet-beschikbare knop ook een slot-icoon en een
gestippelde rand.

| Toestand | Licht | Donker (dark, navy, nocturne, eigen thema donker) | Hoog contrast |
|---|---|---|---|
| Beschikbaar | vlak `#6d28d9`, tekst wit (7,1:1), hover `#5b21b6` | vlak `#c4b5fd`, tekst `#1e1b4b`, hover `#ddd6fe` | vlak `#ffff00`, tekst zwart, hover wit |
| Niet beschikbaar | vlak `#f5f3ff`, tekst `#5b21b6` (7,4:1), gestippelde rand `#8b5cf6`, hover `#ede9fe` | doorzichtig, tekst `#c4b5fd`, gestippelde rand `#8b5cf6` | zwart, tekst en gestippelde rand wit |

De waarden staan als `--ai-*` in `packages/ui/src/tokens.css`, per thema; het zijn geen `@theme`-tokens omdat zij voor
één knop gelden. Het thema *Levendig* heeft zelf een paarse hoofdkleur (`#4b2bb3`); daar is de knop fuchsia: `#a21caf` (hover `#86198f`), niet beschikbaar `#86198f` op `#fdf4ff` met rand `#d946ef`. In Windows Hoog contrast (`forced-colors`) is de niet-beschikbare knop `GrayText`; op papier wordt de knop niet afgedrukt. De test `apps/web/src/app/aiKleuren.test.ts` meet het contrast in elk thema.

### 3.6 Immersietokens: het component gaat boven het thema (THEMA-IMMERSIEF-1, 25-11-2026)

Een immersief component (attribuut `data-immersief` op zijn wortel; de varianten in `docs/componenten.html`) houdt
zijn ontwerp. Het thema levert de kleuren die het nodig heeft als `--immersie-*` in `packages/ui/src/tokens.css`,
afgeleid van de kleurtokens van het actieve thema; de effectregels van *Levendig*, *Verloop Licht* en *Nocturne Ledger*
gelden niet binnen zo'n component. Alleen voorkeuren en toegankelijkheid (glas uit, Hoog contrast, minder
doorzichtigheid, geforceerde kleuren, *Alle animaties uit*, de categorie Premium, afdrukken) zetten effecten van het
component uit. Ontwerp en contract: `docs/THEMA-IMMERSIEF-FO.md`.

| Token | Afleiding | Licht (standaard) | Afwijking per thema |
|---|---|---|---|
| `--immersie-accent-1` | `primary` | `#00288e` | papier en afdrukken: `#00288e` |
| `--immersie-accent-2` | `secondary` | `#316bf3` (= `secondary-container`) | papier en afdrukken: `#316bf3` |
| `--immersie-accent-3` | `tertiary` | `#7c3aed` | papier en afdrukken: `#7c3aed` |
| `--immersie-op-accent` | `on-primary` | `#ffffff` | papier en afdrukken: wit |
| `--immersie-glans` | `op-accent` op 35% | wit 35% | Hoog contrast en afdrukken: doorzichtig |
| `--immersie-gloed` | `accent-2` op 16% | `#316bf3` 16% | Hoog contrast en afdrukken: doorzichtig |
| `--immersie-gloed-sterk` | `accent-2` op 35% | `#316bf3` 35% | *Donker* en *Verloop Licht* 32%, *Marine en amber* en *Nocturne Ledger* 26%, *Warm Oranje* 22%; Hoog contrast en afdrukken: doorzichtig |
| `--immersie-schaduw` | `overlay` op 14% | `#0c1938` 14% | Hoog contrast en afdrukken: doorzichtig |
| `--immersie-glas` | `surface-container-lowest` op 72% | wit 72% | *Donker*, *Kleurenblindvriendelijk* en *Verloop Licht* 74%, *Marine en amber* en *Nocturne Ledger* 80%, *Warm Oranje* 84%; effen bij glas uit, Hoog contrast, minder doorzichtigheid, zonder `backdrop-filter`; `Canvas` bij geforceerde kleuren; wit op papier |
| `--immersie-rand` | `accent-2` 45% met `surface-container-lowest` | `#a2bcfa` (afgerond) | Hoog contrast: `outline` |

Gemengd wordt in sRGB. De afwijkende dekking van glas en sterke gloed zet een thema met `--immersie-thema-glas` en
`--immersie-thema-gloed-sterk` op `:root` én op `[data-immersief]`, zodat de menging op het component zelf wordt
uitgerekend (ook boven een vlak dat de kleurtokens lokaal overschrijft, zoals het papieren rapport).

Gemeten (WCAG 2.1 §1.4.3; Hoog contrast 7:1, overige thema's 4,5:1) in `apps/web/src/app/immersieTokens.test.ts`:
`op-accent` op elke stop en op het zwakste van 21 punten van elk verloop tussen twee stops; `on-surface` en
`on-surface-variant` op het glas boven `surface`, `surface-container-lowest`, `surface-container-highest`, de drie stops
en de uitersten **zwart en wit** (matglas ligt boven inhoud die eronder schuift; dezelfde methode als het glas van
`Dialoog`); en `on-surface` en `on-surface-variant` op de gloed en de sterke gloed boven `surface`,
`surface-container-lowest` en `surface-container-low` (een lichtvlek kan onder tekst liggen). Licht: wit op `#00288e`
12,4:1, op `#316bf3` 4,6:1, op `#7c3aed` 5,7:1; secundaire tekst op glas van 72% boven zwart 4,69:1 en op de sterke gloed
5,37:1, dus het lichte thema houdt 72% en 35% (THEMA-1f). De zwakste secundaire tekst (`on-surface-variant`) per thema,
vóór → na de afwijkende dekking:

| Thema | Glas boven zwart of wit | Sterke gloed |
|---|---|---|
| *Donker* | 4,38 → 4,73 (74%) | 4,38 → 4,71 (32%) |
| *Kleurenblindvriendelijk* | 4,49 → 4,75 (74%) | 4,61 (35%) |
| *Marine en amber* | 3,61 → 4,78 (80%) | 3,68 → 4,63 (26%) |
| *Levendig* | 4,56 (72%) | 4,86 (35%) |
| *Verloop Licht* | 4,37 → 4,62 (74%) | 4,39 → 4,62 (32%) |
| *Nocturne Ledger* | 3,65 → 4,86 (80%) | 3,72 → 4,77 (26%) |
| *Warm Oranje* | 3,30 (72%), 4,31 (82%) → 4,54 (84%) | 3,75 → 4,53 (22%) |

De zachte gloed (16%) haalt de eis in elk thema (zwakste: *Warm Oranje* 4,93:1). Een gloed of lichtvlek ligt alleen op
de pagina, een kaart of een zacht getint vlak onder tekst, nooit op matglas, een sterker getint vlak of een accentvlak;
daar wordt hij niet gemeten. Glans, schaduw en rand liggen niet onder tekst en worden niet als tekst gemeten. Het lichte
tokenblok verandert niet (THEMA-1f).

### 3.2 Tekstschaal aangevuld (F-167)

De schermen gebruiken sinds het begin `text-title-lg`, `text-title-sm` en `text-label-lg`, maar die drie
treden stonden niet in `@theme` in `packages/ui/src/tokens.css`. Tailwind CSS 4 geeft alleen
hulpklassen uit voor tokens die daar staan, dus die koppen en labels stonden op het formaat en gewicht
van de bodytekst. De drie treden zijn toegevoegd met de waarden uit de front-matter: **title-lg 18/24
px 600**, **title-sm 13/18 px 600** en **label-lg 14/20 px 500**. Zij passen in de bestaande schaal
(`title-lg` 18 px tussen `headline-sm` 16 px en `headline-md` 20 px) en veranderen geen bestaand token.

## 4. Nog niet vastgesteld

- **Exacte maatvoering** (bovenbalk 48 px, zijbalk 220/56 px, detailpaneel 340 px, statusbalk 28 px)
  komt uit de beschrijvende tekst van het voorstel en is nog niet tegen het scherm gemeten.
