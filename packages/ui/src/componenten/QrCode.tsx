import qrcode from "qrcode-generator";
import { useMemo } from "react";

/**
 * De donkere modules van een QR-code voor `tekst` (foutcorrectie M), of `null` als de tekst niet in een QR-code past
 * (meer dan 2.331 bytes). Bibliotheek: `qrcode-generator` (MIT, zonder afhankelijkheden, onderhouden; dezelfde als in
 * `apps/web`). De code wordt in de browser gemaakt: de tekst, bijvoorbeeld een koppelcode, verlaat het apparaat niet.
 */
export function maakQrModules(tekst: string): boolean[][] | null {
  try {
    const qr = qrcode(0, "M");
    qr.addData(tekst);
    qr.make();
    const n = qr.getModuleCount();
    return Array.from({ length: n }, (_, rij) => Array.from({ length: n }, (_, kolom) => qr.isDark(rij, kolom)));
  } catch {
    return null;
  }
}

/** Eén SVG-pad: per rij een rechthoek voor elke aaneengesloten reeks donkere modules. */
export function qrPad(modules: boolean[][]): string {
  const delen: string[] = [];
  modules.forEach((rij, y) => {
    let x = 0;
    while (x < rij.length) {
      if (!rij[x]) {
        x += 1;
        continue;
      }
      const begin = x;
      while (x < rij.length && rij[x]) x += 1;
      delen.push(`M${begin} ${y}h${x - begin}v1h-${x - begin}z`);
    }
  });
  return delen.join("");
}

/** De stille zone van vier modules die de QR-norm vraagt. */
const STILLE_ZONE = 4;

export interface QrCodeProps {
  /** De tekst of URL in de code. */
  waarde: string;
  /** Beschrijvende naam voor een schermlezer: het doel ("QR-code om het andere apparaat te koppelen"), nooit de waarde zelf. */
  label: string;
  /** Zijde in pixels (standaard 176). Het vierkant krimpt mee met de beschikbare breedte; onder ongeveer 160 px wordt scannen moeilijk. */
  grootte?: number;
  className?: string;
}

/**
 * QR-code als SVG, altijd zwart op wit met een witte stille zone van vier modules binnen het vierkant, ook in een donker
 * thema: scanners hebben dat contrast nodig. De gegevens horen ook als tekst naast de code te staan (zie `Vergelijkcode`),
 * want niet iedereen kan scannen. Past de waarde niet in een QR-code, dan staat er een melding in plaats van niets.
 */
export function QrCode({ waarde, label, grootte = 176, className = "" }: QrCodeProps) {
  const modules = useMemo(() => maakQrModules(waarde), [waarde]);
  if (!modules) {
    return (
      <p role="alert" className={`text-body-md text-status-kritiek-tekst ${className}`.trim()}>
        Deze gegevens zijn te lang voor een QR-code. Gebruik de code als tekst.
      </p>
    );
  }
  const zijde = modules.length + 2 * STILLE_ZONE;
  return (
    <svg
      role="img"
      aria-label={label}
      data-qrcode=""
      viewBox={`${-STILLE_ZONE} ${-STILLE_ZONE} ${zijde} ${zijde}`}
      shapeRendering="crispEdges"
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: `min(100%, ${grootte}px)`, aspectRatio: "1 / 1", height: "auto" }}
      className={`block rounded border border-outline-variant bg-white ${className}`.trim()}
    >
      <rect x={-STILLE_ZONE} y={-STILLE_ZONE} width={zijde} height={zijde} fill="#ffffff" />
      <path d={qrPad(modules)} fill="#000000" />
    </svg>
  );
}
