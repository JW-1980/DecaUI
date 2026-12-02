/**
 * Wachtwoorden maken en de sterkte inschatten, in de browser en de desktop.
 *
 * - `maakWachtwoord` gebruikt alleen `crypto.getRandomValues` (een cryptografisch veilige bron) met
 *   afwijzende steekproef, zodat elk teken even waarschijnlijk is (geen modulo-scheefheid). Elk
 *   wachtwoord bevat minstens één kleine letter, hoofdletter, cijfer en leesteken, omdat sommige
 *   diensten dat eisen; tekens die op elkaar lijken (`0 O o 1 l I |`) zijn weggelaten.
 * - `wachtwoordSterkte` is een inschatting in de client en geen beveiligingsgrens: de server houdt zijn
 *   eigen eisen. De schatting telt de entropie van de gebruikte tekenklassen en trekt daar bekende
 *   zwakke patronen van af (veelgebruikte wachtwoorden, reeksen, herhalingen, jaartallen en delen van
 *   het e-mailadres of de naam).
 */

const KLEIN = "abcdefghijkmnpqrstuvwxyz";
const GROOT = "ABCDEFGHJKLMNPQRSTUVWXYZ";
const CIJFERS = "23456789";
const TEKENS = "!#$%&*+-=?@^_~";
const ALLE = KLEIN + GROOT + CIJFERS + TEKENS;

export const STANDAARD_WACHTWOORDLENGTE = 20;

/** Een uniform getal in `[0, grens)` uit een veilige bron (afwijzende steekproef, geen modulo-scheefheid). */
function veiligGetal(grens: number): number {
  if (!Number.isInteger(grens) || grens <= 0 || grens > 256) throw new RangeError("grens buiten bereik");
  const max = 256 - (256 % grens);
  const buffer = new Uint8Array(1);
  for (;;) {
    crypto.getRandomValues(buffer);
    const waarde = buffer[0] ?? 255;
    if (waarde < max) return waarde % grens;
  }
}

function kies(tekens: string): string {
  return tekens.charAt(veiligGetal(tekens.length));
}

/** Een willekeurig, sterk wachtwoord van `lengte` tekens (12 tot 128). */
export function maakWachtwoord(lengte: number = STANDAARD_WACHTWOORDLENGTE): string {
  if (!Number.isInteger(lengte) || lengte < 12 || lengte > 128) {
    throw new RangeError("Een wachtwoord is 12 tot 128 tekens lang.");
  }
  const tekens = [kies(KLEIN), kies(GROOT), kies(CIJFERS), kies(TEKENS)];
  while (tekens.length < lengte) tekens.push(kies(ALLE));
  // Fisher-Yates met dezelfde veilige bron, zodat de verplichte tekens niet vooraan staan.
  for (let i = tekens.length - 1; i > 0; i--) {
    const j = veiligGetal(i + 1);
    const tijdelijk = tekens[i] ?? "";
    tekens[i] = tekens[j] ?? "";
    tekens[j] = tijdelijk;
  }
  return tekens.join("");
}

export type SterkteNiveau = 0 | 1 | 2 | 3 | 4;

export interface WachtwoordSterkte {
  niveau: SterkteNiveau;
  /** Nederlandse naam van het niveau. */
  label: string;
  /** Geschatte entropie in bits na aftrek van zwakke patronen. */
  bits: number;
  /** Nederlandse tips, hoogstens drie. */
  tips: string[];
}

export const STERKTE_LABELS: Record<SterkteNiveau, string> = {
  0: "Zeer zwak",
  1: "Zwak",
  2: "Redelijk",
  3: "Sterk",
  4: "Zeer sterk",
};

// Een kleine lijst van de meest gebruikte wachtwoorden en woorden (internationaal en Nederlands).
// Bewust kort: de lijst vangt de grove gevallen, de entropieschatting de rest.
const VEELGEBRUIKT = [
  "password", "wachtwoord", "welkom", "welcome", "qwerty", "azerty", "letmein", "admin", "geheim",
  "boekhouder", "boekhouding", "administratie", "iloveyou", "monkey", "dragon", "sunshine", "princess",
  "football", "voetbal", "ajax", "feyenoord", "psv", "zomer", "winter", "lente", "herfst", "hallo",
  "test", "gebruiker", "user", "master", "login", "inloggen", "abc", "asdf", "zxcv",
];

const REEKSEN = ["abcdefghijklmnopqrstuvwxyz", "0123456789", "qwertyuiop", "asdfghjkl", "zxcvbnm", "azertyuiop"];

function tekenruimte(wachtwoord: string): number {
  let ruimte = 0;
  if (/[a-z]/.test(wachtwoord)) ruimte += 26;
  if (/[A-Z]/.test(wachtwoord)) ruimte += 26;
  if (/[0-9]/.test(wachtwoord)) ruimte += 10;
  if (/[^a-zA-Z0-9]/.test(wachtwoord)) ruimte += 33;
  return ruimte;
}

/** Het aantal tekens dat deel is van een oplopende of aflopende reeks van minstens drie. */
function tekensInReeksen(klein: string): number {
  const gemarkeerd = new Array<boolean>(klein.length).fill(false);
  for (const reeks of REEKSEN) {
    for (const richting of [reeks, [...reeks].reverse().join("")]) {
      for (let i = 0; i + 3 <= klein.length; i++) {
        let lengte = 0;
        while (i + lengte < klein.length && richting.includes(klein.slice(i, i + lengte + 1))) lengte++;
        if (lengte >= 3) for (let k = i; k < i + lengte; k++) gemarkeerd[k] = true;
      }
    }
  }
  return gemarkeerd.filter(Boolean).length;
}

/** Het aantal tekens dat een herhaling is (`aaaa`, `abab`). */
function herhaaldeTekens(wachtwoord: string): number {
  let herhaald = 0;
  for (let i = 1; i < wachtwoord.length; i++) {
    if (wachtwoord[i] === wachtwoord[i - 1]) herhaald++;
    else if (i >= 2 && wachtwoord.slice(i - 1, i + 1) === wachtwoord.slice(i - 3, i - 1)) herhaald++;
  }
  return herhaald;
}

/**
 * Schat de sterkte van `wachtwoord`. `context` zijn woorden die niet in het wachtwoord horen, zoals het
 * e-mailadres en de naam van de gebruiker; delen daarvan van vier tekens of meer tellen niet mee.
 */
export function wachtwoordSterkte(wachtwoord: string, context: readonly string[] = []): WachtwoordSterkte {
  const tips: string[] = [];
  if (wachtwoord.length === 0) return { niveau: 0, label: STERKTE_LABELS[0], bits: 0, tips: [] };

  const klein = wachtwoord.toLowerCase();
  // Leetspeak terugvertalen, zodat `W@chtw00rd` als `wachtwoord` wordt herkend.
  const ontleet = klein.replace(/[@4]/g, "a").replace(/3/g, "e").replace(/[1!|]/g, "i").replace(/0/g, "o").replace(/[5$]/g, "s").replace(/7/g, "t");

  let zwakkeTekens = 0;
  let bevatWoord = false;
  for (const woord of VEELGEBRUIKT) {
    if (woord.length >= 3 && (klein.includes(woord) || ontleet.includes(woord))) {
      zwakkeTekens += woord.length;
      bevatWoord = true;
    }
  }
  if (bevatWoord) tips.push("Vermijd bekende woorden en veelgebruikte wachtwoorden.");

  const contextDelen = context
    .flatMap((c) => c.toLowerCase().split(/[^a-z0-9]+/))
    .filter((deel) => deel.length >= 4);
  if (contextDelen.some((deel) => klein.includes(deel) || ontleet.includes(deel))) {
    zwakkeTekens += Math.max(...contextDelen.filter((d) => klein.includes(d) || ontleet.includes(d)).map((d) => d.length));
    tips.push("Gebruik geen delen van uw naam of e-mailadres.");
  }

  const inReeks = tekensInReeksen(klein);
  if (inReeks > 0) tips.push("Vermijd reeksen zoals 1234 of abcd.");
  const herhaald = herhaaldeTekens(wachtwoord);
  if (herhaald >= 2) tips.push("Vermijd herhalingen zoals aaa of abab.");
  const jaartallen = (wachtwoord.match(/(19|20)\d\d/g) ?? []).length;
  if (jaartallen > 0) tips.push("Een jaartal is makkelijk te raden.");

  const ruimte = tekenruimte(wachtwoord);
  const bitsPerTeken = Math.log2(Math.max(ruimte, 2));
  // Zwakke tekens tellen voor een kwart; het geheel nooit lager dan nul.
  const sterkeTekens = Math.max(0, wachtwoord.length - zwakkeTekens - inReeks - herhaald - jaartallen * 4);
  const zwakkeTellingen = wachtwoord.length - sterkeTekens;
  const bits = Math.round(sterkeTekens * bitsPerTeken + zwakkeTellingen * bitsPerTeken * 0.25);

  let niveau: SterkteNiveau = bits < 28 ? 0 : bits < 40 ? 1 : bits < 60 ? 2 : bits < 80 ? 3 : 4;
  if (wachtwoord.length < 10) niveau = Math.min(niveau, 1) as SterkteNiveau;
  if (wachtwoord.length < 12) {
    niveau = Math.min(niveau, 2) as SterkteNiveau;
    tips.unshift("Maak het wachtwoord minstens 12 tekens lang.");
  }
  if (tips.length === 0 && niveau < 3) tips.push("Maak het langer of gebruik de knop Sterk wachtwoord maken.");

  return { niveau, label: STERKTE_LABELS[niveau], bits, tips: tips.slice(0, 3) };
}
