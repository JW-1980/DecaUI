import { createContext, useContext, useMemo, type ReactNode } from "react";
import keuzeJson from "../../../../tools/componenten/immersief/keuze.json";
import schermKeuzeJson from "../../../../tools/componenten/immersief/scherm-keuze.json";

/** Prop op gedeelde UI-primitieven: `false` dwingt statisch af, `true` of weglaten kiest de scherm- of standaardvariant, een string kiest een expliciete variantcode (bijv. `"knop·D2"`). */
export type ImmersiefOptie = boolean | string;

export type SchermImmersieKaart = Readonly<Record<string, string>>;
export type SchermKeuzeRegister = Readonly<Record<string, SchermImmersieKaart>>;

interface KeuzeComponent {
  standaard?: string;
  accent?: string | null;
  varianten?: Readonly<Record<string, unknown>>;
}

interface KeuzeBestand {
  componenten?: Readonly<Record<string, KeuzeComponent>>;
}

function bouwStandaardCodes(): Readonly<Record<string, string>> {
  const kaart: Record<string, string> = {};
  const componenten = (keuzeJson as unknown as KeuzeBestand).componenten ?? {};
  for (const [id, comp] of Object.entries(componenten)) {
    if (!comp?.standaard) continue;
    if (comp.standaard.startsWith(`${id}·`)) {
      kaart[id] = comp.standaard;
      continue;
    }
    const titels = Object.keys(comp.varianten ?? {});
    const idx = titels.indexOf(comp.standaard);
    if (idx >= 0) {
      kaart[id] = idx < 8 ? `${id}·${idx + 1}` : `${id}·D${idx - 7}`;
    }
  }
  return kaart;
}

const STANDAARD_VARIANTEN: Readonly<Record<string, string>> = bouwStandaardCodes();

/** Effectrol per variantcode (`knop·6` → `functioneel`), uit `keuze.json`; voor `data-im-rol` en de budgettest. */
function bouwRollen(): Readonly<Record<string, string>> {
  const rollen: Record<string, string> = {};
  const componenten = (keuzeJson as unknown as KeuzeBestand).componenten ?? {};
  for (const [id, comp] of Object.entries(componenten)) {
    Object.entries(comp?.varianten ?? {}).forEach(([, v], idx) => {
      const rol = (v as { rol?: unknown } | null)?.rol;
      if (typeof rol === "string") rollen[idx < 8 ? `${id}·${idx + 1}` : `${id}·D${idx - 7}`] = rol;
    });
  }
  return rollen;
}

const VARIANT_ROLLEN: Readonly<Record<string, string>> = bouwRollen();

/** De effectrol (`functioneel`, `ondersteunend`, `decoratief`) van een variantcode, of `undefined` als die onbekend is. */
export function immersieRolVoor(code: string | undefined): string | undefined {
  return code ? VARIANT_ROLLEN[code] : undefined;
}

const STANDAARD_SCHERM_KEUZES: SchermKeuzeRegister =
  (schermKeuzeJson as { schermen?: SchermKeuzeRegister }).schermen ?? {};

/** Normaliseert een routepad (zoals `#/boekhouding/journaal?x=1` of `/boekhouding/journaal`) naar de sleutel in `scherm-keuze.json`. */
export function normaliseerImmersieScherm(scherm: string | null | undefined): string {
  if (!scherm) return "";
  const zonderHash = scherm.trim().replace(/^#/, "");
  const zonderQuery = zonderHash.split("?")[0] ?? "";
  return zonderQuery.replace(/^\/+|\/+$/g, "");
}

interface ImmersieContextWaarde {
  scherm: string;
  varianten: SchermImmersieKaart;
}

const LEEG_CONTEXT: ImmersieContextWaarde = {
  scherm: "",
  varianten: {},
};

const ImmersieContext = createContext<ImmersieContextWaarde>(LEEG_CONTEXT);

export interface ImmersieProviderProps {
  /** Actieve schermroute (bijv. `"boekhouding/journaal"`). Niet-opgenomen routes krijgen de standaardvarianten uit `keuze.json`. */
  scherm?: string | null;
  /** Optionele extra of vervangende keuzes per component voor dit scherm (handig in tests of deelweergaven). */
  keuzes?: SchermImmersieKaart;
  children: ReactNode;
}

/**
 * Per-scherm provider voor immersieve componentvarianten (`docs/THEMA-IMMERSIEF-FO.md`,
 * `docs/OVERDRACHT-COMPONENTEN.md` §3). Zonder vermelding in `tools/componenten/immersief/scherm-keuze.json`
 * krijgt elk component zijn standaardvariant uit `keuze.json` (IMMERSIEF-STANDAARD-1); een scherm kan per component
 * een andere variant kiezen.
 */
export function ImmersieProvider({ scherm, keuzes, children }: ImmersieProviderProps) {
  const ouder = useContext(ImmersieContext);
  const waarde = useMemo<ImmersieContextWaarde>(() => {
    const sleutel = scherm !== undefined ? normaliseerImmersieScherm(scherm) : ouder.scherm;
    const uitRegister = sleutel ? (STANDAARD_SCHERM_KEUZES[sleutel] ?? {}) : {};
    const basis = scherm !== undefined ? uitRegister : ouder.varianten;
    const varianten = keuzes ? { ...basis, ...keuzes } : basis;
    return { scherm: sleutel, varianten };
  }, [scherm, keuzes, ouder.scherm, ouder.varianten]);

  return <ImmersieContext.Provider value={waarde}>{children}</ImmersieContext.Provider>;
}

/** Geeft de standaardvariant uit `keuze.json` voor een component-id (bijv. `"knop"` -> `"knop·D1"`). */
export function standaardImmersieVariant(componentId: string): string | undefined {
  return STANDAARD_VARIANTEN[componentId];
}

/**
 * Bepaalt de actieve immersieve variantcode voor een component-id:
 * - `immersief === false`: altijd uit (`undefined`), ook op een geactiveerd scherm.
 * - `typeof immersief === "string"`: de expliciet opgegeven variantcode (bijv. `"knop·D2"`).
 * - `immersief === true`: de schermvariant als die bestaat, anders de standaardvariant uit `keuze.json`.
 * - `immersief === undefined`: de schermvariant als het huidige scherm er een heeft, anders de standaardvariant uit
 *   `keuze.json` (besluit IMMERSIEF-STANDAARD-1). Een component zonder standaardvariant blijft statisch; een accent of
 *   andere variant komt nooit vanzelf, alleen via `scherm-keuze.json` of een expliciete string.
 */
export function useImmersieVariant(componentId: string, immersief?: ImmersiefOptie): string | undefined {
  const { varianten } = useContext(ImmersieContext);
  if (immersief === false) return undefined;
  if (typeof immersief === "string") {
    const schoon = immersief.trim();
    return schoon !== "" ? schoon : undefined;
  }
  const uitScherm = varianten[componentId];
  if (immersief === true) {
    return uitScherm ?? STANDAARD_VARIANTEN[componentId] ?? componentId;
  }
  return uitScherm ?? STANDAARD_VARIANTEN[componentId];
}
