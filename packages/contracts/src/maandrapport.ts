// Het maandrapport (docs/MAANDRAPPORT-FO.md, MR-1 t/m MR-9): de cijfers van één kalendermaand met de
// vergelijking met de vorige maand, de liquide middelen, de openstaande posten en de btw-stand. Het
// rapport wordt bij elke aanvraag opnieuw samengesteld; er wordt niets bewaard, geboekt of verzonden.
// Bedragen zijn exacte decimale tekst; wat ontbreekt is `null`, nooit nul.

import type { BtwStand, OuderdomKaart } from "./index";

/** De invoer van het maandrapport. */
export interface MaandrapportInvoer {
  /** De maand als `JJJJ-MM`. */
  maand: string;
}

/** De resultaatcijfers van één periode. */
export interface Maandcijfers {
  van: string;
  totEnMet: string;
  /** Som van alle opbrengstrekeningen. */
  opbrengsten: string;
  /** Som van alle kostenrekeningen, zonder de belastingen over het resultaat. */
  kosten: string;
  /** De belastingen over het resultaat. */
  belastingen: string;
  /** Opbrengsten min kosten min belastingen; winst is positief. */
  resultaat: string;
}

/** De verandering van één cijfer ten opzichte van de vorige maand. */
export interface Maandverandering {
  verschil: string;
  /** Procenten met één decimaal (punt als decimaalteken); `null` als de vorige maand nul was. */
  procent: string | null;
}

/** De vergelijking met de vorige kalendermaand. */
export interface Maandvergelijking {
  cijfers: Maandcijfers;
  opbrengsten: Maandverandering;
  kosten: Maandverandering;
  resultaat: Maandverandering;
}

/** De liquide middelen (RGS-groep BLim) aan het begin en het einde van de maand. */
export interface Maandliquiditeit {
  begin: string;
  einde: string;
  mutatie: string;
}

/** Het maandrapport. */
export interface Maandrapport {
  /** De maand als `JJJJ-MM`. */
  maand: string;
  /** Het tijdstip van samenstellen (lokaal, `JJJJ-MM-DD UU:MM`). */
  gegenereerdOp: string;
  /** Of de maand nog loopt; de cijfers zijn dan voorlopig. */
  maandLooptNog: boolean;
  /** Of er in de maand iets is geboekt. */
  heeftBoekingen: boolean;
  aantalBoekingen: number;
  cijfers: Maandcijfers;
  /** `null` als de vorige maand geen boekingen heeft; zie `vergelijkingReden`. */
  vergelijking: Maandvergelijking | null;
  vergelijkingReden: string | null;
  /** Het boekjaar van de eerste dag tot en met het einde van de maand. */
  boekjaarTotNu: Maandcijfers;
  /** `null` als de liquide middelen niet te bepalen zijn; zie `liquiditeitReden`. */
  liquiditeit: Maandliquiditeit | null;
  liquiditeitReden: string | null;
  /** De datum van de openstaande posten: het einde van de maand, of vandaag als de maand nog loopt. */
  peildatumOpenstaand: string;
  debiteuren: OuderdomKaart;
  crediteuren: OuderdomKaart;
  /** De btw-stand van het aangiftetijdvak waarin de peildatum valt. */
  btwStand: BtwStand;
}
