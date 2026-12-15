import { useId } from "react";

export interface ValidatiePunt {
  /** Identificatie van de tab of stap waar de fout zich bevindt. */
  doelId: string;
  /** Zichtbare naam van de tab of stap (bijv. "Factuur" of "Stap 2 · Persoon"). */
  doelLabel: string;
  /** Korte beschrijving van het controlepunt of de validatiefout. */
  bericht: string;
}

export interface ValidatieOverzichtProps {
  /** Kop boven het overzicht (bijv. "2 controlepunten blokkeren opslaan"). */
  titel: string;
  /** Alle blokkerende validatiepunten, eventueel verspreid over meerdere tabs of stappen. */
  punten: readonly ValidatiePunt[];
  /** Schakelt naar de gekozen tab of stap en verplaatst de focus naar het bijbehorende paneel. */
  onGaNaar: (doelId: string) => void;
  /** Tekst van de springknop (bijv. "Ga naar tab" of "Ga naar stap"). */
  gaNaarLabel: string | ((doelLabel: string) => string);
  className?: string;
}

interface GegroepeerdPunt {
  doelId: string;
  doelLabel: string;
  berichten: string[];
}

function groepeerPunten(punten: readonly ValidatiePunt[]): GegroepeerdPunt[] {
  const groepen = new Map<string, GegroepeerdPunt>();
  for (const punt of punten) {
    const bestaand = groepen.get(punt.doelId);
    if (bestaand) {
      bestaand.berichten.push(punt.bericht);
    } else {
      groepen.set(punt.doelId, {
        doelId: punt.doelId,
        doelLabel: punt.doelLabel,
        berichten: [punt.bericht],
      });
    }
  }
  return Array.from(groepen.values());
}

/**
 * Niet-blokkerend validatieoverzicht dat foutmeldingen per tab of stap groepeert met een directe
 * springknop (`onGaNaar`). Rendert niets wanneer er geen fouten zijn.
 */
export function ValidatieOverzicht({
  titel,
  punten,
  onGaNaar,
  gaNaarLabel,
  className = "",
}: ValidatieOverzichtProps) {
  const titelId = useId();
  if (punten.length === 0) return null;

  const groepen = groepeerPunten(punten);

  return (
    <section
      role="region"
      aria-labelledby={titelId}
      data-validatie-overzicht=""
      className={`rounded-lg border border-outline-variant border-l-4 border-l-error bg-surface-container-lowest px-4 py-3 shadow-sm ${className}`.trim()}
    >
      <h2 id={titelId} className="text-title-sm font-semibold text-on-surface">
        {titel}
      </h2>
      <ul className="mt-2 space-y-1.5 text-body-sm">
        {groepen.map((groep) => {
          const knopTekst = typeof gaNaarLabel === "function" ? gaNaarLabel(groep.doelLabel) : gaNaarLabel;
          return (
            <li
              key={groep.doelId}
              className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1"
            >
              <div className="min-w-0 flex-1 text-on-surface-variant">
                <span className="font-medium text-on-surface">{groep.doelLabel}:</span>{" "}
                {groep.berichten.length === 1 ? (
                  <span>{groep.berichten[0]}</span>
                ) : (
                  <ul className="mt-0.5 list-disc space-y-0.5 pl-5">
                    {groep.berichten.map((bericht, idx) => (
                      <li key={`${groep.doelId}-${idx}`}>{bericht}</li>
                    ))}
                  </ul>
                )}
              </div>
              <button
                type="button"
                onClick={() => onGaNaar(groep.doelId)}
                aria-label={`${knopTekst}: ${groep.doelLabel}`}
                className="shrink-0 rounded-sm text-label-md font-medium text-primary underline-offset-2 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
              >
                {knopTekst}
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
