import { Check, Copy, Eye, EyeOff, Wand2 } from "lucide-react";
import { forwardRef, useId, useMemo, useState, type InputHTMLAttributes } from "react";
import { maakWachtwoord, wachtwoordSterkte, type SterkteNiveau } from "../wachtwoord";
import { VeldFout, VeldFoutBadge } from "./VeldFout";
import { VeldUitlegKnop, type VeldUitlegInhoud } from "./VeldUitleg";

export type WachtwoordveldProps = Omit<InputHTMLAttributes<HTMLInputElement>, "id" | "type" | "value" | "onChange" | "autoComplete"> & {
  label: string;
  value: string;
  onWaarde: (waarde: string) => void;
  /**
   * Overschrijft de standaard `current-password`/`new-password`. Nodig voor een sleutelveld dat
   * geen accountwachtwoord is, zodat een wachtwoordbeheerder het niet vult.
   */
  autoComplete?: string;
  /**
   * `huidig`: inloggen met een bestaand wachtwoord (`autocomplete="current-password"`).
   * `nieuw`: een nieuw wachtwoord kiezen (`autocomplete="new-password"`), met sterktemeter en een knop
   * om een sterk wachtwoord te laten maken. Een wachtwoordbeheerder biedt dan aan het op te slaan.
   */
  soort: "huidig" | "nieuw";
  /** Woorden die niet in het wachtwoord horen (e-mailadres, naam); alleen voor de sterktemeter. */
  context?: readonly string[];
  hulptekst?: string;
  fout?: string | null;
  /** Wordt aangeroepen nadat de knop een wachtwoord heeft gemaakt (bijvoorbeeld om een herhaalveld te vullen). */
  onGemaakt?: (wachtwoord: string) => void;
  /** Een herhaalveld: `new-password`, maar zonder sterktemeter en zonder knop om een wachtwoord te maken. */
  herhaling?: boolean;
  /**
   * Uitleg bij dit veld (HULP-3), zoals bij de andere standaardvelden: een i-icoon naast het label met een korte
   * tekst en "Meer uitleg". Komt bovenop `hulptekst`, die onder het veld blijft staan.
   */
  uitleg?: VeldUitlegInhoud;
};

const meterKleur: Record<SterkteNiveau, string> = {
  0: "bg-status-kritiek-tekst",
  1: "bg-status-kritiek-tekst",
  2: "bg-status-aandacht-tekst",
  3: "bg-status-succes-tekst",
  4: "bg-status-succes-tekst",
};

/**
 * Wachtwoordveld met *Tonen/Verbergen* en, voor een nieuw wachtwoord, een sterktemeter en de knop
 * *Sterk wachtwoord maken*. Het veld heeft de juiste `autocomplete`-waarde en een `name`, zodat
 * wachtwoordbeheerders (in de browser, 1Password, Bitwarden en dergelijke) het herkennen.
 * Met `disabled` staan het veld, *Tonen/Verbergen* en *Sterk wachtwoord maken* uit, met dezelfde uitgeschakelde
 * stand als Invoerveld (PASSKEY-COMP-1, F24 punt 4).
 */
export const Wachtwoordveld = forwardRef<HTMLInputElement, WachtwoordveldProps>(function Wachtwoordveld(
  { label, value, onWaarde, soort, context = [], hulptekst, fout, onGemaakt, herhaling = false, uitleg, className = "", name, autoComplete, ...rest },
  ref,
) {
  const id = useId();
  const [toon, setToon] = useState(false);
  const [gekopieerd, setGekopieerd] = useState(false);
  const metMeter = soort === "nieuw" && !herhaling;
  const sterkte = useMemo(() => (metMeter ? wachtwoordSterkte(value, context) : null), [metMeter, value, context]);

  const beschrijvingen = [
    hulptekst ? `${id}-hulp` : null,
    metMeter && value ? `${id}-sterkte` : null,
    fout ? `${id}-fout` : null,
  ].filter(Boolean);

  function maak() {
    const nieuw = maakWachtwoord();
    onWaarde(nieuw);
    onGemaakt?.(nieuw);
    // Tonen, zodat de gebruiker ziet wat er is ingevuld; de wachtwoordbeheerder biedt bij het
    // versturen aan het op te slaan.
    setToon(true);
    setGekopieerd(false);
  }

  function kopieer() {
    void navigator.clipboard
      ?.writeText(value)
      .then(() => setGekopieerd(true))
      .catch(() => setGekopieerd(false));
  }

  return (
    <div className={className}>
      <div className="mb-1 flex items-baseline justify-between gap-2">
        {uitleg ? (
          <span className="inline-flex items-center gap-1">
            <label htmlFor={id} className="block text-label-md font-semibold text-on-surface">
              {label}
            </label>
            <VeldUitlegKnop label={label} uitleg={uitleg} />
          </span>
        ) : (
          <label htmlFor={id} className="block text-label-md font-semibold text-on-surface">
            {label}
          </label>
        )}
        <VeldFoutBadge fout={fout} />
      </div>
      <div className="relative">
        <input
          ref={ref}
          id={id}
          name={name ?? (soort === "nieuw" ? "nieuw-wachtwoord" : "wachtwoord")}
          type={toon ? "text" : "password"}
          autoComplete={autoComplete ?? (soort === "nieuw" ? "new-password" : "current-password")}
          autoCapitalize="off"
          autoCorrect="off"
          spellCheck={false}
          className="w-full min-h-11 rounded-md border border-outline bg-surface-container-lowest py-0 pr-28 pl-3 text-body-lg text-on-surface placeholder:text-placeholder focus-visible:outline-2 focus-visible:outline-secondary aria-invalid:border-2 aria-invalid:border-error aria-invalid:bg-status-kritiek-vlak disabled:cursor-not-allowed disabled:border-dashed disabled:bg-disabled-vlak disabled:text-on-disabled"
          aria-invalid={fout ? true : undefined}
          aria-describedby={beschrijvingen.length ? beschrijvingen.join(" ") : undefined}
          value={value}
          onChange={(gebeurtenis) => {
            onWaarde(gebeurtenis.target.value);
            setGekopieerd(false);
          }}
          {...rest}
        />
        <button
          type="button"
          onClick={() => setToon((huidig) => !huidig)}
          disabled={rest.disabled}
          className="absolute top-0 right-0 inline-flex min-h-11 min-w-11 items-center gap-1 rounded-md px-3 text-label-md text-primary enabled:hover:bg-surface-container focus-visible:outline-2 focus-visible:outline-secondary disabled:cursor-not-allowed disabled:text-on-disabled"
          aria-pressed={toon}
          aria-controls={id}
        >
          <span aria-hidden="true">{toon ? <EyeOff size={16} /> : <Eye size={16} />}</span>
          {toon ? "Verbergen" : "Tonen"}
        </button>
      </div>
      {metMeter ? (
        <div className="mt-2 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={maak}
            disabled={rest.disabled}
            className="inline-flex min-h-11 items-center gap-1 rounded-md px-2 text-label-md text-primary enabled:hover:bg-surface-container-low focus-visible:outline-2 focus-visible:outline-secondary disabled:cursor-not-allowed disabled:text-on-disabled"
          >
            <Wand2 size={16} aria-hidden="true" />
            Sterk wachtwoord maken
          </button>
          {value && toon ? (
            <button
              type="button"
              onClick={kopieer}
              className="inline-flex min-h-11 items-center gap-1 rounded-md px-2 text-label-md text-primary hover:bg-surface-container-low focus-visible:outline-2 focus-visible:outline-secondary"
            >
              {gekopieerd ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
              {gekopieerd ? "Gekopieerd" : "Kopiëren"}
            </button>
          ) : null}
        </div>
      ) : null}
      {sterkte && value ? (
        <div id={`${id}-sterkte`} className="mt-2" aria-live="polite">
          <div className="flex gap-1" aria-hidden="true">
            {[0, 1, 2, 3].map((streep) => (
              <span
                key={streep}
                className={`h-1.5 flex-1 rounded-full ${streep < Math.max(1, sterkte.niveau) ? meterKleur[sterkte.niveau] : "bg-outline-variant"}`}
              />
            ))}
          </div>
          <p className="mt-1 text-body-sm text-on-surface-variant">
            Sterkte: <span className="text-on-surface">{sterkte.label}</span>
            {sterkte.tips.length ? ` — ${sterkte.tips[0]}` : null}
          </p>
        </div>
      ) : null}
      {hulptekst ? (
        <p id={`${id}-hulp`} className="mt-1 text-body-sm text-on-surface-variant">
          {hulptekst}
        </p>
      ) : null}
      {fout ? <VeldFout id={id} fout={fout} /> : null}
    </div>
  );
});
