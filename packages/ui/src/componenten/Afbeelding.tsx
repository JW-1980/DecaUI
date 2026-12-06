import { ImageOff, RotateCw } from "lucide-react";
import { useState, type ReactNode } from "react";

/** `vrij`: geen vast kader; het beeld houdt zijn eigen verhouding (QR-code, schermafbeelding). */
export type AfbeeldingVerhouding = "16/9" | "4/3" | "1/1" | "3/1" | "3/4" | "vrij";

interface AfbeeldingBasis {
  /** Bron: een adres, data-URI of object-URL. Zonder bron staat meteen de terugval. */
  src?: string | null;
  /** Vaste verhouding van het kader; het kader verspringt niet tijdens laden. Standaard `16/9`. */
  verhouding?: AfbeeldingVerhouding;
  /** `bedek` (cover, standaard) snijdt bij; `bevat` (contain) toont het hele beeld, zoals een logo. */
  pasIn?: "bedek" | "bevat";
  /** Intrinsieke maat in pixels (reserveert ruimte); optioneel naast de verhouding. */
  breedte?: number;
  hoogte?: number;
  /** `lui` (standaard) of `direct` (bovenaan de pagina). */
  laden?: "lui" | "direct";
  /** Met bijschrift wordt het een `<figure>` met `<figcaption>`. */
  bijschrift?: ReactNode;
  /** Eigen inhoud bij een laadfout of zonder bron; standaard een neutraal vlak met pictogram en tekst. */
  terugval?: ReactNode;
  /** Toon bij een laadfout de knop *Opnieuw proberen*. Standaard aan. */
  herstelbaar?: boolean;
  /** Afgeronde hoeken. Standaard aan. */
  afgerond?: boolean;
  className?: string;
}

/**
 * Een betekenisvol beeld vraagt een alternatieve tekst; een puur decoratief beeld zegt dat expliciet
 * met `decoratief` (dan `alt=""` en buiten de leesvolgorde). Een lege `alt` zonder `decoratief` is
 * een fout: TypeScript weigert het en de component gooit een fout.
 */
export type AfbeeldingProps = AfbeeldingBasis & ({ alt: string; decoratief?: false } | { decoratief: true; alt?: never });

const verhoudingStijl: Record<AfbeeldingVerhouding, string> = {
  "16/9": "aspect-video",
  "4/3": "aspect-[4/3]",
  "1/1": "aspect-square",
  "3/1": "aspect-[3/1]",
  "3/4": "aspect-[3/4]",
  vrij: "",
};

/**
 * Afbeelding (catalogus `afbeelding`, standaardvariant *Terugval met herstel* uit keuze.json): een
 * beeld in een vast kader met `object-fit`, verplichte alternatieve tekst en een terugval met tekst
 * en een herstelactie als het beeld niet laadt.
 */
export function Afbeelding(props: AfbeeldingProps) {
  const {
    src,
    verhouding = "16/9",
    pasIn = "bedek",
    breedte,
    hoogte,
    laden = "lui",
    bijschrift,
    terugval,
    herstelbaar = true,
    afgerond = true,
    className = "",
  } = props;
  const [fout, setFout] = useState(false);
  const [poging, setPoging] = useState(0);
  const decoratief = props.decoratief === true;
  const alt = decoratief ? "" : (props.alt ?? "");
  if (!decoratief && alt.trim() === "") {
    throw new Error("Afbeelding: geef een alternatieve tekst (alt) of zet decoratief.");
  }
  const zonderBron = !src;
  const toonTerugval = fout || zonderBron;

  const vrij = verhouding === "vrij";
  // Vrij: geen vlak en geen vaste verhouding; alleen de terugval krijgt een vlak met een minimale hoogte.
  const kader = vrij
    ? `relative inline-block max-w-full overflow-hidden align-top ${afgerond ? "rounded-lg" : ""}`
    : `relative block w-full overflow-hidden bg-surface-container ${verhoudingStijl[verhouding]} ${afgerond ? "rounded-lg" : ""}`;
  const beeld = toonTerugval ? (
    <span
      className={`anim-tip flex flex-col items-center justify-center gap-2 p-3 text-center text-body-sm text-on-surface-variant ${
        vrij ? "min-h-24 min-w-40 bg-surface-container" : "absolute inset-0"
      }`}
      role={decoratief ? undefined : "img"}
      aria-label={decoratief ? undefined : `${alt} (${zonderBron ? "geen afbeelding beschikbaar" : "afbeelding kon niet worden geladen"})`}
      aria-hidden={decoratief ? true : undefined}
      data-terugval=""
    >
      {terugval ?? (
        <>
          <ImageOff size={24} aria-hidden="true" />
          <span aria-hidden="true">{zonderBron ? "Geen afbeelding" : "Afbeelding niet geladen"}</span>
        </>
      )}
    </span>
  ) : (
    <img
      key={poging}
      src={src ?? undefined}
      alt={alt}
      width={breedte}
      height={hoogte}
      loading={laden === "lui" ? "lazy" : "eager"}
      decoding="async"
      onError={() => setFout(true)}
      data-verhouding={vrij ? "vrij" : undefined}
      className={vrij ? "block h-auto max-w-full" : `absolute inset-0 size-full ${pasIn === "bevat" ? "object-contain" : "object-cover"}`}
    />
  );
  const herstel =
    fout && herstelbaar && !zonderBron ? (
      <button
        type="button"
        onClick={() => {
          setFout(false);
          setPoging((p) => p + 1);
        }}
        className="absolute right-1 bottom-1 inline-flex min-h-11 items-center gap-1 rounded-md bg-surface-container-lowest px-3 text-label-md text-primary ring-1 ring-outline-variant hover:bg-surface-container-low focus-visible:outline-2 focus-visible:outline-secondary"
      >
        <RotateCw size={14} aria-hidden="true" />
        Opnieuw proberen
      </button>
    ) : null;

  const inhoud = (
    <span className={kader}>
      {beeld}
      {herstel}
    </span>
  );
  if (bijschrift) {
    return (
      <figure className={`m-0 ${className}`}>
        {inhoud}
        <figcaption className="mt-2 text-body-sm text-on-surface-variant">{bijschrift}</figcaption>
      </figure>
    );
  }
  return <span className={`block ${className}`}>{inhoud}</span>;
}
