import { forwardRef, useEffect, useId, useImperativeHandle, useRef, useState, type ClipboardEvent, type InputHTMLAttributes, type KeyboardEvent } from "react";
import { VeldFout, VeldFoutBadge } from "./VeldFout";

/** Welke tekens een code mag bevatten. */
export type CodeTekenset = "cijfers" | "crockford" | "koppelcode" | "hex";

/**
 * Een code in groepen: `aantal` groepen van `grootte` tekens, met eventueel een controlegroep van `controle` tekens
 * erachter. Het totaal is `aantal * grootte + (controle ?? 0)` tekens.
 */
export interface CodeGroepen {
  aantal: number;
  grootte: number;
  controle?: number;
}

export type CodeveldProps = Omit<InputHTMLAttributes<HTMLInputElement>, "id" | "type" | "value" | "onChange" | "inputMode" | "maxLength"> & {
  label: string;
  /** Korte meta rechts naast het label, bijvoorbeeld "Verplicht" (zoals bij `Invoerveld`). */
  labelMeta?: string;
  value: string;
  onWaarde: (waarde: string) => void;
  /** Het aantal tekens (standaard 6, zoals een TOTP-code). Met `groepen` volgt het aantal uit de groepen. */
  lengte?: number;
  /**
   * De tekenset: `cijfers` (standaard) of `crockford`, de Crockford-base32 zonder I, L, O en U (cijfers en de letters
   * A–H, J, K, M, N, P–T en V–Z). Crockford is hoofdletterongevoelig: kleine letters worden hoofdletters. Andere tekens,
   * ook spaties en streepjes, worden genegeerd. `koppelcode` is het alfabet van de uitnodigingscode (A–Z zonder I en O,
   * cijfers 2–9; `ALFABET` in `crates/boekhoud-sync/src/samenwerking.rs`), ook hoofdletterongevoelig (ONTWERP-CIJFERVELD-B).
   * `hex`: cijfers en de letters A–F (hoofdletterongevoelig, kleine letters worden hoofdletters), bijvoorbeeld de
   * werkomgevingscode van 64 tekens in 16 groepen van 4 (HERSTEL-ANKER-2).
   */
  tekenset?: CodeTekenset;
  /**
   * Eén groep per vakje in een raster in plaats van één veld, bijvoorbeeld `{ aantal: 8, grootte: 4, controle: 4 }` voor
   * acht groepen van vier plus een controlegroep. De waarde blijft één tekst zonder scheidingstekens. Een hele code
   * plakken (langer dan het vakje) verdeelt hem over de groepen; het volgende vakje krijgt de focus zodra er één vol is;
   * Backspace in een leeg vakje gaat naar het vorige. Bij groepen wordt `fout` aan de groep gekoppeld via `aria-describedby`
   * en `VeldFout`; met `ongeldig` zonder `fout` toont het veld geen foutregel.
   */
  groepen?: CodeGroepen;
  /** Label van groep n bij `groepen` (standaard "Groep n"). */
  groepLabel?: (nummer: number) => string;
  /** Label van de controlegroep (standaard "Controlegroep"). */
  controleLabel?: string;
  /**
   * Zet alle vakjes van `groepen` naast elkaar op één rij met gecentreerde hoofdcijfers en
   * schermlezerlabels (`sr-only`), bijvoorbeeld voor een zescijferige TOTP-verificatiecode op mobiel.
   */
  vakjesOpEenRij?: boolean;
  /**
   * Alleen de foutstand: een rode rand en `aria-invalid`, zonder eigen tekst. De melding komt van de aanroeper. Bij
   * `groepen` mag het een lijst van groepnummers zijn (vanaf 0; de controlegroep is de laatste) om alleen die vakjes te
   * markeren; `true` markeert alle vakjes.
   */
  ongeldig?: boolean | readonly number[];
  /**
   * Wordt één keer aangeroepen zodra alle tekens zijn ingevuld (getypt, geplakt of automatisch
   * ingevuld door het toestel). Zo gaat de gebruiker zonder extra klik door. Niet opnieuw voor
   * dezelfde volledige code; wel weer nadat de code is gewijzigd.
   */
  onVolledig?: (code: string) => void;
  hulptekst?: string;
  fout?: string | null;
};

const TOEGESTAAN: Record<CodeTekenset, RegExp> = {
  cijfers: /[0-9]/,
  crockford: /[0-9A-HJKMNP-TV-Z]/,
  koppelcode: /[A-HJ-NP-Z2-9]/,
  hex: /[0-9A-F]/,
};

/** Het `pattern` per tekenset (kleine letters toegestaan; het veld zet ze om). */
const PATROON: Record<CodeTekenset, string> = {
  cijfers: "[0-9]*",
  crockford: "[0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]*",
  koppelcode: "[A-HJ-NP-Za-hj-np-z2-9]*",
  hex: "[0-9A-Fa-f]*",
};

/**
 * Crockford-base32 leest verwarbare tekens als het bedoelde cijfer: O als 0 en I en L als 1 (crockford.com/base32,
 * en `leesHerstelsleutel` in `apps/web/src/data/sleuteldrager.ts` en `boekhoud_sync::sleuteldrager`). U komt niet voor
 * en valt weg; een daardoor verschoven groep vangt de controlegroep.
 */
function crockfordTeken(teken: string): string {
  if (teken === "O") return "0";
  if (teken === "I" || teken === "L") return "1";
  return teken;
}

/** Alleen de toegestane tekens van `tekst` (Crockford in hoofdletters, verwarbare tekens gelezen), hoogstens `lengte`. */
export function normaliseerCode(tekst: string, tekenset: CodeTekenset, lengte: number): string {
  const toegestaan = TOEGESTAAN[tekenset];
  const bron =
    tekenset === "crockford"
      ? Array.from(tekst.toUpperCase(), crockfordTeken).join("")
      : tekenset === "cijfers"
        ? tekst
        : tekst.toUpperCase();
  let uit = "";
  for (const teken of bron) {
    if (!toegestaan.test(teken)) continue;
    uit += teken;
    if (uit.length >= lengte) break;
  }
  return uit;
}

/** Alleen de cijfers van `tekst`, hoogstens `lengte`. */
export function alleenCijfers(tekst: string, lengte: number): string {
  return normaliseerCode(tekst, "cijfers", lengte);
}

/** Het aantal tekens van een groepering. */
export function groepenLengte(groepen: CodeGroepen): number {
  return groepen.aantal * groepen.grootte + (groepen.controle ?? 0);
}

/** De groottes van alle vakjes, de controlegroep als laatste. */
function groepGroottes(groepen: CodeGroepen): number[] {
  return [...Array.from({ length: groepen.aantal }, () => groepen.grootte), ...(groepen.controle ? [groepen.controle] : [])];
}

/** Meldt `onVolledig` één keer per volledige code; weer na een wijziging. */
function useVolledigMelding(value: string, lengte: number, disabled: boolean | undefined, onVolledig: ((code: string) => void) | undefined) {
  const gemeld = useRef<string | null>(null);
  useEffect(() => {
    if (value.length !== lengte) {
      gemeld.current = null;
      return;
    }
    if (disabled || gemeld.current === value) return;
    gemeld.current = value;
    onVolledig?.(value);
  }, [value, lengte, disabled, onVolledig]);
}

const VAK_KLASSEN =
  "min-h-11 rounded-md border border-outline bg-surface-container-lowest px-3 font-mono text-title-lg text-on-surface placeholder:text-placeholder transition-shadow duration-150 focus-visible:outline-2 focus-visible:outline-secondary focus-visible:shadow-[0_0_0_3px_var(--immersie-gloed)] aria-invalid:border-2 aria-invalid:border-error aria-invalid:bg-status-kritiek-vlak disabled:cursor-not-allowed [.animaties-uit_&]:transition-none";

/**
 * Invoerveld voor een code (tweede factor, verse code, inlogcode, herstelsleutel). Standaard één veld voor een cijfercode:
 * op een telefoon het cijfertoetsenbord (`inputmode="numeric"`), het toestel of de wachtwoordbeheerder vult de code in
 * (`autocomplete="one-time-code"`), alleen cijfers (ook bij plakken van `123 456`) en `onVolledig` zodra de code compleet is.
 * Met `tekenset="crockford"` een code van cijfers en letters, met `groepen` een raster van vakjes per groep.
 *
 * Een cijfercode is bewust één veld en geen zes losse vakjes: één veld werkt met plakken, automatisch invullen,
 * schermlezers en wachtwoordbeheerders zonder extra code. Groepen zijn voor lange codes die je overtypt van een bewaarde
 * kopie, waar de groepering het overtypen en controleren draagbaar maakt.
 */
export const Codeveld = forwardRef<HTMLInputElement, CodeveldProps>(function Codeveld(props, ref) {
  return props.groepen ? <GegroepeerdCodeveld {...props} ref={ref} /> : <EnkelCodeveld {...props} ref={ref} />;
});

const EnkelCodeveld = forwardRef<HTMLInputElement, CodeveldProps>(function EnkelCodeveld(
  {
    label,
    labelMeta,
    value,
    onWaarde,
    lengte = 6,
    tekenset = "cijfers",
    // Alleen voor de groepenmodus; ze horen niet op het input-element.
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    groepen: _groepen,
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    groepLabel: _groepLabel,
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    controleLabel: _controleLabel,
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    vakjesOpEenRij: _vakjesOpEenRij,
    ongeldig,
    onVolledig,
    hulptekst,
    fout,
    className = "",
    name = "code",
    disabled,
    "aria-describedby": doorgegeven,
    "aria-invalid": doorgegevenOngeldig,
    ...rest
  },
  ref,
) {
  const id = useId();
  useVolledigMelding(value, lengte, disabled, onVolledig);

  const beschrijvingen = [hulptekst ? `${id}-hulp` : null, fout ? `${id}-fout` : null, doorgegeven].filter(Boolean);
  const letters = tekenset !== "cijfers";
  const foutstand = Boolean(fout) || ongeldig === true || (Array.isArray(ongeldig) && ongeldig.length > 0);

  return (
    <div className={className} data-immersief="invoerhulp">
      <div className="mb-1 flex items-baseline justify-between gap-2">
        <label htmlFor={id} className="block text-label-md font-semibold text-on-surface">
          {label}
        </label>
        {labelMeta ? <span className="text-label-sm text-on-surface-variant">{labelMeta}</span> : null}
        <VeldFoutBadge fout={fout} />
      </div>
      <input
        {...rest}
        ref={ref}
        id={id}
        name={name}
        type="text"
        inputMode={letters ? "text" : "numeric"}
        pattern={PATROON[tekenset]}
        autoComplete="one-time-code"
        autoCapitalize={letters ? "characters" : "off"}
        autoCorrect="off"
        spellCheck={false}
        maxLength={lengte}
        disabled={disabled}
        className={`w-full ${VAK_KLASSEN} tracking-[0.4em]`}
        aria-invalid={foutstand ? true : doorgegevenOngeldig}
        aria-describedby={beschrijvingen.length ? beschrijvingen.join(" ") : undefined}
        value={value}
        onChange={(gebeurtenis) => onWaarde(normaliseerCode(gebeurtenis.target.value, tekenset, lengte))}
        onPaste={(gebeurtenis) => {
          // Een geplakte code als `123 456` of `123-456`: alleen de toegestane tekens, ook als het veld al iets bevat.
          const geplakt = gebeurtenis.clipboardData.getData("text");
          if (!geplakt) return;
          gebeurtenis.preventDefault();
          onWaarde(normaliseerCode(geplakt, tekenset, lengte));
        }}
      />
      {hulptekst ? (
        <p id={`${id}-hulp`} className="mt-1 text-body-sm text-on-surface-variant">
          {hulptekst}
        </p>
      ) : null}
      {fout ? <VeldFout id={id} fout={fout} /> : null}
    </div>
  );
});

/** Splitst een platte code in de groepen; ontbrekende tekens geven een lege of kortere groep. */
function splitsInGroepen(waarde: string, groottes: readonly number[]): string[] {
  let positie = 0;
  return groottes.map((grootte) => {
    const deel = waarde.slice(positie, positie + grootte);
    positie += grootte;
    return deel;
  });
}

const GegroepeerdCodeveld = forwardRef<HTMLInputElement, CodeveldProps>(function GegroepeerdCodeveld(
  {
    label,
    labelMeta,
    value,
    onWaarde,
    // De lengte volgt hier uit `groepen`.
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    lengte: _lengte,
    tekenset = "cijfers",
    groepen,
    groepLabel = (nummer) => `Groep ${nummer}`,
    controleLabel = "Controlegroep",
    vakjesOpEenRij = false,
    ongeldig,
    onVolledig,
    hulptekst,
    fout,
    className = "",
    name = "code",
    disabled,
    "aria-describedby": doorgegeven,
    "aria-invalid": doorgegevenOngeldig,
    "aria-label": groepsAriaLabel,
    "aria-labelledby": groepsAriaLabelledBy,
    ...rest
  },
  ref,
) {
  const id = useId();
  const definitie = groepen as CodeGroepen;
  const groottes = groepGroottes(definitie);
  const totaal = groottes.reduce((som, grootte) => som + grootte, 0);
  const letters = tekenset !== "cijfers";
  const vakken = useRef<(HTMLInputElement | null)[]>([]);
  useImperativeHandle(ref, () => vakken.current[0] as HTMLInputElement, []);

  // De groepen leven hier apart: een half gevuld vakje met een volgend vakje erachter past niet in één platte tekst.
  const [delen, setDelen] = useState(() => splitsInGroepen(normaliseerCode(value, tekenset, totaal), groottes));
  const [gezien, setGezien] = useState(value);
  if (value !== gezien) {
    setGezien(value);
    if (delen.join("") !== value) setDelen(splitsInGroepen(normaliseerCode(value, tekenset, totaal), groottes));
  }

  useVolledigMelding(value, totaal, disabled, onVolledig);

  const zet = (volgende: string[]) => {
    const plat = volgende.join("");
    setDelen(volgende);
    setGezien(plat);
    onWaarde(plat);
  };

  /** Een hele code verdelen over alle vakjes, vanaf het eerste; de focus gaat naar het eerste lege vakje of het laatste. */
  const verdeel = (tekst: string) => {
    const schoon = normaliseerCode(tekst, tekenset, totaal);
    const volgende = splitsInGroepen(schoon, groottes);
    zet(volgende);
    const eersteOpen = volgende.findIndex((deel, i) => deel.length < (groottes[i] ?? 0));
    vakken.current[eersteOpen === -1 ? groottes.length - 1 : eersteOpen]?.focus();
  };

  const verandering = (index: number, ruw: string) => {
    const schoon = normaliseerCode(ruw, tekenset, totaal);
    if (schoon.length > (groottes[index] ?? 0)) {
      verdeel(schoon);
      return;
    }
    const volgende = [...delen];
    volgende[index] = schoon;
    zet(volgende);
    if (schoon.length === (groottes[index] ?? 0) && index < groottes.length - 1) vakken.current[index + 1]?.focus();
  };

  const plakken = (index: number, gebeurtenis: ClipboardEvent<HTMLInputElement>) => {
    const geplakt = gebeurtenis.clipboardData.getData("text");
    if (!geplakt) return;
    gebeurtenis.preventDefault();
    const schoon = normaliseerCode(geplakt, tekenset, totaal);
    if (schoon.length > (groottes[index] ?? 0)) {
      verdeel(schoon);
      return;
    }
    // Een kort stuk past in dit vakje: gewoon overnemen, als typen.
    verandering(index, schoon);
  };

  const toets = (index: number, gebeurtenis: KeyboardEvent<HTMLInputElement>) => {
    if (gebeurtenis.key === "Backspace" && gebeurtenis.currentTarget.value === "" && index > 0) {
      gebeurtenis.preventDefault();
      vakken.current[index - 1]?.focus();
    }
  };

  const gemarkeerd = (index: number) => ongeldig === true || Boolean(fout) || (Array.isArray(ongeldig) && ongeldig.includes(index));
  const beschrijvingen = [hulptekst ? `${id}-hulp` : null, fout ? `${id}-fout` : null, doorgegeven].filter(Boolean).join(" ") || undefined;
  const laatste = groottes.length - 1;
  const heeftControle = Boolean(definitie.controle);
  // Zonder controlegroep en met een veelvoud van vier groepen (zoals 16 × 4 hex): vier per regel, op elke breedte gelijk.
  const vierPerRegel = !heeftControle && groottes.length % 4 === 0;
  const rasterKlassen = vakjesOpEenRij
    ? groottes.length === 6
      ? "grid grid-cols-6 gap-2 py-1"
      : "flex gap-2 py-1"
    : vierPerRegel
      ? "grid grid-cols-4 gap-x-2 gap-y-2 sm:gap-x-3"
      : "grid grid-cols-2 gap-x-3 gap-y-2 sm:grid-cols-3";

  return (
    <div className={className} data-immersief="invoerhulp">
      <div
        role="group"
        aria-label={groepsAriaLabel}
        aria-labelledby={groepsAriaLabel ? undefined : [groepsAriaLabelledBy, `${id}-label`].filter(Boolean).join(" ")}
        aria-describedby={beschrijvingen}
        data-codeveld-groepen=""
      >
        <div className={vakjesOpEenRij && !labelMeta && !fout ? "sr-only" : "mb-2 flex items-baseline justify-between gap-2"}>
          <p id={`${id}-label`} className={vakjesOpEenRij ? "sr-only" : "block text-label-md font-semibold text-on-surface"}>
            {label}
          </p>
          <span className="flex items-center gap-2">
            {labelMeta ? <span className="text-label-sm text-on-surface-variant">{labelMeta}</span> : null}
            <VeldFoutBadge fout={fout} />
          </span>
        </div>
        <div className={rasterKlassen}>
          {groottes.map((grootte, index) => {
            const isControle = heeftControle && index === laatste;
            const vakLabel = isControle ? controleLabel : groepLabel(index + 1);
            const vakId = `${id}-${index}`;
            return (
              <div key={index} className={vakjesOpEenRij ? "min-w-0 flex-1" : "min-w-0"}>
                <label
                  htmlFor={vakId}
                  className={vakjesOpEenRij ? "sr-only" : "mb-1 block text-label-sm text-on-surface-variant"}
                >
                  {vakLabel}
                </label>
                <input
                  autoComplete={index === 0 ? "one-time-code" : "off"}
                  {...rest}
                  ref={(element) => {
                    vakken.current[index] = element;
                  }}
                  id={vakId}
                  name={`${name}-${index + 1}`}
                  type="text"
                  inputMode={letters ? "text" : "numeric"}
                  pattern={PATROON[tekenset]}
                  autoCapitalize={letters ? "characters" : "off"}
                  autoCorrect="off"
                  spellCheck={false}
                  maxLength={grootte}
                  size={grootte}
                  disabled={disabled}
                  className={`w-full ${VAK_KLASSEN} ${
                    vakjesOpEenRij
                      ? "min-h-14 rounded-lg px-0 text-center font-code text-headline-md font-semibold tracking-normal"
                      : "tracking-[0.15em]"
                  }`}
                  aria-invalid={gemarkeerd(index) ? true : doorgegevenOngeldig}
                  aria-describedby={beschrijvingen}
                  value={delen[index] ?? ""}
                  onChange={(gebeurtenis) => verandering(index, gebeurtenis.target.value)}
                  onPaste={(gebeurtenis) => plakken(index, gebeurtenis)}
                  onKeyDown={(gebeurtenis) => toets(index, gebeurtenis)}
                />
              </div>
            );
          })}
        </div>
      </div>
      {hulptekst ? (
        <p id={`${id}-hulp`} className="mt-1 text-body-sm text-on-surface-variant">
          {hulptekst}
        </p>
      ) : null}
      {fout ? <VeldFout id={id} fout={fout} /> : null}
    </div>
  );
});
