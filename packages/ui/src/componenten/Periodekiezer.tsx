import { Lock } from "lucide-react";
import { useId, type ReactNode } from "react";
import { Keuzelijst, type KeuzelijstOptie } from "./Invoer";
import { Statuslabel } from "./Status";

/** De stand van een boekjaar zoals de administratie hem kent. */
export type PeriodeStatus = "lopend" | "open" | "afgesloten";

/** Een boekjaar dat de aanroeper aanlevert; het component verzint geen jaren. */
export interface PeriodeJaarOptie {
  jaar: number;
  status?: PeriodeStatus;
  /** Eigen label in de keuzelijst; zonder label toont het component het jaar en de status. */
  label?: string;
  uitgeschakeld?: boolean;
}

export type PeriodeSoort = "jaar" | "maand" | "tijdvak";

export type TijdvakSoort = "maand" | "kwartaal" | "jaar";

export interface PeriodeTijdvak {
  soort: TijdvakSoort;
  /** Maandnummer (1-12) of kwartaalnummer (1-4); niet nodig bij een tijdvak per jaar. */
  nummer?: number;
}

export interface PeriodeWaarde {
  jaar: number;
  maand?: number;
  tijdvak?: PeriodeTijdvak;
}

export interface PeriodekiezerProps {
  /** Wat er gekozen wordt: alleen het boekjaar, jaar met maand, of het btw-tijdvak. */
  soort?: PeriodeSoort;
  waarde: PeriodeWaarde;
  onWijzig: (waarde: PeriodeWaarde) => void;
  /** De boekjaren uit de administratie, in de volgorde die de aanroeper wenst. */
  jaren: PeriodeJaarOptie[];
  label: string;
  hulptekst?: ReactNode;
  /** Nederlandse foutmelding; bij meerdere velden geldt zij voor de hele groep. */
  fout?: string | null;
  uitgeschakeld?: boolean;
  /** Toont onder de keuze of het jaar lopend, open of afgesloten is. Standaard aan. */
  toonStatus?: boolean;
  jaarLabel?: string;
  maandLabel?: string;
  tijdvakSoortLabel?: string;
  kwartaalLabel?: string;
  /** Toegestane tijdvaksoorten; standaard maand, kwartaal en jaar. */
  tijdvakSoorten?: readonly TijdvakSoort[];
  className?: string;
}

const MAANDEN = [
  "januari",
  "februari",
  "maart",
  "april",
  "mei",
  "juni",
  "juli",
  "augustus",
  "september",
  "oktober",
  "november",
  "december",
] as const;

const STATUS_TEKST: Record<PeriodeStatus, string> = {
  lopend: "Lopend boekjaar",
  open: "Open boekjaar",
  afgesloten: "Afgesloten boekjaar",
};

const STATUS_ACHTERVOEGSEL: Record<PeriodeStatus, string> = {
  lopend: " (lopend)",
  open: " (open)",
  afgesloten: " (afgesloten)",
};

const TIJDVAK_LABEL: Record<TijdvakSoort, string> = {
  maand: "Per maand",
  kwartaal: "Per kwartaal",
  jaar: "Per jaar",
};

function maandOpties(): KeuzelijstOptie[] {
  return MAANDEN.map((naam, index) => ({ waarde: String(index + 1), label: naam }));
}

function kwartaalOpties(): KeuzelijstOptie[] {
  return [1, 2, 3, 4].map((nummer) => ({ waarde: String(nummer), label: `${nummer}e kwartaal` }));
}

/** Het aantal tijdvakken in een jaar voor de gekozen soort. */
function tijdvakOpties(soort: TijdvakSoort): KeuzelijstOptie[] {
  if (soort === "maand") return maandOpties();
  if (soort === "kwartaal") return kwartaalOpties();
  return [];
}

/**
 * Kiest een periode van de administratie: een boekjaar, een maand of een btw-tijdvak.
 *
 * De jaren komen volledig van de aanroeper (`jaren`); dit component maakt geen boekjaren, tijdvakken
 * of grenzen. Het is gecontroleerd: `waarde` bepaalt de keuze en elke wijziging gaat in één keer als
 * getypte `PeriodeWaarde` naar `onWijzig`. Op 320 px staan de velden onder elkaar; vanaf `sm` ernaast.
 * De keuzelijsten zijn de bestaande `Keuzelijst`, zodat label, hulp, fout en het 44px-aanraakdoel
 * gelijk blijven aan de andere formulieren.
 */
export function Periodekiezer({
  soort = "jaar",
  waarde,
  onWijzig,
  jaren,
  label,
  hulptekst,
  fout,
  uitgeschakeld = false,
  toonStatus = true,
  jaarLabel = "Jaar",
  maandLabel = "Maand",
  tijdvakSoortLabel = "Soort tijdvak",
  kwartaalLabel = "Kwartaal",
  tijdvakSoorten = ["maand", "kwartaal", "jaar"],
  className = "",
}: PeriodekiezerProps) {
  const id = useId();
  const hulpId = hulptekst ? `${id}-hulp` : null;
  const foutId = fout ? `${id}-fout` : null;
  const groepBeschrijving = [hulpId, foutId].filter(Boolean).join(" ") || undefined;

  const gekozenJaar = jaren.find((optie) => optie.jaar === waarde.jaar);
  const gekozenStatus = gekozenJaar?.status;

  const jaarOpties: KeuzelijstOptie[] = jaren.map((optie) => ({
    waarde: String(optie.jaar),
    label: optie.label ?? `${optie.jaar}${optie.status ? STATUS_ACHTERVOEGSEL[optie.status] : ""}`,
    uitgeschakeld: optie.uitgeschakeld,
  }));

  const statusRegel =
    toonStatus && gekozenStatus ? (
      <p className="mt-2 flex flex-wrap items-center gap-2 text-body-sm text-on-surface-variant" data-periode-status="">
        <Statuslabel
          toon={gekozenStatus === "lopend" ? "info" : "neutraal"}
          icoon={gekozenStatus === "afgesloten" ? <Lock size={14} aria-hidden="true" /> : undefined}
          live
        >
          {STATUS_TEKST[gekozenStatus]}
        </Statuslabel>
        <span>
          Boekjaar {waarde.jaar}
        </span>
      </p>
    ) : null;

  const jaarVeld = (
    <Keuzelijst
      label={soort === "jaar" ? label : jaarLabel}
      opties={jaarOpties}
      value={String(waarde.jaar)}
      disabled={uitgeschakeld}
      hulptekst={soort === "jaar" ? hulptekst : undefined}
      fout={soort === "jaar" ? fout : undefined}
      aria-describedby={soort === "jaar" ? undefined : groepBeschrijving}
      onChange={(e) => onWijzig({ ...waarde, jaar: Number(e.target.value) })}
    />
  );

  if (soort === "jaar") {
    return (
      <div className={className}>
        {jaarVeld}
        {statusRegel}
      </div>
    );
  }

  const maandVeld =
    soort === "maand" ? (
      <Keuzelijst
        label={maandLabel}
        opties={maandOpties()}
        leegLabel={waarde.maand === undefined ? "Kies een maand" : undefined}
        value={waarde.maand === undefined ? "" : String(waarde.maand)}
        disabled={uitgeschakeld}
        aria-describedby={groepBeschrijving}
        onChange={(e) => {
          const gekozen = e.target.value;
          onWijzig({ ...waarde, maand: gekozen === "" ? undefined : Number(gekozen) });
        }}
      />
    ) : null;

  const tijdvakSoort = waarde.tijdvak?.soort;
  const tijdvakSoortOpties: KeuzelijstOptie[] = tijdvakSoorten.map((waardeSoort) => ({
    waarde: waardeSoort,
    label: TIJDVAK_LABEL[waardeSoort],
  }));
  if (tijdvakSoort && !tijdvakSoorten.includes(tijdvakSoort)) {
    tijdvakSoortOpties.unshift({ waarde: tijdvakSoort, label: TIJDVAK_LABEL[tijdvakSoort] });
  }

  const tijdvakVelden =
    soort === "tijdvak" ? (
      <>
        <Keuzelijst
          label={tijdvakSoortLabel}
          opties={tijdvakSoortOpties}
          leegLabel={tijdvakSoort ? undefined : "Kies een tijdvak"}
          value={tijdvakSoort ?? ""}
          disabled={uitgeschakeld}
          aria-describedby={groepBeschrijving}
          onChange={(e) => {
            const gekozen = e.target.value;
            if (gekozen === "") {
              onWijzig({ ...waarde, tijdvak: undefined });
              return;
            }
            if (gekozen !== "maand" && gekozen !== "kwartaal" && gekozen !== "jaar") return;
            onWijzig({ ...waarde, tijdvak: { soort: gekozen } });
          }}
        />
        {tijdvakSoort === "maand" || tijdvakSoort === "kwartaal" ? (
          <Keuzelijst
            label={tijdvakSoort === "maand" ? maandLabel : kwartaalLabel}
            opties={tijdvakOpties(tijdvakSoort)}
            leegLabel={waarde.tijdvak?.nummer === undefined ? (tijdvakSoort === "maand" ? "Kies een maand" : "Kies een kwartaal") : undefined}
            value={waarde.tijdvak?.nummer === undefined ? "" : String(waarde.tijdvak.nummer)}
            disabled={uitgeschakeld}
            aria-describedby={groepBeschrijving}
            onChange={(e) => {
              const gekozen = e.target.value;
              onWijzig({
                ...waarde,
                tijdvak: {
                  soort: tijdvakSoort,
                  nummer: gekozen === "" ? undefined : Number(gekozen),
                },
              });
            }}
          />
        ) : null}
      </>
    ) : null;

  return (
    <fieldset className={`min-w-0 border-0 p-0 ${className}`.trim()}>
      <legend className="mb-1 text-title-md text-on-surface">{label}</legend>
      {hulptekst ? (
        <p id={hulpId ?? undefined} className="mb-3 text-body-sm text-on-surface-variant">
          {hulptekst}
        </p>
      ) : null}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {jaarVeld}
        {maandVeld}
        {tijdvakVelden}
      </div>
      {fout ? (
        <p id={foutId ?? undefined} role="alert" className="mt-2 text-body-sm text-status-kritiek-tekst">
          {fout}
        </p>
      ) : null}
      {statusRegel}
    </fieldset>
  );
}
