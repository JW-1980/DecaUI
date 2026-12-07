// AI voert uit (besluiten AI-UITVOER-1 t/m 14, `docs/AI-UITVOERING-FO.md`). Een AI-actie is een keuze die
// de AI invult en die de app na akkoord of binnen de autopilot uitvoert via de gewone use-case.
// Een actie bevat nooit een bedrag dat de AI heeft bedacht (I5): bij een bankboeking is het bedrag
// dat van de mutatie en rekent de rekenkern de btw uit.

export type AiActieSoort = "bankboeking";
/**
 * `klaar`/`hulp_nodig`: door de AI klaargezet, nog niets geboekt. `concept`: door de verdiende autopilot
 * klaargezet als concept (AI-UITVOER-12); **niet** in het grootboek, de mutatie blijft open tot de
 * gebruiker *Definitief boeken* of *Afwijzen* kiest. `geboekt`: door de gebruiker ingediend (in oudere
 * gegevens uit een ontwikkelbuild ook door de autopilot). `afgewezen`: de gebruiker wees af.
 * `ingetrokken`: de AI-actie is teruggedraaid zonder tegenboeking (er was niets geboekt); alleen nog
 * in oudere gegevens: het scherm kent sinds review M3 één knop *Afwijzen*, die ook zonder tegenboeking
 * terugdraait (status `afgewezen`).
 */
export type AiActieStatus = "klaar" | "hulp_nodig" | "concept" | "geboekt" | "afgewezen" | "ingetrokken";
/** De beoordeling van een afgehandelde actie (AI-UITVOER-14). */
export type AiActieBeoordeling = "goedgekeurd" | "gewijzigd" | "afgewezen" | "hulp_nodig";
export type AiActieZekerheid = "hoog" | "midden" | "laag";
/** `concept_akkoord`: een concept van de autopilot dat de gebruiker definitief boekte. */
/**
 * Hoe een actie is geboekt: `akkoord` (klik van de gebruiker), `autopilot` (door de autopilot
 * definitief geboekt na de proefdrempel, AUTOPILOT-BOEKT-1) of `concept_akkoord` (een ouder
 * concept van de autopilot dat de gebruiker boekte).
 */
export type AiActieUitvoerwijze = "akkoord" | "autopilot" | "concept_akkoord";

/** Wat de webkant na het lezen van het A03-antwoord aan de desktop geeft. */
export interface AiBankactieInvoer {
  bankmutatieId: number;
  /** De verzending in de verzendgeschiedenis; de herkomst komt daaruit, niet van de webkant. */
  verzendingId: number;
  /** Leeg als de lezer het antwoord afkeurde: dan wordt de actie `hulp_nodig` met `reden`. */
  tegenrekening: string | null;
  btwCode: string | null;
  omschrijving: string;
  zekerheid: AiActieZekerheid;
  reden: string;
  /** De ronde waarin deze actie wordt klaargezet; leeg buiten een ronde. */
  rondeId?: string | null;
}

export interface AiActie {
  id: string;
  soort: AiActieSoort;
  functie: string;
  bankmutatieId: number;
  /** Uit de mutatie, ter weergave; nooit een AI-bedrag. Decimale tekst, bijv. "-184.20". */
  bedrag: string;
  boekdatum: string;
  tegenpartij: string | null;
  tegenrekening: string | null;
  tegenrekeningNaam: string | null;
  btwCode: string | null;
  btwRekening: string | null;
  omschrijving: string;
  zekerheid: AiActieZekerheid;
  reden: string;
  status: AiActieStatus;
  uitvoerwijze: AiActieUitvoerwijze | null;
  boeking: string | null;
  aanbieder: string | null;
  model: string | null;
  promptversie: string | null;
  aangemaaktOp: string;
  afgehandeldOp: string | null;
  /** Of de autopilot hier nu een concept van zou maken, met de redenen waarom niet. */
  autopilot: { binnenGrenzen: boolean; redenen: string[] };
  /** De beoordeling van een afgehandelde actie; `null` zolang zij open is. */
  beoordeling: AiActieBeoordeling | null;
  /** De ronde waarin de actie is klaargezet. */
  rondeId: string | null;
  /** Wanneer een geboekte actie met een tegenboeking is teruggedraaid (ISO, UTC). */
  teruggedraaidOp: string | null;
  /** De tegenboeking waarmee zij is teruggedraaid. */
  terugdraaiBoeking: string | null;
  /** De bundel van één batch-terugdraaiing; acties met dezelfde bundel horen bij elkaar. */
  terugdraaiBundel: string | null;
}

/**
 * Uitkomst van bewaren: de actie, en of de autopilot haar automatisch heeft geboekt.
 * `doorAutopilotConcept` blijft voor oudere clients en is voor een nieuwe bankactie altijd
 * `false`; de autopilot boekt na de proefdrempel definitief (AUTOPILOT-BOEKT-1).
 */
export interface AiActieBewaard {
  actie: AiActie;
  /**
   * @deprecated Sinds AUTOPILOT-BOEKT-1 maakt de autopilot geen concept meer van een bankactie;
   * bij een definitieve boeking door de autopilot is dit altijd `false`. Gebruik
   * `doorAutopilotGeboekt`.
   */
  doorAutopilotConcept: boolean;
  /**
   * De autopilot heeft de actie definitief geboekt (AUTOPILOT-BOEKT-1). Optioneel: een oudere
   * desktop stuurt het veld niet mee; ontbreekt het, dan geldt `false`.
   */
  doorAutopilotGeboekt?: boolean;
}

/** Per item van een batch: geboekt of de Nederlandse foutmelding. */
export interface AiActieBatchUitkomst {
  id: string;
  geboekt: boolean;
  melding: string | null;
}

/** Het overige open werk naast de AI-acties; `null` als de gebruiker dat onderdeel niet mag lezen. */
export interface OpenWerk {
  /** Verkoopconcepten (nog geen factuur). */
  verkoopconcepten: number | null;
}

/** De hele werkvoorraad in één aanroep (review H3): open acties per status en de recent afgehandelde. */
export interface AiWerkvoorraad {
  klaar: AiActie[];
  hulp: AiActie[];
  /** Concepten van de autopilot (AI-UITVOER-12), nieuwste eerst. */
  concepten: AiActie[];
  /** Geboekt, afgewezen of ingetrokken; laatst afgehandeld eerst. */
  uitgevoerd: AiActie[];
  /** Wat er naast de AI-acties nog open staat. */
  openWerk: OpenWerk;
}

/** Soort handeling die de autopilot kan overnemen (AI-UITVOER-13). */
/** `inkoopfactuur`: concept-inkoopfactuur uit een scan (A130, besluit AI-INKOOP-AUTO-1); ook dan alleen een concept. */
export type AiHandeling = "bankboeking" | "inkoopfactuur" | "memoriaal";

/**
 * De proefscore van één handeling, aanbieder en model (AUTO-PROEF-1; besluiten AI-RONDE4-V2, V3, V7).
 * De autopilot mag pas aan na minstens 10 geslaagde proefdraaiingen én minstens 90 % geslaagd van de
 * laatste 10 beoordeelde; de desktop controleert dat, niet het scherm.
 */
/** De telling van één promptversie binnen een proefscore (AI-RONDE4-V3). */
export interface AiProefPromptversie {
  promptversie: string;
  beoordeeld: number;
  geslaagd: number;
}

export interface AiProefscore {
  /** Beoordeelde proefdraaiingen (alle promptversies). */
  beoordeeld: number;
  /** Daarvan geslaagd (oordeel *klopt*). */
  geslaagd: number;
  /** Geslaagd van beoordeeld, naar beneden afgerond; `null` zonder beoordeelde proef. */
  percentage: number | null;
  /** Hoeveel van de laatste 10 beoordeelde proeven meetellen. */
  laatsteBeoordeeld: number;
  /** Daarvan geslaagd. */
  laatsteGeslaagd: number;
  /** Of de autopilot aan mag. */
  drempelGehaald: boolean;
  /** Hoeveel geslaagde proeven nog nodig zijn voor 10. */
  nogNodig: number;
  /** Beoordeelde proeven met een oudere promptversie dan de nieuwste (V3). */
  ouderePromptversie: number;
  /** De telling per promptversie, nieuwste versie eerst (V3). */
  perPromptversie: AiProefPromptversie[];
  /** Waarom de drempel niet is gehaald (Nederlands); `null` als hij is gehaald. */
  reden: string | null;
}

/** De autopilot van één aanbieder en model; standaard uit. */
export interface AiAutopilotModel {
  aanbieder: string;
  /** `null` als de verzending geen modelnaam had. */
  model: string | null;
  /** De proefscore (vervangt de score "24 van de laatste 25", AUTO-PROEF-1). */
  proef: AiProefscore;
  aan: boolean;
  /** Waarom de app de autopilot uitzette (bijv. een ander model in gebruik), als dat zo is. */
  uitgezetReden: string | null;
}

/** Een handeling die nooit met de autopilot kan (AUTO-PER-FUNCTIE-1, I7), met de uitleg. */
export interface AiUitgeslotenHandeling {
  /** `betaling_versturen`, `aangifte_indienen`, `factuur_verzenden` of `deponeren`. */
  handeling: string;
  reden: string;
}

/** Eén handeling op het scherm *AI-autopilot*, met een regel per aanbieder en model. */
export interface AiAutopilotHandeling {
  handeling: AiHandeling;
  modellen: AiAutopilotModel[];
  /** Wat nooit met de autopilot kan; staat in de lijst zonder schakelaar. */
  uitgesloten: AiUitgeslotenHandeling[];
}

/** De invoer van één proefdraai voor een bankmutatie: dezelfde velden als een AI-bankactie. */
/**
 * De invoer van een proefdraai. De desktop leest de keuze van het model (tegenrekening, btw-code,
 * omschrijving, zekerheid, toelichting) zelf uit het vastgelegde antwoord van de verzending; de
 * keuzevelden hieronder worden genegeerd (review AUTO-PROEF-1).
 */
export interface AiProefBankInvoer {
  verzendingId: number;
  bankmutatieId: number;
  tegenrekening: string | null;
  btwCode: string | null;
  omschrijving: string;
  zekerheid: AiActieZekerheid;
  reden: string;
  /** De proefronde (meerdere mutaties tegelijk), als die er is. */
  ronde: string | null;
}

/** Wat de autopilot zou hebben gedaan; er is niets geboekt. */
export interface AiProefuitkomst {
  status: "klaar" | "hulp_nodig";
  tegenrekening: string | null;
  btwCode: string | null;
  btwRekening: string | null;
  omschrijving: string;
  reden: string;
}

/** Wat er mis was bij *Klopt niet*. */
export type AiProefFoutsoort = "rekening" | "btw_code" | "omschrijving" | "had_hulp_nodig" | "anders";

/** Eén proefdraai met het nieuwste oordeel. */
export interface AiProef {
  id: string;
  functie: string;
  handeling: AiHandeling;
  bronId: number;
  aanbieder: string;
  model: string | null;
  promptversie: string;
  ronde: string | null;
  uitkomst: AiProefuitkomst;
  aangemaaktOp: string;
  oordeel: "klopt" | "klopt_niet" | null;
  foutSoort: AiProefFoutsoort | null;
  toelichting: string | null;
  /** De verzending in het ontwikkelaarslog (AI-RONDE4-V8): de vraag om inzending selecteert haar voor. */
  verzendingId: number;
}

/** Een AI-ronde als groep van de acties van één ronde (opdracht operator 18-11-2026). */
export interface AiRonde {
  id: string;
  aanbieder: string;
  model: string | null;
  /** Zonder klik van de gebruiker gestart (Boekhoudbot). */
  automatisch: boolean;
  begonnenOp: string;
  afgerondOp: string | null;
  aantal: number;
  open: number;
  geboekt: number;
  teruggedraaid: number;
}

export interface AiRondeDetail {
  ronde: AiRonde;
  acties: AiActie[];
  /** De vingerafdruk (`id:status`, gesorteerd, met `|`) van de zichtbare, terug te draaien acties. */
  verwacht: string;
}

export interface AiTerugdraaiItem {
  id: string;
  gelukt: boolean;
  melding: string | null;
}

export interface AiTerugdraaiUitkomst {
  bundel: string;
  acties: AiTerugdraaiItem[];
}

// -------------------------------------------------------------------------------------------------
// Fouten aanwijzen met een correctievoorstel (A126, `docs/AI-UITVOERING-FO.md` §4). Spiegel van
// `boekhoud_app::foutsignalering`. Een voorstel bevat geen bedrag (I5); uitvoeren draait de post exact
// om met een tegenboeking (I4) en gebeurt alleen na een klik van de gebruiker (I6).
// -------------------------------------------------------------------------------------------------

/** Soort vermoedelijke fout die de rekenkern aanwijst. */
export type Foutsoort = "dubbele_post" | "datum_in_toekomst" | "btw_soort_rekening" | "negatief_kassaldo";

/** De correctie die een voorstel kan dragen. */
/** `omboeken` (NIEUW-FOUT-5): tegenboeking plus dezelfde post met een andere rekening en/of btw-code. */
export type Foutcorrectiesoort = "tegenboeking" | "verplaatsen" | "omboeken" | "geen";

/** Een rekening of btw-code waarnaar de kern kan omboeken. */
export interface Doeloptie {
  code: string;
  naam: string;
}

/** Een post die de kern als vermoedelijke fout aanwijst. */
export interface Foutkandidaat {
  soort: Foutsoort;
  boekingId: number;
  datum: string;
  omschrijving: string;
  /** Bij een dubbele post: de eerdere, gelijke post. */
  gelijkAan: number | null;
  rekening: string | null;
  /** De vaste feiten in het Nederlands; dit krijgt de AI en dit toont het scherm. */
  feiten: string;
  /** De correcties waaruit de AI mag kiezen. */
  toegestaneCorrecties: Foutcorrectiesoort[];
  /** Bij omboeken: de rekeningen die de kern aanbiedt (alleen uitvoerbare doelen). */
  doelrekeningen: Doeloptie[];
  /** Bij omboeken: de btw-codes die de kern aanbiedt (zelfde btw-bedrag). */
  doelBtwCodes: Doeloptie[];
}

/** Wat de webkant na de AI-ronde aanlevert; de desktop controleert alles opnieuw. */
export interface FoutcorrectieInvoer {
  soort: Foutsoort;
  boekingId: number;
  verzendingId: number;
  correctie: string;
  nieuweDatum: string | null;
  /** Bij omboeken: een rekening uit `doelrekeningen`. */
  nieuweRekening: string | null;
  /** Bij omboeken: een code uit `doelBtwCodes`. */
  nieuweBtwCode: string | null;
  uitleg: string;
  zekerheid: string;
}

/** Een bewaard correctievoorstel. */
export interface Foutcorrectie {
  id: string;
  soort: Foutsoort;
  soortNaam: string;
  boekingId: number;
  correctie: Foutcorrectiesoort;
  nieuweDatum: string | null;
  /** Bij omboeken: de rekening van de aangewezen regels, en de nieuwe rekening en/of btw-code. */
  rekening: string | null;
  nieuweRekening: string | null;
  nieuweBtwCode: string | null;
  uitleg: string;
  zekerheid: "hoog" | "midden" | "laag";
  status: "klaar" | "hulp_nodig" | "uitgevoerd" | "afgewezen";
  aanbieder: string;
  model: string | null;
  tegenboekingId: number | null;
  nieuweBoekingId: number | null;
  afhandelreden: string | null;
  /** Na uitvoeren van omboeken: wie het geboekte doel koos (`ai` of `mens`). */
  doelDoor: "ai" | "mens" | null;
  /** Na uitvoeren van omboeken: de geboekte nieuwe rekening en/of btw-code. */
  uitgevoerdRekening: string | null;
  uitgevoerdBtwCode: string | null;
  /** Of en hoe een uitgevoerde correctie ongedaan is gemaakt (AI-ONGEDAAN-1). */
  ongedaan?: AiOngedaan | null;
}

/**
 * Dat een AI-handeling ongedaan is gemaakt (besluit AI-ONGEDAAN-1, 25-11-2026): met een creditnota,
 * een tegenboeking met herboeking of een beëindigd contract. Niets is verwijderd (I4).
 */
export interface AiOngedaan {
  /** Tijdstip (UTC). */
  op: string;
  reden: string;
  /** Wat het ongedaan maken vastlegde, bijvoorbeeld "creditnota 12". */
  verwijzing: string;
}

/** Een doel dat de gebruiker zelf kiest uit de lijsten van de kern; nooit een bedrag (I5). */
export interface GekozenOmboekdoel {
  nieuweRekening: string | null;
  nieuweBtwCode: string | null;
}

/** Een regel van het voorbeeld *Zo wordt het geboekt*; het bedrag komt uit de rekenkern. */
export interface VoorbeeldRegel {
  rekening: string;
  kant: "debet" | "credit";
  /** Exact decimaal bedrag als tekst. */
  bedrag: string;
  btwCode: string | null;
}

/** De doelen die de kern aanbiedt en het voorbeeld van de omboeking; er wordt niets geboekt. */
export interface Omboekvoorbeeld {
  doelrekeningen: Doeloptie[];
  doelBtwCodes: Doeloptie[];
  nieuweRekening: string | null;
  nieuweBtwCode: string | null;
  tegenboeking: VoorbeeldRegel[];
  nieuwePost: VoorbeeldRegel[];
  /** Waarom het doel niet kan; dan is `nieuwePost` leeg. */
  fout: string | null;
}

// --- A128: de btw-aangifte laten voorbereiden (`docs/AI-UITVOERING-FO.md` §5) ----------------------
// Alle cijfers komen uit de rekenkern (I5); de AI schrijft alleen tekst zonder getallen. Er is geen
// methode die indient (I7): indienen blijft `legBtwAangifteVast` op het scherm Btw-aangifte.

/** Het tijdvak zoals de desktop het verwacht (gelijk aan `BtwTijdvakKeuze`). */
export interface BtwVoorbereidingTijdvak {
  /** `maand`, `kwartaal` of `jaar` (Rust: tekst). */
  soort: string;
  jaar: number;
  nummer: number | null;
}

/** Een eerder tijdvak in de vergelijking. */
export interface BtwVoorbereidingEerder {
  label: string;
  /** Of de kern het tijdvak kon berekenen. */
  berekend: boolean;
  reden: string | null;
}

/** De btw per rubriek in dit en eerdere tijdvakken, en het exacte verschil; decimale tekst uit de kern. */
export interface BtwRubriekVergelijking {
  code: string;
  naam: string;
  huidig: string | null;
  eerder: (string | null)[];
  verschil: (string | null)[];
}

export interface BtwVoorbereidingControle {
  id: string;
  naam: string;
  blokkeert: boolean;
  melding: string;
}

export interface BtwVoorbereidingGegevens {
  tijdvak: string;
  totaal: string | null;
  aantalBlokkerend: number;
  aantalPosten: number;
  controles: BtwVoorbereidingControle[];
  eerdere: BtwVoorbereidingEerder[];
  vergelijking: BtwRubriekVergelijking[];
}

export interface BtwRubriekToelichting {
  rubriek: string;
  tekst: string;
}

export interface BtwVoorbereidingInvoer {
  tijdvak: BtwVoorbereidingTijdvak;
  /** `rekenkundig` of `in_uw_voordeel` (Rust: tekst). */
  afronding: string;
  verzendingId: number;
  samenvatting: string;
  toelichtingen: BtwRubriekToelichting[];
  controlelijst: string[];
  /** Gezet als de lezer het antwoord al afkeurde; de desktop maakt dan *hulp nodig*. */
  hulpNodigReden: string | null;
}

export type BtwVoorbereidingStatus = "klaar" | "hulp_nodig" | "gecontroleerd" | "afgewezen";

export interface BtwVoorbereiding {
  id: string;
  tijdvak: BtwVoorbereidingTijdvak;
  tijdvakLabel: string;
  afronding: string;
  /** Het totaal 5a − 5b van de kern op het moment van voorbereiden. */
  totaal: string | null;
  aantalBlokkerend: number;
  samenvatting: string;
  toelichtingen: BtwRubriekToelichting[];
  controlelijst: string[];
  status: BtwVoorbereidingStatus;
  reden: string;
  afhandelreden: string | null;
  aanbieder: string;
  model: string | null;
  aangemaaktOp: string;
  afgehandeldOp: string | null;
}

// ---------------------------------------------------------------- A240 en A241
// De opgaaf ICP (A240) en de btw-suppletie (A241) laten voorbereiden met AI
// (docs/AI-UITVOERING-FO.md §5a; Rust: `crates/boekhoud-app/src/aangifte_voorbereiding.rs`). Alle
// bedragen zijn decimale tekst uit de kern (I5); er is geen methode die indient (I7).

/** Welk formulier (Rust: `VoorbereideAangiftesoort`). */
/** A243 loonaangifte (per maand), A244 Vpb en A245 IB (per jaar): AI-AANGIFTEN-2. */
export type VoorbereideAangiftesoort = "icp" | "suppletie" | "loonaangifte" | "vpb" | "ib";

/** De berichtgegevens van de loonaangifte (alleen A243). */
export interface LoonaangifteContact {
  contactpersoon: string;
  telefoonnummer: string;
  relatienummer: string;
}

export interface AangifteVoorbereidingWaarde {
  /** `leveringen`, `diensten`, `totaal`, `eerder_btw`, `correctie_btw`, `juist_btw` … */
  kolom: string;
  bedrag: string | null;
}

/** Een afnemer (ICP) of een rubriek (suppletie). */
export interface AangifteVoorbereidingRegel {
  /** Btw-id van de afnemer of rubriekcode. */
  onderwerp: string;
  naam: string;
  waarden: AangifteVoorbereidingWaarde[];
  status: string | null;
}

export interface AangifteVoorbereidingGegevens {
  soort: VoorbereideAangiftesoort;
  tijdvak: string;
  totaal: string | null;
  aantalBlokkerend: number;
  controles: BtwVoorbereidingControle[];
  regels: AangifteVoorbereidingRegel[];
}

export interface OnderwerpToelichting {
  onderwerp: string;
  tekst: string;
}

export interface AangifteVoorbereidingInvoer {
  soort: VoorbereideAangiftesoort;
  tijdvak: BtwVoorbereidingTijdvak;
  afronding: string;
  verzendingId: number;
  samenvatting: string;
  toelichtingen: OnderwerpToelichting[];
  controlelijst: string[];
  hulpNodigReden: string | null;
  /** Alleen bij de loonaangifte (A243). */
  contact?: LoonaangifteContact | null;
}

export interface AangifteVoorbereiding {
  id: string;
  soort: VoorbereideAangiftesoort;
  tijdvak: BtwVoorbereidingTijdvak;
  tijdvakLabel: string;
  totaal: string | null;
  aantalBlokkerend: number;
  samenvatting: string;
  toelichtingen: OnderwerpToelichting[];
  controlelijst: string[];
  status: BtwVoorbereidingStatus;
  reden: string;
  afhandelreden: string | null;
  aanbieder: string;
  model: string | null;
  aangemaaktOp: string;
  afgehandeldOp: string | null;
}

/** AI-UNDO-1: de status van een AI-handeling. */
export type AiHandelingStatus = "toegepast" | "ongedaan" | "opnieuw_toegepast" | "niet_terug_te_draaien";

/** Eén overgang van een AI-handeling (ongedaan, opnieuw, of een wijzigingsboeking als concept). */
export interface AiHandelingOvergang {
  van: string;
  naar: string;
  reden: string;
  tijdstipUtc: string;
  boeking: string | null;
  conceptId: number | null;
  revisieId: string | null;
}

/**
 * Eén AI-handeling in het register (AI-UNDO-1). De omschrijving komt uit een vast sjabloon van de
 * app, nooit van het model. `geslotenPeriode`: ongedaan maken maakt dan alleen een
 * wijzigingsboeking als concept (I4).
 */
export interface AiHandelingRegel {
  id: string;
  functie: string;
  aanbieder: string;
  model: string;
  promptversie: string;
  soort: string;
  /**
   * `ai_actie` en `relatie` komen uit het register van AI-UNDO-1. De andere drie zijn de handelingen
   * van AI-ONGEDAAN-1 uit hun eigen tabel (AI-UNDO-REGISTER-1); hun id is `<bron>:<id>` en ongedaan
   * maken loopt via hun bestaande route. Opnieuw uitvoeren kennen zij niet.
   */
  entiteitSoort: "ai_actie" | "relatie" | "ai_inkoopactie" | "ai_foutcorrectie" | "ai_terugkerend_voorstel";
  entiteitId: string;
  omschrijving: string;
  status: AiHandelingStatus;
  aangemaaktOp: string;
  kanOngedaan: boolean;
  kanOpnieuw: boolean;
  uitleg: string | null;
  geslotenPeriode: boolean;
  overgangen: AiHandelingOvergang[];
}

/** De uitkomst van ongedaan maken of opnieuw uitvoeren. */
export interface AiHandelingUitkomst {
  handeling: AiHandelingRegel;
  /** Het concept van de wijzigingsboeking als de periode gesloten was; er is dan niets geboekt. */
  wijzigingsconcept: number | null;
  wijzigingsconceptDatum: string | null;
}
