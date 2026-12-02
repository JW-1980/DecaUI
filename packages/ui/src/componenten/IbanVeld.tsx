import { forwardRef, type HTMLAttributes } from "react";
import { controleerIban, formatIban, formatIbanWeergave, type IbanReden } from "../iban";
import { Invoerveld, type InvoerveldProps } from "./Invoer";

/** De Nederlandse foutmelding per reden van de voorcontrole (gelijk aan de teksten `iban.*` van de webclient). */
export const IBAN_FOUTTEKSTEN: Record<IbanReden, string> = {
  leeg: "Vul een IBAN in.",
  lengte: "Een IBAN heeft 5 tot en met 34 tekens. Controleer of u het hele nummer hebt ingevuld.",
  land: "De eerste twee tekens van een IBAN zijn de landcode, bijvoorbeeld NL.",
  controle: "Tekens 3 en 4 van een IBAN zijn cijfers (de controlecijfers).",
  tekens: "Een IBAN bevat alleen letters en cijfers.",
  landlengte:
    "Een IBAN uit dit land heeft een vaste lengte en dit nummer is te kort of te lang. Controleer of er een teken is weggevallen of bijgekomen.",
  controlecijfers: "De controlecijfers van dit IBAN kloppen niet. Controleer of u het nummer goed hebt overgenomen.",
};

/**
 * De foutmelding bij een IBAN, of `null` als de voorcontrole slaagt. Dit is alleen een voorcontrole; de kern
 * (`boekhoud-bank`) controleert opnieuw en blijft leidend. Een app met een eigen vertaallaag geeft `teksten` mee.
 */
export function ibanFout(invoer: string, teksten: Record<IbanReden, string> = IBAN_FOUTTEKSTEN): string | null {
  const uitkomst = controleerIban(invoer);
  return uitkomst.geldig ? null : teksten[uitkomst.reden];
}

export type IbanVeldProps = Omit<InvoerveldProps, "value" | "onChange" | "type"> & {
  waarde: string;
  onWaarde: (waarde: string) => void;
};

/**
 * Invoerveld voor een IBAN: spaties en kleine letters mogen, bij het verlaten van het veld wordt het nummer in groepen
 * van vier getoond. Het veld toont zelf geen fout; de aanroeper bepaalt wanneer (`ibanFout`) en geeft die als `fout`.
 */
export const IbanVeld = forwardRef<HTMLInputElement, IbanVeldProps>(function IbanVeld({ waarde, onWaarde, onBlur, className = "", ...rest }, ref) {
  return (
    <Invoerveld
      ref={ref}
      className={className}
      type="text"
      inputMode="text"
      autoComplete="off"
      autoCapitalize="characters"
      spellCheck={false}
      value={waarde}
      onChange={(e) => onWaarde(e.target.value)}
      onBlur={(e) => {
        if (waarde.trim() !== "") onWaarde(formatIban(waarde));
        onBlur?.(e);
      }}
      {...rest}
    />
  );
});

export interface IbanWeergaveProps extends Omit<HTMLAttributes<HTMLSpanElement>, "children"> {
  /** Het IBAN in elke notatie; het wordt getoond in groepen van vier die niet midden in een groep afbreken. */
  iban: string;
}

/** Een IBAN als tekst in groepen van vier, in vaste-breedteletter (`formatIbanWeergave`). Leeg geeft niets. */
export function IbanWeergave({ iban, className = "", ...rest }: IbanWeergaveProps) {
  if (iban.trim() === "") return null;
  return (
    <span {...rest} className={`font-mono ${className}`.trim()}>
      {formatIbanWeergave(iban)}
    </span>
  );
}
