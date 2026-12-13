import { forwardRef, useId, type InputHTMLAttributes, type ReactNode, type Ref } from "react";
import { immersieRolVoor, useImmersieVariant, type ImmersiefOptie } from "../animaties/immersie";
import { VeldFout } from "./VeldFout";
import { VeldUitlegKnop, type VeldUitlegInhoud } from "./VeldUitleg";

interface KeuzeBasis {
  label: ReactNode;
  /** Verberg de labeltekst visueel (bijv. in een tabelcel met kolomkop); blijft voor schermlezers bestaan. */
  labelZichtbaar?: boolean;
  /** Optionele eigen opmaak van de labelrij (bijv. een sterknop of kaartoptie). */
  labelClassName?: string;
  /** Optioneel decoratief pictogram of inhoud naast/in plaats van de zichtbare tekst. */
  kinderen?: ReactNode;
  /** Verberg het standaard radiovakje visueel (`sr-only`), bijv. als `kinderen` de keuzestand toont. */
  verbergRondje?: boolean;
  /** `kaart`: de hele kaart (inclusief `kinderen`, label en `hulptekst`) is één aanklikbaar `<label>` zonder afbreking midden in woorden. */
  variant?: "standaard" | "kaart";
  hulptekst?: ReactNode;
  /** Nederlandse foutmelding, gekoppeld via `aria-describedby` (UI-spec §8). */
  fout?: string | null;
  /** Een eigen id; standaard een gegenereerd id. */
  id?: string;
  /**
   * Immersieve variant (keuze.json): standaard `keuzerondjes·8` *Tegels met vinkpunt*, gelijkgetrokken naar een gewone
   * lijst: een eigen cirkel waarin het punt licht inspringt. Alleen bij `variant="standaard"` met een zichtbaar
   * rondje; `false` houdt het rondje van de browser.
   */
  immersief?: ImmersiefOptie;
}

// Het hele label is het aanraakdoel (minimaal 44 px hoog, `docs/TOEGANKELIJKHEID.md` §2.2).
const rij = "flex min-h-11 cursor-pointer items-start gap-3 py-2.5 has-[:disabled]:cursor-not-allowed has-[:disabled]:text-on-disabled";
const vakje = "mt-0.5 size-5 shrink-0 accent-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary disabled:cursor-not-allowed";

function beschrijving(id: string, hulptekst?: ReactNode, fout?: string | null, extra?: string) {
  return [hulptekst ? `${id}-hulp` : null, fout ? `${id}-fout` : null, extra ?? null].filter(Boolean).join(" ") || undefined;
}

function Toelichting({ id, hulptekst, fout }: { id: string; hulptekst?: ReactNode; fout?: string | null }) {
  return (
    <>
      {hulptekst ? (
        <p id={`${id}-hulp`} className="ml-8 text-body-sm text-on-surface-variant">
          {hulptekst}
        </p>
      ) : null}
      {fout ? (
        <div className="ml-8">
          <VeldFout id={id} fout={fout} />
        </div>
      ) : null}
    </>
  );
}

type KeuzeInvoer = KeuzeBasis & Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "id" | "role">;

function KeuzeVeld({ props, invoerRef }: { props: KeuzeInvoer; invoerRef: Ref<HTMLInputElement> }) {
  const { label, labelZichtbaar = true, labelClassName, kinderen, verbergRondje = false, variant = "standaard", hulptekst, fout, id: eigenId, className = "", immersief, ...rest } = props;
  const gegenereerd = useId();
  const id = eigenId ?? gegenereerd;
  const immersieVariant = useImmersieVariant("keuzerondjes", immersief);
  // `keuzerondjes·8` (tools/componenten/immersief/nieuw/keuzerondjes.mjs r.24–41 en r.119; keuze.json: "In een gewone
  // lijst zonder tegelvorm; alleen het punt groeit"). Het native rondje blijft de bediening (toetsenbord, focus, naam)
  // en ligt onzichtbaar over de cirkel; de cirkel en het punt tekent animaties.css.
  const punt = variant === "standaard" && !verbergRondje && immersieVariant === "keuzerondjes·8";
  if (variant === "kaart") {
    const kaartKlassen =
      labelClassName ??
      "flex min-h-11 cursor-pointer flex-col items-center justify-center gap-1.5 rounded-md border border-outline bg-surface-container-lowest p-3 text-center transition-colors hover:bg-surface-container-low has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-secondary has-[:disabled]:cursor-not-allowed has-[:disabled]:text-on-disabled";
    return (
      // Uitgeschakeld ook de exacte klasse `text-on-disabled` (naast de `has-[:disabled]`-variant), zodat de kaart in hoog
      // contrast het `disabled-vlak` krijgt, net als de lijstrij en de kaarten van Keuzerondjegroep (ronde 3, D1).
      <label htmlFor={id} className={`${kaartKlassen}${rest.disabled ? " text-on-disabled" : ""} ${className}`.trim()}>
        {kinderen}
        <span className="flex items-center justify-center gap-2">
          <input
            ref={invoerRef}
            id={id}
            type="radio"
            {...rest}
            aria-labelledby={labelZichtbaar ? `${id}-titel` : undefined}
            aria-invalid={fout ? true : rest["aria-invalid"]}
            aria-describedby={beschrijving(id, hulptekst, fout, rest["aria-describedby"])}
            className={verbergRondje ? "sr-only" : "anim-radio size-5 shrink-0 accent-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary disabled:cursor-not-allowed"}
          />
          {labelZichtbaar ? (
            // Uitgeschakeld erft de titel de kleur van de kaart (`text-on-disabled`); met een eigen `text-on-surface` stond
            // hij in hoog contrast wit op het witte `disabled-vlak` (ronde 3, D1).
            <span id={`${id}-titel`} className={`whitespace-nowrap text-body-md ${rest.disabled ? "" : "text-on-surface"}`}>
              {label}
            </span>
          ) : (
            <span className="sr-only">{label}</span>
          )}
        </span>
        {hulptekst ? (
          <span id={`${id}-hulp`} className="text-body-sm text-on-surface-variant">
            {hulptekst}
          </span>
        ) : null}
        {fout ? <VeldFout id={id} fout={fout} /> : null}
      </label>
    );
  }
  // Uitgeschakeld: de hele rij `on-disabled` (nieuw/keuzerondjes.mjs r.36), net als Selectievakje; in hoog contrast
  // krijgt zo de rij het `disabled-vlak` en niet alleen de tekst (ontwerpreview ronde 2, C1).
  const rijKlassen =
    labelClassName ??
    `${labelZichtbaar
      ? rij
      : "inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center has-[:disabled]:cursor-not-allowed has-[:disabled]:text-on-disabled"}${rest.disabled ? " text-on-disabled" : ""}`;
  return (
    <div className={className || undefined}>
      <label htmlFor={id} className={rijKlassen}>
        {punt ? (
          <span data-immersief={immersieVariant} data-im-rol={immersieRolVoor(immersieVariant)} data-keuzerondje="">
            <input
              ref={invoerRef}
              id={id}
              type="radio"
              {...rest}
              aria-invalid={fout ? true : rest["aria-invalid"]}
              aria-describedby={beschrijving(id, hulptekst, fout, rest["aria-describedby"])}
            />
            <span aria-hidden="true" data-keuzerondje-cirkel="">
              <span data-keuzerondje-punt="" />
            </span>
          </span>
        ) : (
          <input
            ref={invoerRef}
            id={id}
            type="radio"
            {...rest}
            aria-invalid={fout ? true : rest["aria-invalid"]}
            aria-describedby={beschrijving(id, hulptekst, fout, rest["aria-describedby"])}
            className={verbergRondje ? "sr-only" : `anim-radio ${vakje}`}
          />
        )}
        {kinderen}
        {labelZichtbaar ? (
          // Uitgeschakeld erft het label de kleur van de rij (`text-on-disabled` op het label hierboven).
          <span className={`min-w-0 text-body-md [overflow-wrap:anywhere] ${rest.disabled ? "" : "text-on-surface"}`}>{label}</span>
        ) : (
          <span className="sr-only">{label}</span>
        )}
      </label>
      <Toelichting id={id} hulptekst={hulptekst} fout={fout} />
    </div>
  );
}

// Selectievakje en Schakelaar staan in hun eigen bestand (Selectievakje.tsx, Schakelaar.tsx; STITCH-CATALOGUS-2).

export type KeuzerondjeProps = KeuzeInvoer;

/** Eén keuzerondje; meestal binnen een `Keuzerondjegroep`. */
export const Keuzerondje = forwardRef<HTMLInputElement, KeuzerondjeProps>(function Keuzerondje(props, ref) {
  return <KeuzeVeld props={props} invoerRef={ref} />;
});

export interface KeuzerondjeOptie {
  waarde: string;
  label: ReactNode;
  hulptekst?: ReactNode;
  uitgeschakeld?: boolean;
  /** Alleen bij `variant="kaarten"`: pictogram links in de kaart; decoratief. */
  icoon?: ReactNode;
  /** Alleen bij `variant="kaarten"`: een klein voorbeeld onder de uitleg (bijv. een stukje opmaak); decoratief. */
  voorbeeld?: ReactNode;
}

export interface KeuzerondjegroepProps {
  /** De groepsnaam (legend). */
  label: ReactNode;
  /** Formuliernaam van de rondjes; standaard een gegenereerde naam. */
  name?: string;
  opties: KeuzerondjeOptie[];
  waarde: string | null;
  onWijzig: (waarde: string) => void;
  hulptekst?: ReactNode;
  fout?: string | null;
  disabled?: boolean;
  required?: boolean;
  /** Verberg de legend visueel; hij blijft voor schermlezers bestaan. */
  labelZichtbaar?: boolean;
  className?: string;
  /** Uitleg bij de groep (HULP-3): i-icoon naast de legend. Is het label geen tekst, geef dan `uitleg.titel`. */
  uitleg?: VeldUitlegInhoud;
  /** `verticaal` (standaard) of `horizontaal`: de rondjes naast elkaar, op een smal scherm doorlopend. */
  richting?: "verticaal" | "horizontaal";
  /**
   * Compact voor in een tabelrij: horizontaal, de groepsnaam alleen voor schermlezers (`label` blijft de
   * toegankelijke naam) en zonder zichtbare hulptekst of uitlegknop; het aanraakdoel blijft 44 px.
   */
  compact?: boolean;
  /** Extra beschrijving die elders op de pagina staat (id's), naast hulptekst en fout. */
  "aria-describedby"?: string;
  /**
   * `kaarten`: elke keuze is een kaart met rand en vlak, titel (`label`) en uitleg (`hulptekst`), optioneel een
   * pictogram en een voorbeeld. De toegankelijke naam van een rondje is alleen de titel; de uitleg is de
   * beschrijving (`aria-describedby`). Niet samen met `compact`.
   */
  variant?: "lijst" | "kaarten";
  /** Bij `variant="kaarten"`: aantal kolommen vanaf `sm` (standaard 1). */
  kolommen?: 1 | 2 | 3;
  /** Immersieve variant van de rondjes in een lijst (zie `Keuzerondje`); de kaarten houden het rondje van de browser. */
  immersief?: ImmersiefOptie;
}

/**
 * Groep keuzerondjes in een `fieldset` met `legend`; pijltjestoetsen werken native. De `ref` wijst naar het
 * rondje dat de tabstop is: het gekozen rondje, of anders het eerste bruikbare. Zo kan een scherm de focus op de
 * groep zetten (bijv. na een fout) met `ref.current?.focus()`.
 */
export const Keuzerondjegroep = forwardRef<HTMLInputElement, KeuzerondjegroepProps>(function Keuzerondjegroep({
  label,
  name,
  opties,
  waarde,
  onWijzig,
  hulptekst,
  fout,
  disabled = false,
  required,
  labelZichtbaar = true,
  className = "",
  uitleg,
  richting = "verticaal",
  compact = false,
  "aria-describedby": extraBeschrijving,
  variant = "lijst",
  kolommen = 1,
  immersief,
}: KeuzerondjegroepProps, ref) {
  const id = useId();
  const kaarten = variant === "kaarten" && !compact;
  const gekozenBruikbaar = opties.some((o) => o.waarde === waarde && !o.uitgeschakeld && !disabled);
  const focusWaarde = gekozenBruikbaar ? waarde : disabled ? null : (opties.find((o) => !o.uitgeschakeld)?.waarde ?? null);
  const naam = name ?? id;
  const horizontaal = compact || richting === "horizontaal";
  const toonHulp = hulptekst && !compact ? hulptekst : undefined;
  return (
    // Geen `disabled` op de fieldset: dat zou ook de uitlegknop uitzetten, terwijl de uitleg bij een vastliggende
    // keuze bruikbaar blijft (ontwerp ZES-B9). Elk rondje krijgt de uitschakeling zelf.
    <fieldset
      className={`${compact ? "m-0 min-w-0 border-0 p-0" : ""} ${className}`.trim() || undefined}
      aria-describedby={beschrijving(id, toonHulp, fout, extraBeschrijving)}
      aria-disabled={disabled || undefined}
      data-richting={horizontaal ? "horizontaal" : undefined}
    >
      {/* Het i-icoon staat buiten de legend: anders wordt "Uitleg over …" deel van de groepsnaam. Met
          uitleg is de legend alleen voor hulpmiddelen; de zichtbare kop staat ernaast met het icoon. */}
      <legend className={labelZichtbaar && !uitleg && !compact ? "mb-1 text-label-md font-semibold text-on-surface" : "sr-only"}>{label}</legend>
      {uitleg && !compact ? (
        <div className="mb-1 flex items-center gap-1">
          {labelZichtbaar ? (
            <span aria-hidden="true" className="text-label-md font-semibold text-on-surface">
              {label}
            </span>
          ) : null}
          <VeldUitlegKnop label={uitleg.titel ?? (typeof label === "string" ? label : "deze keuze")} uitleg={uitleg} />
        </div>
      ) : null}
      {toonHulp ? (
        <p id={`${id}-hulp`} className="text-body-sm text-on-surface-variant">
          {toonHulp}
        </p>
      ) : null}
      {kaarten ? (
        <div className={`mt-1 grid gap-3 ${kolommen === 3 ? "sm:grid-cols-2 lg:grid-cols-3" : kolommen === 2 ? "sm:grid-cols-2" : ""}`} data-variant="kaarten">
          {opties.map((o) => {
            const optieId = `${id}-${o.waarde}`;
            const gekozen = waarde === o.waarde;
            const uit = disabled || o.uitgeschakeld;
            return (
              <label
                key={o.waarde}
                htmlFor={optieId}
                data-gekozen={gekozen ? "" : undefined}
                className={`flex min-h-11 gap-3 rounded-lg border-2 p-3 transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-secondary ${
                  gekozen ? "border-primary bg-surface-container-low" : "border-outline-variant bg-surface-container-lowest hover:border-outline"
                } ${uit ? "cursor-not-allowed text-on-disabled" : "cursor-pointer"}`}
              >
                <input
                  ref={o.waarde === focusWaarde ? ref : undefined}
                  id={optieId}
                  type="radio"
                  name={naam}
                  value={o.waarde}
                  checked={gekozen}
                  disabled={uit}
                  required={required}
                  aria-invalid={fout ? true : undefined}
                  aria-labelledby={`${optieId}-titel`}
                  aria-describedby={o.hulptekst ? `${optieId}-uitleg` : undefined}
                  onChange={() => onWijzig(o.waarde)}
                  className={`anim-radio ${vakje}`}
                />
                {o.icoon ? (
                  <span aria-hidden="true" className="mt-0.5 inline-flex shrink-0 text-primary">
                    {o.icoon}
                  </span>
                ) : null}
                <span className="grid min-w-0 flex-1 gap-1">
                  {/* Uitgeschakeld erven titel en uitleg de kleur van de kaart (`text-on-disabled`); met een eigen kleur stonden
                      ze in hoog contrast wit op het witte `disabled-vlak` (ronde 3, D1). */}
                  <span id={`${optieId}-titel`} className={`text-title-sm [overflow-wrap:anywhere] ${uit ? "" : "text-on-surface"}`}>
                    {o.label}
                  </span>
                  {o.hulptekst ? (
                    <span id={`${optieId}-uitleg`} className={`text-body-sm ${uit ? "" : "text-on-surface-variant"}`}>
                      {o.hulptekst}
                    </span>
                  ) : null}
                  {o.voorbeeld ? (
                    <span aria-hidden="true" data-voorbeeld="" className="mt-1 block">
                      {o.voorbeeld}
                    </span>
                  ) : null}
                </span>
              </label>
            );
          })}
        </div>
      ) : (
      <div className={horizontaal ? `flex flex-wrap ${compact ? "gap-x-4" : "gap-x-6"}` : undefined}>
      {opties.map((o) => (
        <Keuzerondje
          ref={o.waarde === focusWaarde ? ref : undefined}
          key={o.waarde}
          name={naam}
          value={o.waarde}
          label={o.label}
          hulptekst={o.hulptekst}
          checked={waarde === o.waarde}
          immersief={immersief}
          disabled={disabled || o.uitgeschakeld}
          required={required}
          aria-invalid={fout ? true : undefined}
          onChange={() => onWijzig(o.waarde)}
        />
      ))}
      </div>
      )}
      {fout ? <VeldFout id={id} fout={fout} /> : null}
    </fieldset>
  );
});
