// Contract voor het AI-centrum (docs/AI-CENTRUM-FO.md §4–§13; besluiten AI-B1 t/m AI-B16 in
// docs/BESLUITEN.md §20). Deze types zijn de gedeelde taal tussen de Rust-kern, de desktopclient en
// de webinhoud. De namen volgen de serde-uitvoer (camelCase) waar de Rust-kant ze serialiseert.

/** De zes niveaus waaruit de gebruiker kiest (FO §4.1). */
export type AiNiveau = "lokaal" | "europees" | "gratis" | "deepseek_proxy" | "eigen_sleutel" | "geen";

/**
 * De standaardvolgorde van FO §5.1 V2 (en besluit AI-B8): lokaal eerst (local-first), daarna
 * Europa, de eigen sleutel, gratis en pas als laatste DeepSeek via onze dienst. Een gratis model
 * gaat vóór DeepSeek (eis 3 van de opdracht).
 */
export const AI_STANDAARDVOLGORDE: readonly AiNiveau[] = [
  "lokaal",
  "europees",
  "eigen_sleutel",
  "gratis",
  "deepseek_proxy",
];

/** Waar de gegevens heen gaan; dit label staat naast elke keuze (FO §4.2, eis 7). */
export type AiBestemmingLabel = "lokaal" | "europa" | "vs" | "china" | "eigen_server" | "onbekend";

/** De 30 functies uit FO §13. */
export type AiFunctieCode =
  | "A01"
  | "A02"
  | "A03"
  | "A04"
  | "A05"
  | "A06"
  | "A07"
  | "A08"
  | "A09"
  | "A10"
  | "A11"
  | "A12"
  | "A13"
  | "A14"
  | "A15"
  | "A16"
  | "A17"
  | "A18"
  | "A19"
  | "A20"
  | "A21"
  | "A22"
  | "A23"
  | "A24"
  | "A25"
  | "A26"
  | "A27"
  | "A28"
  | "A29"
  | "A30"
  | "A31"
  | "A32"
  | "A33"
  | "A34"
  | "A35"
  | "A36"
  | "A37"
  | "A38"
  | "A39"
  | "A40"
  | "A41"
  | "A42"
  | "A43"
  | "A44"
  | "A45"
  | "A46"
  | "A47"
  | "A48"
  | "A49"
  | "A50"
  | "A51"
  | "A52"
  | "A53"
  | "A54"
  | "A55"
  | "A56"
  | "A57"
  | "A58"
  | "A62"
  | "A63"
  | "A64"
  | "A65"
  | "A66"
  | "A67"
  | "A68"
  | "A69"
  | "A70"
  | "A71"
  | "A72"
  | "A73"
  | "A74"
  | "A75"
  | "A76"
  | "A77"
  | "A78"
  | "A79"
  | "A80"
  | "A81"
  | "A82"
  | "A83"
  | "A84"
  | "A85"
  | "A86"
  | "A87"
  | "A88"
  | "A89"
  | "A90"
  | "A91"
  | "A92"
  | "A93"
  | "A94"
  | "A95"
  | "A96"
  | "A97"
  | "A98"
  | "A99"
  | "A100"
  | "A101"
  | "A102"
  | "A103"
  | "A104"
  | "A105"
  | "A106"
  | "A107"
  | "A108"
  | "A109"
  | "A110"
  | "A111"
  | "A112"
  | "A113"
  | "A114"
  | "A115"
  | "A116"
  | "A117"
  | "A118"
  | "A119"
  | "A121"
  | "A122"
  | "A123"
  | "A124"
  | "A125"
  | "A126"
  | "A128"
  | "A130"
  | "A131"
  | "A132"
  | "A135"
  | "A136"
  | "A232"
  | "A233"
  | "A240"
  | "A241"
  | "A242"
  | "A243"
  | "A244"
  | "A245";

export const AI_FUNCTIECODES: readonly AiFunctieCode[] = [
  "A01",
  "A02",
  "A03",
  "A04",
  "A05",
  "A06",
  "A07",
  "A08",
  "A09",
  "A10",
  "A11",
  "A12",
  "A13",
  "A14",
  "A15",
  "A16",
  "A17",
  "A18",
  "A19",
  "A20",
  "A21",
  "A22",
  "A23",
  "A24",
  "A25",
  "A26",
  "A27",
  "A28",
  "A29",
  "A30",
  "A31",
  "A32",
  "A33",
  "A34",
  "A35",
  "A36",
  "A37",
  "A38",
  "A39",
  "A40",
  "A41",
  "A42",
  "A43",
  "A44",
  "A45",
  "A46",
  "A47",
  "A48",
  "A49",
  "A50",
  "A51",
  "A52",
  "A53",
  "A54",
  "A55",
  "A56",
  "A57",
  "A58",
  "A62",
  "A63",
  "A64",
  "A65",
  "A66",
  "A67",
  "A68",
  "A69",
  "A70",
  "A71",
  "A72",
  "A73",
  "A74",
  "A75",
  "A76",
  "A77",
  "A78",
  "A79",
  "A80",
  "A81",
  "A82",
  "A83",
  "A84",
  "A85",
  "A86",
  "A87",
  "A88",
  "A89",
  "A90",
  "A91",
  "A92",
  "A93",
  "A94",
  "A95",
  "A96",
  "A97",
  "A98",
  "A99",
  "A100",
  "A101",
  "A102",
  "A103",
  "A104",
  "A105",
  "A106",
  "A107",
  "A108",
  "A109",
  "A110",
  "A111",
  "A112",
  "A113",
  "A114",
  "A115",
  "A116",
  "A117",
  "A118",
  "A119",
  "A121",
  "A122",
  "A123",
  "A124",
  "A125",
  "A126",
  "A128",
  "A130",
  "A131",
  "A132",
  "A135",
  "A136",
  "A232",
  "A233",
  "A240",
  "A241",
  "A242",
  "A243",
  "A244",
  "A245",
];

/** Gegevensklassen uit FO §6.1. */
export type AiGegevensklasse = "K0" | "K1" | "K2" | "K3" | "K4";

/**
 * De toestand van de toverstafknop (FO §12.2). De knop zelf rekent niets uit: de router kiest de
 * toestand en de knop toont hem.
 */
export type AiKnopToestand =
  | "ingeschakeld"
  | "niet_ingesteld"
  | "niet_toegestaan"
  | "uit_voor_administratie"
  /** Deze functie staat met AI uit voor de rol van de gebruiker (besluit AI-RBAC-2). */
  | "uit_voor_rol"
  | "bezig"
  | "voorstel_klaar"
  | "hulp_nodig"
  | "fout"
  | "limiet_bereikt"
  | "offline";

/** Bronstatus van een aanbiederfeit (CLAUDE.md §2.4): nooit "afgerond" zonder verificatie. */
export type AiBronstatus = "geverifieerd" | "te_valideren" | "onbekend";

/** Eén regel uit de aanbiederscatalogus (FO §3.4, §3.5; crate `boekhoud-ai`). */
export interface AiAanbieder {
  id: string;
  naam: string;
  niveau: AiNiveau;
  /** Land of regio in gewone taal ("Nederland", "Europese Unie", "Verenigde Staten", "China"). */
  land: string;
  basisUrl: string;
  dialect: "openai" | "anthropic";
  /** Wat de aanbieder met de invoer mag doen: "nee", "mogelijk" of "onbekend". */
  training: "nee" | "mogelijk" | "onbekend";
  /** Bewaartermijn zoals de aanbieder die noemt, of "onbekend". */
  bewaren: string;
  bronstatus: AiBronstatus;
  /** Datum (jjjj-mm-dd) waarop het feit is opgezocht; leeg als onbekend. */
  bronDatum: string;
  /** De vaste naam van de kluisvermelding voor de sleutel, of `null` (lokaal). Rust stuurt het veld altijd. */
  sleutelId: string | null;
  /** De pagina waar de gebruiker een sleutel maakt, of `null` als die niet is vastgesteld. */
  sleutelpagina: string | null;
  /** Of het adres van de sleutelpagina op 23-10-2026 antwoordde; anders TE VALIDEREN. */
  sleutelpaginaGecontroleerd: boolean;
}

/** De uitslag van "Controleren" in een wizard via internet (FO §10.5 stap 3, §10.7, §10.8). */
export interface AiSleutelcontrole {
  /** De modellen die de aanbieder met deze sleutel noemt (bij Gratis alleen `:free`). */
  modellen: string[];
  /** `false` als de aanbieder geen modellenlijst geeft; de gebruiker vult de modelnaam dan zelf in. */
  lijstBeschikbaar: boolean;
  /** De uitslag van de testvraag, als die is gesteld. */
  proef: { gelukt: boolean; antwoord: string; duurMs: number } | null;
}

/** Eén functie uit `ai/functies.json` (FO §13). */
/**
 * Eén AI-verzending uit de lokale geschiedenis (besluit AI-B12/AI-LOG-1). De inhoud is `null` als
 * de bewaartermijn van een jaar voorbij is; de metadata en het model blijven dan staan.
 */
export interface AiVerzending {
  /** Volgnummer binnen de administratie. */
  verzendingId: number;
  functie: AiFunctieCode;
  niveau: AiNiveau;
  aanbieder: string;
  /** Het model, als de aanbieder dat noemde. */
  model: string | null;
  promptversie: string;
  /** Wanneer de taak is verstuurd (ISO, UTC). */
  tijdstip: string;
  /** De letterlijke tekst, of `null` na de bewaartermijn. */
  inhoud: string | null;
  /** De SHA-256 van de inhoud (hex). */
  inhoudHash: string;
  /** Wanneer de inhoud vervalt (ISO, UTC). */
  bewaarTot: string;
}

/** De status van een vastgelegd antwoord (AI-LOG-3, migratie 610). */
export type AiAntwoordStatus = "geslaagd" | "ongeldig_schema" | "fout" | "afgebroken";

/** Het antwoord van het model naast een verzending (AI-LOG-3, B8). Blijft op deze computer. */
export interface AiAntwoord {
  /** De letterlijke tekst, of `null` (vervallen, K4 of een fout zonder tekst). */
  inhoud: string | null;
  /** De SHA-256 van de tekst (hex). */
  inhoudHash: string;
  status: AiAntwoordStatus;
  /** Een korte foutcode (`verbinding`, `getallencontrole`, `schuilnaam`). */
  foutcode: string | null;
  duurMs: number;
  tokensIn: number | null;
  tokensUit: number | null;
  /** Wanneer de inhoud vervalt (ISO, UTC). */
  vervalt: string;
}

/** Eén regel van het ontwikkelaarslog (AI-LOG-3, B9): prompt en antwoord. */
export interface AiLogregel {
  verzending: AiVerzending;
  antwoord: AiAntwoord | null;
}

/** Het filter van het ontwikkelaarslog; `geen` = verzendingen zonder vastgelegd antwoord. */
export interface AiLogfilter {
  functie?: AiFunctieCode;
  status?: AiAntwoordStatus | "geen";
  /** ISO, UTC, inclusief. */
  vanaf?: string;
  /** ISO, UTC, exclusief. */
  tot?: string;
  limiet?: number;
}

/**
 * De voorvertoning van een AI-inzending (AI-LOG-2, AI-LOG-3; FO §2.3): precies de bytes die na
 * bevestiging worden verstuurd, met de SHA-256 en wat is weggelaten.
 */
export interface AiInzendingVoorvertoning {
  bytes: string;
  sha256: string;
  /** Hoeveel waarden door een typecode zoals [NAAM] zijn vervangen. */
  vervangen: number;
  weggelaten: { regel: number; veld: "prompt" | "antwoord"; reden: string }[];
}

/** Een eigen inzending in *Mijn inzendingen*. Het verwijdertoken blijft in de desktop. */
export interface AiMijnInzending {
  ontvangstnummer: string;
  /** ISO, UTC. */
  verstuurd: string;
  regels: number;
  /** Wanneer de server haar uiterlijk verwijdert (ISO, UTC). */
  vervalt: string;
}

export interface AiFunctie {
  code: AiFunctieCode;
  naam: string;
  /** Pad naar het promptbestand in `ai/prompts/`, of `null` als de prompt nog niet bestaat. */
  prompt: string | null;
  /** `true` als het ontwerp de functie als nieuw aanmerkt en de prompt nog geschreven moet worden. */
  nieuw: boolean;
  /** Hoogste gegevensklasse ná pseudonimisering (FO §13, kolom "Klasse"). */
  klasse: AiGegevensklasse;
  /** De soorten binnen K4; leeg bij een lagere klasse. */
  subtypen: readonly ("loon" | "bsn" | "gezondheid")[];
  /** Niveaus die deze functie mogen uitvoeren (FO §13, kolom "Niveaus"). */
  niveaus: readonly AiNiveau[];
  /** Of de functie beeldinvoer nodig heeft (FO §11 R2). */
  beeld: boolean;
  /** Voorwaarde waaronder de functie een lagere klasse of meer niveaus mag gebruiken. */
  voorwaarde: string | null;
  /** Korte Nederlandse tekst voor de toelichting van de toverstafknop (FO §12.2). */
  watAiDoet: string;
  /** Wat de gebruiker doet als AI niet is ingesteld (kolom "Zonder AI"). */
  terugval: string;
}

/** Een vastgelegde toestemming (FO §6.3 stap 5; migratie 065). */
export interface AiToestemming {
  functie: AiFunctieCode;
  niveau: AiNiveau;
  aanbieder: string;
  /** Versie (inhoudshash) van de prompt waarvoor de toestemming geldt. */
  promptversie: string;
  gebruiker: number;
  /** ISO-tijdstip (UTC). */
  gegevenOp: string;
  /** ISO-tijdstip (UTC) waarop de toestemming is ingetrokken, of `null`. */
  ingetrokkenOp: string | null;
}

/** Uitkomst van één AI-taak, zoals vastgelegd in `ai_gebruik` (migratie 066; FO §9.1). */
export type AiUitkomst = "overgenomen" | "aangepast" | "afgewezen" | "hulp_nodig" | "fout";

/** Eén gebruikregel; bevat nooit inhoud (FO §6.3 stap 6, §7.6). */
export interface AiGebruikregel {
  functie: AiFunctieCode;
  niveau: AiNiveau;
  aanbieder: string;
  model: string | null;
  invoerTokens: number | null;
  uitvoerTokens: number | null;
  duurMs: number;
  uitkomst: AiUitkomst;
  tijdstip: string;
}

/** De stand van de proxy van de dienst (FO §7.5, §9.1). */
export interface AiProxyGebruik {
  /** Aantal taken vandaag; `null` als de dienst niet is ingesteld. */
  gebruikt: number | null;
  /** De ingestelde daglimiet per account (standaard 10). */
  limiet: number;
  /** Hoe laat (ISO, UTC) de teller weer op nul staat. */
  hersteltOm: string | null;
}

/** Alles wat het AI-centrum toont; de desktop vult dit uit de echte opslag. */
export interface AiCentrumOverzicht {
  /** Dezelfde stand als `aiStatus()`; het AI-centrum bouwt daarop voort. */
  aanbieders: AiAanbieder[];
  /** Aanbieders die op dit apparaat zijn ingesteld, in de volgorde van de gebruiker (V1). */
  ingesteld: readonly AiNiveau[];
  functies: readonly AiFunctie[];
  toestemmingen: readonly AiToestemming[];
  gebruik: readonly AiGebruikregel[];
  proxy: AiProxyGebruik;
  /** Of *DeepSeek via onze dienst* bruikbaar is; optioneel voor een oudere desktopbuild. */
  proxystand?: AiProxystand;
  /** De aanbieders via internet die op dit apparaat zijn ingesteld; optioneel als hierboven. */
  cloud?: readonly AiCloudInstelling[];
  /**
   * De aanbieder die de gebruiker per AI-functie koos (`A01` → `mistral_eu`); een ontbrekende
   * functie gebruikt de standaardvolgorde van de router (lokaal eerst). Optioneel voor een oudere
   * desktopbuild.
   */
  taakverdeling?: Readonly<Record<string, string>>;
  /**
   * De id van de lokale aanbieder die op dit apparaat is ingesteld (`ollama_lokaal` of het
   * gekoppelde programma), of `null`. Optioneel voor een oudere desktopbuild.
   */
  lokaleAanbieder?: string | null;
  /** `true` als een rol met `ai.beheer` AI voor deze administratie heeft uitgezet (R7). */
  administratieUit: boolean;
}

/** Een aanbieder via internet die op dit apparaat is ingesteld; de sleutel staat in de sleutelkluis. */
export interface AiCloudInstelling {
  /** De id uit de aanbiederscatalogus (`mistral_eu`, `openrouter_gratis`, …). */
  aanbieder: string;
  /** De modelnaam zoals de gebruiker hem opgaf; de app verzint geen model. */
  model: string;
  /** Alleen bij Azure OpenAI: het adres van de eigen resource. */
  adres?: string;
}

/**
 * Of *DeepSeek via onze dienst* bruikbaar is (besluiten AI-B5, AI-B9 en AI-B11). Zolang een
 * voorwaarde niet is aangetoond staat het niveau uit, met de Nederlandse redenen.
 */
export interface AiProxystand {
  beschikbaar: boolean;
  redenen: readonly string[];
}

/**
 * "Wat wordt verstuurd" vóór een verzending naar internet (FO §6.3). `inhoud` is letterlijk de tekst
 * die naar de aanbieder gaat; `hash` is de SHA-256 ervan. De client stuurt `bevestigId` terug als de
 * gebruiker deze tekst bevestigt; de desktop verstuurt dan alleen precies deze tekst, één keer.
 */
export interface AiVerzendvoorbeeld {
  functie: AiFunctieCode;
  niveau: AiNiveau;
  aanbieder: string;
  aanbiederNaam: string;
  land: string;
  model: string;
  klasse: AiGegevensklasse;
  training: "nee" | "mogelijk" | "onbekend";
  bewaren: string;
  inhoud: string;
  /** De SHA-256 van `inhoud`, ter controle; dit is geen bevestiging. */
  hash: string;
  /**
   * De eenmalige bevestiging die de desktop voor precies deze tekst uitgaf (tien minuten geldig,
   * één keer te gebruiken). De client stuurt dit nummer terug als de gebruiker op Versturen drukt.
   */
  bevestigId: string;
  /** Of de gebruiker in de desktop al heeft bevestigd dat de gegevens naar China gaan. */
  chinaBevestigd: boolean;
  /** Er is voor deze functie, dit niveau en deze aanbieder nog geen toestemming. */
  toestemmingNodig: boolean;
  /** *Altijd toestaan* maakt het voorbeeld voortaan overbodig (alleen tot en met K2). */
  altijdMogelijk: boolean;
  /** De gegevens gaan naar China; een extra vinkje is verplicht (FO §4.2.6). */
  china: boolean;
  /**
   * Een extra waarschuwing over de bestemming, bijvoorbeeld bij een programma op deze computer dat ook
   * in het netwerk bereikbaar is (DET-14). Ontbreekt als er niets te waarschuwen is.
   */
  waarschuwing?: string;
  /** Hoeveel waarden vóór verzending door een schuilnaam zijn vervangen. */
  schuilnamen: number;
}

/** Het antwoord van de router: wat de knop moet tonen en waarom (FO §5, §12.2). */
export interface AiRouteruitkomst {
  /** De functie waarop de uitkomst slaat. */
  functie: AiFunctieCode;
  toestand: AiKnopToestand;
  /** Het gekozen niveau, als de taak mag worden uitgevoerd. */
  niveau: AiNiveau | null;
  bestemming: AiBestemmingLabel | null;
  /** Nederlandse uitleg voor de toggletip; altijd gevuld. */
  uitleg: string;
  /** De promptversie waarvoor een toestemming geldt. */
  promptversie: string;
  /** De klasse die de router als werkelijk heeft aangenomen. */
  taakklasse: AiGegevensklasse;
}

/** Het oordeel van de hardwarecontrole (FO §10.2 stap 1). */
export type AiHardwareoordeel =
  | { soort: "geschikt"; model: string; uitleg: string }
  | { soort: "beperkt"; model: string; uitleg: string }
  | { soort: "ongeschikt"; uitleg: string }
  | { soort: "teWeinigSchijf"; vrijMb: number; nodigMb: number; uitleg: string };

/** De uitslag van de proefvraag (FO §10.2 stap 7). */
export interface AiProefvraag {
  antwoord: string;
  duurMs: number;
  gelukt: boolean;
  advies: string | null;
}

/** Een contextblok dat de client voor een AI-taak meestuurt. */
export interface AiContextblok {
  naam: string;
  inhoud: string;
  klasse: AiGegevensklasse;
}

/** Het resultaat van één AI-taak achter de toverstafknop (FO §6.3, §12; I6). */
export interface AiVoorstel {
  functie: AiFunctieCode;
  soort: "voorstel" | "hulp_nodig" | "toestemming_nodig" | "bevestiging_nodig";
  uitleg: string;
  tekst: string | null;
  niveau: AiNiveau | null;
  aanbieder: string | null;
  model: string | null;
  promptversie: string;
  verzendingId: number | null;
  duurMs: number;
  invoerTokens: number | null;
  uitvoerTokens: number | null;
  /**
   * Bij `toestemming_nodig` of `bevestiging_nodig` via internet: wat er zou worden verstuurd.
   * Optioneel voor een oudere desktopbuild.
   */
  voorbeeld?: AiVerzendvoorbeeld | null;
}

/** Wat er bij een functie wordt verstuurd, voor het scherm "Wat wordt verstuurd" (FO §6.3). */
export interface AiVoorbeeld {
  functie: AiFunctieCode;
  naam: string;
  watAiDoet: string;
  klasse: AiGegevensklasse;
  niveaus: readonly AiNiveau[];
  /** De systeemprompt, zoals hij wordt verstuurd. */
  systeem: string | null;
  /** De taakprompt, of `null` als die nog niet is geschreven. */
  taak: string | null;
  /** Of er een promptbestand is; anders is de toestemming op de catalogusregel gebaseerd. */
  heeftPrompt: boolean;
  promptversie: string;
}

/** Eén AI-functie in het AI-beleid per rol (besluit AI-RBAC-2). */
export interface AiRolbeleidFunctie {
  /** De functiecode (`A01`); als tekst, zoals de desktop hem levert. */
  code: string;
  naam: string;
  watAiDoet: string;
  /** Het gegevensonderdeel dat de functie leest (`data/rechten/ai-functies.csv`). */
  module: string;
  /** Per rolkolom: aan/uit, of `null` als de rol het recht niet heeft (het beleid kan niets geven). */
  cellen: Record<string, boolean | null>;
}

/** Het AI-beleid per functie per rol van één administratie (besluit AI-RBAC-2). */
export interface AiRolbeleid {
  administratieId: number;
  rollen: string[];
  /** Per rolkolom of de rol het rolbrede recht *AI — Assistent* heeft (AI-RBAC-1). */
  rolbreed: Record<string, boolean>;
  functies: AiRolbeleidFunctie[];
  magWijzigen: boolean;
}

/** Eén te bewaren regel van het AI-beleid per rol; het beleid kan alleen beperken. */
export interface AiRolbeleidInvoer {
  rol: string;
  functie: string;
  toegestaan: boolean;
}
