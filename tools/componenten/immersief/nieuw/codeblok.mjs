// Codeblok (packages/ui/src/componenten/Codeblok.tsx, 1-12-2026): één code in vaste-breedteletter met een kopieerknop,
// bijvoorbeeld een herstelcode. Verschilt van de kandidaat `codetekst` (inline code en een groot blok met regels): het
// Codeblok is bedoeld voor één korte waarde die de gebruiker moet bewaren of overtikken. Alle codes zijn verzonnen.
import { staat } from "../runtime.mjs";

const N = "nw-codeblok-";

const vink = `<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>`;
const kruis = `<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18M6 6l12 12"/></svg>`;
const kopie = `<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>`;

/** Het blok zoals het component het bouwt: groep met code, kopieerknop en een (onzichtbare) statusregio. */
const blok = (code, { label = "Herstelcode", knop = "Kopiëren", stand = "rust", compact = false, groot = false, uit = false } = {}) => {
  const icoon = stand === "gelukt" ? vink : stand === "fout" ? kruis : kopie;
  const tekst = stand === "gelukt" ? "Gekopieerd" : stand === "fout" ? "Kopiëren mislukt" : knop;
  const naam = stand === "gelukt" ? `${label}: Gekopieerd` : stand === "fout" ? `${label}: Kopiëren mislukt` : `${label} kopiëren`;
  const status = stand === "gelukt" ? `${label}: Gekopieerd` : stand === "fout" ? `${label}: Kopiëren mislukt` : "";
  const knopHtml = compact
    ? `<button type="button" class="${N}k ${N}icoon" aria-label="${naam}"${uit ? " disabled" : ""}>${icoon}</button>`
    : `<button type="button" class="btn btn-secondary ${N}k" aria-label="${naam}"${uit ? " disabled" : ""}>${icoon}<span>${tekst}</span></button>`;
  return `<div class="${N}blok" role="group" aria-label="${label}" data-codeblok><code class="${N}code${groot ? ` ${N}groot` : ""}" translate="no">${code}</code>${knopHtml}<span class="${N}sr" role="status">${status}</span></div>`;
};

export const css = `
.${N}blok { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; max-width: 32rem; padding: 8px 12px; border: 1px solid var(--outline-variant); border-radius: 6px; background: var(--surface-low); box-sizing: border-box; }
.${N}code { flex: 1 1 10rem; min-width: 0; font-family: var(--font-mono, ui-monospace, monospace); font-size: .95rem; font-variant-numeric: tabular-nums; color: var(--on-surface); overflow-wrap: anywhere; user-select: all; }
.${N}groot { font-size: 1.15rem; letter-spacing: .12em; }
.${N}k { display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 44px; }
.${N}icoon { width: 44px; border: 0; border-radius: 6px; background: transparent; color: var(--primary); }
.${N}sr { position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0; overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0; }
.${N}lijst { display: grid; gap: 8px; max-width: 32rem; margin: 0; padding: 0; list-style: none; }
.${N}smal { width: 300px; max-width: 100%; }
`;

export const sectie = {
  titel: "Codeblok",
  kandidaat: false,
  bronbestand: "packages/ui/src/componenten/Codeblok.tsx",
  exports: ["Codeblok"],
  doel: "Eén code in vaste-breedteletter met een kopieerknop, voor een waarde die de gebruiker moet bewaren of overtikken, zoals een herstelcode. Gebouwd in packages/ui (1-12-2026) en gebruikt voor de nieuwe herstelcode op het vergrendelscherm, de herstelcodes na het aanzetten van de tweede factor en de herstelcodes in Beveiliging. Het codevak is met één klik te selecteren (`select-all`) en blijft leesbaar als het klembord niet beschikbaar is. De uitkomst van het kopiëren is eerlijk: *Gekopieerd* alleen als het gelukt is, anders *Kopiëren mislukt*, zichtbaar in de knop en uitgesproken via een statusregio; na twee seconden valt de knop terug. De knop kopieert altijd de exacte `code`, ook als `weergave` een andere vorm toont. Het onderdeel toont en kopieert alleen: de code komt van de aanroeper en wordt nooit verzonden of bewaard. Onderscheid met de kandidaat `codetekst` (inline code of een groot blok met regels) en met de kopieerknop van `Knop` (alleen de knop, zonder codevak).",
  props: [
    ["code", "string", "De exacte code; dit zet de kopieerknop op het klembord."],
    ["label", "string", "Verplicht. Naam van de groep voor een schermlezer en basis van de knopnaam (*Herstelcode kopiëren*)."],
    ["weergave", "string", "Alleen de weergave, bijvoorbeeld met spaties in groepen; het klembord krijgt altijd `code`."],
    ["compact", "boolean (false)", "De kopieerknop is een vierkante pictogramknop van 44 px met dezelfde toegankelijke naam; voor een lijst met codes."],
    ["groot", "boolean (false)", "Grotere letters met ruimere letterafstand, voor een code die de gebruiker moet overtikken."],
    ["kopieerTekst", "string ('Kopiëren')", "Tekst van de knop in rust."],
    ["gekopieerdTekst / kopieerFoutTekst", "string", "Tekst na een geslaagde of mislukte kopie; standaard *Gekopieerd* en *Kopiëren mislukt*."],
    ["className / data-testid", "string", "Extra afstand rond het blok; een testanker op het codevak."],
  ],
  staten: [
    staat("Rust", blok("ABCD-EFGH-JKLM-NPQR"), "De code in vaste-breedteletter en een knop *Kopiëren* van minstens 44 px. De groep heeft de naam van het label."),
    staat("Gekopieerd", blok("ABCD-EFGH-JKLM-NPQR", { stand: "gelukt" }), "Een vinkje en *Gekopieerd* in de knop; de statusregio spreekt *Herstelcode: Gekopieerd* uit. Na twee seconden terug naar rust."),
    staat("Kopiëren mislukt", blok("ABCD-EFGH-JKLM-NPQR", { stand: "fout" }), "Als het klembord weigert en de terugval ook, staat er *Kopiëren mislukt* met een kruisje, nooit stil of als succes. De code blijft te selecteren."),
    staat("Compact in een lijst", `<ul class="${N}lijst"><li>${blok("7KQM-3XAT", { label: "Herstelcode 1", compact: true })}</li><li>${blok("RDH2-WZ6B", { label: "Herstelcode 2", compact: true })}</li></ul>`, "Zoals bij de herstelcodes na het aanzetten van de tweede factor: elke code heeft een eigen kopieerknop, met een eigen naam per code."),
    staat("Groot", blok("PQRS-4TVW", { label: "Nieuwe herstelcode", groot: true }), "Voor de nieuwe herstelcode die één keer wordt getoond en overgetikt of bewaard moet worden."),
    staat("Smal scherm (300 px)", `<div class="${N}smal">${blok("ABCD-EFGH-JKLM-NPQR", { groot: true })}</div>`, "De knop zakt onder de code als er geen ruimte is; een lange code breekt af in plaats van buiten het scherm te lopen."),
    staat("Lege code", blok("", { uit: true }), "Zonder code is de knop uitgeschakeld; er wordt niets gekopieerd en niets aangevuld."),
  ],
  verbeterpunten: [
    "De sleutel voor handmatige invoer van de authenticator-app (`TotpSleutel`) en de koppelcodes (Hub en MCP-clients) hebben nog een eigen `<code>` met eigen kopieerlogica; omzetten naar `Codeblok` is een vervolg.",
    "Een regio met de herstelcodes als één lijst met *Alles kopiëren* blijft een eigen knop (`Knop` met `kopieerWaarde`) naast de losse blokken.",
  ],
};
