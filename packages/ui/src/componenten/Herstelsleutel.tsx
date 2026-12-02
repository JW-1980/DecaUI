/*
 * De herstelsleutel van een werkomgeving op het herstelblad (VINGERAFDRUK-1j; ontwerp `design/ontwerpen/vingerafdruk-vervolg/`):
 * negen groepen van vier tekens, drie per regel, elk met een nummer; de laatste groep is de controlegroep en is anders
 * gemarkeerd (gestippelde scheiding en gedempte kleur, plus het woord *controle*, zodat de betekenis niet alleen aan de
 * kleur hangt). Het component toont alleen; de waarde komt van de aanroeper (`schrijfHerstelsleutel` van de sleuteldrager).
 */

/** De groepen van vier tekens in hoofdletters; streepjes en spaties tellen niet mee. */
export function herstelsleutelGroepen(waarde: string): string[] {
  const tekens = waarde.replace(/[^0-9A-Za-z]/g, "").toUpperCase();
  return tekens.match(/.{1,4}/g) ?? [];
}

export type HerstelsleutelBlokProps = {
  /** De herstelsleutel, bijvoorbeeld `7K3M-Q9XT-…-4TQ9`; de laatste groep is de controlegroep. */
  waarde: string;
  /** Toegankelijke naam van het blok. */
  label: string;
  /** Het woord voor een genummerde groep; standaard *groep*. */
  groepWoord?: string;
  /** Het woord voor de laatste groep; standaard *controle*. */
  controleWoord?: string;
  className?: string;
};

export function HerstelsleutelBlok({ waarde, label, groepWoord = "groep", controleWoord = "controle", className = "" }: HerstelsleutelBlokProps) {
  const groepen = herstelsleutelGroepen(waarde);
  return (
    <div
      role="group"
      aria-label={label}
      className={`grid grid-cols-3 gap-x-2 gap-y-3 rounded border border-outline-variant bg-surface-container-lowest px-3 py-3.5 ${className}`}
    >
      {groepen.map((groep, i) => {
        const controle = i === groepen.length - 1 && groepen.length > 1;
        return (
          <p key={i} data-controle={controle ? "" : undefined} className={`m-0 text-center ${controle ? "border-l border-dashed border-outline" : ""}`}>
            <span className="block text-label-sm text-on-surface-variant">{controle ? controleWoord : `${groepWoord} ${i + 1}`}</span>
            <span className={`block select-all font-mono text-title-md font-semibold tracking-wider ${controle ? "text-on-surface-variant" : "text-on-surface"}`}>{groep}</span>
          </p>
        );
      })}
    </div>
  );
}
