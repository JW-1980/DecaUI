import { forwardRef, useState, type ReactNode } from "react";
import { controleerNummer, nummerFout, schoonNummer, type NummerSoort } from "../nummer-notatie";
import { Invoerveld, type InvoerveldProps } from "./Invoer";
import { Knop } from "./Knop";
import { Laadindicator } from "./Laadindicator";
import { Statuslabel } from "./Status";

export type ViesUitkomst = "geldig" | "ongeldig" | "onbereikbaar" | "bezig";

export interface MaskerveldProps
  extends Omit<InvoerveldProps, "type" | "inputMode" | "value" | "onChange" | "label" | "voorvoegsel" | "nasuffix" | "zoek" | "onWissen"> {
  /** De voorinstelling: notatie, toegestane tekens en melding. */
  soort: NummerSoort;
  /** Het schone nummer (zonder spaties of punten; btw-id in hoofdletters). */
  waarde: string;
  /** Krijgt na elke wijziging het schone nummer; na verlaten de genormaliseerde vorm (BSN met voorloopnul). */
  onWaarde: (waarde: string) => void;
  /** Standaard de naam van de soort. */
  label?: string;
  /** Alleen bij `btw-id`: de uitkomst van een VIES-controle die de aanroeper deed. Vervalt bij een wijziging. */
  vies?: ViesUitkomst | null;
  /** Alleen bij `btw-id`: de aanroeper doet de VIES-aanroep; de knop staat aan zodra de notatie klopt. */
  onControleerVies?: () => void;
}

const standaardLabel: Record<NummerSoort, string> = { "btw-id": "Btw-identificatienummer", kvk: "KvK-nummer", bsn: "Burgerservicenummer (BSN)" };
const standaardHulp: Record<NummerSoort, string> = {
  "btw-id": "NL, 9 cijfers, B en 2 cijfers. Het veld controleert alleen de notatie; VIES controleert of het nummer bestaat.",
  kvk: "8 cijfers. Het veld controleert alleen de notatie.",
  bsn: "9 cijfers. Het veld controleert de notatie en de elfproef.",
};
const maxTekens: Record<NummerSoort, number> = { "btw-id": 20, kvk: 10, bsn: 11 };

function weergaveVan(soort: NummerSoort, tekst: string) {
  const u = controleerNummer(soort, tekst);
  return u.ok ? u.weergave : tekst;
}

const viesTekst: Record<Exclude<ViesUitkomst, "bezig">, { toon: "succes" | "kritiek" | "aandacht"; tekst: string }> = {
  geldig: { toon: "succes", tekst: "Geldig volgens VIES" },
  ongeldig: { toon: "kritiek", tekst: "Niet geldig volgens VIES" },
  onbereikbaar: { toon: "aandacht", tekst: "VIES is nu niet bereikbaar; probeer het later opnieuw." },
};

/**
 * Maskerveld (catalogus `maskerveld`): een nummerveld met vaste notatie en voorinstellingen voor
 * btw-id (NL), KvK-nummer en BSN. Het veld ruimt de invoer op, groepeert het nummer bij verlaten en
 * meldt een afwijkende notatie in het Nederlands. Regels en bronnen: `nummer-notatie.ts`
 * (`docs/BESLUITEN-FISCAAL.md`, KEUZE-1-C6). De echte controle blijft bij de kern en VIES.
 */
export const Maskerveld = forwardRef<HTMLInputElement, MaskerveldProps>(function Maskerveld(
  { soort, waarde, onWaarde, label, hulptekst, fout, vies, onControleerVies, onBlur, ...rest },
  ref,
) {
  const [tekst, setTekst] = useState(() => weergaveVan(soort, waarde));
  const [vorige, setVorige] = useState(waarde);
  const [aangeraakt, setAangeraakt] = useState(false);
  // De ouder kan de waarde vervangen (laden, wissen): dan volgt de tekst, tenzij hij al hetzelfde nummer toont.
  if (waarde !== vorige) {
    setVorige(waarde);
    if (waarde !== schoonNummer(soort, tekst)) setTekst(weergaveVan(soort, waarde));
  }
  const uitkomst = controleerNummer(soort, tekst);
  const eigenFout =
    aangeraakt && !uitkomst.ok ? (uitkomst.reden === "leeg" ? (rest.required ? nummerFout(soort, "leeg") : null) : nummerFout(soort, uitkomst.reden)) : null;
  const melding = fout ?? eigenFout;
  const algemeen = uitkomst.ok && uitkomst.algemeen;
  const hulp: ReactNode =
    hulptekst ?? (algemeen ? "Btw-id uit een ander land: alleen de landcode en de algemene vorm zijn gecontroleerd." : standaardHulp[soort]);

  const viesRegel =
    soort === "btw-id" && (onControleerVies || vies) ? (
      <div className="mt-2 flex flex-wrap items-center gap-3" data-vies="">
        {onControleerVies ? (
          <Knop variant="secundair" onClick={onControleerVies} disabled={!uitkomst.ok || rest.disabled || vies === "bezig"}>
            Controleren bij VIES
          </Knop>
        ) : null}
        {vies === "bezig" ? (
          <Laadindicator inline zichtbaarLabel vertraging={0} grootte="klein" label="VIES wordt geraadpleegd" />
        ) : vies ? (
          <Statuslabel toon={viesTekst[vies].toon} afbreken live>
            {viesTekst[vies].tekst}
          </Statuslabel>
        ) : null}
      </div>
    ) : null;

  return (
    <div className={rest.className}>
      <Invoerveld
        ref={ref}
        {...rest}
        className=""
        label={label ?? standaardLabel[soort]}
        type="text"
        inputMode={soort === "btw-id" ? "text" : "numeric"}
        autoComplete="off"
        autoCapitalize={soort === "btw-id" ? "characters" : "off"}
        spellCheck={false}
        maxLength={maxTekens[soort]}
        mono
        value={tekst}
        hulptekst={hulp}
        fout={melding}
        onChange={(e) => {
          const nieuw = soort === "btw-id" ? e.target.value.toUpperCase() : e.target.value;
          setTekst(nieuw);
          const schoon = schoonNummer(soort, nieuw);
          setVorige(schoon);
          onWaarde(schoon);
        }}
        onBlur={(e) => {
          setAangeraakt(true);
          const u = controleerNummer(soort, e.target.value);
          if (u.ok) {
            setTekst(u.weergave);
            if (u.schoon !== waarde) {
              setVorige(u.schoon);
              onWaarde(u.schoon);
            }
          }
          onBlur?.(e);
        }}
      />
      {viesRegel}
    </div>
  );
});
