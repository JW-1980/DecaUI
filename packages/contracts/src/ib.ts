/** De invoer van de box 3-rekenhulp, als decimale tekst. */
export interface IbBox3Invoer {
  banktegoeden: string;
  overigeBezittingen: string;
  schulden: string;
  metPartner: boolean;
  /** Aandeel van deze persoon, 0 t/m 1, als decimale tekst. */
  aandeel: string;
  /** Het werkelijke rendement, als de tegenbewijsregeling wordt gekozen. */
  werkelijkRendement?: string | null;
  /** Of de gebruiker de tegenbewijsregeling voor 2020-2022 expliciet toestaat. */
  tegenbewijsToegestaan?: boolean;
  /** Of de gebruiker voor 2020 in de doelgroep voor rechtsherstel valt. */
  rechtsherstelToegestaan?: boolean;
  /**
   * Het belastingjaar van de rekenhulp (2023 t/m 2026; 2020-2022 als voorstel). Zonder jaar rekent
   * de desktop met 2026. De IB-wizard negeert dit veld en gebruikt het jaar van de aangifte.
   */
  jaar?: number | null;
}

/** Eén berekeningsmethode voor box 3 in het oude stelsel. */
export interface IbBox3MethodeUitkomst {
  voordeel: string;
  belasting: string;
}

/** De drie methoden voor box 3 2020-2022. */
export interface IbBox3HistorischUitkomst {
  oud: IbBox3MethodeUitkomst;
  rechtsherstel: IbBox3MethodeUitkomst;
  werkelijk: IbBox3MethodeUitkomst | null;
  /** `oud`, `rechtsherstel` of `werkelijk`. */
  gekozen: string;
  voordeel: string;
  belasting: string;
  tegenbewijsToegepast: boolean;
  /** `geverifieerd`, `bron-gecontroleerd` of `te-valideren`. */
  status: string;
}

/** De uitkomst van de box 3-rekenhulp, met alle tussenstappen als decimale tekst. */
export interface IbBox3Uitkomst {
  rendementBank: string;
  rendementOverig: string;
  rendementSchuld: string;
  belastbaarRendement: string;
  aftrekbareSchulden: string;
  rendementsgrondslag: string;
  grondslag: string;
  eigenGrondslag: string;
  aandeelProcent: string;
  voordeel: string;
  belasting: string;
  /** Of de tegenbewijsregeling is toegepast. */
  tegenbewijsToegepast: boolean;
  voorlopig: boolean;
  /** Alleen gevuld voor 2020-2022: de drie historische methoden. */
  historisch: IbBox3HistorischUitkomst | null;
}

/** De persoon in de IB-wizard. Het BSN verlaat de app-laag nooit. */
export interface IbPersoonInvoer {
  naam: string;
  geboortedatum: string;
  bsn: string;
  adres: string;
  postcode: string;
  plaats: string;
  land: string;
  burgerlijkeStaat: string;
  landsituatie: string;
  aow: boolean;
}

/** De fiscale partner in de IB-wizard. */
export interface IbPartnerInvoer {
  naam: string;
  geboortedatum: string;
  bsn: string;
  adres: string;
  postcode: string;
  plaats: string;
  land: string;
  /** Aandeel in de verdeelbare posten, 0 t/m 1. */
  aandeel: string;
  /** `standaard` of `overeenkomst`. */
  grondslag: string;
  /** Datum van de schriftelijke overeenkomst (ISO), leeg bij de standaardtoerekening. */
  overeenkomstDatum: string;
}

/** De inkomensbestanddelen. */
export interface IbInkomenInvoer {
  loon: string;
  uitkering: string;
  pensioen: string;
  overig: string;
  winst: string;
  uren: string;
  urencriterium: boolean;
  /** Of de gebruiker de winst met de fiscale winstberekening heeft vergeleken. */
  winstGecontroleerd: boolean;
  heeftKind: boolean;
}

/** De eigen woning en haar voorwaarden. */
export interface IbEigenWoningInvoer {
  vanToepassing: boolean;
  wozWaarde: string;
  rente: string;
  hillen: boolean;
  eersteAftrekjaar: number;
  aankoopprijs: string;
  aankoopkosten: string;
  eigenwoningreserve: string;
  eigenwoningschuld: string;
  totaleLening: string;
  eigenwoningstatus: boolean;
}

/** Box 2. */
export interface IbBox2Invoer {
  reguliereVoordelen: string;
  vervreemdingsvoordelen: string;
  kosten: string;
}

/** Eén jaar in de lijfrentehistorie. */
export interface IbLijfrenteHistorieInvoer {
  jaar: number;
  premiegrondslag: string;
  /** De pensioengrondslag van het jaar ervoor; nodig voor de A2-formule. */
  pensioengrondslag?: string;
  pensioenregeling: string;
  pensioenaangroei: string;
  nettopensioenpremie: string;
  /** A2: Y, de ingelegde premie voor ouderdom en partnerpensioen. */
  a2Y?: string;
  forDotatie?: string;
  benut: string;
  handmatigeJaarruimte?: string | null;
}

/** Eén jaar in de berekende lijfrentehistorie. */
export interface IbLijfrenteHistorieUitkomst {
  jaar: number;
  jaarruimte: string;
  benut: string;
  onbenut: string;
}

/** De persoonsgebonden aftrek. */
export interface IbAftrekInvoer {
  gewoneGiften: string;
  periodiekeGiften: string;
  cultureleGiften: string;
  zorgkosten: string;
  teVerhogenZorgkosten: string;
  lijfrentePremie: string;
  jaarruimte: string;
  reserveringsruimte: string;
  /** Of de app de ruimte automatisch berekent. */
  lijfrenteAutomatisch?: boolean;
  /** Inkomen van het voorafgaande jaar voor de automatische berekening. */
  lijfrenteInkomen?: string;
  /** `geen`, `oud`, `wtp_vlak` of `wtp_leeftijdsafhankelijk` (A2 met Y/X/B). */
  lijfrentePensioenregeling?: string;
  /** Factor A of het UPO-bedrag onder *Jaarruimte*. */
  lijfrentePensioenaangroei?: string;
  /** Nettopensioenpremie in box 3. */
  lijfrenteNettopensioenpremie?: string;
  /** Bevestiging dat de gebruiker nog recht heeft op jaarruimte (leeftijdsgrens). */
  lijfrenteRechtOpRuimte?: boolean;
  /** Geboortedatum in `jjjj-mm-dd`; vóór 1 september 1953 bestaat in 2026 geen jaarruimte. */
  lijfrenteGeboortedatum?: string;
  /** Bevestiging dat het product aan de wettelijke voorwaarden voldoet. */
  lijfrenteKwalificeert?: boolean;
  /** De pensioenuitvoerder of financiële instelling waarbij de lijfrente loopt. */
  lijfrenteAanbieder?: string;
  /** `verzekering`, `rekening` of `beleggingsrecht`. */
  lijfrenteProduct?: string;
  /** A2: Y, de ingelegde premie. */
  lijfrenteA2Y?: string;
  /** A2: X, het 38r-maximum maal de pensioengrondslag. */
  lijfrenteA2X?: string;
  /** A2: B, het 18a-percentage maal de pensioengrondslag. */
  lijfrenteA2B?: string;
  /** Loon 2025 voor de premiegrondslag. */
  lijfrenteLoon?: string;
  /** Winst vóór ondernemersaftrek 2025. */
  lijfrenteWinst?: string;
  /** Resultaat overige werkzaamheden 2025. */
  lijfrenteOverig?: string;
  /** Periodieke uitkeringen 2025. */
  lijfrentePeriodiek?: string;
  /** Onbenutte jaarruimte per jaar voor de reserveringsruimte. */
  lijfrenteHistorie?: string[];
  /** De tienjaarshistorie met premiegrondslag, regime en benutting. */
  lijfrenteHistorieDetails?: IbLijfrenteHistorieInvoer[];
  studiekosten: string;
  studieKwalificeert: boolean;
  partneralimentatie: string;
  kinderalimentatie: string;
}

/** De voorheffingen. */
export interface IbVoorheffingenInvoer {
  loonheffing: string;
  dividendbelasting: string;
  voorlopigeAanslag: string;
}

/** De volledige invoer van de IB-berekening. */
export interface IbBerekeningInvoer {
  jaar: number;
  persoon: IbPersoonInvoer;
  partner: IbPartnerInvoer | null;
  inkomen: IbInkomenInvoer;
  eigenWoning: IbEigenWoningInvoer;
  box2: IbBox2Invoer;
  box3: IbBox3Invoer;
  aftrek: IbAftrekInvoer;
  voorheffingen: IbVoorheffingenInvoer;
  viaGecontroleerd: boolean;
  bijlagenCompleet: boolean;
  loonDubbel: boolean;
  vorigJaarTotaal: string | null;
  afwijkingReden: string;
  vandaag: string;
  /** IB-5: herkomst per veld: pad → `via`, `administratie`, `handmatig` of `gewijzigd_na_via`. */
  herkomstVelden?: Record<string, string>;
  /** IB-9: de uiterste datum uit de aangiftebrief (ISO); leeg = standaard 1 mei van het jaar erna. */
  aangiftebriefDatum?: string;
  /** IB-9: geen aangiftebrief ontvangen; dan geldt de termijn zonder brief. */
  geenAangiftebrief?: boolean;
  /** Of er een versleuteld BSN van de belastingplichtige aanwezig is; de waarde zelf gaat nooit mee. */
  bsnPersoonAanwezig?: boolean;
  /** Of er een versleuteld BSN van de partner aanwezig is. */
  bsnPartnerAanwezig?: boolean;
}

export interface IbControleUitkomst {
  jaar: number;
  persoonSleutel: string;
  parameterVersie: string;
  opgeslagenParameterVersie: string;
  herkomst: string;
  blokkades: number;
  waarschuwingen: number;
  checks: IbControle[];
}

/** Een lokaal uitgelezen VIA-PDF. */
export interface ViaPdf {
  naam: string;
  /** Paginatekst plus per formulierveld een regel `label: waarde`. */
  tekst: string;
  paginas: number;
  formuliervelden: number;
}

/** Eén van de twaalf controles. */
export interface IbControle {
  code: string;
  /** `blokkade`, `waarschuwing` of `ok`; als tekst zodat de contracttest de Rust-uitvoer kan volgen. */
  ernst: string;
  melding: string;
  veld: string | null;
  /** Eén concrete vervolgactie in gewone taal (N88c). */
  actie: string;
}

/** Box 1 als decimale tekst. */
export interface IbBox1Uitkomst {
  schijf1: string;
  schijf2: string;
  schijf3: string;
  belastingVoorKortingen: string;
  algemeneHeffingskorting: string;
  arbeidskorting: string;
  iack: string;
  ouderenkorting: string;
  kortingen: string;
  belasting: string;
}

/** Box 2 als decimale tekst. */
export interface IbBox2Uitkomst {
  inkomen: string;
  schijf1: string;
  schijf2: string;
  belasting: string;
}

/** De eigen woning als decimale tekst. */
export interface IbEigenWoningUitkomst {
  forfait: string;
  saldo: string;
  toegestaan: boolean;
  aftrekbareRente: string;
  verlies: string;
  reden: string | null;
}

/** De persoonsgebonden aftrek als decimale tekst. */
export interface IbAftrekUitkomst {
  giften: string;
  zorg: string;
  lijfrente: string;
  jaarruimte: string;
  reserveringsruimte: string;
  /** De herberekende jaarruimte, benutting en onbenutte ruimte per historiejaar. */
  lijfrenteHistorieUitkomst: IbLijfrenteHistorieUitkomst[];
  studie: string;
  alimentatie: string;
  totaal: string;
  kinderalimentatieNietAftrekbaar: string;
  lijfrenteNietAftrekbaar: string;
  studieReden: string | null;
}

/** De volledige uitkomst van de IB-berekening. */
/** Eén regel uit de automatische partnerverdeling. */
export interface IbVerdelingsregel {
  naam: string;
  bedrag: string;
  eigen: string;
  partner: string;
  verdeelbaar: boolean;
}

export interface IbBerekeningUitkomst {
  box1: IbBox1Uitkomst;
  box2: IbBox2Uitkomst;
  box3: IbBox3Uitkomst;
  eigenWoning: IbEigenWoningUitkomst;
  aftrek: IbAftrekUitkomst;
  /** Het aandeel van de aangever in de verdeelbare posten. */
  partnerAandeel: string;
  /** De automatische verdeling per post. */
  verdeling: IbVerdelingsregel[];
  verzamelinkomen: string;
  totaalBelasting: string;
  voorheffingen: string;
  teBetalen: string;
  checks: IbControle[];
}

/** Een opgeslagen IB-aangifte. */
export interface IbAangifte {
  jaar: number;
  /** `concept`, `gecontroleerd` of `ingediend`. */
  status: string;
  /** De gegevens als JSON-tekst. */
  gegevens: string;
  schemaVersie: number;
  gebruikerId: number;
  aangemaaktUtc: string;
  gewijzigdUtc: string;
  /** Of er een BSN van de belastingplichtige is opgeslagen; de waarde wordt niet meegestuurd. */
  bsnPersoonAanwezig: boolean;
  /** Of er een BSN van de partner is opgeslagen. */
  bsnPartnerAanwezig: boolean;
  /** Een lokale, willekeurige identificatie van de belastingplichtige; geen hash van het BSN. */
  persoonSleutel: string;
  /** `handmatig`, `via`, `gemengd` of `onbekend`. */
  herkomst: string;
  /** De inhoudsversie van de gebruikte IB-parameters. */
  parameterVersie: string;
  /** De datum waarop de aangifte is ingediend (ISO), als zij al is ingediend. */
  ingediendOp: string | null;
  /**
   * IB-1: of de persoonsgegevens zijn afgeschermd (geen recht op *IB — Persoonsgegevens*). De
   * afgeschermde paden staan dan in `gegevens.afgeschermd`.
   */
  afgeschermd: boolean;
  /** Bij afgeschermde gegevens: de totalen per rubriek, berekend op de opgeslagen aangifte. */
  afgeschermdeTotalen: IbAfgeschermdeTotalen | null;
}

/**
 * IB-17: het bewaarprofiel van een IB-aangifte (`docs/BESLUITEN-FISCAAL.md` Q-ZES-3.1/3.2).
 * Administratieplichtig: zeven jaar bewaarplicht; particulier: geen bewaarplicht, met het advies te
 * bewaren tot het einde van de navorderingstermijn.
 */
export interface IbBewaarprofiel {
  profiel: "administratieplichtig" | "particulier";
  /** Waarom dit profiel geldt, in gewone taal. */
  redenen: string[];
  /** Administratieplichtig: de laatste dag van de bewaartermijn (ISO). */
  bewaarplichtTot: string | null;
  /** Particulier: de laatste dag van de navorderingstermijn, het advies (ISO). */
  adviesBewarenTot: string | null;
  buitenlandsBestanddeel: boolean;
  /** Of wissen nu mag. */
  wissenToegestaan: boolean;
  /** Of de app wissen voorstelt (de termijn is voorbij). */
  wissenVoorgesteld: boolean;
  /** De waarschuwing vóór het wissen, als er een is. */
  waarschuwing: string | null;
}

/** Vier ogen bij de IB-aangifte (bijlage F punt 1); dezelfde instelling als bij de btw. */
export interface IbVierOgen {
  /** Of de administratie vier ogen eist. */
  aan: boolean;
  /** De laatst vastgelegde controle, of `null`. */
  controle: { doorMij: boolean; vastgelegdUtc: string; actueel: boolean } | null;
  /** Of deze gebruiker nu mag vastleggen voor zover het vier ogen betreft. */
  indienenToegestaan: boolean;
  /** Waarom niet; `null` als het mag. */
  reden: string | null;
}

/** IB-19: de uitdrukkelijke toestemming van de klant voor zorgkosten (werkomgevingsmodus). */
export interface IbZorgkostenToestemming {
  /** Of toestemming nodig is: alleen in de werkomgevingsmodus. */
  vereist: boolean;
  /** Of de toestemming nu geldt. */
  gegeven: boolean;
  /** Wanneer de laatste keuze is vastgelegd (UTC). */
  vastgelegdUtc: string | null;
}

/** De totalen per rubriek voor wie de persoonsgegevens niet mag zien (IB-1). */
export interface IbAfgeschermdeTotalen {
  box1Belasting: string;
  box2Belasting: string;
  box3Belasting: string;
  persoonsgebondenAftrek: string;
  verzamelinkomen: string;
  totaalBelasting: string;
  voorheffingen: string;
  teBetalen: string;
}

export interface IbAangifteInvoer {
  jaar: number;
  gegevens: string;
  schemaVersie: number;
  /** De laatst gelezen `gewijzigdUtc`; `null` bij een nieuwe aangifte. */
  verwachtGewijzigd?: string | null;
  /** Wist het opgeslagen BSN van de belastingplichtige uitdrukkelijk bij deze opslag. */
  wisBsnPersoon?: boolean;
  /** Wist het opgeslagen BSN van de partner uitdrukkelijk bij deze opslag. */
  wisBsnPartner?: boolean;
  /**
   * IB-3: een automatische tussenopslag. Schrijft geen auditregel `gewijzigd` en slaat een
   * ongewijzigde inhoud over; expliciet bewaren en een stapwissel zijn geen autosave.
   */
  autosave?: boolean;
}
