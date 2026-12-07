/**
 * Partneraanbiedingen (tips) — app-kant.
 *
 * Deze module bevat géén triggerbeoordeling: de regels (regio, omzet, medewerkers, grootboek- en
 * banksaldo) worden lokaal in Rust beoordeeld (`boekhoud-core/src/partneraanbod.rs`). Hier staan
 * alleen de presentatie, de lokale voorkeuren van de gebruiker en de keuze van één tip.
 *
 * Guardrail (`FUNCTIONEEL-DESIGN.md` §5.17): elke campagne staat standaard UIT
 * (`enabled: false`) en het label is altijd `Partneraanbod` (P3).
 *
 * In de desktopclient komen de campagnes uit de ondertekende partnerfeed: Rust controleert de feed,
 * beoordeelt de regels, laat weg wat de tipstaat in de database tegenhoudt en levert de geschikte
 * tips in feedvolgorde (`Partnertip`). Deze module kiest daaruit hoogstens één met dezelfde
 * tipstaat (verborgen, partner uit, alles uit, gerapporteerd, frequentie en cooldown uit de feed;
 * `docs/LARAVEL-BACKEND.md` §14.1 en §15.1): een tweede bewaker, en de regel voor campagnes die
 * niet uit de feed komen.
 */

import type { Partnertip, PartnertipBanner } from "./index";

/** Het verplichte, zichtbare label uit P3. */
export const PARTNER_TIP_LABEL = "Partneraanbod";

/**
 * Het label van een selfservice-advertentie (SELFSERVICE-APP, `docs/AFFILIATENETWERKEN-FO.md`
 * §14.3). Alleen geldig samen met partner-id {@link ADVERTENTIE_PARTNER_ID}: de Rust-kern zet beide.
 */
export const ADVERTENTIE_LABEL = "Advertentie";

/** De vaste partner-id van elke selfservice-advertentie (ADV-STAT). */
export const ADVERTENTIE_PARTNER_ID = "selfservice";

/** Of een tip een toegestaan label heeft: "Partneraanbod", of "Advertentie" bij partner `selfservice`. */
export function heeftToegestaanLabel(campaign: Pick<PartnerCampaign, "label" | "partnerId">): boolean {
  return (
    campaign.label === PARTNER_TIP_LABEL ||
    (campaign.label === ADVERTENTIE_LABEL && campaign.partnerId === ADVERTENTIE_PARTNER_ID)
  );
}

/** De plaatsing van de tip op het dashboard (P4: `plaatsing`). */
export const PARTNER_TIP_PLAATSING = "dashboard";

export interface PartnerCampaign {
  /** Stabiel campagne-id uit de feed. */
  id: string;
  /** Partner-id uit de feed; gebruikt voor "deze partner niet meer tonen". */
  partnerId: string;
  /** Variant-id van de getoonde tiptekst (P4: toerekening per variant). */
  variantId: string;
  /** Verplicht zichtbaar label: `PARTNER_TIP_LABEL`, of `ADVERTENTIE_LABEL` bij partner `selfservice`. */
  label: string;
  /** Op welke schermen de tip mag staan (de feed noemt dit `plaatsingen`). */
  placement: string[];
  title: string;
  description: string;
  ctaText: string;
  /** Alleen `https://`; de app opent hem in de systeembrowser (P5). */
  ctaUrl?: string;
  /** De host van `ctaUrl`; de tip toont hem (§14.1). */
  ctaHost?: string;
  onCtaClick?: () => void;
  /** Guardrail: staat standaard op `false` en gaat pas aan na een besluit. */
  enabled: boolean;
  /** Hoe vaak dezelfde campagne per dag mag verschijnen (uit de feed). */
  perDag?: number;
  /** Hoeveel dagen dezelfde campagne na een vertoning wegblijft (uit de feed). */
  cooldownDagen?: number;
  /** De UUID van de gidsvermelding van de partner uit de feed (GS-B10), of null. */
  gidsUuid?: string | null;
  /** Een banner (DG-B29): de plaatshouder, of null/ontbrekend voor een tip of tekstadvertentie. */
  banner?: PartnertipBanner | null;
  /** "Waarom zie ik dit?" uit de rekenkern (RESTB-2): de open en gedragsregels die waar waren. */
  waarom?: string[];
}

/**
 * Een tip uit de partnerfeed als campagne voor de tipkaart. `enabled` is `true` omdat Rust alleen
 * campagnes levert die in de ondertekende feed `aan` staan en die de kern zichtbaar vindt.
 */
export function campagneUitPartnertip(tip: Partnertip): PartnerCampaign {
  return {
    id: tip.id,
    partnerId: tip.partnerId,
    variantId: tip.variantId,
    label: tip.label,
    placement: tip.placement,
    title: tip.title,
    description: tip.description,
    ctaText: tip.ctaText,
    ctaUrl: tip.ctaUrl,
    ctaHost: tip.ctaHost,
    enabled: true,
    perDag: tip.perDag,
    cooldownDagen: tip.cooldownDagen,
    gidsUuid: tip.gidsUuid ?? null,
    banner: tip.banner ?? null,
    waarom: tip.waarom ?? [],
  };
}

/**
 * De tipstaat van één administratie: wat de gebruiker verborg, uitzette of rapporteerde, en de
 * eerdere vertoningen. Sinds besluit ADV-TIPSTAAT (22-10-2026) staat dit in de versleutelde lokale
 * database (`DataPort.tipstaat`, `wijzigTipstaat`); de desktop past dezelfde regels al in Rust toe
 * voordat hij tips levert. Niets hiervan verlaat de computer.
 */
export interface TipPreferences {
  /** Verborgen campagnes komen nooit meer terug (P8); ook die door een rapport zijn verborgen. */
  dismissed: string[];
  /** Partners die de gebruiker niet meer wil zien (P8a). */
  mutedPartners: string[];
  /** Alle tips in één keer uit (P2). */
  disabled: boolean;
  /** Gerapporteerde tips (P8c); ze blijven weg. */
  reported: string[];
  /** Eerdere vertoningen per campagne (ISO-tijdstippen), voor frequentie en cooldown (F424). */
  vertoningen: Record<string, string[]>;
}

/** Een tipstaat zonder keuzes: niets verborgen, tips aan (de standaard van P2). */
export function legeTipvoorkeuren(): TipPreferences {
  return { dismissed: [], mutedPartners: [], disabled: false, reported: [], vertoningen: {} };
}

/**
 * De sleutels waaronder de webclient vóór ADV-TIPSTAAT de tipstaat in localStorage bewaarde
 * (met `_<administratie-id>` erachter). Ze worden alleen nog gelezen voor de eenmalige overname
 * naar de database ([`leesOudeTipvoorkeuren`]) en daarna gewist; er wordt niets meer geschreven.
 */
export const DISMISSED_TIPS_STORAGE_KEY = "boekhouder_dismissed_tips";
export const MUTED_PARTNERS_STORAGE_KEY = "boekhouder_muted_partners";
export const TIPS_DISABLED_STORAGE_KEY = "boekhouder_tips_uit";
export const REPORTED_TIPS_STORAGE_KEY = "boekhouder_reported_tips";
export const TIP_VERTONINGEN_STORAGE_KEY = "boekhouder_tip_vertoningen";

const OUDE_SLEUTELS = [
  DISMISSED_TIPS_STORAGE_KEY,
  MUTED_PARTNERS_STORAGE_KEY,
  TIPS_DISABLED_STORAGE_KEY,
  REPORTED_TIPS_STORAGE_KEY,
  TIP_VERTONINGEN_STORAGE_KEY,
] as const;

const DAG_MS = 24 * 60 * 60 * 1000;

function oudeSleutel(basis: string, administratieId: number): string {
  return `${basis}_${administratieId}`;
}

function leesRuw(sleutel: string): string | null {
  try {
    return localStorage.getItem(sleutel);
  } catch {
    return null;
  }
}

function alsTekstlijst(raw: string | null): string[] {
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === "string") : [];
  } catch {
    return [];
  }
}

function alsVertoningen(raw: string | null): Record<string, string[]> {
  if (!raw) return {};
  try {
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) return {};
    const uit: Record<string, string[]> = {};
    for (const [id, lijst] of Object.entries(parsed as Record<string, unknown>)) {
      if (Array.isArray(lijst)) uit[id] = lijst.filter((x): x is string => typeof x === "string");
    }
    return uit;
  } catch {
    return {};
  }
}

/**
 * De oude tipstaat van deze administratie uit localStorage, voor de eenmalige overname naar de
 * database. `null` als er niets (meer) staat, of als localStorage niet bruikbaar is. Een
 * onleesbare waarde telt als leeg, zoals de oude code deed.
 */
export function leesOudeTipvoorkeuren(administratieId: number): TipPreferences | null {
  if (typeof localStorage === "undefined") return null;
  const lees = (basis: string) => leesRuw(oudeSleutel(basis, administratieId));
  if (OUDE_SLEUTELS.every((basis) => lees(basis) === null)) return null;
  return {
    dismissed: alsTekstlijst(lees(DISMISSED_TIPS_STORAGE_KEY)),
    mutedPartners: alsTekstlijst(lees(MUTED_PARTNERS_STORAGE_KEY)),
    disabled: lees(TIPS_DISABLED_STORAGE_KEY) === "1",
    reported: alsTekstlijst(lees(REPORTED_TIPS_STORAGE_KEY)),
    vertoningen: alsVertoningen(lees(TIP_VERTONINGEN_STORAGE_KEY)),
  };
}

/** Wist de oude tipstaat van deze administratie uit localStorage, na een geslaagde overname. */
export function wisOudeTipvoorkeuren(administratieId: number): void {
  if (typeof localStorage === "undefined") return;
  for (const basis of OUDE_SLEUTELS) {
    try {
      localStorage.removeItem(oudeSleutel(basis, administratieId));
    } catch {
      // Niet te wissen: bij de volgende start opnieuw overnemen is onschadelijk (samenvoegen).
    }
  }
}

const NL_DAG = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Europe/Amsterdam",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

/** De kalenderdag (JJJJ-MM-DD) in Europe/Amsterdam, onafhankelijk van de tijdzone van de browser. */
export function nederlandseDag(tijd: Date): string {
  return NL_DAG.format(tijd);
}

/**
 * Of frequentie en cooldown uit de feed een nieuwe vertoning op `nu` toestaan.
 *
 * - `perDag === 0` betekent: nooit tonen.
 * - Zonder eerdere vertoning: altijd (bij `perDag` ≥ 1).
 * - Beide regels gelden tegelijk: de cooldown telt vanaf de laatste vertoning, `perDag` telt de
 *   vertoningen op de huidige Nederlandse kalenderdag (Europe/Amsterdam). Met een cooldown van een dag of meer heeft een
 *   `perDag` boven 1 dus geen effect; met cooldown 0 bepaalt alleen `perDag` het aantal.
 * - Een onleesbaar tijdstip telt als vertoning op `nu` (behoudend).
 */
export function magOpnieuwTonen(
  campaign: PartnerCampaign,
  vertoningen: string[],
  nu: Date = new Date(),
): boolean {
  if (campaign.perDag !== undefined && campaign.perDag <= 0) return false;
  if (vertoningen.length === 0) return true;
  const tijden = vertoningen.map((v) => {
    const t = Date.parse(v);
    return Number.isNaN(t) ? nu.getTime() : t;
  });
  const laatste = Math.max(...tijden);
  if (campaign.cooldownDagen !== undefined && nu.getTime() - laatste < campaign.cooldownDagen * DAG_MS) {
    return false;
  }
  if (campaign.perDag !== undefined) {
    const vandaag = nederlandseDag(nu);
    const vandaagGetoond = tijden.filter((t) => nederlandseDag(new Date(t)) === vandaag).length;
    if (vandaagGetoond >= campaign.perDag) return false;
  }
  return true;
}

/**
 * Of een campagne nu getoond mag worden.
 */
export function isCampaignActive(
  campaign: PartnerCampaign,
  preferences: TipPreferences,
  nu: Date = new Date(),
): boolean {
  if (campaign.enabled !== true) {
    return false;
  }
  if (!heeftToegestaanLabel(campaign)) {
    return false;
  }
  if (preferences.disabled) {
    return false;
  }
  if (preferences.dismissed.includes(campaign.id)) {
    return false;
  }
  if (preferences.reported.includes(campaign.id)) {
    return false;
  }
  if (preferences.mutedPartners.includes(campaign.partnerId)) {
    return false;
  }
  if (!magOpnieuwTonen(campaign, preferences.vertoningen?.[campaign.id] ?? [], nu)) {
    return false;
  }
  return true;
}

/** Of een campagne een banner is (DG-B29). */
export function isBanner(campaign: Pick<PartnerCampaign, "banner">): boolean {
  return campaign.banner !== undefined && campaign.banner !== null;
}

/**
 * Kiest hoogstens één tip voor een plaatsing (P8): de eerste uit de feedvolgorde die volgens de
 * lokale voorkeuren actief is. Een banner is nooit de tip (DG-B29: los van de tipkaart).
 */
export function selectPartnerTip(
  campaigns: PartnerCampaign[],
  preferences: TipPreferences,
  placement: string = PARTNER_TIP_PLAATSING,
  nu: Date = new Date(),
): PartnerCampaign | null {
  return (
    campaigns.find(
      (campaign) =>
        !isBanner(campaign) &&
        campaign.placement.includes(placement) &&
        isCampaignActive(campaign, preferences, nu),
    ) ?? null
  );
}

/**
 * Kiest hoogstens één banner voor een plaatsing (DG-B29). Een banner is altijd een advertentie
 * (label "Advertentie", partner `selfservice`); Rust levert er al hoogstens één en heeft de rotatie
 * gedaan. Dezelfde tipstaat geldt (alles uit, verborgen, partner uit, frequentie).
 *
 * Besluit DG-B31: per scherm hoogstens één advertentie, een tip óf een banner. Kiest
 * [`selectPartnerTip`] voor dezelfde campagnes, voorkeuren en plaatsing een tip, dan is er geen
 * banner.
 */
export function selectBanner(
  campaigns: PartnerCampaign[],
  preferences: TipPreferences,
  placement: string = PARTNER_TIP_PLAATSING,
  nu: Date = new Date(),
): PartnerCampaign | null {
  if (selectPartnerTip(campaigns, preferences, placement, nu) !== null) return null;
  return (
    campaigns.find(
      (campaign) =>
        isBanner(campaign) &&
        campaign.label === ADVERTENTIE_LABEL &&
        campaign.partnerId === ADVERTENTIE_PARTNER_ID &&
        campaign.placement.includes(placement) &&
        isCampaignActive(campaign, preferences, nu),
    ) ?? null
  );
}

/**
 * Catalogus van partnercampagnes.
 *
 * ALLES staat standaard op `enabled: false` als veiligheidsguardrail. De namen zijn generiek:
 * er staan geen echte merknamen in (`FUNCTIONEEL-DESIGN.md` §5.17, V4).
 */
export const defaultPartnerCampaigns: PartnerCampaign[] = [
  {
    id: "partner-zakelijk-bankieren",
    partnerId: "partner-001",
    variantId: "variant-001",
    label: PARTNER_TIP_LABEL,
    placement: [PARTNER_TIP_PLAATSING],
    title: "Geïntegreerd zakelijk bankieren",
    description:
      "Koppel uw zakelijke bankrekening voor automatische afschriftverwerking en actuele saldi.",
    ctaText: "Meer informatie",
    enabled: false,
  },
  {
    id: "partner-factuur-financiering",
    partnerId: "partner-002",
    variantId: "variant-002",
    label: PARTNER_TIP_LABEL,
    placement: [PARTNER_TIP_PLAATSING],
    title: "Snellere uitbetaling van facturen",
    description:
      "Ontvang eerder geld op openstaande verkoopfacturen via een partner voor factuurfinanciering.",
    ctaText: "Bekijk opties",
    enabled: false,
  },
  {
    id: "partner-pensioen-opbouw",
    partnerId: "partner-003",
    variantId: "variant-003",
    label: PARTNER_TIP_LABEL,
    placement: [PARTNER_TIP_PLAATSING],
    title: "Pensioensparen voor zzp'ers",
    description: "Bouw fiscaal voordelig pensioen op via een partner.",
    ctaText: "Bereken voordeel",
    enabled: false,
  },
];
