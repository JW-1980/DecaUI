/*
 * Scheidingslijn (PASSKEY-COMP-1, F24 punt 1; ontwerpreview G14): een horizontale lijn tussen twee delen van een
 * formulier of kaart, optioneel met een korte tekst in het midden, zoals "of" tussen *Inloggen met passkey* en het
 * wachtwoordformulier. De lijn is `outline-variant` (decoratief, geen contrasteis); de tekst `on-surface-variant`. Volgt het catalogusontwerp `nw-scheidingslijn-hr` en `nw-scheidingslijn-l`
 * (`tools/componenten/immersief/nieuw/scheidingslijn.mjs`): marge 12 px, tussenruimte 12 px, lijnen minstens 16 px.
 */

export type ScheidingslijnProps = {
  /** Korte tekst in het midden, bijvoorbeeld "of". Zonder tekst is het een doorlopende lijn. */
  tekst?: string;
  /**
   * `true`: alleen beeld (`role="presentation"`, `aria-hidden`), voor een lijn die niets scheidt wat een schermlezer
   * moet weten. Standaard `false`: `role="separator"` met `aria-orientation="horizontal"`; met tekst ook als naam.
   * Keuze: gebruik de standaard (groepering) bij een scheiding tussen twee delen die een schermlezer apart moet
   * kunnen herkennen, zoals "of" tussen twee manieren van aanmelden; gebruik `decoratief` alleen als de lijn puur
   * visueel is (de koppen of groepen eromheen geven de scheiding al aan). Met tekst is `decoratief` zelden juist,
   * omdat het woord dan voor een schermlezer verdwijnt.
   */
  decoratief?: boolean;
  className?: string;
};

export function Scheidingslijn({ tekst, decoratief = false, className = "" }: ScheidingslijnProps) {
  const label = tekst?.trim() || undefined;
  const rol = decoratief
    ? ({ role: "presentation", "aria-hidden": true } as const)
    : ({ role: "separator", "aria-orientation": "horizontal", "aria-label": label } as const);
  if (!label) {
    return <div {...rol} data-scheidingslijn="" className={`my-3 h-px w-full bg-outline-variant ${className}`} />;
  }
  return (
    <div {...rol} data-scheidingslijn="" className={`my-3 flex min-w-0 w-full items-center gap-3 ${className}`}>
      <span aria-hidden="true" className="h-px min-w-4 flex-1 bg-outline-variant" />
      <span aria-hidden="true" className="min-w-0 text-body-md [overflow-wrap:anywhere] text-on-surface-variant">
        {label}
      </span>
      <span aria-hidden="true" className="h-px min-w-4 flex-1 bg-outline-variant" />
    </div>
  );
}
