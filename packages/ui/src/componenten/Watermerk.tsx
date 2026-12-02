/**
 * Een watermerk op een document (besluit WATERMERK-1, 05-11-2026; FUNCTIONEEL-DESIGN §5.15).
 *
 * Twee soorten, met een bewust verschil in zichtbaarheid:
 * - **digitaal**: zichtbaar in het digitale document — op het scherm, in een PDF die uit het
 *   afdrukvenster komt en op papier;
 * - **fysiek**: alleen zichtbaar in de afdruk (papier en de PDF uit het afdrukvenster), nooit op het
 *   scherm.
 *
 * Het component rendert twee lagen, elk voor één medium:
 * - de **schermlaag** staat `absolute` in het document zelf (de aanroeper zet daar een `relative`
 *   omheen), zodat het watermerk op het scherm niet over de werkbalk valt;
 * - de **afdrukglaag** staat `fixed`, met de bedoeling dat de browser haar op elke afgedrukte pagina
 *   herhaalt. In `apps/web/e2e/watermerk.spec.ts` is in een echte Chromium gemeten dat de laag in
 *   printmedia `fixed` staat en dat een lang rapport een PDF met meer dan één pagina oplevert; dat de
 *   browser haar op elke pagina ook tekent, is een eigenschap van Chromium en niet apart aangetoond.
 *
 * De kleur is bewust zwart en niet een thematoken: een document houdt ook in het donkere thema een
 * wit vel (`packages/ui/src/tokens.css`, `.rapportdocument`), en een watermerk in de kleur van het
 * schermthema zou daar onzichtbaar worden. De laag staat op 6 cm van boven en draait de andere kant
 * op (+30°) dan het statuswatermerk CONCEPT (−30°), zodat de twee niet op elkaar liggen en de
 * gebruikerstekst niet voor een statusmerkteken kan doorgaan. De lage dekking (10% op het scherm, 8%
 * in de afdruk) is wat de cijfers eronder leesbaar houdt; de plaatsing alleen is daarvoor niet
 * genoeg bij een lange tekst.
 *
 * Het component bevat zelf geen taal: de tekst komt van de aanroeper, zodat de i18n-laag van de app
 * de enige bron blijft (I10).
 */

/** Welk watermerk de gebruiker kiest. */
export type WatermerkSoort = "geen" | "digitaal" | "fysiek";

/** De keuze van de gebruiker: de tekst en het soort watermerk. */
export interface WatermerkOptie {
  /** De tekst op het document; lege tekst betekent geen watermerk. */
  tekst: string;
  soort: WatermerkSoort;
}

/** De standaard: geen watermerk. */
export const GEEN_WATERMERK: WatermerkOptie = { tekst: "", soort: "geen" };

/** Haalt onzichtbare sturingstekens weg (Unicode-categorie C), begrensd zodat een lange waarde niet hangt. */
function zonderSturingstekens(tekst: string): string {
  let schoon = "";
  for (const teken of tekst) {
    if (schoon.length >= 120) break;
    schoon += /\p{C}/u.test(teken) ? " " : teken;
  }
  return schoon;
}

/** De tekst die werkelijk op het document komt; `null` als er niets te tonen is. */
export function watermerkTekst(watermerk: WatermerkOptie): string | null {
  const tekst = zonderSturingstekens(watermerk.tekst).trim();
  return watermerk.soort === "geen" || tekst === "" ? null : tekst;
}

/**
 * Is het watermerk in dit medium zichtbaar? Op het scherm alleen een digitaal watermerk; in de
 * afdruk (papier en de PDF uit het afdrukvenster) elk watermerk dat de gebruiker koos.
 */
export function watermerkZichtbaar(watermerk: WatermerkOptie, medium: "scherm" | "afdruk"): boolean {
  if (watermerkTekst(watermerk) === null) return false;
  return medium === "afdruk" || watermerk.soort === "digitaal";
}

const LAAGSTIJL = "pointer-events-none inset-0 z-10 flex items-start justify-center overflow-hidden pt-[6cm]";
const HERHAALSTIJL = "pointer-events-none inset-0 z-10 grid grid-cols-2 gap-10 overflow-hidden p-12";
const TEKSTSTIJL =
  "max-w-[92vw] select-none break-words text-center text-[clamp(2.5rem,9vw,5rem)] font-bold uppercase leading-none tracking-[0.15em] text-black opacity-10 [transform:rotate(30deg)] print:max-w-none print:text-[72px] print:opacity-[0.08]";
const HERHAALTEKSTSTIJL =
  "select-none text-center text-[clamp(1.25rem,4vw,2.5rem)] font-bold uppercase leading-none tracking-[0.15em] text-black opacity-10 [transform:rotate(30deg)] print:text-[40px] print:opacity-[0.08]";

export interface WatermerkProps {
  watermerk: WatermerkOptie;
  /** Herhaalt de tekst over de hele pagina in plaats van één keer in het midden. */
  herhaal?: boolean;
  /** Alleen in de afdruk, ook als het soort `digitaal` is. */
  alleenAfdruk?: boolean;
}

/**
 * Het watermerk als laag over het document. Zonder tekst of met soort `geen` rendert het niets:
 * er staat dan geen lege laag in de afdruk. De laag vangt geen klikken (`pointer-events-none`) en is
 * altijd decoratief (`aria-hidden`), zodat een schermlezer het niet als inhoud voorleest.
 */
export function Watermerk({ watermerk, herhaal = false, alleenAfdruk = false }: WatermerkProps) {
  const tekst = watermerkTekst(watermerk);
  if (tekst === null) return null;
  const opScherm = !alleenAfdruk && watermerkZichtbaar(watermerk, "scherm");
  const laag = (medium: "scherm" | "afdruk") => (
    <div
      data-watermerk={watermerk.soort}
      data-watermerk-medium={medium}
      data-watermerk-herhaal={herhaal ? "" : undefined}
      aria-hidden="true"
      className={`${herhaal ? HERHAALSTIJL : LAAGSTIJL} ${medium === "scherm" ? "absolute print:hidden" : `fixed hidden ${herhaal ? "print:grid" : "print:flex"}`}`}
    >
      {herhaal
        ? Array.from({ length: 6 }, (_, i) => (
            <span key={i} className={HERHAALTEKSTSTIJL}>
              {tekst}
            </span>
          ))
        : <span className={TEKSTSTIJL}>{tekst}</span>}
    </div>
  );
  return (
    <>
      {opScherm ? laag("scherm") : null}
      {laag("afdruk")}
      {opScherm ? <span className="sr-only">Watermerk: {tekst}</span> : null}
    </>
  );
}
