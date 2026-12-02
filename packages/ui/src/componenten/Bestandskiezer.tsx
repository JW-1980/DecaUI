import { forwardRef, useId, useImperativeHandle, useRef, useState, type ChangeEvent, type DragEvent, type ReactNode } from "react";
import { Knop, type KnopProps } from "./Knop";

type DistributiefOmit<T, K extends PropertyKey> = T extends unknown ? Omit<T, K> : never;

/** `capture` van het bestandsveld: `true` laat het toestel kiezen, `environment` is de achtercamera, `user` de voorcamera. */
export type BestandskiezerCapture = boolean | "user" | "environment";

type KnopDeel = DistributiefOmit<
  KnopProps,
  "onClick" | "type" | "onChange" | "kopieerWaarde" | "gekopieerdLabel" | "kopieerFoutLabel" | "kopieerLabel"
>;

export type BestandskiezerProps = KnopDeel & {
  /** Toegestane typen zoals het native `accept` (`image/jpeg,image/png`, `.pdf`); alleen een hint voor het kiesvenster. */
  accept?: string;
  /** Opent op een telefoon direct de camera; zonder deze prop opent het gewone kiesvenster. */
  capture?: BestandskiezerCapture;
  /** Meer dan één bestand tegelijk. */
  multiple?: boolean;
  /**
   * Krijgt de gekozen bestanden (als gewone lijst, nooit leeg). Annuleert de gebruiker het kiesvenster,
   * dan wordt dit niet aangeroepen. Controle op type en grootte blijft bij de aanroeper: `accept` is alleen een hint.
   */
  onKies: (bestanden: File[]) => void;
  /**
   * Toon een sleepgebied om de knop heen: bestanden kunnen erop worden losgelaten. Het gebied zelf is niet
   * focusbaar; met het toetsenbord blijft de knop de bediening. `true` geeft de standaardtekst, een object een
   * eigen `tekst` (in rust) en `loslaatTekst` (tijdens het slepen). Zonder `multiple` telt alleen het eerste bestand.
   */
  sleepgebied?: boolean | { tekst?: ReactNode; loslaatTekst?: ReactNode };
};

/** Wat een ouder via `ref` kan doen. */
export interface BestandskiezerHandvat {
  /** De knop zelf (voor focus). */
  knop: HTMLButtonElement | null;
  /** Opent het kiesvenster zonder klik op de knop. */
  open: () => void;
}

/**
 * Een bestand van de computer of telefoon kiezen met een gewone {@link Knop} (alle props van Knop gelden:
 * `variant`, `icoon`, `alleenIcoon`, `bezig`, `disabled`, `breed`, `aria-label`, enz.). De knop opent een verborgen
 * `<input type="file">`; alleen de knop is focusbaar en heeft de naam, het invoerveld zit buiten de tabvolgorde en
 * buiten de toegankelijkheidsboom. Na elke keuze wordt de waarde van het veld geleegd, zodat hetzelfde bestand
 * opnieuw gekozen kan worden (bijvoorbeeld na een afgekeurde foto). Het component bewaart niets en boekt niets.
 */
export const Bestandskiezer = forwardRef<BestandskiezerHandvat, BestandskiezerProps>(function Bestandskiezer(
  { accept, capture, multiple = false, onKies, disabled, bezig, sleepgebied, ...knop },
  ref,
) {
  const veld = useRef<HTMLInputElement>(null);
  const knopRef = useRef<HTMLButtonElement>(null);
  useImperativeHandle(ref, () => ({
    get knop() {
      return knopRef.current;
    },
    open: () => veld.current?.click(),
  }));

  const statusId = useId();
  const [sleept, setSleept] = useState(false);
  const [melding, setMelding] = useState("");
  const diepte = useRef(0);
  const uit = Boolean(disabled || bezig);

  function bijKeuze(e: ChangeEvent<HTMLInputElement>) {
    // Eerst kopiëren: de FileList is live en wordt leeg zodra de waarde wordt gereset.
    const bestanden = Array.from(e.target.files ?? []);
    e.target.value = "";
    if (bestanden.length > 0) onKies(bestanden);
  }

  const veldEnKnop = (
    <>
      <input
        ref={veld}
        type="file"
        hidden
        tabIndex={-1}
        aria-hidden="true"
        accept={accept}
        capture={capture === undefined || capture === false ? undefined : capture}
        multiple={multiple}
        disabled={disabled || bezig}
        data-bestandskiezer-veld=""
        onChange={bijKeuze}
      />
      <Knop {...(knop as KnopProps)} ref={knopRef} disabled={disabled} bezig={bezig} onClick={() => veld.current?.click()} />
    </>
  );
  if (!sleepgebied) return veldEnKnop;

  const teksten = typeof sleepgebied === "object" ? sleepgebied : {};
  const heeftBestanden = (e: DragEvent) => Array.from(e.dataTransfer?.types ?? []).includes("Files");
  const opBinnen = (e: DragEvent<HTMLDivElement>) => {
    if (uit || !heeftBestanden(e)) return;
    e.preventDefault();
    diepte.current += 1;
    setSleept(true);
  };
  const opBoven = (e: DragEvent<HTMLDivElement>) => {
    if (uit || !heeftBestanden(e)) return;
    e.preventDefault();
    e.dataTransfer.dropEffect = "copy";
  };
  const opBuiten = () => {
    diepte.current = Math.max(0, diepte.current - 1);
    if (diepte.current === 0) setSleept(false);
  };
  const opLos = (e: DragEvent<HTMLDivElement>) => {
    if (uit) return;
    e.preventDefault();
    diepte.current = 0;
    setSleept(false);
    const alle = Array.from(e.dataTransfer?.files ?? []);
    const bestanden = multiple ? alle : alle.slice(0, 1);
    if (bestanden.length === 0) return;
    setMelding(bestanden.length === 1 ? `Bestand ontvangen: ${bestanden[0]?.name ?? ""}` : `${bestanden.length} bestanden ontvangen`);
    onKies(bestanden);
  };

  return (
    <div
      data-sleepgebied=""
      data-sleept={sleept ? "" : undefined}
      onDragEnter={opBinnen}
      onDragOver={opBoven}
      onDragLeave={opBuiten}
      onDrop={opLos}
      className={`flex flex-col items-center justify-center gap-3 rounded-lg border-2 border-dashed p-6 text-center transition-colors ${
        uit
          ? "border-outline-variant bg-disabled-vlak text-on-disabled"
          : sleept
            ? "border-primary bg-surface-container-low text-primary"
            : "border-outline bg-surface-container-lowest text-on-surface-variant"
      }`}
    >
      <p aria-hidden="true" className="m-0 text-body-md">
        {sleept ? (teksten.loslaatTekst ?? "Laat los om toe te voegen") : (teksten.tekst ?? (multiple ? "Sleep bestanden hierheen of" : "Sleep een bestand hierheen of"))}
      </p>
      {veldEnKnop}
      <p id={statusId} role="status" className="sr-only">
        {melding}
      </p>
    </div>
  );
});
