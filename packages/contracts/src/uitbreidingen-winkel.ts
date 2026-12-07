// De winkel in de app (besluit PLT-PORT-9; `docs/PLUGINPLATFORM-FO.md` §7 en §9). Spiegel van
// `boekhoud_app::uitbreidingen::weergave` (camelCase). Alleen desktop: de commando's staan in
// `apps/desktop/src-tauri/src/uitbreidingen.rs`. De webclient installeert (nog) niets (FO §7.1, PLT-B17).
//
// Fouten komen als `Fout` met een `code`: onder meer `geweigerd` (geen recht in de rechtenmatrix),
// `configuratie` (geen wortelsleutels in deze build), `geblokkeerd` (catalogus verlopen of ontbreekt,
// intrekking, verificatie mislukt, pakket niet beschikbaar), `bevestiging_nodig` (update vraagt meer, oude
// intrekkingslijst, ontwikkelaarsmodus zonder bevestiging), `verse_code_nodig` (klasse Hoog met de grendel aan;
// handeling `uitbreiding_hoog`) en `ongeldige_invoer` (vinkjes ontbreken, al geïnstalleerd).

/** Gevarenklasse van een recht of uitbreiding (FO §9.10 punt 5). */
export type UitbreidingGevarenklasse = "laag" | "middel" | "hoog";

/** Waar de catalogus vandaan komt. */
export type UitbreidingCatalogusbron = "vers" | "bewaard" | "geen";

/** Eén recht in het privacylabel. `recht` is ook de sleutel voor vinkjes en schakelaars. */
export interface UitbreidingRechtregel {
  recht: string;
  omschrijving: string;
  reden: string;
  optioneel: boolean;
  klasse: UitbreidingGevarenklasse;
  klasseRedenen: string[];
  /** Moet apart worden aangevinkt (klasse Hoog, PLG-B24). */
  apartAanvinken: boolean;
  /** Op de rechtenmatrix afgebeeld (PLG-B7); zo niet, dan kan de uitbreiding het recht niet gebruiken. */
  afgebeeld: boolean;
}

/** Blok 3 van het label: één host. */
export interface UitbreidingBestemming {
  host: string;
  partij: string;
  land: string;
  binnenEer: boolean;
  klasse: UitbreidingGevarenklasse;
  zinnen: string[];
  bulkgrens: string;
}

/** Het privacylabel (PLATFORM-FO §9.2), door de host gegenereerd. */
export interface UitbreidingPrivacylabel {
  naam: string;
  hoogsteKlasse: UitbreidingGevarenklasse;
  /** "Let op" bij Hoog (niet alleen kleur). */
  markering: string | null;
  kenmerk: string;
  stuurtNaarBuiten: boolean;
  hosts: string[];
  allesLezenMetNetwerk: boolean;
  niveaukenmerk: string | null;
  niveauwaarschuwing: string | null;
  alleenEigenaar: boolean;
  rechten: UitbreidingRechtregel[];
  /** Blok 1: wat zij mag zien. */
  zien: string[];
  /** Blok 2: wat zij mag doen. */
  doen: string[];
  /** Blok 3: waar gegevens naartoe gaan. */
  bestemmingen: UitbreidingBestemming[];
  /** Blok 4: wie verantwoordelijk is. */
  verantwoordelijk: string[];
  verwerkersrol: string;
}

/** De stand van de catalogus (FO §7.6). */
export interface UitbreidingCatalogusstand {
  bron: UitbreidingCatalogusbron;
  wortelsleutelsAanwezig: boolean;
  aangemaaktOp: string | null;
  geldigTot: string | null;
  ouderdomUren: number | null;
  /** Installeren en bijwerken geblokkeerd. */
  verlopen: boolean;
  intrekkingAangemaaktOp: string | null;
  intrekkingVerlopen: boolean;
  pauze: string | null;
  melding: string | null;
  aantalPakketten: number;
}

export interface UitbreidingKaartInstallatie {
  installatieId: string;
  versie: string;
  toestand: string;
}

/** Een kaart (FO §7.2). `null` = nog niet bekend (pakket niet opgehaald); waardering en gebruik zijn niet gebouwd. */
export interface UitbreidingWinkelkaart {
  uitbreidingId: string;
  versie: string;
  uitgever: string;
  naam: string | null;
  korteBeschrijving: string | null;
  categorie: string | null;
  branches: string[];
  niveau: string | null;
  hoogsteKlasse: UitbreidingGevarenklasse | null;
  kenmerk: string | null;
  web: boolean | null;
  beoordeeldOp: string | null;
  ingetrokken: string | null;
  installatie: UitbreidingKaartInstallatie | null;
  updateBeschikbaar: boolean;
  gegevensOpgehaald: boolean;
  waardering: string | null;
  gebruik: string | null;
}

export interface UitbreidingKeuze {
  sleutel: string;
  naam: string;
}

/** Het filter (FO §7.3); zoeken gebeurt lokaal. */
export interface UitbreidingWinkelFilter {
  zoekterm?: string | null;
  categorie?: string | null;
  branche?: string | null;
  niveau?: string | null;
  gevarenklasse?: UitbreidingGevarenklasse | null;
  alleenBinnen?: boolean;
  alleenWeb?: boolean;
  volgorde?: "naam" | "beoordeling";
}

export interface UitbreidingWinkelOverzicht {
  stand: UitbreidingCatalogusstand;
  magInstalleren: boolean;
  waaromNiet: string | null;
  categorieen: UitbreidingKeuze[];
  branches: UitbreidingKeuze[];
  kaarten: UitbreidingWinkelkaart[];
  totaal: number;
}

export interface UitbreidingVersie {
  versie: string;
  pakketSha256: string;
  ingetrokken: string | null;
  onderMinimum: boolean;
}

/** De detailpagina (FO §7.4). */
export interface UitbreidingDetail {
  kaart: UitbreidingWinkelkaart;
  versies: UitbreidingVersie[];
  privacylabel: UitbreidingPrivacylabel | null;
  labelMelding: string | null;
  /** Platte tekst; niet als HTML renderen. */
  langeBeschrijving: string | null;
  documentatie: string | null;
  ondersteuning: string | null;
  prijsverwijzing: string | null;
  privacyverklaring: string | null;
  beveiligingscontact: string | null;
  magInstalleren: boolean;
  blokkades: string[];
}

/** Stap 1 en 2 van het toestemmingsscherm (PLG-B24). */
export interface UitbreidingToestemmingsscherm {
  uitbreidingId: string;
  versie: string;
  /** Terug te geven bij installeren: precies dit pakket. */
  pakketSha256: string;
  niveau: string;
  label: UitbreidingPrivacylabel;
  verseCodeBijInstalleren: boolean;
  magInstalleren: boolean;
  blokkades: string[];
  ontwikkelaar: boolean;
  waarschuwing: string | null;
}

export interface UitbreidingToestemmingskeuzes {
  /** Rechten met klasse Hoog die apart zijn aangevinkt. */
  aangevinkt?: string[];
  /** Ingeschakelde optionele rechten. */
  optioneelAan?: string[];
}

export interface UitbreidingInstallatieInvoer {
  uitbreidingId: string;
  versie: string;
  pakketSha256: string;
  keuzes?: UitbreidingToestemmingskeuzes;
}

/** Een geïnstalleerde uitbreiding (tabblad *Geïnstalleerd*). */
export interface GeinstalleerdeUitbreiding {
  installatieId: string;
  uitbreidingId: string;
  naam: string | null;
  versie: string;
  niveau: string;
  toestand: string;
  toestandReden: string | null;
  geinstalleerdOp: string;
  ingetrokken: string | null;
  updateVersie: string | null;
  /** `null` zolang het nieuwe pakket niet is opgehaald. */
  updateVraagtToestemming: boolean | null;
}

export interface UitbreidingGeinstalleerdOverzicht {
  stand: UitbreidingCatalogusstand;
  installaties: GeinstalleerdeUitbreiding[];
  magBeheren: boolean;
}

export interface UitbreidingUpdateverschil {
  installatieId: string;
  vanVersie: string;
  naarVersie: string;
  pakketSha256: string;
  vraagtToestemming: boolean;
  zinnen: string[];
  nieuweHogeRechten: string[];
  nieuweRechten: UitbreidingRechtregel[];
  vervallenRechten: string[];
  label: UitbreidingPrivacylabel;
  verseCodeBijBijwerken: boolean;
}

export interface UitbreidingBijwerkInvoer {
  installatieId: string;
  versie: string;
  pakketSha256: string;
  toestemmingVoorVerschil?: boolean;
  keuzes?: UitbreidingToestemmingskeuzes;
}

export interface UitbreidingVerwijderverslag {
  installatieId: string;
  bestandsnaam: string;
  exportJson: string;
  toelichting: string;
}

export interface UitbreidingIntrekkingsmelding {
  administratie: number;
  installatieId: string;
  uitbreidingId: string;
  versie: string;
  reden: string;
  tekst: string;
}

export interface UitbreidingVerversUitkomst {
  stand: UitbreidingCatalogusstand;
  ingetrokken: UitbreidingIntrekkingsmelding[];
}

export interface UitbreidingOntwikkelaarsmodus {
  aan: boolean;
  oefenadministratie: boolean;
  /** Letterlijk over te nemen om de modus aan te zetten. */
  bevestigingstekst: string;
  waarschuwing: string;
}

/** Hoe een uitvoering afliep (Rust `Uitvoeringsafloop`, serde `snake_case`). */
export type UitbreidingAfloop = "geslaagd" | "fout" | "brandstof_op" | "tijd_op" | "geheugen_op" | "afgebroken";

export interface UitbreidingUitvoering {
  uitvoeringId: string;
  afloop: UitbreidingAfloop;
  melding: string | null;
  toegelaten: number;
  geweigerd: string[];
}

/** De namen van de Tauri-commando's (één bron voor de client). */
export const UITBREIDINGEN_COMMANDOS = {
  catalogusstand: "uitbreidingen_catalogusstand",
  ververs: "uitbreidingen_ververs",
  winkel: "uitbreidingen_winkel",
  detail: "uitbreidingen_detail",
  toestemmingsscherm: "uitbreidingen_toestemmingsscherm",
  installeer: "uitbreidingen_installeer",
  geinstalleerd: "uitbreidingen_geinstalleerd",
  updateverschil: "uitbreidingen_updateverschil",
  werkBij: "uitbreidingen_werk_bij",
  schakelUit: "uitbreidingen_schakel_uit",
  schakelIn: "uitbreidingen_schakel_in",
  verwijder: "uitbreidingen_verwijder",
  voerUit: "uitbreidingen_voer_uit",
  ontwikkelaarsmodus: "uitbreidingen_ontwikkelaarsmodus",
  zetOntwikkelaarsmodus: "uitbreidingen_zet_ontwikkelaarsmodus",
  kiesPakket: "uitbreidingen_kies_pakket",
  installeerVanSchijf: "uitbreidingen_installeer_van_schijf",
} as const;

/**
 * De poort van de winkel voor de UI; `DataPort` neemt haar op. Elke methode roept het gelijknamige commando aan
 * met `administratie` en de genoemde argumenten. De cloudpoort levert haar niet (alleen desktop, FO §7.1).
 */
export interface UitbreidingenWinkelPoort {
  uitbreidingenCatalogusstand(administratie: number): Promise<UitbreidingCatalogusstand>;
  uitbreidingenVerververs(administratie: number): Promise<UitbreidingVerversUitkomst>;
  uitbreidingenWinkel(administratie: number, filter?: UitbreidingWinkelFilter): Promise<UitbreidingWinkelOverzicht>;
  uitbreidingenDetail(administratie: number, uitbreidingId: string): Promise<UitbreidingDetail>;
  uitbreidingenToestemmingsscherm(administratie: number, uitbreidingId: string, versie: string): Promise<UitbreidingToestemmingsscherm>;
  uitbreidingenInstalleer(administratie: number, invoer: UitbreidingInstallatieInvoer): Promise<GeinstalleerdeUitbreiding>;
  uitbreidingenGeinstalleerd(administratie: number): Promise<UitbreidingGeinstalleerdOverzicht>;
  uitbreidingenUpdateverschil(administratie: number, installatieId: string): Promise<UitbreidingUpdateverschil>;
  uitbreidingenWerkBij(administratie: number, invoer: UitbreidingBijwerkInvoer): Promise<GeinstalleerdeUitbreiding>;
  uitbreidingenSchakelUit(administratie: number, installatieId: string): Promise<GeinstalleerdeUitbreiding>;
  uitbreidingenSchakelIn(administratie: number, installatieId: string): Promise<GeinstalleerdeUitbreiding>;
  uitbreidingenVerwijder(administratie: number, installatieId: string): Promise<UitbreidingVerwijderverslag>;
  uitbreidingenVoerUit(administratie: number, installatieId: string, instellingen?: string, bevestigd?: boolean): Promise<UitbreidingUitvoering>;
  uitbreidingenOntwikkelaarsmodus(administratie: number): Promise<UitbreidingOntwikkelaarsmodus>;
  uitbreidingenZetOntwikkelaarsmodus(administratie: number, aan: boolean, bevestiging?: string): Promise<UitbreidingOntwikkelaarsmodus>;
  /** Opent het native venster; `null` als de gebruiker annuleert. */
  uitbreidingenKiesPakket(administratie: number): Promise<UitbreidingToestemmingsscherm | null>;
  uitbreidingenInstalleerVanSchijf(administratie: number, pakketSha256: string, keuzes?: UitbreidingToestemmingskeuzes): Promise<GeinstalleerdeUitbreiding>;
}
