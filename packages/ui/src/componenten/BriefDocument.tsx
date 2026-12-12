import type { CSSProperties, ReactNode } from "react";
import {
  DONKERE_INKT,
  isGeldigeHexKleur,
  maakRegioRegisterRegels,
  maakStatutaireRegisterzin,
  merkTekstKleur,
  standaardDocumentTaalVoorRegio,
  vulBriefIndelingAan,
  type ActieveHuisstijl,
  type BriefIndeling,
  type BriefSectie,
  type DocumentTaal,
  type SjabloonRegio,
  type ZakelijkeBrief,
} from "../contracten";
import { formatDatumVoorLocale, localeVoorRegioEnTaal } from "../format";
import { A4DocumentBlad } from "./A4DocumentBlad";
import { Melding } from "./Status";

/** Het lettertype uit de vaste lijst; gelijk aan FactuurDocument.tsx (geen vrije CSS-tekst). */
const BRIEF_LETTERTYPEN: Record<string, string> = {
  sans: "Inter, 'Segoe UI', system-ui, sans-serif",
  serif: "Georgia, 'Times New Roman', serif",
  mono: "'Cascadia Mono', Consolas, monospace",
};

/** Alleen een logo dat de app zelf als PNG levert; nooit een extern adres (SJ-13). */
function veiligBriefLogo(url: string | null | undefined): string | null {
  return typeof url === "string" && url.startsWith("data:image/png;base64,") ? url : null;
}

export interface BriefLabels {
  kvk: string;
  btw: string;
  iban: string;
  email: string;
  tel: string;
  tav: string;
  datum: string;
  kenmerk: string;
  factuurNummer: string;
  vervalDatum: string;
  betreft: string;
  vorderingTitel: string;
  openstaandBedrag: string;
  incassokosten: string;
  rente: string;
  bijlagen: string;
  thuisLand: string;
}

const BRIEF_LABELS_PER_REGIO: Record<SjabloonRegio, BriefLabels> = {
  NL: {
    kvk: "KvK",
    btw: "Btw-id",
    iban: "IBAN",
    email: "E-mail",
    tel: "Tel",
    tav: "T.a.v.",
    datum: "Datum",
    kenmerk: "Ons kenmerk",
    factuurNummer: "Factuurnummer",
    vervalDatum: "Vervaldatum",
    betreft: "Betreft",
    vorderingTitel: "Overzicht vordering",
    openstaandBedrag: "Openstaand bedrag",
    incassokosten: "Wettelijke incassokosten",
    rente: "Wettelijke rente",
    bijlagen: "Bijlagen",
    thuisLand: "NL",
  },
  BE: {
    kvk: "KBO",
    btw: "Btw-nr.",
    iban: "IBAN",
    email: "E-mail",
    tel: "Tel",
    tav: "T.a.v.",
    datum: "Datum",
    kenmerk: "Ons kenmerk",
    factuurNummer: "Factuurnummer",
    vervalDatum: "Vervaldatum",
    betreft: "Betreft",
    vorderingTitel: "Overzicht vordering",
    openstaandBedrag: "Openstaand bedrag",
    incassokosten: "Schadebeding / invorderingskosten",
    rente: "Wettelijke rente / verwijlintrest",
    bijlagen: "Bijlagen",
    thuisLand: "BE",
  },
  DE: {
    kvk: "HRB",
    btw: "USt-IdNr.",
    iban: "IBAN",
    email: "E-Mail",
    tel: "Tel.",
    tav: "z. Hd.",
    datum: "Datum",
    kenmerk: "Unser Zeichen",
    factuurNummer: "Rechnungsnummer",
    vervalDatum: "Fälligkeitsdatum",
    betreft: "Betreff",
    vorderingTitel: "Forderungsübersicht",
    openstaandBedrag: "Offener Betrag",
    incassokosten: "Mahngebühren",
    rente: "Verzugszinsen",
    bijlagen: "Anlagen",
    thuisLand: "DE",
  },
  EU: {
    kvk: "Reg. No.",
    btw: "VAT ID",
    iban: "IBAN",
    email: "Email",
    tel: "Tel",
    tav: "Attn:",
    datum: "Date",
    kenmerk: "Our reference",
    factuurNummer: "Invoice number",
    vervalDatum: "Due date",
    betreft: "Subject",
    vorderingTitel: "Statement of claim",
    openstaandBedrag: "Outstanding amount",
    incassokosten: "Statutory collection costs",
    rente: "Statutory interest",
    bijlagen: "Enclosures",
    thuisLand: "",
  },
};

export function briefLabelsVoorRegioEnTaal(regio: SjabloonRegio, taal: DocumentTaal): BriefLabels {
  const thuisLand = regio === "EU" ? "" : regio;
  if (taal === "fr") {
    return {
      kvk: "BCE / KBO",
      btw: "TVA",
      iban: "IBAN",
      email: "E-mail",
      tel: "Tél.",
      tav: "À l'attention de",
      datum: "Date",
      kenmerk: "Notre référence",
      factuurNummer: "Facture n°",
      vervalDatum: "Échéance",
      betreft: "Objet",
      vorderingTitel: "Aperçu de la créance",
      openstaandBedrag: "Montant ouvert",
      incassokosten:
        regio === "BE"
          ? "Indemnité forfaitaire / frais de recouvrement"
          : "Frais de recouvrement",
      rente: "Intérêts de retard",
      bijlagen: "Annexes",
      thuisLand,
    };
  }
  if (taal === "de") {
    return { ...BRIEF_LABELS_PER_REGIO.DE, thuisLand };
  }
  if (taal === "en") {
    return { ...BRIEF_LABELS_PER_REGIO.EU, thuisLand };
  }
  if (regio === "BE") {
    return BRIEF_LABELS_PER_REGIO.BE;
  }
  return { ...BRIEF_LABELS_PER_REGIO.NL, thuisLand };
}

export interface AdresblokProps {
  naam: string;
  adres: string;
  postcode: string;
  plaats: string;
  land?: string;
  terAttentieVan?: string;
  /** Label vóór de contactpersoon (standaard "T.a.v."). */
  tavLabel?: string;
  /** Landcode die als binnenland wordt weggelaten (standaard "NL"). */
  thuisLand?: string;
  /** Toont een retouradres (klein, één regel) boven het blok. */
  retouradres?: { naam: string; adres: string; postcode: string; plaats: string };
  className?: string;
}

/**
 * Een adresblok met vaste regels: naam, t.a.v., straat, postcode en plaats, en het land alleen als
 * dat afwijkt van het thuisland. Zo ziet elk adres in een brief of vensterenvelop er hetzelfde uit.
 */
export function Adresblok({
  naam,
  adres,
  postcode,
  plaats,
  land,
  terAttentieVan,
  tavLabel = "T.a.v.",
  thuisLand = "NL",
  retouradres,
  className = "",
}: AdresblokProps) {
  return (
    <address className={`not-italic ${className}`.trim()} data-adresblok="">
      {retouradres ? (
        <p className="mb-2 border-b border-outline-variant pb-1 text-[10px] tracking-tight text-on-surface-variant print:text-[9px]">
          {retouradres.naam} · {retouradres.adres} · {retouradres.postcode} {retouradres.plaats}
        </p>
      ) : null}
      <p className="font-semibold text-title-md">{naam}</p>
      {terAttentieVan ? (
        <p className="text-body-sm text-on-surface-variant">
          {tavLabel} {terAttentieVan}
        </p>
      ) : null}
      <p>{adres}</p>
      <p>
        {postcode} {plaats}
      </p>
      {land && land !== thuisLand ? <p>{land}</p> : null}
    </address>
  );
}

export interface BriefDocumentProps {
  brief: ZakelijkeBrief;
  /** Regio voor gelokaliseerde documentlabels op het papier (NL, BE, DE, EU). Standaard NL. */
  regio?: SjabloonRegio;
  /** Optionele documenttaal (`nl`, `fr`, `de`, `en`); overschrijft de standaardtaal van de regio. */
  taal?: DocumentTaal;
  /** Actieve of bevroren huisstijl (kleuren, lettertype, marge, koppositie, logo en voettekst). */
  huisstijl?: Partial<ActieveHuisstijl> | null;
  /** Volgorde en zichtbaarheid van de DIN 5008-onderdelen. */
  briefIndeling?: BriefIndeling | null;
  /** Lettergrootte in punten (8–14), optioneel vanuit de sjablooneditor. */
  lettergroottePt?: number;
  /** Optionele inline waarschuwingen, bijv. ontbrekende variabelen */
  waarschuwingen?: string[];
  /** Extra classnaam op de buitenste container */
  className?: string;
  /**
   * Indien true, toont een afdruk- en DIN 5008-georiënteerde A4-stijl.
   * Standaard true.
   */
  printModus?: boolean;
  /** Eigen ondertekening in plaats van de tekst uit de brief. */
  ondertekening?: ReactNode;
  /** Optionele gestructureerde inhoud (bijv. tabel met giften in een jaaroverzicht) onder de brieftekst. */
  extraInhoud?: ReactNode;
  /** Bijlagen onder de brief, als lijst met namen. */
  bijlagen?: readonly string[];
  bijlagenTitel?: string;
}

/**
 * BriefDocument React component dat geformatteerde zakelijke brieven rendert
 * volgens de DIN 5008-standaarden voor afdruk en vensterenveloppen, met ondersteuning
 * voor gelokaliseerde documentlabels (NL, BE, DE, EU) en ActieveHuisstijl-tokens.
 */
export function BriefDocument({
  brief,
  regio,
  taal,
  huisstijl,
  briefIndeling,
  lettergroottePt,
  waarschuwingen = [],
  className = "",
  printModus = true,
  ondertekening,
  extraInhoud,
  bijlagen,
  bijlagenTitel,
}: BriefDocumentProps) {
  const { afzender, geadresseerde } = brief;
  const stijl = huisstijl ?? {};
  const effectieveRegio: SjabloonRegio = regio ?? stijl.regioProfiel ?? "NL";
  const effectieveTaal: DocumentTaal =
    taal ??
    brief.taal ??
    stijl.documentTaal ??
    standaardDocumentTaalVoorRegio(effectieveRegio);
  const labels = briefLabelsVoorRegioEnTaal(effectieveRegio, effectieveTaal);
  const effectieveBijlagenTitel = bijlagenTitel ?? labels.bijlagen;
  const effectieveRegisters = afzender.regioRegisters ?? stijl.regioRegisters ?? null;
  const registerRegels = maakRegioRegisterRegels({
    regio: effectieveRegio,
    taal: effectieveTaal,
    regioRegisters: effectieveRegisters,
  });
  const statutaireRegisterzin = maakStatutaireRegisterzin(
    effectieveRegio,
    effectieveTaal,
    effectieveRegisters,
  );
  const toonLegacyKvk =
    stijl.toonKvk !== false && Boolean(afzender.kvk) && registerRegels.length === 0;
  const briefLocale = localeVoorRegioEnTaal(effectieveRegio, effectieveTaal);
  const paginaMargeMm =
    typeof stijl.margeMm === "number" && Number.isFinite(stijl.margeMm)
      ? Math.min(25, Math.max(10, stijl.margeMm))
      : 15;
  const primaireKleur = stijl.primaireKleur ?? null;
  const accentKleur = stijl.accentKleur ?? primaireKleur;
  const lettertype = stijl.lettertype ? BRIEF_LETTERTYPEN[stijl.lettertype] : undefined;
  const kopLayout = stijl.kopLayout ?? "standaard";
  const logoUrl = veiligBriefLogo(stijl.logoDataUrl);
  const ruweKopregel = stijl.kopregel?.trim() || null;
  const kopregel =
    ruweKopregel && ruweKopregel.toLowerCase() !== afzender.naam.trim().toLowerCase()
      ? ruweKopregel
      : null;
  const voetnoot = stijl.voetnoot?.trim() ? stijl.voetnoot.trim() : null;
  const lettergrootte =
    typeof lettergroottePt === "number" && Number.isFinite(lettergroottePt)
      ? `${lettergroottePt}pt`
      : undefined;

  const secties: BriefSectie[] = vulBriefIndelingAan(briefIndeling?.secties);
  const isZichtbaar = (id: BriefSectie["id"]) =>
    secties.find((s) => s.id === id)?.zichtbaar ?? true;

  // Zoek eventueel nog niet ingevulde placeholders zoals {variabele} in de tekst
  const nietIngevuldInTekst: string[] = [];
  const patroon = /\{([a-zA-Z0-9_.-]+)\}/g;
  [brief.betreft, brief.aanhef, brief.inhoud, brief.sluiting, brief.ondertekening].forEach((t) => {
    if (!t) return;
    let match: RegExpExecArray | null;
    while ((match = patroon.exec(t)) !== null) {
      const sleutel = match[1];
      if (sleutel && !nietIngevuldInTekst.includes(sleutel)) {
        nietIngevuldInTekst.push(sleutel);
      }
    }
  });

  const alleWaarschuwingen = Array.from(new Set([...waarschuwingen, ...nietIngevuldInTekst]));

  let datumGeformatteerd = brief.datum;
  try {
    datumGeformatteerd = formatDatumVoorLocale(brief.datum, briefLocale);
  } catch {
    // Gebruik de originele tekst als het geen ISO-datum is
  }

  let vervalDatumGeformatteerd = brief.vervalDatum;
  if (brief.vervalDatum && /^\d{4}-\d{2}-\d{2}$/.test(brief.vervalDatum)) {
    try {
      vervalDatumGeformatteerd = formatDatumVoorLocale(brief.vervalDatum, briefLocale);
    } catch {
      // Gebruik de originele tekst als het geen ISO-datum is
    }
  }

  // Paragrafen in inhoud
  const paragrafen = brief.inhoud
    .split(/\n\s*\n/)
    .map((p: string) => p.trim())
    .filter(Boolean);

  const renderLogo = () =>
    logoUrl && isZichtbaar("logo") ? (
      <img
        src={logoUrl}
        alt={afzender.naam}
        className="document-logo max-h-14 max-w-[180px] object-contain"
      />
    ) : null;

  const renderBriefhoofd = (metIngebouwdLogo: boolean) => {
    const uitlijningKlasse =
      kopLayout === "gecentreerd"
        ? "sm:flex-col sm:items-center sm:text-center print:flex-col print:items-center print:text-center"
        : kopLayout === "links"
          ? "sm:flex-col sm:items-start sm:text-left print:flex-col print:items-start print:text-left"
          : "sm:flex-row print:flex-row justify-between items-start";
    const metaUitlijning =
      kopLayout === "gecentreerd"
        ? "text-center"
        : kopLayout === "links"
          ? "text-left"
          : "text-left sm:text-right print:text-right";

    return (
      <header
        data-brief-sectie="briefhoofd"
        className={`flex flex-col ${uitlijningKlasse} gap-6 border-b pb-6 mb-8 print:border-b-2 print:pb-3 print:mb-4`}
        style={isGeldigeHexKleur(primaireKleur) ? { borderColor: primaireKleur } : undefined}
      >
        <div className="space-y-2">
          {metIngebouwdLogo ? renderLogo() : null}
          <div>
            <p
              className="text-headline-md font-bold text-primary"
              style={primaireKleur !== null ? { color: merkTekstKleur(primaireKleur, "groot") } : undefined}
            >
              {afzender.naam}
            </p>
            {kopregel ? (
              <p data-testid="brief-kopregel" className="text-body-sm text-on-surface-variant">
                {kopregel}
              </p>
            ) : null}
            <p className="text-body-sm text-on-surface-variant">{afzender.adres}</p>
            <p className="text-body-sm text-on-surface-variant">
              {afzender.postcode} {afzender.plaats}
              {afzender.land && afzender.land !== labels.thuisLand ? `, ${afzender.land}` : ""}
            </p>
          </div>
        </div>

        <div className={`text-body-sm text-on-surface-variant ${metaUitlijning} space-y-0.5`}>
          {toonLegacyKvk ? (
            <p>
              {labels.kvk}: {afzender.kvk}
            </p>
          ) : null}
          {registerRegels.map((r) => (
            <p key={`${r.label}-${r.waarde}`}>
              {r.kortLabel ? `${r.kortLabel}: ${r.waarde}` : `${r.label}: ${r.waarde}`}
            </p>
          ))}
          {afzender.btwId ? (
            <p>
              {labels.btw}: {afzender.btwId}
            </p>
          ) : null}
          {afzender.iban ? (
            <p>
              {labels.iban}: {afzender.iban}
            </p>
          ) : null}
          {afzender.email ? (
            <p>
              {labels.email}: {afzender.email}
            </p>
          ) : null}
          {afzender.telefoon ? (
            <p>
              {labels.tel}: {afzender.telefoon}
            </p>
          ) : null}
        </div>
      </header>
    );
  };

  const renderAdresblok = () => (
    <div
      data-brief-sectie="adresblok"
      className="border border-dashed border-outline-variant p-4 rounded-md bg-surface-container-low/50 print:border-none print:p-0 print:bg-transparent"
    >
      <Adresblok
        retouradres={{
          naam: afzender.naam,
          adres: afzender.adres,
          postcode: afzender.postcode,
          plaats: afzender.plaats,
        }}
        naam={geadresseerde.naam}
        adres={geadresseerde.adres}
        postcode={geadresseerde.postcode}
        plaats={geadresseerde.plaats}
        land={geadresseerde.land ?? undefined}
        terAttentieVan={geadresseerde.terAttentieVan ?? undefined}
        tavLabel={labels.tav}
        thuisLand={labels.thuisLand}
      />
    </div>
  );

  const renderDatumKenmerk = () => (
    <div
      data-brief-sectie="datum_kenmerk"
      className="flex flex-col justify-end text-body-sm space-y-1 md:text-right print:text-right"
    >
      <p>
        <span className="text-on-surface-variant">{labels.datum}:</span>{" "}
        <span className="font-medium text-on-surface">{datumGeformatteerd}</span>
      </p>
      <p>
        <span className="text-on-surface-variant">{labels.kenmerk}:</span>{" "}
        <span className="font-mono text-on-surface">{brief.kenmerk}</span>
      </p>
      {brief.factuurNummer ? (
        <p>
          <span className="text-on-surface-variant">{labels.factuurNummer}:</span>{" "}
          <span className="font-mono text-on-surface">{brief.factuurNummer}</span>
        </p>
      ) : null}
      {vervalDatumGeformatteerd ? (
        <p>
          <span className="text-on-surface-variant">{labels.vervalDatum}:</span>{" "}
          <span className="font-medium text-on-surface">{vervalDatumGeformatteerd}</span>
        </p>
      ) : null}
    </div>
  );

  // Bouw de geordende sectie-elementen op, waarbij aangrenzende standaardkoppels (logo+briefhoofd en
  // adresblok+datum_kenmerk) hun DIN 5008-raster behouden.
  const gerenderdeSecties: ReactNode[] = [];
  for (let i = 0; i < secties.length; i += 1) {
    const huidige = secties[i];
    if (!huidige || !huidige.zichtbaar) continue;
    const volgende = secties[i + 1];

    if (huidige.id === "logo" && volgende?.id === "briefhoofd" && volgende.zichtbaar) {
      gerenderdeSecties.push(<div key="kop-met-logo">{renderBriefhoofd(true)}</div>);
      i += 1;
      continue;
    }
    if (
      (huidige.id === "adresblok" && volgende?.id === "datum_kenmerk" && volgende.zichtbaar) ||
      (huidige.id === "datum_kenmerk" && volgende?.id === "adresblok" && volgende.zichtbaar)
    ) {
      const adresEerst = huidige.id === "adresblok";
      gerenderdeSecties.push(
        <div key="adres-en-datum" className="grid grid-cols-1 md:grid-cols-2 print:grid-cols-2 gap-8 mb-10">
          {adresEerst ? renderAdresblok() : renderDatumKenmerk()}
          {adresEerst ? renderDatumKenmerk() : renderAdresblok()}
        </div>,
      );
      i += 1;
      continue;
    }

    switch (huidige.id) {
      case "logo": {
        const el = renderLogo();
        if (el) {
          gerenderdeSecties.push(
            <div key="logo" data-brief-sectie="logo" className="mb-6">
              {el}
            </div>,
          );
        }
        break;
      }
      case "briefhoofd":
        gerenderdeSecties.push(<div key="briefhoofd">{renderBriefhoofd(false)}</div>);
        break;
      case "adresblok":
        gerenderdeSecties.push(
          <div key="adresblok" className="mb-8">
            {renderAdresblok()}
          </div>,
        );
        break;
      case "datum_kenmerk":
        gerenderdeSecties.push(
          <div key="datum_kenmerk" className="mb-8">
            {renderDatumKenmerk()}
          </div>,
        );
        break;
      case "betreft":
        gerenderdeSecties.push(
          <section key="betreft" data-brief-sectie="betreft" className="mb-6">
            <h1
              className="text-headline-sm font-bold text-on-surface tracking-tight border-b border-outline-variant/50 pb-2"
              style={{
                color: primaireKleur !== null ? merkTekstKleur(primaireKleur, "normaal") : undefined,
                borderColor: isGeldigeHexKleur(accentKleur) ? accentKleur : undefined,
              }}
            >
              {labels.betreft}: {brief.betreft}
            </h1>
          </section>,
        );
        break;
      case "aanhef_inhoud":
        gerenderdeSecties.push(
          <section
            key="aanhef_inhoud"
            data-brief-sectie="aanhef_inhoud"
            className="space-y-4 text-body-md leading-relaxed text-on-surface mb-8"
          >
            <p className="font-medium">{brief.aanhef}</p>

            {paragrafen.map((paragraaf: string, idx: number) => (
              <p key={idx} className="whitespace-pre-wrap">
                {paragraaf}
              </p>
            ))}
            {extraInhoud}
          </section>,
        );
        break;
      case "vordering_overzicht":
        if (brief.openstaandBedrag || brief.incassokostenBedrag || brief.renteBedrag) {
          gerenderdeSecties.push(
            <section
              key="vordering_overzicht"
              data-brief-sectie="vordering_overzicht"
              className="my-6 p-4 rounded-md border border-outline-variant bg-surface-container-low/30 print:bg-transparent"
              style={isGeldigeHexKleur(accentKleur) ? { borderColor: accentKleur } : undefined}
            >
              <h2
                className="text-title-md font-semibold text-on-surface mb-2"
                style={{ color: DONKERE_INKT }}
              >
                {labels.vorderingTitel}
              </h2>
              <div className="grid grid-cols-2 gap-2 text-body-sm">
                {brief.factuurNummer ? (
                  <>
                    <span className="text-on-surface-variant">{labels.factuurNummer}:</span>
                    <span className="font-mono text-right">{brief.factuurNummer}</span>
                  </>
                ) : null}
                {brief.openstaandBedrag ? (
                  <>
                    <span className="text-on-surface-variant">{labels.openstaandBedrag}:</span>
                    <span className="font-semibold text-right">{brief.openstaandBedrag}</span>
                  </>
                ) : null}
                {brief.incassokostenBedrag ? (
                  <>
                    <span className="text-on-surface-variant">{labels.incassokosten}:</span>
                    <span className="font-semibold text-right">{brief.incassokostenBedrag}</span>
                  </>
                ) : null}
                {brief.renteBedrag ? (
                  <>
                    <span className="text-on-surface-variant">{labels.rente}:</span>
                    <span className="font-semibold text-right">{brief.renteBedrag}</span>
                  </>
                ) : null}
              </div>
            </section>,
          );
        }
        break;
      case "ondertekening":
        gerenderdeSecties.push(
          <section
            key="ondertekening"
            data-brief-sectie="ondertekening"
            className="mt-8 space-y-4 break-inside-avoid"
          >
            <p>{brief.sluiting}</p>
            <div className="pt-2">
              {ondertekening ?? (
                <>
                  <p className="font-semibold text-on-surface">{brief.ondertekening}</p>
                  <p className="text-body-sm text-on-surface-variant">{afzender.naam}</p>
                </>
              )}
            </div>
          </section>,
        );
        break;
      case "bijlagen":
        if (bijlagen && bijlagen.length > 0) {
          gerenderdeSecties.push(
            <section
              key="bijlagen"
              data-brief-sectie="bijlagen"
              className="mt-8 break-inside-avoid"
              aria-label={effectieveBijlagenTitel}
            >
              <h2 className="text-title-md font-semibold text-on-surface">
                {effectieveBijlagenTitel}
              </h2>
              <ul className="mt-1 list-disc space-y-1 pl-5 text-body-sm text-on-surface">
                {bijlagen.map((bijlage) => (
                  <li key={bijlage}>{bijlage}</li>
                ))}
              </ul>
            </section>,
          );
        }
        break;
      case "voettekst": {
        const toonStatutaireZin =
          statutaireRegisterzin && (!voetnoot || !voetnoot.includes(statutaireRegisterzin));
        gerenderdeSecties.push(
          <footer
            key="voettekst"
            data-brief-sectie="voettekst"
            className="mt-16 pt-4 border-t border-outline-variant text-[11px] text-on-surface-variant space-y-2 print:mt-12"
            style={isGeldigeHexKleur(primaireKleur) ? { borderColor: primaireKleur } : undefined}
          >
            {voetnoot ? <p className="text-on-surface-variant">{voetnoot}</p> : null}
            {toonStatutaireZin ? (
              <p className="text-on-surface-variant">{statutaireRegisterzin}</p>
            ) : null}
            <div className="flex flex-wrap justify-between gap-2">
              <span>{afzender.naam}</span>
              {afzender.iban ? <span>{`${labels.iban}: ${afzender.iban}`}</span> : null}
              {toonLegacyKvk ? <span>{`${labels.kvk}: ${afzender.kvk}`}</span> : null}
              {registerRegels.map((r) => (
                <span key={`${r.label}-${r.waarde}`}>
                  {r.kortLabel ? `${r.kortLabel}: ${r.waarde}` : `${r.label}: ${r.waarde}`}
                </span>
              ))}
              {afzender.btwId ? <span>{`${labels.btw}: ${afzender.btwId}`}</span> : null}
            </div>
          </footer>,
        );
        break;
      }
    }
  }

  return (
    <div className={`space-y-4 ${className}`}>
      {alleWaarschuwingen.length > 0 ? (
        <div className="print:hidden">
          <Melding toon="aandacht" titel="Sjabloonvariabelen ontbreken" label="Let op">
            De volgende variabelen zijn nog niet ingevuld op het document:{" "}
            <strong className="font-semibold">
              {alleWaarschuwingen.map((w) => `{${w}}`).join(", ")}
            </strong>
            . Controleer de factuur- en relatiegegevens of pas de brieftekst aan.
          </Melding>
        </div>
      ) : null}

      <A4DocumentBlad
        lang={effectieveTaal}
        data-regio={effectieveRegio}
        data-taal={effectieveTaal}
        volledigBlad={printModus}
        beperkBreedte={printModus}
        margeMm={stijl.margeMm}
        className="briefdocument sjabloon-document-preview bg-surface-container-lowest text-on-surface p-8 sm:p-12 text-body-md shadow-sm transition-all"
        style={
          {
            boxSizing: "border-box",
            fontFamily: lettertype,
            fontSize: lettergrootte,
            "--brief-pagina-marge-boven": `${paginaMargeMm}mm`,
            "--brief-pagina-marge-links": `${paginaMargeMm}mm`,
          } as CSSProperties
        }
      >
        {gerenderdeSecties}
      </A4DocumentBlad>
    </div>
  );
}
