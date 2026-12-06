import { useId, type ReactNode } from "react";
import { Invoerveld } from "./Invoer";

/** De delen van een Nederlands adres die dit component bewerkt. */
export type AdresveldDeel = "postcode" | "huisnummer" | "toevoeging" | "straat" | "plaats";

export interface AdresWaarde {
  postcode: string;
  huisnummer: string;
  toevoeging?: string;
  straat: string;
  plaats: string;
}

export type AdresveldFouten = Partial<Record<AdresveldDeel, string>>;

export interface AdresveldProps {
  waarde: AdresWaarde;
  onWijzig: (waarde: AdresWaarde) => void;
  /** Legenda van de groep, bijvoorbeeld `Bezoekadres` of `Postadres`. */
  label: string;
  hulptekst?: ReactNode;
  /** Fout bij de groep als geheel; de melding is met alle velden verbonden. */
  fout?: string | null;
  /** Fout per deel; de melding staat onder dat veld met `aria-invalid` en `aria-describedby`. */
  fouten?: AdresveldFouten;
  /** Toont het adres als tekst in plaats van invoervelden. */
  alleenLezen?: boolean;
  uitgeschakeld?: boolean;
  className?: string;
}

/**
 * Samengestelde invoer voor een Nederlands adres in een vaste volgorde: postcode, huisnummer,
 * toevoeging, straat en plaats. De waarden zijn gecontroleerd: elk deel komt uit `waarde` en elke
 * wijziging gaat als één volledig `AdresWaarde`-object naar `onWijzig`.
 *
 * Het component doet **geen** postcodevalidatie en heeft geen buitenlandse adreslogica. Een
 * aanroeper die de notatie wil controleren levert zelf een fout in `fouten`; zo ontstaat er geen
 * verzonnen regel en blijft de echte controle bij de bron. Alle velden zijn het bestaande
 * `Invoerveld` met een aanraakmaat van minimaal 44 px; op 320 px staan ze onder elkaar.
 */
export function Adresveld({
  waarde,
  onWijzig,
  label,
  hulptekst,
  fout,
  fouten,
  alleenLezen = false,
  uitgeschakeld = false,
  className = "",
}: AdresveldProps) {
  const id = useId();
  const hulpId = hulptekst ? `${id}-hulp` : null;
  const foutId = fout ? `${id}-fout` : null;
  const groepBeschrijving = [hulpId, foutId].filter(Boolean).join(" ") || undefined;

  const wijzig = (deel: AdresveldDeel, tekst: string) => {
    onWijzig({ ...waarde, [deel]: tekst });
  };

  if (alleenLezen) {
    const straatRegel = [waarde.straat, waarde.huisnummer, waarde.toevoeging].filter((deel) => Boolean(deel?.trim())).join(" ");
    const plaatsRegel = [waarde.postcode, waarde.plaats].filter((deel) => Boolean(deel?.trim())).join(" ");
    return (
      <div className={className}>
        <p className="mb-1 text-title-md text-on-surface">{label}</p>
        {hulptekst ? (
          <p id={hulpId ?? undefined} className="mb-2 text-body-sm text-on-surface-variant">
            {hulptekst}
          </p>
        ) : null}
        <address className="not-italic text-body-md text-on-surface" data-adresveld="">
          {straatRegel ? <p>{straatRegel}</p> : null}
          {plaatsRegel ? <p>{plaatsRegel}</p> : null}
          {!straatRegel && !plaatsRegel ? <p className="text-on-surface-variant">Geen adres ingevuld.</p> : null}
        </address>
        {fout ? (
          <p id={foutId ?? undefined} role="alert" className="mt-2 text-body-sm text-status-kritiek-tekst">
            {fout}
          </p>
        ) : null}
      </div>
    );
  }

  return (
    <fieldset className={`min-w-0 border-0 p-0 ${className}`.trim()} disabled={uitgeschakeld}>
      <legend className="mb-1 text-title-md text-on-surface">{label}</legend>
      {hulptekst ? (
        <p id={hulpId ?? undefined} className="mb-3 text-body-sm text-on-surface-variant">
          {hulptekst}
        </p>
      ) : null}
      <div className="grid grid-cols-1 gap-4 min-[360px]:grid-cols-2">
        <Invoerveld
          label="Postcode"
          value={waarde.postcode}
          onChange={(e) => wijzig("postcode", e.target.value)}
          autoComplete="postal-code"
          maxLength={10}
          spellCheck={false}
          fout={fouten?.postcode}
          aria-describedby={groepBeschrijving}
          className="min-w-0"
        />
        <Invoerveld
          label="Huisnummer"
          value={waarde.huisnummer}
          onChange={(e) => wijzig("huisnummer", e.target.value)}
          autoComplete="address-line2"
          maxLength={6}
          spellCheck={false}
          fout={fouten?.huisnummer}
          aria-describedby={groepBeschrijving}
          className="min-w-0"
        />
        <Invoerveld
          label="Toevoeging"
          value={waarde.toevoeging ?? ""}
          onChange={(e) => wijzig("toevoeging", e.target.value)}
          maxLength={8}
          spellCheck={false}
          fout={fouten?.toevoeging}
          aria-describedby={groepBeschrijving}
          className="min-w-0"
        />
        <Invoerveld
          label="Straat"
          value={waarde.straat}
          onChange={(e) => wijzig("straat", e.target.value)}
          autoComplete="address-line1"
          maxLength={200}
          fout={fouten?.straat}
          aria-describedby={groepBeschrijving}
          className="min-w-0"
        />
        <Invoerveld
          label="Plaats"
          value={waarde.plaats}
          onChange={(e) => wijzig("plaats", e.target.value)}
          autoComplete="address-level2"
          maxLength={200}
          fout={fouten?.plaats}
          aria-describedby={groepBeschrijving}
          className="min-w-0"
        />
      </div>
      {fout ? (
        <p id={foutId ?? undefined} role="alert" className="mt-2 text-body-sm text-status-kritiek-tekst">
          {fout}
        </p>
      ) : null}
    </fieldset>
  );
}
