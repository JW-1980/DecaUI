import type { Schermhulpinhoud } from "./componenten/Schermhulp";

/**
 * Patronen die in een helptekst niet horen (besluit HELP-1: in de software geen bronnen). De bronnen
 * staan intern in `docs/HELP-BRONNEN.md`.
 */
const VERBODEN: { naam: string; patroon: RegExp }[] = [
  { naam: "webadres", patroon: /https?:|www\.|\.(nl|eu|com|org)\//i },
  { naam: "artikelnummer", patroon: /\bart(\.|ikel|ikelen)?\s*\d/i },
  { naam: "afkorting art.", patroon: /\bart\./i },
  { naam: "lid- of paragraafnummer", patroon: /\b(lid|onderdeel)\s+\d|§\s*\d/i },
  { naam: "wetsidentificatie", patroon: /\bBWBR\d|\bstb-\d|\bADR-\d/i },
  { naam: "interne documentnaam", patroon: /\.(md|csv|rs|tsx?|pdf)\b|\bdocs\/|\bdata\/|BESLUITEN|NALEVINGSAUDIT|HELP-BRONNEN/i },
];

/** Alle teksten die de gebruiker te zien krijgt, in volgorde. */
export function schermhulpTeksten(inhoud: Schermhulpinhoud): string[] {
  return [
    inhoud.kort,
    ...inhoud.velden.flatMap((v) => [v.veld, v.uitleg]),
    ...inhoud.regels.flatMap((r) => [r.onderwerp, r.uitleg]),
    ...(inhoud.letOp ?? []),
  ];
}

/**
 * Controleert een helptekst op bronverwijzingen. Geeft per overtreding een melding terug; een lege
 * lijst betekent dat de tekst schoon is. Ook de structuur wordt bewaakt: de korte tekst telt één tot
 * drie zinnen en geen enkele tekst is leeg. Alle helpteksten in `apps/web` worden hiermee getest.
 */
export function controleerSchermhulpinhoud(inhoud: Schermhulpinhoud): string[] {
  const meldingen: string[] = [];
  for (const tekst of schermhulpTeksten(inhoud)) {
    if (tekst.trim() === "") meldingen.push("lege tekst");
    for (const { naam, patroon } of VERBODEN) {
      if (patroon.test(tekst)) meldingen.push(`${naam} in: "${tekst.slice(0, 60)}"`);
    }
  }
  const zinnen = inhoud.kort.split(/(?<=[.!?])\s+/).filter((z) => z.trim() !== "");
  if (zinnen.length < 1 || zinnen.length > 3) meldingen.push(`korte tekst heeft ${zinnen.length} zinnen (1 tot 3 toegestaan)`);
  return meldingen;
}
