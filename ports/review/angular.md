# Angular-poort — sceptische review

**Werkruimte:** `.worktrees/vue-angular`, branch `review/vue-angular`
**Scope:** `ports/angular/componenten/*.component.ts` (88 bestanden),
`ports/angular/index.ts`, `ports/angular/README.md`. Niets buiten `ports/vue`,
`ports/angular` en `ports/review/*.md` is gewijzigd.

## Werkwijze

1. **Bron gelezen:** `ports/README.md`, `ports/BUGS.md`,
   `ports/tools/bouw-poorten.mjs` (Angular-sectie r. 250-319),
   `ports/js/index.mjs`, `ports/js/gedrag.js` (initialiseer/opruimen/namespaceer,
   r. 1756-1796) en `ports/css/port.css`. Steekproef volledig gelezen:
   `knop.component.ts`, `codeblok.component.ts`, `dialoog.component.ts`,
   `keuzekaarten.component.ts`, `wizard.component.ts`.
2. **Statische controle van alle 88 bestanden:** `@Component` met
   `selector: "deca-<id>"`, `standalone: true`, `encapsulation: ViewEncapsulation.None`,
   inline `template`, `@Input() className`, de rootregel
   `<div class="port-component {{ className }}" data-deca="<id>">`,
   `ngAfterViewInit`/`ngOnDestroy`, `constructor(private readonly element: ElementRef<HTMLElement>)`,
   importgebruik (elk symbool uit `@angular/core` moet ook gebruikt worden),
   meta-export en de klasse-naam.
3. **Echte compilers:** `esbuild` (TS) en `@angular/compiler` `parseTemplate`
   met `preserveWhitespaces: true` én `false` (de standaard van een echte build).
4. **AST-vergelijking:** de Angular-templateboom (elementen, *alle*
   attribuutnamen en -waarden, tekst, SVG-namespacemarkering) is voor alle 88
   componenten vergeleken met `ports/spec/componenten/<id>.json`. Dat gaat
   verder dan de meegeleverde check, die alleen klassen vergelijkt.

## Commando's en resultaten

De opdracht schreef `PORTS_ROOT="$PWD"` voor, met `.worktrees/vue-angular` als
werkmap. Dat is **fout**: de scripts zetten `PORTS_ROOT` direct vooraan
(`path.join(portsRoot, 'spec', 'componenten')`), dus `$PWD` moet de
`ports`-map zijn. Met `$PWD` op de worktree-root gebeurt dit:

```sh
PORTS_ROOT="$PWD" node .../ports/tools/controleer-syntax.mjs
# Syntaxcontrole
# Alle 0 bestanden parsen.        ← exit 0, maar er is NIETS gecontroleerd
PORTS_ROOT="$PWD" node .../ports/tools/controleer-poorten.mjs
# ENOENT ... .worktrees/vue-angular/spec/componenten        (exit 1)
PORTS_ROOT="$PWD" node .../ports/tools/vergelijk-markup.mjs
# ENOENT ... .worktrees/vue-angular/spec/componenten        (exit 1)
```

De syntaxcontrole slaat een ontbrekende componentenmap stil over
(`controleer-syntax.mjs` r. 34-37) en meldt "Alle 0 bestanden parsen" als
succes: een **valse groen** in de reviewprocedure. `ports/tools/` is niet
gewijzigd (buiten scope).

Correcte aanroep, met dezelfde werkmap:

```sh
PORTS_ROOT="$PWD/ports" node .../ports/tools/controleer-syntax.mjs
# angular ok=88 fout=0 (alle tien bibliotheken 88/0)
# "Alle 880 bestanden parsen."  exit 0

PORTS_ROOT="$PWD/ports" node .../ports/tools/controleer-poorten.mjs
# Angular pass=88 fail=0 (alle twaalf doelen 88/0)  exit 0

PORTS_ROOT="$PWD/ports" node .../ports/tools/vergelijk-markup.mjs
# angular ok, alle 11 poorten ok
# "Alle 88 componenten hebben in alle 11 poorten dezelfde klassen."  exit 0
```

`controleer-poorten.mjs` herschrijft `ports/review/matrix.json`; het verschil
was alleen het veld `gegenereerd` (tijdstempel), en dat is teruggezet.

Aanvullende controles (eigen scanner en AST-vergelijking, niet meegecommit):

| Controle | Uitkomst |
| --- | --- |
| bestanden vs spec-ids | 88/88, 0 extra/ontbrekend |
| `selector` == `deca-<id>` | 88/88 |
| `standalone: true` + `ViewEncapsulation.None` + inline template | 88/88 |
| `@Input() className` + rootregel met `{{ className }}` en `data-deca` | 88/88 |
| `ngAfterViewInit`/`ngOnDestroy` met de juiste id | 88/88 |
| ongebruikte `@angular/core`-imports | 0 (6 symbolen per bestand, allemaal gebruikt) |
| `parseTemplate` (preserveWhitespaces true én false) | 88/88, 0 fouten |
| AST gelijk aan spec (tags, attributen, tekst, SVG-namespace) | 88/88 |
| aantal interpolaties per template | exact 1 (alleen `{{ className }}`) |
| meta-export (`<ID>_META`, 8 velden) gelijk aan spec | 88/88, 44 met gedrag |
| `index.ts`: 88 exportregels, unieke klasse- en META-namen | 88, 0 duplicaten |

## Bevindingen

### A1 — `codeblok.component.ts`: witruimte binnen `<pre>` wijkt af (gefixt)

`ports/angular/componenten/codeblok.component.ts:35-43`. De generator zet elke
regel van de demo-markup op zes extra spaties (`indent()` in
`ports/tools/lib/converteer.mjs:191-197`, aangeroepen in
`ports/tools/bouw-poorten.mjs:282`). Binnen `<pre>` is die witruimte
betekenisvol: de canonieke spec heeft de regels 2-9 op kolom 0, de poort zette
er zes spaties voor. Gemeten op de template-AST: standaardtekst van de `<pre>`
was 190 + 8×6 tekens, eerste verschil `"2"` tegen `"      2"`. Angular bewaart
`<pre>`-witruimte in beide `preserveWhitespaces`-modi (gemeten), dus dit was
ook in een echte build zichtbaar geworden in de codebloktekst.

**Fix:** de leidende witruimte van de acht `pre`-regels verwijderd; de
`&#123;`/`&#125;`-entiteiten zijn ongewijzigd gebleven. Na de fix is de
`<pre>`-tekst byte-voor-byte gelijk aan de spec (190 == 190) en decodeert de
AST nog steeds naar `{` en `}`. Ook hier geldt: dit is een lokale fix in het
gegenereerde bestand, de oorzaak zit in `indent()` (systeem, zie A2 in
`ports/review/vue.md`); regenereren zet de fout terug.

### A2 — `ElementRef` wijst de host aan, niet `.port-component` (systemisch, niet gefixt)

Alle 88 bestanden doen `initialiseer("<id>", this.element.nativeElement)`
(bijv. `ports/angular/componenten/knop.component.ts:54-56`). `nativeElement` is
het host-element `<deca-knop>`, terwijl de poortroot `.port-component` de
eerstvolgende dochter is. Gevolg, hard te bewijzen uit de kern:

- `initialiseer` zet `root.dataset.decaGedrag` en `root.dataset.decaComponent`
  (`ports/js/gedrag.js:1764`, `1768-1769`) → die markeringen staan bij Angular
  op de host, bij de andere negen poorten op `.port-component`.
- `decaNs` zet `data-deca-prefix` op de root (`ports/js/gedrag.js:20-24`) → ook
  op de host.

Functioneel gaat het goed: alle 44 gedragsfuncties werken met
`root.querySelector(...)`/`querySelectorAll` op de subtree (gecontroleerd over
`ports/js/gedrag.js:73-1755`), en `namespaceer` loopt de subtree vanaf de host,
dus id's, `for`- en `aria`-verwijzingen worden net zo genamespaced. Er is geen
CSS die op `[data-deca-gedrag]` of `deca-*` selecteert (grep: 0 treffers in
`ports/css`). Het is dus een consistentie- en onderhoudsdefect (laag), geen
zichtbare bug. **Niet gefixt** omdat de fix in de generator hoort (88 bestanden)
en de opdracht de generator buiten scope houdt. Aanbeveling: in de generator een
template-referentie `#root` op de `.port-component`-div plus
`@ViewChild('root')` gebruiken, of `nativeElement.firstElementChild` doorgeven.

### A3 — De host `<deca-*>` heeft geen styling; `display` is niet geregeld (risico, niet gefixt)

`ports/css/port.css:271-273` definieert alleen `.port-component { min-width: 0 }`.
Er bestaat **geen** `deca-*`-regel in `ports/css/deca.css` of `port.css`
(grep: 0 treffers). Een onbekend element is standaard `display: inline`; de
poort div is een blok binnen een inline host. Browsers splitsen zo'n inline box
en meestal verandert de layout niet, maar het is niet geverifieerd (geen
browser) en de consument kan de host niet met `.port-component`-regels stileren.
`ViewEncapsulation.None` sluit `:host`-styling in de component uit; een globale
`deca-* { display: block }`-regel zou in `ports/css` moeten staan, en die map is
buiten scope. **Risico, geen bewezen defect.**

### A4 — README noemt het verkeerde bestand en de verkeerde export (niet gefixt)

`ports/angular/README.md:28` zegt "`index.js` — alle componenten plus een
`componenten`-lijst"; het bestand heet `index.ts`. Regel 29 zegt "`meta` — per
component dezelfde gegevens"; de echte export heet `<ID>_META` (bijv.
`CODEBLOK_META`, `ports/angular/index.ts:16`). Beide regels komen uit het
gedeelde `leesmij()`-sjabloon in de generator, dus systemisch; niet gefixt om
dezelfde reden.

### A5 — Geen Angular-versieondergrens gedocumenteerd (niet gefixt)

De gegenereerde code vereist `standalone: true` (Angular ≥ 14) en
self-closing tags zoals `<path .../>` in de SVG's (Angular ≥ 16); de README zegt
alleen `npm install @angular/core`. Met `@angular/compiler` 22.3.3 parseert
alles, maar een consument op Angular 15 krijgt een templatefout. Aanbeveling:
"Angular ≥ 16" in de README (generator-sjabloon).

### A6 — Angular-specifieke valkuilen die hier níet optreden

- **Accolades in tekst:** `codeblok` bevat `{`, `}` en `@deca/ui`.
  `escapeTemplateBraces` (`ports/tools/lib/converteer.mjs:170-178`) zet ze in
  tekst om naar `&#123;`/`&#125;`; de Angular-AST decodeert dat terug naar `{`
  en `}` (bewezen met de AST-tekstvergelijking en de `<pre>`-vergelijking: 190
  == 190 tekens). Er is nergens `{{` in tekst, dus geen ongewenste interpolatie.
- **`@` in tekst:** Angular ziet `@` alleen als blokstart bij een bekend
  sleutelwoord (`if`, `for`, `switch`, `defer`, …); `@deca/ui` is tekst.
  0 parsefouten in beide whitespace-modi.
- **Attribuutnamen met sjabloonsyntaxis** (`#`, `[`, `(`, `*`, `@`, `bind-`,
  `on-`, `let-`, `ref-`): 0 treffers in alle 88 sjablonen.
- **`viewBox`/`preserveAspectRatio`:** casing blijft behouden in de AST en de
  SVG-elementen krijgen de juiste namespace (`:svg:`-markering in de AST komt
  overeen met de canonieke `<svg>`-boom).
- **`class` met interpolatie:** `class="port-component {{ className }}"` is de
  enige interpolatie per sjabloon; `className` is een echte `@Input()`. In een
  statische attribuutvorm (`className="mijn-knop"`, zoals
  `ports/angular/README.md:22`) matcht Angular de input op naam — correct.

### A7 — De meegeleverde Angular-controle is ondiep (proces, niet gefixt)

`ports/tools/controleer-syntax.mjs:45-52` haalt de template met een regex uit
het bestand en roept alleen `parseTemplate` aan; `esbuild` stript TypeScript
zonder types te controleren (er zijn geen `@angular/core`-typings
geïnstalleerd). `@Input()`, de constructor-injectie van `ElementRef` en de
klasse-decorator worden dus **niet** door de checker gevalideerd — ik heb ze
handmatig gecontroleerd (zie de tabel hierboven). Ook
`vergelijk-markup.mjs:37-42` vergelijkt alleen klassen, geen tags, attributen of
tekst; de AST-vergelijking hierboven dekt dat gat.

### A8 — `escapeTemplateBraces` dekt alleen tekstknopen (latent systemisch risico)

`ports/tools/lib/converteer.mjs:170-178` splitst op tags en escapet alleen
tekst. Een toekomstige spec met `{`/`}` in een **attribuutwaarde** zou in de
Angular-template ongewijzigd blijven en daar als interpolatie of parsefout
kunnen eindigen. In de huidige 88 specs komt dat niet voor (scanner: 0
treffers), dus geen actueel defect.

## Controle per component (alle 88)

Legenda: **structuur** = standalone, selector, `@Input`, rootregel, hooks,
imports, meta; **markup** = Angular-AST gelijk aan de spec (tags, attributen,
tekst, SVG-namespace); **gedrag** = spec zegt `heeftGedrag` (44 van 88).

| # | id | bestand | structuur | markup | mount | gedrag | notitie |
| ---: | --- | --- | --- | --- | --- | --- | --- |
| 1 | `aantal` | `aantal.component.ts` | pass | AST gelijk | `ngAfterViewInit` | — | — |
| 2 | `actiedialoog` | `actiedialoog.component.ts` | pass | AST gelijk | `ngAfterViewInit` | ja | — |
| 3 | `adresveld` | `adresveld.component.ts` | pass | AST gelijk | `ngAfterViewInit` | — | — |
| 4 | `afbeelding` | `afbeelding.component.ts` | pass | AST gelijk | `ngAfterViewInit` | — | — |
| 5 | `aftelling` | `aftelling.component.ts` | pass | AST gelijk | `ngAfterViewInit` | ja | — |
| 6 | `ai-knoppen` | `ai-knoppen.component.ts` | pass | AST gelijk | `ngAfterViewInit` | ja | — |
| 7 | `ai-statusitem` | `ai-statusitem.component.ts` | pass | AST gelijk | `ngAfterViewInit` | — | — |
| 8 | `bannerkaart` | `bannerkaart.component.ts` | pass | AST gelijk | `ngAfterViewInit` | — | — |
| 9 | `bedrag` | `bedrag.component.ts` | pass | AST gelijk | `ngAfterViewInit` | — | — |
| 10 | `bedragveld` | `bedragveld.component.ts` | pass | AST gelijk | `ngAfterViewInit` | ja | — |
| 11 | `bestandskiezer` | `bestandskiezer.component.ts` | pass | AST gelijk | `ngAfterViewInit` | ja | — |
| 12 | `bewaarstatus` | `bewaarstatus.component.ts` | pass | AST gelijk | `ngAfterViewInit` | ja | — |
| 13 | `briefdocument` | `briefdocument.component.ts` | pass | AST gelijk | `ngAfterViewInit` | — | — |
| 14 | `bronfilter` | `bronfilter.component.ts` | pass | AST gelijk | `ngAfterViewInit` | ja | — |
| 15 | `codeblok` | `codeblok.component.ts` | pass | AST gelijk | `ngAfterViewInit` | — | `<pre>`-witruimte hersteld (A1) |
| 16 | `codeveld` | `codeveld.component.ts` | pass | AST gelijk | `ngAfterViewInit` | ja | — |
| 17 | `datatabel` | `datatabel.component.ts` | pass | AST gelijk | `ngAfterViewInit` | — | — |
| 18 | `datumbereik` | `datumbereik.component.ts` | pass | AST gelijk | `ngAfterViewInit` | — | — |
| 19 | `datumveld` | `datumveld.component.ts` | pass | AST gelijk | `ngAfterViewInit` | ja | — |
| 20 | `dialoog` | `dialoog.component.ts` | pass | AST gelijk | `ngAfterViewInit` | ja | — |
| 21 | `documentviewer` | `documentviewer.component.ts` | pass | AST gelijk | `ngAfterViewInit` | ja | — |
| 22 | `formuliervoet` | `formuliervoet.component.ts` | pass | AST gelijk | `ngAfterViewInit` | — | — |
| 23 | `formulierwerkvlak` | `formulierwerkvlak.component.ts` | pass | AST gelijk | `ngAfterViewInit` | — | — |
| 24 | `gegevenslijst` | `gegevenslijst.component.ts` | pass | AST gelijk | `ngAfterViewInit` | — | — |
| 25 | `getalveld` | `getalveld.component.ts` | pass | AST gelijk | `ngAfterViewInit` | ja | — |
| 26 | `grafiek` | `grafiek.component.ts` | pass | AST gelijk | `ngAfterViewInit` | — | — |
| 27 | `handelingregel` | `handelingregel.component.ts` | pass | AST gelijk | `ngAfterViewInit` | ja | — |
| 28 | `herkomstlabel` | `herkomstlabel.component.ts` | pass | AST gelijk | `ngAfterViewInit` | — | — |
| 29 | `herstelsleutel` | `herstelsleutel.component.ts` | pass | AST gelijk | `ngAfterViewInit` | — | — |
| 30 | `hulp` | `hulp.component.ts` | pass | AST gelijk | `ngAfterViewInit` | — | — |
| 31 | `hulpknop` | `hulpknop.component.ts` | pass | AST gelijk | `ngAfterViewInit` | ja | — |
| 32 | `ibanveld` | `ibanveld.component.ts` | pass | AST gelijk | `ngAfterViewInit` | — | — |
| 33 | `invoerraster` | `invoerraster.component.ts` | pass | AST gelijk | `ngAfterViewInit` | — | — |
| 34 | `invoerveld` | `invoerveld.component.ts` | pass | AST gelijk | `ngAfterViewInit` | — | — |
| 35 | `kaart` | `kaart.component.ts` | pass | AST gelijk | `ngAfterViewInit` | — | — |
| 36 | `kalender` | `kalender.component.ts` | pass | AST gelijk | `ngAfterViewInit` | ja | — |
| 37 | `kbd` | `kbd.component.ts` | pass | AST gelijk | `ngAfterViewInit` | — | — |
| 38 | `kerncijfer` | `kerncijfer.component.ts` | pass | AST gelijk | `ngAfterViewInit` | — | — |
| 39 | `keuzekaarten` | `keuzekaarten.component.ts` | pass | AST gelijk | `ngAfterViewInit` | — | — |
| 40 | `keuzelijst` | `keuzelijst.component.ts` | pass | AST gelijk | `ngAfterViewInit` | — | — |
| 41 | `kleurkiezer` | `kleurkiezer.component.ts` | pass | AST gelijk | `ngAfterViewInit` | ja | — |
| 42 | `kleurveld` | `kleurveld.component.ts` | pass | AST gelijk | `ngAfterViewInit` | ja | — |
| 43 | `knop` | `knop.component.ts` | pass | AST gelijk | `ngAfterViewInit` | ja | — |
| 44 | `knoppengroep` | `knoppengroep.component.ts` | pass | AST gelijk | `ngAfterViewInit` | ja | — |
| 45 | `laadindicator` | `laadindicator.component.ts` | pass | AST gelijk | `ngAfterViewInit` | — | — |
| 46 | `lijstregel` | `lijstregel.component.ts` | pass | AST gelijk | `ngAfterViewInit` | — | — |
| 47 | `maskerveld` | `maskerveld.component.ts` | pass | AST gelijk | `ngAfterViewInit` | ja | — |
| 48 | `meer-uitleg` | `meer-uitleg.component.ts` | pass | AST gelijk | `ngAfterViewInit` | ja | — |
| 49 | `melding` | `melding.component.ts` | pass | AST gelijk | `ngAfterViewInit` | ja | — |
| 50 | `paginakop` | `paginakop.component.ts` | pass | AST gelijk | `ngAfterViewInit` | — | — |
| 51 | `paginering` | `paginering.component.ts` | pass | AST gelijk | `ngAfterViewInit` | ja | — |
| 52 | `percentage` | `percentage.component.ts` | pass | AST gelijk | `ngAfterViewInit` | — | — |
| 53 | `periodekiezer` | `periodekiezer.component.ts` | pass | AST gelijk | `ngAfterViewInit` | ja | — |
| 54 | `qr-code` | `qr-code.component.ts` | pass | AST gelijk | `ngAfterViewInit` | ja | — |
| 55 | `rapportcontainer` | `rapportcontainer.component.ts` | pass | AST gelijk | `ngAfterViewInit` | — | — |
| 56 | `reactiedraad` | `reactiedraad.component.ts` | pass | AST gelijk | `ngAfterViewInit` | ja | — |
| 57 | `regeltabel` | `regeltabel.component.ts` | pass | AST gelijk | `ngAfterViewInit` | — | — |
| 58 | `revisiehistorie` | `revisiehistorie.component.ts` | pass | AST gelijk | `ngAfterViewInit` | — | — |
| 59 | `schakelaar` | `schakelaar.component.ts` | pass | AST gelijk | `ngAfterViewInit` | ja | — |
| 60 | `sectiekop-met-acties` | `sectiekop-met-acties.component.ts` | pass | AST gelijk | `ngAfterViewInit` | — | — |
| 61 | `selectievakje` | `selectievakje.component.ts` | pass | AST gelijk | `ngAfterViewInit` | ja | — |
| 62 | `sleepzones` | `sleepzones.component.ts` | pass | AST gelijk | `ngAfterViewInit` | ja | — |
| 63 | `sorteerbaar` | `sorteerbaar.component.ts` | pass | AST gelijk | `ngAfterViewInit` | ja | — |
| 64 | `stapper` | `stapper.component.ts` | pass | AST gelijk | `ngAfterViewInit` | — | — |
| 65 | `statusitem` | `statusitem.component.ts` | pass | AST gelijk | `ngAfterViewInit` | — | — |
| 66 | `statuslabel` | `statuslabel.component.ts` | pass | AST gelijk | `ngAfterViewInit` | — | — |
| 67 | `syncstatus` | `syncstatus.component.ts` | pass | AST gelijk | `ngAfterViewInit` | ja | — |
| 68 | `tabel` | `tabel.component.ts` | pass | AST gelijk | `ngAfterViewInit` | ja | — |
| 69 | `tabelhulp` | `tabelhulp.component.ts` | pass | AST gelijk | `ngAfterViewInit` | ja | — |
| 70 | `takenlijst` | `takenlijst.component.ts` | pass | AST gelijk | `ngAfterViewInit` | ja | — |
| 71 | `terugdraaidialoog` | `terugdraaidialoog.component.ts` | pass | AST gelijk | `ngAfterViewInit` | ja | — |
| 72 | `tijdlijn` | `tijdlijn.component.ts` | pass | AST gelijk | `ngAfterViewInit` | — | — |
| 73 | `tijdveld` | `tijdveld.component.ts` | pass | AST gelijk | `ngAfterViewInit` | ja | — |
| 74 | `tipprompt` | `tipprompt.component.ts` | pass | AST gelijk | `ngAfterViewInit` | ja | — |
| 75 | `toestanden` | `toestanden.component.ts` | pass | AST gelijk | `ngAfterViewInit` | — | — |
| 76 | `trendlijn` | `trendlijn.component.ts` | pass | AST gelijk | `ngAfterViewInit` | — | — |
| 77 | `uitklapper` | `uitklapper.component.ts` | pass | AST gelijk | `ngAfterViewInit` | ja | — |
| 78 | `veldfout` | `veldfout.component.ts` | pass | AST gelijk | `ngAfterViewInit` | — | — |
| 79 | `veldgroep` | `veldgroep.component.ts` | pass | AST gelijk | `ngAfterViewInit` | — | — |
| 80 | `velduitleg` | `velduitleg.component.ts` | pass | AST gelijk | `ngAfterViewInit` | ja | — |
| 81 | `verbindingsstatus` | `verbindingsstatus.component.ts` | pass | AST gelijk | `ngAfterViewInit` | ja | — |
| 82 | `vergelijkcode` | `vergelijkcode.component.ts` | pass | AST gelijk | `ngAfterViewInit` | — | — |
| 83 | `vingerafdruk` | `vingerafdruk.component.ts` | pass | AST gelijk | `ngAfterViewInit` | — | — |
| 84 | `voortgangsbalk` | `voortgangsbalk.component.ts` | pass | AST gelijk | `ngAfterViewInit` | ja | — |
| 85 | `watermerk` | `watermerk.component.ts` | pass | AST gelijk | `ngAfterViewInit` | — | — |
| 86 | `wizard` | `wizard.component.ts` | pass | AST gelijk | `ngAfterViewInit` | ja | — |
| 87 | `zoekkeuze` | `zoekkeuze.component.ts` | pass | AST gelijk | `ngAfterViewInit` | ja | — |
| 88 | `zoekveld` | `zoekveld.component.ts` | pass | AST gelijk | `ngAfterViewInit` | ja | — |


## Restrisico's en onverifieerbare punten

- **Geen Angular-runtime, geen browser.** Alleen `@angular/compiler` is
  geïnstalleerd (geen `@angular/core`, geen `platform-browser`, geen zone.js),
  dus de componenten zijn niet gebootstrapt en er is niets gerenderd. De
  template-AST is bewezen gelijk aan de spec, maar `ngAfterViewInit` en de 44
  initialisatiefuncties zijn niet uitgevoerd. **Visuele weergave en
  runtimegedrag: onverifieerd.**
- **Geen typecheck.** Zonder `@angular/core`-typings en zonder `tsc` is
  `@Input()`, de DI van `ElementRef` en `implements AfterViewInit, OnDestroy`
  alleen syntactisch (esbuild) en met de hand gecontroleerd, niet door de
  TypeScript-compiler.
- **Host-element (A2/A3):** de `data-deca-*`-markeringen staan op de host en de
  host heeft geen `display`-regel. Functioneel gedekt door de subtree-queries,
  visueel niet geverifieerd.
- **Witruimte:** een echte Angular-build gebruikt `preserveWhitespaces: false`;
  witruimte-only tekstknopen tussen elementen verdwijnen dan. `<pre>` is
  aantoonbaar uitgezonderd (beide modi geven dezelfde 190 tekens), maar
  spatiëring tussen inline-buren in de demo's is niet visueel gecontroleerd.
- **`ports/review/matrix.json`** is door de check herschreven en daarna
  teruggezet; de matrix in de repo is de bestaande versie. Het veld `bytes`
  voor `angular/codeblok` is daardoor 64 bytes te hoog; de status (`pass`)
  verandert niet en de volgende run van `controleer-poorten.mjs` werkt het bij.

## Oordeel

De 88 standalone componenten zijn vormvast, hebben een geldige selector, een
inline template dat in beide whitespace-modi foutloos parst, een AST die exact
overeenkomt met de canonieke spec, een correcte `@Input() className`, de juiste
hooks en een kloppende meta-export. Het enige lokale defect (codeblok-`<pre>`)
is gerepareerd. De resterende punten zijn systemisch (host/`ElementRef`,
README, versieondergrens) of onverifieerbaar zonder browser; geen daarvan is
een bewezen regressie in de 88 bestanden.

**satisfied: ja** — voor de geverifieerde scope (compiler, statische structuur,
AST/markuppariteit): 88/88 pass, 1 lokaal defect gefixt, 0 blokkerende punten.
De host/`ElementRef`-afwijking (A2) en de ontbrekende hoststyling (A3) staan
als systeemrisico genoteerd; visuele weergave blijft onverifieerd.
