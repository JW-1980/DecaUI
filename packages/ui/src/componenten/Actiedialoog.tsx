import { alsAppFout } from "@boekhouder/contracts";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Dialoog } from "./Dialoog";
import { Knop } from "./Knop";
import { Melding } from "./Status";

/** Een fout met eigen titel en toon; `tekst` mag weg bij een weigering die in de titel al alles zegt. */
export interface ActieFout {
  titel: string;
  tekst?: string;
  toon?: "kritiek" | "aandacht";
}

export interface ActiedialoogProps {
  open: boolean;
  titel: string;
  /** Korte uitleg onder de titel: wat de handeling doet en of zij onomkeerbaar is. */
  tekst?: ReactNode;
  /** Label van de hoofdknop, bijvoorbeeld "Verwijderen" of "Bewaren". */
  bevestigLabel: string;
  /** Label van de knop die sluit zonder iets te doen; standaard "Annuleren". */
  annuleerLabel?: string;
  /** Pictogram in de hoofdknop. */
  bevestigIcoon?: ReactNode;
  /** Een onomkeerbare of gevaarlijke handeling: de hoofdknop krijgt de variant `gevaar`. */
  gevaar?: boolean;
  /** Of de hoofdknop bruikbaar is (bijvoorbeeld een compleet formulier); standaard ja. */
  kanBevestigen?: boolean;
  /**
   * De handeling. Geeft zij een promise terug, dan toont de dialoog zelf *bezig*, vangt zij de fout op en roept zij
   * daarna `onKlaar` aan. Een gewone functie laat bezig en fout aan de aanroeper (`bezig`, `fout`).
   */
  onBevestig: () => unknown;
  /** Sluiten zonder handeling (Annuleren, Escape, de sluitknop of een klik naast de dialoog). */
  onSluit: () => void;
  /** Na een geslaagde handeling die een promise teruggaf. */
  onKlaar?: () => void;
  /** Gecontroleerd: de handeling loopt. De knoppen zijn dan uitgeschakeld en de dialoog sluit niet. */
  bezig?: boolean;
  /**
   * Gecontroleerd: de fout van de laatste poging. Een tekst wordt een kritieke `Melding` met `foutTitel`; een
   * `ActieFout` met `toon: "aandacht"` is een weigering (bijvoorbeeld geen recht) en toont alleen de titel.
   */
  fout?: string | ActieFout | null;
  /** Titel van de foutmelding; standaard "De handeling is mislukt.". */
  foutTitel?: string;
  /** Zet een onbekende fout om naar een Nederlandse melding; standaard de melding van `alsAppFout`. */
  foutTekst?: (fout: unknown) => string;
  /** Formulier of extra inhoud onder de foutmelding. */
  children?: ReactNode;
}

const isPromise = (waarde: unknown): waarde is Promise<unknown> =>
  typeof waarde === "object" && waarde !== null && typeof (waarde as { then?: unknown }).then === "function";

/**
 * Dialoog voor één handeling: bevestigen (verwijderen, intrekken, versturen) of bewaren (een klein formulier). Altijd
 * een vraag, nooit stil. Tijdens *bezig* zijn beide knoppen uitgeschakeld en sluit de dialoog niet; een fout blijft
 * zichtbaar tot de volgende poging. Gebouwd op `Dialoog`.
 */
export function Actiedialoog({
  open,
  titel,
  tekst,
  bevestigLabel,
  annuleerLabel = "Annuleren",
  bevestigIcoon,
  gevaar = false,
  kanBevestigen = true,
  onBevestig,
  onSluit,
  onKlaar,
  bezig: bezigVanBuiten,
  fout: foutVanBuiten,
  foutTitel = "De handeling is mislukt.",
  foutTekst = (f) => alsAppFout(f).melding,
  children,
}: ActiedialoogProps) {
  const [eigenBezig, setEigenBezig] = useState(false);
  const [eigenFout, setEigenFout] = useState<string | null>(null);
  const actief = useRef(true);
  useEffect(() => {
    actief.current = true;
    return () => {
      actief.current = false;
    };
  }, []);
  // Een fout hoort bij één keer openen: wie sluit en opnieuw opent, begint zonder oude melding.
  const sluit = () => {
    setEigenFout(null);
    onSluit();
  };
  const bezig = bezigVanBuiten ?? eigenBezig;
  const ruweFout = foutVanBuiten !== undefined ? foutVanBuiten : eigenFout;
  const fout: ActieFout | null = !ruweFout ? null : typeof ruweFout === "string" ? { titel: foutTitel, tekst: ruweFout } : ruweFout;

  async function bevestig() {
    if (bezig) return;
    const uitkomst = onBevestig();
    if (!isPromise(uitkomst)) return;
    setEigenBezig(true);
    setEigenFout(null);
    try {
      await uitkomst;
      if (actief.current) setEigenBezig(false);
      onKlaar?.();
    } catch (f) {
      if (actief.current) {
        setEigenBezig(false);
        setEigenFout(foutTekst(f));
      }
    }
  }

  return (
    <Dialoog
      open={open}
      onOpenChange={(o) => {
        if (!o && !bezig) sluit();
      }}
      titel={titel}
      ondertitel={tekst}
      voet={
        <>
          <Knop variant="secundair" disabled={bezig} onClick={sluit}>
            {annuleerLabel}
          </Knop>
          <Knop variant={gevaar ? "gevaar" : "primair"} icoon={bevestigIcoon} bezig={bezig} disabled={bezig || !kanBevestigen} onClick={() => void bevestig()}>
            {bevestigLabel}
          </Knop>
        </>
      }
    >
      {fout || children ? (
        <div className="space-y-3">
          {fout ? (
            <Melding toon={fout.toon ?? "kritiek"} titel={fout.titel}>
              {fout.tekst}
            </Melding>
          ) : null}
          {children}
        </div>
      ) : null}
    </Dialoog>
  );
}
