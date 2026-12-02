import { NBSP } from "./format";

/**
 * Eén eenheid zet het voor- of achtervoegsel én de uitgesproken tekst goed. Zo hoeft een scherm niet
 * zelf `%` naast een veld te zetten en de schermlezertekst te vergeten.
 */
export interface Eenheid {
  /** Zichtbaar achter de waarde (bijvoorbeeld `%` of `uur`). */
  nasuffix?: string;
  /** Zichtbaar vóór de waarde (bijvoorbeeld `€` of `USD`). */
  voorvoegsel?: string;
  /** Wat een schermlezer hoort; zonder waarde wordt het suffix gebruikt. */
  spraak: string;
  /** Vaste spatie tussen getal en eenheid (voor `%` niet). */
  spatie: boolean;
}

const EENHEDEN: Readonly<Record<string, Omit<Eenheid, "spraak"> & { spraak?: string }>> = {
  "%": { nasuffix: "%", spatie: false, spraak: "procent" },
  procent: { nasuffix: "%", spatie: false, spraak: "procent" },
  uur: { nasuffix: "uur", spatie: true, spraak: "uur" },
  uren: { nasuffix: "uur", spatie: true, spraak: "uur" },
  minuut: { nasuffix: "min", spatie: true, spraak: "minuten" },
  minuten: { nasuffix: "min", spatie: true, spraak: "minuten" },
  dag: { nasuffix: "dag", spatie: true, spraak: "dagen" },
  dagen: { nasuffix: "dagen", spatie: true, spraak: "dagen" },
  week: { nasuffix: "week", spatie: true, spraak: "weken" },
  weken: { nasuffix: "weken", spatie: true, spraak: "weken" },
  maand: { nasuffix: "maand", spatie: true, spraak: "maanden" },
  maanden: { nasuffix: "maanden", spatie: true, spraak: "maanden" },
  jaar: { nasuffix: "jaar", spatie: true, spraak: "jaar" },
  stuk: { nasuffix: "stuk", spatie: true, spraak: "stuks" },
  stuks: { nasuffix: "stuks", spatie: true, spraak: "stuks" },
  kg: { nasuffix: "kg", spatie: true, spraak: "kilogram" },
  kilogram: { nasuffix: "kg", spatie: true, spraak: "kilogram" },
  g: { nasuffix: "g", spatie: true, spraak: "gram" },
  gram: { nasuffix: "g", spatie: true, spraak: "gram" },
  liter: { nasuffix: "l", spatie: true, spraak: "liter" },
  l: { nasuffix: "l", spatie: true, spraak: "liter" },
  m: { nasuffix: "m", spatie: true, spraak: "meter" },
  meter: { nasuffix: "m", spatie: true, spraak: "meter" },
  km: { nasuffix: "km", spatie: true, spraak: "kilometer" },
  m2: { nasuffix: "m²", spatie: true, spraak: "vierkante meter" },
  "m²": { nasuffix: "m²", spatie: true, spraak: "vierkante meter" },
  m3: { nasuffix: "m³", spatie: true, spraak: "kubieke meter" },
  "m³": { nasuffix: "m³", spatie: true, spraak: "kubieke meter" },
  x: { nasuffix: "×", spatie: true, spraak: "keer" },
  keer: { nasuffix: "×", spatie: true, spraak: "keer" },
};

/** Zoekt een bekende eenheid; een onbekende tekst wordt letterlijk als suffix gebruikt. */
export function eenheidDelen(eenheid: string): Eenheid {
  const sleutel = eenheid.trim();
  const bekend = EENHEDEN[sleutel] ?? EENHEDEN[sleutel.toLowerCase()];
  if (bekend) return { ...bekend, spraak: bekend.spraak ?? bekend.nasuffix ?? sleutel, spatie: bekend.spatie };
  return { nasuffix: sleutel, spatie: sleutel !== "%", spraak: sleutel };
}

/** De volledige, uitgesproken waarde: `1.234,50 procent`. */
export function metEenheid(waarde: string, eenheid?: string): string {
  if (!eenheid) return waarde;
  const delen = eenheidDelen(eenheid);
  const scheiding = delen.spatie ? NBSP : "";
  return `${delen.voorvoegsel ?? ""}${waarde}${scheiding}${delen.nasuffix ?? ""}`;
}
