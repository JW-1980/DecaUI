import { Plus, Trash2 } from "lucide-react";
import type { ReactNode } from "react";
import { Bedragveld, Getalveld } from "./Bedragveld";
import { Invoerveld, Keuzelijst, type KeuzelijstOptie } from "./Invoer";
import { Knop } from "./Knop";
import { OnbekendWaarde } from "./OnbekendWaarde";
import { regelLabel } from "./Regeltabel";
import { Melding } from "./Status";
import { Tabel, TabelCel, TabelKop, TabelRij, TabelScroller, TabelSkelet } from "./Tabel";
import { Laden, TabelLeeg } from "./Toestanden";

export type InvoerrasterKolomSoort = "tekst" | "aantal" | "bedrag" | "keuze" | "alleenTonen";

export interface InvoerrasterRegel {
  /** Stabiele sleutel per regel. */
  id: string;
  /** De waarden per kolomsleutel; bedragen en aantallen blijven tekst (I1). */
  waarden: Record<string, string>;
}

export interface InvoerrasterKolom {
  sleutel: string;
  label: string;
  soort: InvoerrasterKolomSoort;
  /** CSS-breedte van de kolom; alleen op de kopregel, zodat de kaartweergave op 320 px vrij blijft. */
  breedte?: string;
  /** Opties voor `soort: "keuze"`. */
  opties?: KeuzelijstOptie[];
  /** Lege optie boven een keuzelijst. */
  leegLabel?: string;
  /** Maximum aantal decimalen voor `aantal` en `bedrag`; standaard de waarde van het veld. */
  decimalen?: number;
  placeholder?: string;
  /** Eigen weergave voor `alleenTonen`; zonder deze functie toont het raster de ruwe tekst. */
  toon?: (waarde: string, regel: InvoerrasterRegel) => ReactNode;
}

export interface InvoerrasterProps {
  /** Toegankelijke naam van de tabel en het scrollgebied. */
  caption: string;
  kolommen: InvoerrasterKolom[];
  regels: InvoerrasterRegel[];
  onWijzig: (id: string, sleutel: string, waarde: string) => void;
  onToevoegen?: () => void;
  toevoegenLabel?: string;
  onVerwijderen?: (id: string, regel: InvoerrasterRegel) => void;
  verwijderLabel?: (regel: InvoerrasterRegel, nummer: number) => string;
  /** Fout per cel: `fouten[regelId][kolomsleutel]`. */
  fouten?: Record<string, Record<string, string>>;
  /** De totaalregel uit de rekenkern; het raster rekent niets zelf (I5). */
  totaal?: ReactNode;
  /** Afgesloten periode (I4): cellen worden tekst en toevoegen/verwijderen verdwijnt. */
  alleenLezen?: boolean | string;
  /** Zet de invoervelden uit, bijvoorbeeld tijdens opslaan. */
  uitgeschakeld?: boolean;
  laden?: boolean;
  /** Fout bij het laden of opslaan; verbergt de tabel en toont één melding. */
  fout?: string | null;
  leegTekst?: string;
  className?: string;
}

function standaardVerwijderLabel(kolommen: InvoerrasterKolom[], regel: InvoerrasterRegel, nummer: number): string {
  const eersteTekst = kolommen.find((kolom) => kolom.soort === "tekst");
  const tekst = eersteTekst ? regel.waarden[eersteTekst.sleutel]?.trim() : "";
  return `Regel ${nummer} verwijderen${tekst ? `: ${tekst}` : ""}`;
}

function bepaalVeld(
  kolom: InvoerrasterKolom,
  regel: InvoerrasterRegel,
  nummer: number,
  waarde: string,
  fout: string | null,
  uitgeschakeld: boolean,
  onWijzig: InvoerrasterProps["onWijzig"],
): ReactNode {
  const label = regelLabel(kolom.label, nummer);
  const wijzig = (nieuweWaarde: string) => onWijzig(regel.id, kolom.sleutel, nieuweWaarde);

  switch (kolom.soort) {
    case "tekst":
      return (
        <Invoerveld
          label={label}
          labelZichtbaar={false}
          value={waarde}
          onChange={(e) => wijzig(e.target.value)}
          placeholder={kolom.placeholder}
          disabled={uitgeschakeld}
          fout={fout}
        />
      );
    case "aantal":
      return (
        <Getalveld
          label={label}
          labelZichtbaar={false}
          waarde={waarde}
          onWijzig={wijzig}
          decimalen={kolom.decimalen}
          placeholder={kolom.placeholder}
          disabled={uitgeschakeld}
          fout={fout}
        />
      );
    case "bedrag":
      return (
        <Bedragveld
          label={label}
          labelZichtbaar={false}
          waarde={waarde}
          onWijzig={wijzig}
          decimalen={kolom.decimalen}
          placeholder={kolom.placeholder}
          disabled={uitgeschakeld}
          fout={fout}
        />
      );
    case "keuze":
      return (
        <Keuzelijst
          label={label}
          labelZichtbaar={false}
          opties={kolom.opties ?? []}
          leegLabel={kolom.leegLabel}
          value={waarde}
          onChange={(e) => wijzig(e.target.value)}
          disabled={uitgeschakeld}
          fout={fout}
        />
      );
    case "alleenTonen":
      return null;
  }
}

/**
 * Tabel met bewerkbare regels (factuurregels, memoriaal, budget, betaalrun). De kolommen bepalen per
 * cel welk bestaand veld er staat: `Invoerveld`, `Getalveld`, `Bedragveld` of `Keuzelijst`; een
 * `alleenTonen`-kolom is tekst. Bedragen en aantallen blijven tekst, zodat het raster nooit zelf
 * rekent (I1, I5); de totaalregel komt kant-en-klaar uit de rekenkern.
 *
 * De tabel is de bestaande `Tabel` met `variant="kaarten"`: op 320 px wordt elke regel een kaart met
 * de kolomnaam vóór de waarde, op een breder scherm staat de vaste kopregel. Elke cel heeft een
 * unieke verborgen naam (`Omschrijving, regel 2`) en een fout per cel krijgt `aria-invalid` en
 * `aria-describedby` via het veld. Zonder regels toont het raster een lege toestand.
 */
export function Invoerraster({
  caption,
  kolommen,
  regels,
  onWijzig,
  onToevoegen,
  toevoegenLabel = "Regel toevoegen",
  onVerwijderen,
  verwijderLabel,
  fouten,
  totaal,
  alleenLezen = false,
  uitgeschakeld = false,
  laden = false,
  fout,
  leegTekst = "Nog geen regels.",
  className = "",
}: InvoerrasterProps) {
  const acties = Boolean(onVerwijderen) && !alleenLezen;
  const aantalKolommen = 1 + kolommen.length + (acties ? 1 : 0);
  const naamVoorVerwijderen = verwijderLabel ?? ((regel: InvoerrasterRegel, nummer: number) => standaardVerwijderLabel(kolommen, regel, nummer));

  const kopregel = (
    <thead>
      <tr>
        <TabelKop className="w-10 text-center" aria-label="Regelnummer">
          #
        </TabelKop>
        {kolommen.map((kolom) => (
          <TabelKop
            key={kolom.sleutel}
            bedrag={kolom.soort === "bedrag" || kolom.soort === "aantal"}
            style={kolom.breedte ? { width: kolom.breedte } : undefined}
          >
            {kolom.label}
          </TabelKop>
        ))}
        {acties ? (
          <TabelKop className="text-right">
            <span className="sr-only">Acties</span>
          </TabelKop>
        ) : null}
      </tr>
    </thead>
  );

  if (laden) {
    return (
      <div className={className}>
        <Laden label="Regels worden geladen">
          <TabelScroller label={caption}>
            <Tabel caption={caption} variant="kaarten">
              {kopregel}
              <TabelSkelet regels={3} kolommen={aantalKolommen} />
            </Tabel>
          </TabelScroller>
        </Laden>
      </div>
    );
  }

  if (fout) {
    return (
      <div className={className}>
        <Melding toon="kritiek" titel={fout} />
      </div>
    );
  }

  return (
    <div className={className}>
      {typeof alleenLezen === "string" ? (
        <p className="mb-2 text-body-sm text-on-surface-variant" data-invoerraster-alleen-lezen="">
          {alleenLezen}
        </p>
      ) : null}
      <TabelScroller label={caption}>
        <Tabel caption={caption} variant="kaarten">
          {kopregel}
          <tbody>
            {regels.length === 0 ? (
              <TabelLeeg kolommen={aantalKolommen}>{leegTekst}</TabelLeeg>
            ) : (
              regels.map((regel, index) => {
                const nummer = index + 1;
                return (
                  <TabelRij key={regel.id} focusSleutel={regel.id}>
                    <TabelCel label="#" className="w-10 text-center text-label-md text-on-surface-variant">
                      {nummer}
                    </TabelCel>
                    {kolommen.map((kolom) => {
                      const waarde = regel.waarden[kolom.sleutel] ?? "";
                      const celFout = fouten?.[regel.id]?.[kolom.sleutel] ?? null;
                      const toonTekst = Boolean(alleenLezen) || kolom.soort === "alleenTonen";
                      return (
                        <TabelCel
                          key={kolom.sleutel}
                          label={kolom.label}
                          variant={kolom.soort === "bedrag" || kolom.soort === "aantal" ? "bedrag" : "standaard"}
                        >
                          {toonTekst ? (
                            <>
                              <span className="tabular-nums">
                                {kolom.toon ? kolom.toon(waarde, regel) : waarde ? waarde : <OnbekendWaarde />}
                              </span>
                              {celFout ? (
                                <p className="mt-1 text-body-sm text-status-kritiek-tekst" role="alert">
                                  {celFout}
                                </p>
                              ) : null}
                            </>
                          ) : (
                            <div className="min-w-0 flex-1">
                              {bepaalVeld(kolom, regel, nummer, waarde, celFout, uitgeschakeld, onWijzig)}
                            </div>
                          )}
                        </TabelCel>
                      );
                    })}
                    {acties ? (
                      <TabelCel label="Acties" className="text-right">
                        <Knop
                          alleenIcoon
                          variant="tekst"
                          icoon={<Trash2 size={18} />}
                          aria-label={naamVoorVerwijderen(regel, nummer)}
                          disabled={uitgeschakeld}
                          onClick={() => onVerwijderen?.(regel.id, regel)}
                        />
                      </TabelCel>
                    ) : null}
                  </TabelRij>
                );
              })
            )}
          </tbody>
        </Tabel>
      </TabelScroller>
      {totaal ? <div className="mt-2 flex justify-end border-t border-outline-variant pt-2 text-body-md text-on-surface">{totaal}</div> : null}
      {onToevoegen && !alleenLezen ? (
        <div className="mt-3">
          <Knop variant="secundair" icoon={<Plus size={16} aria-hidden="true" />} disabled={uitgeschakeld} onClick={onToevoegen}>
            {toevoegenLabel}
          </Knop>
        </div>
      ) : null}
    </div>
  );
}
