// Dubbele relaties samenvoegen (besluit operator 14-11-2026; `docs/AI-RELATIES-BANK-ABONNEMENT-FO.md`
// §2.6). Spiegel van `boekhoud_app::relatie_samenvoegen` (camelCase). Alleen desktop.
import type { Relatie } from "./index";

/** Een leeg veld van de relatie die blijft dat uit de andere relatie kan worden aangevuld. */
export interface AanvulbaarVeld {
  veld: string;
  label: string;
  waarde: string;
}

/** Een veld waar beide relaties een andere waarde hebben: de relatie die blijft wint. */
export interface VeldVerschil {
  veld: string;
  label: string;
  blijft: string;
  vervalt: string;
}

/** Een open post die verhuist (of is verhuisd). */
export interface SamenvoegPost {
  tabel: string;
  soort: string;
  sleutel: number;
}

/** Wat bij de andere relatie blijft (geboekt of historie, I4). */
export interface SamenvoegBlijft {
  soort: string;
  aantal: number;
  reden: string;
}

/** Een lopende betalingsregeling van de relatie die verdwijnt (RELATIE-SAMENV-4 (a)). */
export interface SamenvoegRegeling {
  regelingId: number;
}

/** Een offerte bij een open inkoopaanvraag van de relatie die verdwijnt (RELATIE-SAMENV-4 (b)). */
export interface SamenvoegOfferte {
  aanvraagId: number;
  offerteNr: number;
  /** Onwaar als de relatie die blijft al een offerte in dezelfde aanvraag heeft. */
  kanVerhuizen: boolean;
}

/** De keuzes van de gebruiker bij het samenvoegen; leeg is de standaard (alles laten). */
export interface SamenvoegKeuzes {
  /** Regelingen waarvoor de gebruiker *Eerst afronden* koos: samenvoegen kan dan nog niet. */
  regelingenAfronden: number[];
  /** Offertes die meeverhuizen. */
  offertesMeeverhuizen: { aanvraagId: number; offerteNr: number }[];
}

/** Het overzicht vóór het samenvoegen. */
export interface SamenvoegVoorstel {
  bron: Relatie;
  doel: Relatie;
  aanvulbaar: AanvulbaarVeld[];
  verschillen: VeldVerschil[];
  verhuist: SamenvoegPost[];
  blijft: SamenvoegBlijft[];
  blokkade: string | null;
  /** Meldingen die het samenvoegen niet blokkeren (RELATIE-SAMENV-2, verhuurreserveringen). */
  meldingen: string[];
  /** Lopende betalingsregelingen: blijven bij de oude relatie, of eerst afronden. */
  regelingen: SamenvoegRegeling[];
  /** Offertes bij een open inkoopaanvraag: meeverhuizen of laten. */
  offertes: SamenvoegOfferte[];
}

/** Een aangevuld veld van een samenvoeging. */
export interface AangevuldVeld {
  label: string;
  oud: string;
  nieuw: string;
}

/** Een vastgelegde samenvoeging. */
export interface Samenvoeging {
  id: number;
  bron: number;
  doel: number;
  aangevuld: AangevuldVeld[];
  verhuisd: SamenvoegPost[];
  tijdstipUtc: string;
  ongedaanUtc: string | null;
}
