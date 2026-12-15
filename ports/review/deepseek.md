# DeepSeek variants review

- **Worktree:** `.worktrees/deepseek`
- **Branch:** `review/deepseek`
- **Scope:** `ports/deepseek/**` and this file only. `showcase/`, `ports/tools/`, `ports/css/`, the other ports and the shared JavaScript were not edited.
- **Server:** `python3 -m http.server 8787` from `ports/`, opened as `http://localhost:8787/deepseek/index.html`.
- **Viewport used:** 360 x 536 CSS px, DPR 3. That is the WebView's real phone width, so the 360 px requirement was tested, not simulated.

## Method

1. **Source read.** Read `ports/README.md`, `ports/deepseek/README.md`, `objecten.json`, `deepseek.css`, `lab.js`, `index.html` and `ports/tools/bouw-deepseek.mjs` before touching anything.
2. **Data audit.** Checked all 88 component ids against `ports/spec/index.json`; checked that every component has exactly the five material keys, a non-empty name for each, five distinct names within the component, and that `varianten.js` is byte-for-byte in sync with `objecten.json` and the spec metadata.
3. **Render pass over all 880 variants.** Drove the lab through its own controls (the sidebar buttons and the two tabs) for every component in both families: 176 lab states x 5 cards = 880 mounted variants. For each card: title, material/treatment label, description, number, mount result, `data-deca-gedrag="fout"`, empty mount text, duplicate ids and `data-deca-genamespaced`.
4. **Geometry pass at 360 px.** For every card: `.ds-kaart`, `.ds-kaart__vak`, `.ds-neu` / `.ds-obj` and `.ds-obj__vak`; compared `scrollWidth` with `clientWidth` (card, frame and nameplate), checked the page `scrollWidth` and every painted element against the viewport edge.
5. **Computed-style pass.** Read the actual computed shadows, radii, palettes and frame signatures for all 88 x 5 neumorphisms and all 88 x 5 material frames; checked that all five treatments/frames are distinct per component, not just declared in CSS.
6. **Contrast pass.** Walked every element with direct text in every variant (880 variants), resolved its computed colour against the nearest opaque `background-color` (falling back to the material/treatment surface), and computed WCAG ratios for normal and large/bold text. This is an approximation for gradients and patterns, so the textile weave stripes, the paper edges and the nameplates were checked separately.
7. **Targeted deep checks.** `knop` (all 10), `selectievakje` and `takenlijst` (checkbox states), `lijstregel` (textile row), `codeblok` (dark surface after the skin), `aftelling` (separator), `adresveld` (label focus in card 5), `datatabel` (internal scroll), `schakelaar` (track), `briefdocument` (watermark), the five material signature cards and the five Zonring cards. Together roughly 45 cards had a per-card computed-style inspection; all 880 had the automated passes above.

**Honesty about screenshots.** The browser tool could navigate and evaluate the page, but `browser_screenshot` failed consistently with "Could not open the browser preview" because the Harness surface was hidden on the phone. I therefore did **not** eyeball 880 bitmaps. All 880 were rendered and measured in the live DOM; ~45 cards were inspected in computed-style detail. A human-eye, pixel-level pass remains unverified (see "Unverified / remaining risks").

## Result at a glance

- 88/88 components, 880/880 variants rendered.
- 176/176 lab states show exactly **5 cards**; every card has a title, a label, a description and a number.
- **0** mounts with `data-deca-gedrag="fout"`; **0** empty `[data-vak]` mounts.
- **0** duplicate ids after the fix; before the fix eight static components had 1-4 duplicate ids across the five cards.
- **0** horizontal overflow of the page, the card or the material frame at 360 px; **0** clipped nameplates.
- 88/88 neumorphism sets: five distinct box-shadow strings, five distinct `--nb` palettes and five distinct `--nb-radius` values (16 / 13 / 19 / 26 / 20 px). Four distinct accent colours, because Zonverhoogd and Zonring deliberately share the amber; they are separated by palette, radius and the always-visible amber ring.
- 88/88 material sets: five distinct frame backgrounds, radii, surface colours and inner borders.
- Contrast scan after the fixes: **0** below-4.5:1 findings in either family under the model described above. Before the fixes the same scanner reported 239 findings across 43 components (object family) and 297 across 71 components (neu family), led by the textile buttons and the light-on-light code block.

## What was actually measured

- Viewport 360 px: page `scrollWidth` = 360, lab = 360, grid = 340, card = 340, card content = 338, neumorphic frame = 318, object frame = 280-288 depending on material.
- 8 static components with ids: `formulierwerkvlak`, `invoerveld`, `keuzelijst`, `veldfout`, `adresveld`, `invoerraster`, `ibanveld`, `veldgroep`. After the fix every id is prefixed (`dcNNNN-`) and all `for` references resolve inside their own card. A click on the first label in card 5 of `adresveld` focused `dc3625-av-straat`, an input inside card 5, not card 1.
- Checkbox states, all five materials: unchecked background = material `--surface-lowest`; checked background and border = material `--primary`; checkmark = material `--on-primary`. Contrast of the checked mark is 5.67-6.83:1 depending on the material.
- Textile buttons: background `#45563f`, text `#fbf7ec` = 7.39:1; the lightest weave stripe (16% white over the base) still gives 4.84:1. Before the fix the lightest stripe was 2.45:1 and the flat base 3.95:1.
- Code block (Sun Neumorphism): now the original `#12162e` surface in all five treatments; line numbers `#8f9ac9` on that surface = 6.47:1. The syntax tokens keep their dark-theme colours and measure 8.4-14.8:1.
- Zebra table rows: computed row colours are now derived from the material (e.g. textile `color(srgb 0.9266 0.9058 0.8590)`, wood `0.9204 0.8832 0.8277`), not the root lavender `#f8f6fb`.
- Nameplates: material label opacity raised from 0.72 to 1 and from 0.60 to 0.64 rem (10.24 px); plate label contrast is 6.55-9.96:1. No nameplate overflows its frame at 360 px.
- Neumorphism accent text: `--nb-accent` was 3.03-4.35:1 on the five treatment surfaces; it is now 4.97-5.58:1. Secondary text `--nb-zacht` is 4.82:1 on the darkest surface (Zonverdiept) and 5.01:1 on Zonverhoogd. Semantic green is 4.88-5.03:1 and tertiary 5.26-5.43:1.
- Material secondary text `--on-surface-variant` on the darkest material surface: hardware 5.12:1, paper 4.77:1, wood 5.22:1, textile 5.09:1, ceramic 5.29:1. It was 3.89-4.41:1 for four of the five before.

## Family and frame distinctness

**Sun Neumorphism (per component).** All 88 have five distinct computed wrapper shadows, five palettes and five radii. The radii are 16 px (Zonverhoogd), 13 px (Zonverdiept, inset), 19 px (Dubbele inkeping, double inset ring), 26 px (Zonklei, peach gradient) and 20 px (Zonring, cool stone with a 1.5 px amber ring; the only treatment whose wrapper and skinned controls carry a visible amber rim). Zonring was the weakest pair with Zonverhoogd before the fix: both were warm cream (#e9e2d4 vs #ece6d8), both 15/16 px and almost the same shadow. It is now a separate palette, radius and ring.

**Materials (per component).** All 88 have five distinct frame backgrounds, radii, surface colours and inner borders. The signatures were read from computed styles, not only from source:
- **Geborsteld metaal / hardware:** four radial screw heads at 13 px from the corners (2.4 px dark centre + light ring), a 100deg brushed repeating gradient, 14 px radius and an inset top highlight. Measured on all five knop cards.
- **Papier en inkt / papier:** a 26 x 26 px folded corner via `::before`, two fibre repeating gradients (42deg and -42deg), dashed inner border, 4/14/14/6 px radius and a 0.35deg rotation.
- **Gelakt hout / hout:** 91deg/89deg grain repeating gradients on the frame, inner panel and nameplate, 16 px radius.
- **Geweven textiel / textiel:** two-axis weave (90deg and 0deg 2 px/4 px), dashed stitch border plus an inset outline, 20 px radius, dark green frame.
- **Geglazuurd keramiek / keramiek:** three enamel speckle radial gradients, a glossy top-left radial, a 5 px white glazed rim and a 10/10/18/18 px radius.

## Per-component results

`neu` = 5 distinct Sun Neumorphism treatments rendered; `obj` = 5 distinct materials rendered with five non-empty, distinct object names; `mount` = exactly five cards with titles, labels, descriptions and no `data-deca-gedrag="fout"`. The notes describe the local defect found and its resolution, or a remaining risk.

| # | id | component | neu | obj | mount | notes |
| ---: | --- | --- | :---: | :---: | :---: | --- |
| 1 | `knop` | Knop | 5/5 | 5/5 | ok | — |
| 2 | `kbd` | Kbd | 5/5 | 5/5 | ok | — |
| 3 | `kaart` | Kaart | 5/5 | 5/5 | ok | — |
| 4 | `paginakop` | Paginakop | 5/5 | 5/5 | ok | — |
| 5 | `sectiekop-met-acties` | Sectiekop | 5/5 | 5/5 | ok | object names "Lade" (hout) and "Gordijnroede" (textiel) replaced with "Houten balk" and "Titelband" |
| 6 | `meer-uitleg` | MeerUitleg | 5/5 | 5/5 | ok | object names "Boomstamring" (hout) and "Label" (textiel) replaced with "Houten kaart" and "Stofetiket" |
| 7 | `uitklapper` | Uitklapper | 5/5 | 5/5 | ok | — |
| 8 | `formulierwerkvlak` | Formulierwerkvlak / FormulierSectie | 5/5 | 5/5 | ok | duplicate IDs fw-naam/fw-mail across the five cards; fixed in lab.js |
| 9 | `formuliervoet` | FormulierVoet | 5/5 | 5/5 | ok | — |
| 10 | `invoerveld` | Invoerveld | 5/5 | 5/5 | ok | duplicate IDs iv-rel/iv-zoek across the five cards; fixed in lab.js |
| 11 | `keuzelijst` | Keuzelijst | 5/5 | 5/5 | ok | duplicate ID kl-gb across the five cards; fixed in lab.js |
| 12 | `veldfout` | VeldFout | 5/5 | 5/5 | ok | duplicate IDs vf-mail/vf-fout across the five cards; fixed in lab.js |
| 13 | `bedragveld` | Bedragveld | 5/5 | 5/5 | ok | — |
| 14 | `getalveld` | Getalveld | 5/5 | 5/5 | ok | — |
| 15 | `zoekkeuze` | Zoekkeuze | 5/5 | 5/5 | ok | object names "Zoekmodule", "Weefsel", "Theeblad" replaced with "Toetsenpaneel", "Stofmonster", "Letterbak" |
| 16 | `keuzekaarten` | Keuzekaarten | 5/5 | 5/5 | ok | — |
| 17 | `datumveld` | Datumveld | 5/5 | 5/5 | ok | — |
| 18 | `kalender` | Kalender | 5/5 | 5/5 | ok | — |
| 19 | `selectievakje` | Selectievakje | 5/5 | 5/5 | ok | checked checkbox was invisible in all five materials; fixed. Object name "Houtnerf" replaced with "Houten vinkje" |
| 20 | `kleurveld` | Kleurveld | 5/5 | 5/5 | ok | — |
| 21 | `schakelaar` | Schakelaar | 5/5 | 5/5 | ok | unchecked track used the root lavender --surface-high; material token override added |
| 22 | `zoekveld` | Zoekveld | 5/5 | 5/5 | ok | invented object name "Speurhout" replaced with "Houten loep" |
| 23 | `bestandskiezer` | Bestandskiezer | 5/5 | 5/5 | ok | — |
| 24 | `codeveld` | Codeveld | 5/5 | 5/5 | ok | — |
| 25 | `lijstregel` | Lijstregel | 5/5 | 5/5 | ok | textile list row had 1.07:1 secondary text on the dark green button; fixed |
| 26 | `periodekiezer` | Periodekiezer | 5/5 | 5/5 | ok | — |
| 27 | `datumbereik` | Datumbereik | 5/5 | 5/5 | ok | object name "Houtnerf" replaced with "Datumlat" |
| 28 | `adresveld` | Adresveld | 5/5 | 5/5 | ok | duplicate IDs av-straat/av-postcode/av-plaats; labels pointed at card 1. Fixed and verified: label click in card 5 focuses the prefixed input in card 5 |
| 29 | `invoerraster` | Invoerraster | 5/5 | 5/5 | ok | duplicate IDs ir-1..ir-4 across the five cards; fixed in lab.js |
| 30 | `ibanveld` | IbanVeld / IbanWeergave | 5/5 | 5/5 | ok | duplicate ID ib-in across the five cards; fixed in lab.js |
| 31 | `bedrag` | Bedrag | 5/5 | 5/5 | ok | — |
| 32 | `aantal` | Aantal | 5/5 | 5/5 | ok | — |
| 33 | `percentage` | Percentage | 5/5 | 5/5 | ok | green semantic text had 4.09:1 in Zonverdiept; semantic token darkened |
| 34 | `statuslabel` | Statuslabel | 5/5 | 5/5 | ok | — |
| 35 | `melding` | Melding | 5/5 | 5/5 | ok | — |
| 36 | `toestanden` | LegeToestand / Skelet / Laden / LaadSkelet | 5/5 | 5/5 | ok | — |
| 37 | `tabel` | Tabel / TabelKop / TabelRij / TabelCel / TabelScroller / TabelSkelet | 5/5 | 5/5 | ok | zebra rows were root lavender; fixed with a material-derived --zebra |
| 38 | `regeltabel` | Regeltabel / regelLabel | 5/5 | 5/5 | ok | — |
| 39 | `tabelhulp` | SorteerKop / TabelWerkbalk / TabelGeenResultaat | 5/5 | 5/5 | ok | textile object name "Ritssluiting" replaced with "Labelstrook"; zebra now material-tinted |
| 40 | `sorteerbaar` | Sorteerbaar | 5/5 | 5/5 | ok | — |
| 41 | `paginering` | Paginering | 5/5 | 5/5 | ok | — |
| 42 | `datatabel` | DataTabel | 5/5 | 5/5 | ok | zebra rows were root lavender (fixed). At 360 px the internal .tabelscroller is 260 px wide with 341 px content: horizontal scroll, content reachable (remaining risk) |
| 43 | `takenlijst` | Takenlijst / Taak | 5/5 | 5/5 | ok | checked checkbox invisible in all materials; textile row meta was dark-on-dark. Both fixed |
| 44 | `reactiedraad` | Reactiedraad | 5/5 | 5/5 | ok | object name "Houtnerf" replaced with "Brievenstandaard"; white avatar text on accent was 4.0:1, fixed by darker accent |
| 45 | `gegevenslijst` | Gegevenslijst | 5/5 | 5/5 | ok | — |
| 46 | `wizard` | Wizard | 5/5 | 5/5 | ok | accent text was 3.03:1 on Zonklei; accent darkened |
| 47 | `stapper` | Stapper | 5/5 | 5/5 | ok | accent text was 3.03:1 on Zonklei; accent darkened |
| 48 | `trendlijn` | Trendlijn | 5/5 | 5/5 | ok | — |
| 49 | `kerncijfer` | Kerncijfer / Kerncijfers | 5/5 | 5/5 | ok | green percentage text was 4.22:1 on Zonklei; semantic token darkened |
| 50 | `herstelsleutel` | HerstelsleutelBlok | 5/5 | 5/5 | ok | — |
| 51 | `vingerafdruk` | VingerafdrukBlok | 5/5 | 5/5 | ok | object names "Houtnerf" and "Stempel" replaced with "Houten stempel" and "Stofafdruk" |
| 52 | `qr-code` | QrCode | 5/5 | 5/5 | ok | — |
| 53 | `vergelijkcode` | Vergelijkcode | 5/5 | 5/5 | ok | — |
| 54 | `codeblok` | Codeblok | 5/5 | 5/5 | ok | the Sun Neumorphism skin turned the dark code surface light while keeping pastel syntax colours (1.18-1.65:1). Code surface restored; line numbers 3.08:1 -> 6.47:1 |
| 55 | `aftelling` | Aftelling | 5/5 | 5/5 | ok | separator colon was 2.71-3.97:1; darkened to --on-surface-variant |
| 56 | `voortgangsbalk` | Voortgangsbalk | 5/5 | 5/5 | ok | — |
| 57 | `dialoog` | Dialoog | 5/5 | 5/5 | ok | — |
| 58 | `hulp` | HulpPaneel | 5/5 | 5/5 | ok | — |
| 59 | `hulpknop` | HulpKnop | 5/5 | 5/5 | ok | — |
| 60 | `velduitleg` | VeldUitleg | 5/5 | 5/5 | ok | — |
| 61 | `actiedialoog` | Actiedialoog | 5/5 | 5/5 | ok | — |
| 62 | `ai-knoppen` | AiKnop | 5/5 | 5/5 | ok | tertiary accent was the root violet; now material primary |
| 63 | `tipprompt` | TipPromptKaart | 5/5 | 5/5 | ok | tertiary accent was root violet (fixed); tertiary text was 4.18:1 (fixed) |
| 64 | `bannerkaart` | BannerKaart | 5/5 | 5/5 | ok | — |
| 65 | `rapportcontainer` | RapportContainer | 5/5 | 5/5 | ok | — |
| 66 | `watermerk` | Watermerk | 5/5 | 5/5 | ok | — |
| 67 | `briefdocument` | BriefDocument | 5/5 | 5/5 | ok | decorative .document__watermerk is clipped 28 px on each side by .ds-obj__vak overflow:hidden; judged intentional edge bleed, not a content loss (remaining risk) |
| 68 | `documentviewer` | Documentviewer | 5/5 | 5/5 | ok | — |
| 69 | `grafiek` | Grafiek | 5/5 | 5/5 | ok | textile object name "Tapijt" replaced with "Borduurkaart" |
| 70 | `kleurkiezer` | KleurKiezer | 5/5 | 5/5 | ok | — |
| 71 | `sleepzones` | SleepZones | 5/5 | 5/5 | ok | — |
| 72 | `revisiehistorie` | Revisiehistorie | 5/5 | 5/5 | ok | — |
| 73 | `statusitem` | Statusitem | 5/5 | 5/5 | ok | shares the generic status-object family (lamp/stamp/board/woven label) with syncstatus and verbindingsstatus; accepted for status-bar items, but least distinctive names in the set (remaining risk) |
| 74 | `verbindingsstatus` | Verbindingsstatus | 5/5 | 5/5 | ok | shares the generic status-object family with syncstatus/statusitem; accepted, but least distinctive names (remaining risk) |
| 75 | `bewaarstatus` | Bewaarstatus | 5/5 | 5/5 | ok | — |
| 76 | `ai-statusitem` | AiStatusitem | 5/5 | 5/5 | ok | tertiary accent was root violet; now material primary |
| 77 | `syncstatus` | Syncstatus | 5/5 | 5/5 | ok | shares the generic status-object family with verbindingsstatus/statusitem; accepted, but least distinctive names (remaining risk) |
| 78 | `knoppengroep` | Knoppengroep / Knoppenrij | 5/5 | 5/5 | ok | — |
| 79 | `veldgroep` | Veldgroep | 5/5 | 5/5 | ok | duplicate IDs vg-1/vg-2 across the five cards; fixed in lab.js |
| 80 | `laadindicator` | Laadindicator | 5/5 | 5/5 | ok | — |
| 81 | `tijdveld` | Tijdveld | 5/5 | 5/5 | ok | — |
| 82 | `afbeelding` | Afbeelding | 5/5 | 5/5 | ok | — |
| 83 | `maskerveld` | Maskerveld | 5/5 | 5/5 | ok | — |
| 84 | `herkomstlabel` | Herkomstlabel | 5/5 | 5/5 | ok | — |
| 85 | `handelingregel` | Handelingregel | 5/5 | 5/5 | ok | — |
| 86 | `terugdraaidialoog` | Terugdraaidialoog | 5/5 | 5/5 | ok | object names are identical to actiedialoog (Bevestigingspaneel/Handtekening/Deurtje/Slot/Zegel); both are dialogs, so accepted. This is the most generic reuse in the set. |
| 87 | `bronfilter` | Bronfilter | 5/5 | 5/5 | ok | textile object name "Zeef" duplicated the wood "Houtzeef"; replaced with "Filterdoek" |
| 88 | `tijdlijn` | Tijdlijn | 5/5 | 5/5 | ok | hardware name was the component name "Tijdlijn" and hout was "Houtbalk"; replaced with "Filmstrook" and "Jaarring", papier "Archief" -> "Archiefmap" |

## Fixes made (all inside `ports/deepseek`)

1. **`lab.js:160-166`** - after `component.maak(vak)`, call `window.DecaGedrag?.namespaceer?.(vak)`. The kernel only namespaces components that have an init function, so the eight static component types kept the same ids in all five cards. The call is a no-op for behaviour components (the kernel guard `data-deca-genamespaced` already set) and prefixes the static ones. Verified: duplicate ids 0/176 states; label focus stays in its own card.
2. **Material input skin (`deepseek.css:817, 891, 972, 1042, 1115`)** - exclude `checkbox`, `radio`, `range` and `color` inputs from the per-material input rule. These stateful controls must keep their own checked/disabled painting.
3. **Checkbox states (`deepseek.css:1127-1146`)** - explicit unchecked (`--surface-lowest`, `--outline`), checked/indeterminate (`--primary`) and disabled (`--disabled-vlak`) styles. Before the fix the checked background was the same light material as unchecked and the near-white checkmark was invisible.
4. **Material token completeness (`deepseek.css:712-720`)** - derive `--surface-bright`, `--surface-high`, `--surface-highest`, `--zebra`, `--disabled-vlak`, `--on-disabled`, `--secondary`, `--tertiary` and `--on-tertiary` from the material base. This fixes the lavender switch track, the lavender table stripes and the indigo focus rings inside the metal/paper/wood/textile/ceramic frames.
5. **Material secondary text (`deepseek.css:795, 947, 1016, 1094`)** - darken `--on-surface-variant` for hardware (`#566168` -> `#4a545b`), wood (`#6e5439` -> `#5e462e`), textile (`#626553` -> `#545746`) and ceramic (`#55686a` -> `#415456`). Paper already passed.
6. **Nameplates (`deepseek.css:748-755`)** - material label from 0.60 rem/0.72 opacity to 0.64 rem/1.0; contrast 6.55-9.96:1 and still no overflow at 360 px.
7. **Textile buttons and rows (`deepseek.css:1026-1040`)** - button base `#6c8166` -> `#45563f`, weave stripe 0.28 -> 0.16, and lighten the list-row secondary text that would otherwise inherit the dark material variant on a dark green button.
8. **Sun Neumorphism contrast (`deepseek.css:435-436, 467-471`)** - darken `--nb-accent` per treatment (4.97-5.58:1), `--nb-zacht` to `#675d4e` (4.82:1 on Zonverdiept), and override the semantic green/amber/red and tertiary tokens for the beige surfaces. Placeholder mix 48% -> 76% ink.
9. **Zonring separation (`deepseek.css:533-548`)** - cool stone palette `#e4e7e0`, 20 px radius and an always-visible 1.5 px amber ring in `--nb-buiten` (plus the 2 px inset ring on primary buttons). It is now unmistakably different from Zonverhoogd in a static card.
10. **Code block (`deepseek.css:587-591, 1149-1157`)** - remove `.codeblok` from the neumorphic surface group so its dark `#12162e` code surface and pastel syntax stay together; give it a separate radius/shadow. Line numbers lightened to `#8f9ac9` (6.47:1). The same line-number fix applies in the material family.
11. **Aftelling (`deepseek.css:1155-1157`)** - separator colon uses `--on-surface-variant` instead of a very light grey.
12. **Object names (`objecten.json`)** - 19 names replaced where they were the component name, an invented word or a generic material label. `varianten.js` regenerated with `node ports/tools/bouw-deepseek.mjs`; `index.html` and `README.md` came out byte-identical, so the generated data is back in sync.
13. **Lab labels (`deepseek.css` page section)** - darkened the sidebar headings/counters and card labels from `#a08b68`/`#93805f` to `#7c6a4e` (>= 4.8:1 on the cream surfaces); removed a dead textile `:not(:has())` rule.

## Systemic issues (recorded, not edited)

1. **`ports/js/gedrag.js:1759-1763`** - `initialiseer()` returns `'geen'` for static components before calling `namespaceer(root)`. Any host that mounts more than one instance of a static component gets duplicate ids and cross-wired labels. This is the root cause of the eight static-component id collisions; `lab.js` now works around it. Suggested generator/kernel fix: call `namespaceer(root)` before the `if (!fn)` return (or in the `maak()` wrapper for every component).
2. **`ports/tools/bouw-deepseek.mjs:68`** - `objecten: objecten.namen[c.id] || {}` silently accepts a missing component or a missing material; the lab then falls back to the material short name (`lab.js:78, 126`). The generator should fail loudly when a component does not have exactly the five material keys, non-empty values and five distinct names. It currently has no such validation. I did not edit the shared generator; the data is complete today.
3. **`ports/tools/bouw-deepseek.mjs:95, 113`** - the meta description and the "880 varianten" pill are hardcoded, while the intro already uses `componenten.length`. A different component count produces a stale page. Use `componenten.length * 10` in both places.
4. **`ports/css/deca.css:3041` / code block theme** - the code line numbers are 3.08:1 on the source's own dark surface. The lab now overrides this locally; the proper fix is a code-number token in the source theme. Similarly, the `.selectievakje input:checked` rule relies on a background override that any broad `!important` input skin will defeat; the material skin fix should be a reusable rule, not a lab-only patch.
5. **Screenshot tooling** - `browser_screenshot` fails while the Harness surface is hidden; a visual review of this lab on a phone cannot currently produce bitmaps. That is environmental, but it means every "visual" claim in this file is computed-style/geometry evidence.

## Unverified / remaining risks

- **No bitmap/pixel pass.** Gradients, the 2.4 px screw heads, the 26 px paper fold and the 5 px ceramic rim were verified as computed CSS and measured boxes, not as pixels a human looked at. If a screenshot becomes possible, those are the first things to confirm.
- **`datatabel` at 360 px.** The frame's `.tabelscroller` is 258 px wide and its table is 341 px; the content is reachable by horizontal scrolling inside the card, but it is not visible at once. No content is lost; this is a width-pressure risk, not a hidden-overflow failure.
- **`briefdocument` watermark.** The decorative `.document__watermerk` extends 28 px past the object frame on each side and is clipped by `.ds-obj__vak { overflow: hidden }`. I judged this an intentional bleed, not content loss; if the watermark is required content, this needs a local overflow change.
- **Status-bar names.** `statusitem`, `verbindingsstatus` and `syncstatus` share the same small-object family (status lamp, stamp, board, woven label). They are semantically related, but they are the least distinctive names left. `terugdraaidialoog` and `actiedialoog` also share one name set; both are dialogs, so accepted.
- **Flattened semantic button colours.** The skins deliberately replace danger/success button colours with the material/neumorphic surface; the label text still names the action. This is a design trade-off, not a legibility failure, but a reviewer who expects red "Verwijderen" will notice it.
- **Source check not run.** `node ports/tools/controleer-bron.mjs` cannot run in this worktree because `showcase/` is not checked out here. No file outside `ports/deepseek/` was modified; `git status` lists only the four review files plus this new report.
- **Object-name quality is subjective.** I fixed the clear cases (component name reused, invented words, generic "Houtnerf"). A few status-bar names remain generic; the rest were checked against the component's function and accepted.

## Verdict

**satisfied: ja** - with the honest qualification that "inspected" means rendered and measured for all 880 variants, with ~45 cards receiving a deeper computed-style inspection, not that 880 screenshots were reviewed. The lab now has correct 5-card states, correct labels/descriptions, unique ids, complete material tokens, visible and legible controls (including checkboxes and the code block), five distinct neumorphisms, five recognisable material frames, and no content-hiding overflow at 360 px. The remaining points are listed above; none is a blocker for the DeepSeek port.
