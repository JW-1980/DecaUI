import { useCallback, useId, useRef, useState } from "react";
import { ChevronDown, ExternalLink } from "lucide-react";
import { Knop } from "./Knop";
import type { TipPromptUitleg } from "./TipPromptKaart";
import { useZichtbareVertoning } from "./useZichtbareVertoning";

/**
 * De vaste plaatshouderafbeeldingen van een banner (besluit DG-B29; **voorstel** in
 * `docs/ADVERTENTIES-DOELGROEPEN-FO.md` §6.5). De SVG's zitten in deze bundel: Vite neemt ze bij de
 * build mee als bestand of `data:`-URL. De app haalt een bannerbeeld dus nooit per vertoning van een
 * server op (geen IP-adres en geen vertoning naar een beeldserver). Gelijk aan
 * `BANNER_AFBEELDINGEN` in `crates/boekhoud-bronwacht/src/partnerfeed.rs`.
 */
export const BANNER_AFBEELDINGEN = {
  "plaatshouder-1": new URL("../assets/banners/plaatshouder-1.svg", import.meta.url).href,
  "plaatshouder-2": new URL("../assets/banners/plaatshouder-2.svg", import.meta.url).href,
  "plaatshouder-3": new URL("../assets/banners/plaatshouder-3.svg", import.meta.url).href,
} as const;

/**
 * De donkere variant van elke plaatshouder (kleuren uit `design/DESIGN.md` §3.1). `tokens.css` toont hem in de donkere
 * thema's (`.banner-beeld-donker`) en verbergt dan de lichte.
 */
export const BANNER_AFBEELDINGEN_DONKER = {
  "plaatshouder-1": new URL("../assets/banners/plaatshouder-1-donker.svg", import.meta.url).href,
  "plaatshouder-2": new URL("../assets/banners/plaatshouder-2-donker.svg", import.meta.url).href,
  "plaatshouder-3": new URL("../assets/banners/plaatshouder-3-donker.svg", import.meta.url).href,
} as const;

export type BannerAfbeelding = keyof typeof BANNER_AFBEELDINGEN;

/** Of `sleutel` een bekende plaatshouder is; een onbekende sleutel toont geen banner (fail closed). */
export function isBannerAfbeelding(sleutel: string): sleutel is BannerAfbeelding {
  return Object.prototype.hasOwnProperty.call(BANNER_AFBEELDINGEN, sleutel);
}

export interface BannerVideo {
  src: string;
  /** Poster die vóór het afspelen zichtbaar is; standaard de gekozen plaatshouder. */
  poster?: string;
  /** Nederlandse alternatieve tekst voor het videobeeld. */
  alt: string;
  breedte?: number;
  hoogte?: number;
}

export interface BannerKaartProps {
  id: string;
  /** Zichtbaar label boven het beeld: altijd "Advertentie" (uit i18n). */
  label: string;
  /** Titel van de advertentie; samen met het label de toegankelijke naam van de kaart. */
  titel: string;
  /** De plaatshouder uit de feed. */
  afbeelding: BannerAfbeelding;
  /** Nederlandse alternatieve tekst van het beeld (uit i18n). */
  afbeeldingAlt: string;
  actieTekst: string;
  /** Zichtbare tekst met de bestemming, bijvoorbeeld "Opent de website van de adverteerder in uw browser". */
  actieHostTekst?: string;
  /** Opent de kliklink via de app (systeembrowser); de webview navigeert nooit weg. */
  onActieClick: () => void;
  uitleg: TipPromptUitleg;
  onDismiss: (id: string) => void;
  /**
   * Een vertoning (besluit DG-B34): hoogstens één keer per mount, en pas als minstens de helft van
   * de banner 1 seconde aaneengesloten in beeld is. Pas dan legt de app de vertoning vast (daglimiet)
   * en telt zij mee in de afrekening per duizend vertoningen.
   */
  onVertoond?: (id: string) => void;
  /** Een video in plaats van het stilstaande beeld; de plaatshouder blijft de poster. */
  video?: BannerVideo;
  /** De zichtbare vertoningslimiet, bijvoorbeeld `{ resterend: 2, maximum: 3 }`. */
  vertoningslimiet?: { resterend: number; maximum: number };
  className?: string;
}

/**
 * Een banner (DG-B29): een statische afbeelding van 728 × 90 met het label "Advertentie" erboven,
 * onopvallend (rand, geen schaduw, geen beweging, geen sluitknop; Stitch-opdracht adv-02) en met
 * "Waarom zie ik dit?" zoals de advertentiekaart (adv-dg-5a). Het beeld zelf is geen link: de knop
 * eronder opent de advertentie, zodat er geen onbedoelde klik op een groot vlak ontstaat.
 */
export function BannerKaart({
  id,
  label,
  titel,
  afbeelding,
  afbeeldingAlt,
  actieTekst,
  actieHostTekst,
  onActieClick,
  uitleg,
  onDismiss,
  onVertoond,
  video,
  vertoningslimiet,
  className = "",
}: BannerKaartProps) {
  const [uitlegOpen, setUitlegOpen] = useState(false);
  const uitlegId = useId();
  const kaartRef = useRef<HTMLDivElement>(null);
  const vertoond = useCallback(() => onVertoond?.(id), [onVertoond, id]);
  useZichtbareVertoning(kaartRef, vertoond);

  return (
    <div
      ref={kaartRef}
      role="note"
      aria-label={`${label}: ${titel}`}
      // 730 px = 728 px beeld + 2 x 1 px rand: het beeld krijgt de volle ontwerpbreedte (UI-spec §5.9b).
      className={`anim-tip w-full max-w-[730px] overflow-hidden rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface shadow-none print:hidden ${className}`}
    >
      <span className="block px-4 pb-2 pt-3 text-label-sm font-semibold uppercase tracking-wider text-on-surface-variant">
        {label}
      </span>
      {vertoningslimiet ? (
        <p className="px-4 pb-2 text-body-sm text-on-surface-variant" data-vertoningslimiet="">
          {`Nog ${vertoningslimiet.resterend} van ${vertoningslimiet.maximum} ${vertoningslimiet.maximum === 1 ? "vertoning" : "vertoningen"} vandaag.`}
        </p>
      ) : null}
      {video ? (
        <video
          src={video.src}
          poster={video.poster ?? BANNER_AFBEELDINGEN[afbeelding]}
          width={video.breedte ?? 728}
          height={video.hoogte ?? 90}
          controls
          preload="none"
          playsInline
          aria-label={video.alt}
          className="block h-auto w-full"
          style={{ aspectRatio: `${video.breedte ?? 728} / ${video.hoogte ?? 90}` }}
        />
      ) : (
        <>
          {/* Licht en donker beeld: `tokens.css` toont er één, naar het thema. */}
          <img
            src={BANNER_AFBEELDINGEN[afbeelding]}
            alt={afbeeldingAlt}
            width={728}
            height={90}
            loading="lazy"
            decoding="async"
            draggable={false}
            className="banner-beeld-licht block h-auto w-full"
            style={{ aspectRatio: "728 / 90" }}
          />
          <img
            src={BANNER_AFBEELDINGEN_DONKER[afbeelding]}
            alt={afbeeldingAlt}
            width={728}
            height={90}
            loading="lazy"
            decoding="async"
            draggable={false}
            className="banner-beeld-donker block h-auto w-full"
            style={{ aspectRatio: "728 / 90" }}
          />
        </>
      )}
      <div className="space-y-2 p-4 pt-3">
        <p className="text-title-md font-semibold text-on-surface">{titel}</p>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <Knop variant="secundair" onClick={onActieClick}>
            {actieTekst}
            <ExternalLink size={16} aria-hidden="true" className="ml-1.5 shrink-0" />
          </Knop>
          {actieHostTekst ? <p className="text-body-sm text-on-surface-variant">{actieHostTekst}</p> : null}
        </div>
        <div>
          <button
            type="button"
            aria-expanded={uitlegOpen}
            aria-controls={uitlegId}
            onClick={() => setUitlegOpen((open) => !open)}
            className="inline-flex min-h-11 items-center gap-1 text-body-sm font-medium text-on-surface-variant underline-offset-2 hover:text-on-surface hover:underline focus:outline-none focus:ring-2 focus:ring-primary"
          >
            {uitleg.knopLabel}
            <ChevronDown
              size={16}
              aria-hidden="true"
              className={`transition-transform motion-reduce:transition-none ${uitlegOpen ? "rotate-180" : ""}`}
            />
          </button>
          <div id={uitlegId} hidden={!uitlegOpen} className="mt-1 space-y-2 rounded-md bg-surface-container-high p-3">
            <p className="text-body-sm text-on-surface">{uitleg.tekst}</p>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
              <a
                href={uitleg.instellingenHref}
                className="inline-flex min-h-11 items-center text-body-sm font-medium text-primary underline underline-offset-2 focus:outline-none focus:ring-2 focus:ring-primary"
              >
                {uitleg.instellingenLabel}
              </a>
              <button
                type="button"
                onClick={() => onDismiss(id)}
                className="inline-flex min-h-11 items-center text-body-sm font-medium text-on-surface-variant underline underline-offset-2 hover:text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
              >
                {uitleg.verbergenLabel}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export interface BannerCarrouselProps {
  banners: readonly BannerKaartProps[];
  /** Startindex (0-gebaseerd). */
  start?: number;
  vorigeLabel?: string;
  volgendeLabel?: string;
  /** Toegankelijke naam van het carrouselgebied. */
  label?: string;
  className?: string;
}

/**
 * Meerdere banners in één carrousel. Er is altijd één banner zichtbaar; met Vorige en Volgende
 * wisselt de gebruiker. De teller is een live-regio en de bediening is minstens 44 px.
 */
export function BannerCarrousel({
  banners,
  start = 0,
  vorigeLabel = "Vorige advertentie",
  volgendeLabel = "Volgende advertentie",
  label = "Advertenties",
  className = "",
}: BannerCarrouselProps) {
  const [index, setIndex] = useState(Math.min(Math.max(0, start), Math.max(0, banners.length - 1)));
  if (banners.length === 0) return null;
  const veilig = Math.min(index, banners.length - 1);
  const huidig = banners[veilig];
  if (!huidig) return null;
  return (
    <section aria-label={label} className={className}>
      <div aria-live="polite" className="sr-only">
        {`Advertentie ${veilig + 1} van ${banners.length}`}
      </div>
      <BannerKaart key={huidig.id} {...huidig} />
      {banners.length > 1 ? (
        <div className="mt-2 flex flex-wrap items-center gap-2">
          <Knop variant="secundair" onClick={() => setIndex((i) => (i - 1 + banners.length) % banners.length)}>
            {vorigeLabel}
          </Knop>
          <span className="text-body-sm text-on-surface-variant">
            {veilig + 1} van {banners.length}
          </span>
          <Knop variant="secundair" onClick={() => setIndex((i) => (i + 1) % banners.length)}>
            {volgendeLabel}
          </Knop>
        </div>
      ) : null}
    </section>
  );
}
