import functiesJson from "../../../ai/functies.json" with { type: "json" };
import { AI_FUNCTIECODES, AI_STANDAARDVOLGORDE, type AiFunctie, type AiNiveau } from "./ai-centrum";

/**
 * Controle van `ai/functies.json` tegen `ai/functies.schema.json`. De controle is met de hand
 * geschreven in plaats van met een schema-bibliotheek: het contract heeft geen nieuwe dependency
 * nodig en de regels die ertoe doen (unieke codes, prompt of `nieuw`, elke functie noemt alle
 * niveaus omdat de gebruiker vrij kiest, besluit AI-VRIJ-1) staan hieronder expliciet, met dezelfde betekenis als het schema.
 *
 * `bestaatPrompt` laat de aanroeper een pad tegen de schijf controleren (in de test) of overslaan
 * (in de browser, waar `ai/prompts/` niet bestaat).
 */
export interface Functiecatalogus<Prompt = AiFunctie> {
  versie: number;
  opgesteld: string;
  bron: string;
  functies: readonly Prompt[];
}

const NIVEAUS: readonly AiNiveau[] = ["lokaal", "europees", "gratis", "deepseek_proxy", "eigen_sleutel"];
const KLASSEN = ["K0", "K1", "K2", "K3", "K4"] as const;

function isObject(waarde: unknown): waarde is Record<string, unknown> {
  return typeof waarde === "object" && waarde !== null && !Array.isArray(waarde);
}

/**
 * Geeft alle overtredingen terug; een lege lijst betekent geldig. Elke melding is Nederlands en
 * noemt de functie, zodat een fout in de catalogus direct te herstellen is.
 */
export function valideerFunctiecatalogus(
  data: unknown,
  opties: { bestaatPrompt?: (pad: string) => boolean } = {},
): string[] {
  const fouten: string[] = [];
  if (!isObject(data)) return ["De catalogus is geen object."];
  if (typeof data.versie !== "number" || data.versie < 1) fouten.push("Het veld 'versie' ontbreekt of is geen getal vanaf 1.");
  if (typeof data.opgesteld !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(data.opgesteld)) {
    fouten.push("Het veld 'opgesteld' ontbreekt of is geen datum (jjjj-mm-dd).");
  }
  if (typeof data.bron !== "string" || data.bron.trim() === "") fouten.push("Het veld 'bron' ontbreekt.");
  if (!Array.isArray(data.functies)) return [...fouten, "Het veld 'functies' is geen lijst."];

  const gezien = new Set<string>();
  for (const [index, ruw] of data.functies.entries()) {
    const waar = `functie #${index + 1}`;
    if (!isObject(ruw)) {
      fouten.push(`${waar} is geen object.`);
      continue;
    }
    const code = ruw.code;
    if (typeof code !== "string" || !/^A\d{2,3}$/.test(code)) {
      fouten.push(`${waar}: 'code' ontbreekt of is geen Axx.`);
    } else {
      if (gezien.has(code)) fouten.push(`${waar}: code ${code} komt dubbel voor.`);
      gezien.add(code);
      if (!AI_FUNCTIECODES.includes(code as (typeof AI_FUNCTIECODES)[number])) {
        fouten.push(`${waar}: code ${code} staat niet in het contract.`);
      }
    }
    for (const veld of ["naam", "watAiDoet", "terugval"] as const) {
      if (typeof ruw[veld] !== "string" || (ruw[veld] as string).trim() === "") {
        fouten.push(`${waar}: '${veld}' ontbreekt.`);
      }
    }
    if (typeof ruw.nieuw !== "boolean") fouten.push(`${waar}: 'nieuw' is geen ja/nee.`);
    if (typeof ruw.beeld !== "boolean") fouten.push(`${waar}: 'beeld' is geen ja/nee.`);
    if (!KLASSEN.includes(ruw.klasse as (typeof KLASSEN)[number])) {
      fouten.push(`${waar}: 'klasse' is geen K0 tot en met K4.`);
    }

    const prompt = ruw.prompt;
    if (ruw.nieuw === true) {
      if (prompt !== null) fouten.push(`${waar}: een nieuwe functie hoort nog geen promptbestand te hebben.`);
    } else if (typeof prompt !== "string" || !/^ai\/prompts\/\d{2,3}-[a-z0-9-]+\.md$/.test(prompt)) {
      fouten.push(`${waar}: 'prompt' ontbreekt of wijst niet naar ai/prompts/.`);
    } else if (opties.bestaatPrompt && !opties.bestaatPrompt(prompt)) {
      fouten.push(`${waar}: het promptbestand ${prompt} bestaat niet.`);
    }

    const niveaus = ruw.niveaus;
    if (!Array.isArray(niveaus) || niveaus.length === 0) {
      fouten.push(`${waar}: 'niveaus' ontbreekt of is leeg.`);
    } else {
      const onbekend = niveaus.filter((n) => !NIVEAUS.includes(n as AiNiveau));
      if (onbekend.length > 0) fouten.push(`${waar}: onbekend niveau ${onbekend.join(", ")}.`);
      if (new Set(niveaus).size !== niveaus.length) fouten.push(`${waar}: 'niveaus' bevat een dubbel niveau.`);
      // Besluit AI-VRIJ-1 (vervangt R1 en AI-B4): geen functie is beperkt tot bepaalde niveaus.
      // Sinds AI-PROXY-VRIJ-1 (25-11-2026) ook de proxy van de Hub, en ook voor K4 (besluit
      // operator 25-11-2026, vervangt O-12): toestemming en pseudonimisering regelt de router.
      // Besluit A11-K3-1 (29-11-2026): A11 is K3 zonder de proxy van de Hub (de desktop heeft
      // voor A11 geen proxyroute); de andere niveaus blijven verplicht.
      const vereist = ruw.code === "A11" ? NIVEAUS.filter((n) => n !== "deepseek_proxy") : NIVEAUS;
      const ontbreekt = vereist.filter((n) => !niveaus.includes(n));
      if (ontbreekt.length > 0) {
        fouten.push(`${waar}: 'niveaus' mist ${ontbreekt.join(", ")}; de gebruiker kiest vrij (besluit AI-VRIJ-1).`);
      }
    }
  }
  if (gezien.size !== AI_FUNCTIECODES.length) {
    fouten.push(`De catalogus heeft ${gezien.size} functies; het contract verwacht er ${AI_FUNCTIECODES.length}.`);
  }
  return fouten;
}

/**
 * De standaardvolgorde van FO §5.1 V2, zonder niveaus die de gebruiker niet heeft ingesteld en
 * zonder niveaus die de functie niet mag gebruiken. Zo bepaalt één functie de volgorde voor de
 * router en de knop (V2, V3).
 */
export function kiesbareNiveaus(functie: AiFunctie, ingesteld: readonly AiNiveau[]): AiNiveau[] {
  return AI_STANDAARDVOLGORDE.filter((n) => ingesteld.includes(n) && functie.niveaus.includes(n));
}

/**
 * De functiecatalogus zoals de repository hem kent (`ai/functies.json`). Eén bron voor de app, de
 * desktop en de tests; het bestand wordt bij de build ingelezen.
 */
export const AI_FUNCTIES: readonly AiFunctie[] = (functiesJson as unknown as Functiecatalogus<AiFunctie>)
  .functies;
