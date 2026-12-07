import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  ADVERTENTIE_LABEL,
  ADVERTENTIE_PARTNER_ID,
  PARTNER_TIP_LABEL,
  isBanner,
  selectBanner,
  defaultPartnerCampaigns,
  campagneUitPartnertip,
  isCampaignActive,
  legeTipvoorkeuren,
  leesOudeTipvoorkeuren,
  magOpnieuwTonen,
  nederlandseDag,
  selectPartnerTip,
  wisOudeTipvoorkeuren,
  type PartnerCampaign,
  type TipPreferences,
} from "./campaigns";

function campagne(over: Partial<PartnerCampaign> = {}): PartnerCampaign {
  return {
    id: "campagne-1",
    partnerId: "partner-001",
    variantId: "variant-001",
    label: PARTNER_TIP_LABEL,
    placement: ["dashboard"],
    title: "Een rustige tip",
    description: "Uitleg zonder merknaam.",
    ctaText: "Meer informatie",
    enabled: true,
    ...over,
  };
}

function voorkeuren(over: Partial<TipPreferences> = {}): TipPreferences {
  return {
    dismissed: [],
    mutedPartners: [],
    disabled: false,
    reported: [],
    vertoningen: {},
    ...over,
  };
}

describe("Partneraanbiedingen: catalogus en tipstaat", () => {
  it("houdt elke standaardcampagne uit, met het label Partneraanbod en zonder merknamen", () => {
    expect(defaultPartnerCampaigns.length).toBeGreaterThan(0);
    const merken = ["ING", "Rabobank", "ABN AMRO", "Mollie", "Stripe", "Adyen", "bunq", "Triodos"];
    for (const campaign of defaultPartnerCampaigns) {
      expect(campaign.enabled).toBe(false);
      expect(campaign.label).toBe(PARTNER_TIP_LABEL);
      expect(campaign.partnerId).toMatch(/^partner-\d+$/);
      const tekst = `${campaign.title} ${campaign.description} ${campaign.ctaText}`;
      for (const merk of merken) {
        expect(tekst).not.toMatch(new RegExp(`\\b${merk}\\b`));
      }
    }
  });

  it("toont niets als alle tips uit staan (P2)", () => {
    expect(isCampaignActive(campagne(), voorkeuren())).toBe(true);
    expect(isCampaignActive(campagne(), voorkeuren({ disabled: true }))).toBe(false);
  });

  it("weigert een campagne zonder het verplichte label", () => {
    expect(isCampaignActive(campagne({ label: "Advertentie" }), voorkeuren())).toBe(false);
    expect(isCampaignActive(campagne({ label: "Reclame", partnerId: "selfservice" }), voorkeuren())).toBe(false);
    expect(isCampaignActive(campagne({ label: "" }), voorkeuren())).toBe(false);
  });

  it("toont een advertentie alleen met het label Advertentie en partner selfservice (SELFSERVICE-APP)", () => {
    expect(isCampaignActive(campagne({ label: "Advertentie", partnerId: "selfservice" }), voorkeuren())).toBe(true);
    expect(isCampaignActive(campagne({ label: "Partneraanbod", partnerId: "selfservice" }), voorkeuren())).toBe(true);
    // "Partner niet meer tonen" met selfservice zet alle advertenties uit.
    expect(
      isCampaignActive(campagne({ label: "Advertentie", partnerId: "selfservice" }), voorkeuren({ mutedPartners: ["selfservice"] })),
    ).toBe(false);
  });

  it("kiest hoogstens één tip tegelijk (P8)", () => {
    const eerste = campagne({ id: "campagne-1" });
    const tweede = campagne({ id: "campagne-2", partnerId: "partner-002" });
    expect(selectPartnerTip([eerste, tweede], voorkeuren())?.id).toBe("campagne-1");
    expect(selectPartnerTip([eerste, tweede], voorkeuren({ dismissed: ["campagne-1"] }))?.id).toBe(
      "campagne-2",
    );
  });

  it("laat een verborgen of gerapporteerde tip en een uitgezette partner weg (P8, P8a, P8c)", () => {
    const eerste = campagne({ id: "campagne-1", partnerId: "partner-001" });
    const tweede = campagne({ id: "campagne-2", partnerId: "partner-001" });
    const andere = campagne({ id: "campagne-3", partnerId: "partner-002" });
    expect(selectPartnerTip([eerste], voorkeuren({ dismissed: ["campagne-1"] }))).toBeNull();
    expect(selectPartnerTip([eerste], voorkeuren({ reported: ["campagne-1"] }))).toBeNull();
    const partnerUit = voorkeuren({ mutedPartners: ["partner-001"] });
    expect(selectPartnerTip([eerste, tweede], partnerUit)).toBeNull();
    expect(selectPartnerTip([eerste, tweede, andere], partnerUit)?.id).toBe("campagne-3");
  });
});

/**
 * Een eenvoudige `Storage` in het geheugen. Node 22 (de ondergrens in `package.json`) heeft geen
 * `localStorage`; zonder deze stand-in faalt de test daar met een ReferenceError in plaats van iets
 * over de code te zeggen.
 */
class GeheugenOpslag implements Storage {
  private readonly waarden = new Map<string, string>();
  get length(): number {
    return this.waarden.size;
  }
  clear(): void {
    this.waarden.clear();
  }
  getItem(sleutel: string): string | null {
    return this.waarden.get(sleutel) ?? null;
  }
  key(index: number): string | null {
    return [...this.waarden.keys()][index] ?? null;
  }
  removeItem(sleutel: string): void {
    this.waarden.delete(sleutel);
  }
  setItem(sleutel: string, waarde: string): void {
    this.waarden.set(sleutel, String(waarde));
  }
}

describe("Partneraanbiedingen: eenmalige overname uit localStorage (ADV-TIPSTAAT)", () => {
  beforeEach(() => {
    vi.stubGlobal("localStorage", new GeheugenOpslag());
  });
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("vindt niets zonder oude sleutels en leest alleen de eigen administratie", () => {
    expect(leesOudeTipvoorkeuren(42)).toBeNull();
    localStorage.setItem("boekhouder_dismissed_tips_7", JSON.stringify(["c-7"]));
    expect(leesOudeTipvoorkeuren(42)).toBeNull();
    expect(leesOudeTipvoorkeuren(7)).toEqual({ ...legeTipvoorkeuren(), dismissed: ["c-7"] });
  });

  it("leest alle vijf de oude sleutels en wist ze daarna, zonder andere sleutels te raken", () => {
    localStorage.setItem("boekhouder_dismissed_tips_3", JSON.stringify(["c-1", 5, "c-2"]));
    localStorage.setItem("boekhouder_muted_partners_3", JSON.stringify(["p-1"]));
    localStorage.setItem("boekhouder_tips_uit_3", "1");
    localStorage.setItem("boekhouder_reported_tips_3", JSON.stringify(["c-3"]));
    localStorage.setItem(
      "boekhouder_tip_vertoningen_3",
      JSON.stringify({ "c-4": ["2026-10-20T09:00:00.000Z", 1], fout: "x" }),
    );
    localStorage.setItem("boekhouder_dismissed_tips_4", JSON.stringify(["c-ander"]));
    localStorage.setItem("andere_sleutel", "blijft");
    expect(leesOudeTipvoorkeuren(3)).toEqual({
      dismissed: ["c-1", "c-2"],
      mutedPartners: ["p-1"],
      disabled: true,
      reported: ["c-3"],
      vertoningen: { "c-4": ["2026-10-20T09:00:00.000Z"] },
    });
    wisOudeTipvoorkeuren(3);
    expect(leesOudeTipvoorkeuren(3)).toBeNull();
    expect(localStorage.getItem("boekhouder_dismissed_tips_4")).toBe(JSON.stringify(["c-ander"]));
    expect(localStorage.getItem("andere_sleutel")).toBe("blijft");
  });

  it("behandelt een onleesbare waarde als leeg en '0' als tips aan", () => {
    localStorage.setItem("boekhouder_dismissed_tips_5", "{kapot");
    localStorage.setItem("boekhouder_tips_uit_5", "0");
    expect(leesOudeTipvoorkeuren(5)).toEqual(legeTipvoorkeuren());
  });
});

describe("Partneraanbiedingen: frequentie en cooldown uit de feed (F424)", () => {
  const nu = new Date("2026-10-20T09:00:00Z");

  it("staat een eerste vertoning altijd toe", () => {
    expect(magOpnieuwTonen(campagne({ cooldownDagen: 30, perDag: 1 }), [], nu)).toBe(true);
  });

  it("toont een campagne met perDag 0 nooit", () => {
    expect(magOpnieuwTonen(campagne({ cooldownDagen: 0, perDag: 0 }), [], nu)).toBe(false);
  });

  it("houdt een campagne weg tot de cooldown voorbij is", () => {
    const c = campagne({ cooldownDagen: 30 });
    expect(magOpnieuwTonen(c, ["2026-10-01T09:00:00Z"], nu)).toBe(false);
    expect(magOpnieuwTonen(c, ["2026-09-20T08:59:59Z"], nu)).toBe(true);
  });

  it("telt de vertoningen van vandaag tegen perDag", () => {
    const c = campagne({ perDag: 2 });
    expect(magOpnieuwTonen(c, [nu.toISOString()], nu)).toBe(true);
    expect(magOpnieuwTonen(c, [nu.toISOString(), nu.toISOString()], nu)).toBe(false);
  });

  it("behandelt een onleesbaar tijdstip als een vertoning van nu", () => {
    expect(magOpnieuwTonen(campagne({ cooldownDagen: 1 }), ["geen datum"], nu)).toBe(false);
  });

  describe("daggrens in Europe/Amsterdam, onafhankelijk van de browserzone", () => {
    afterEach(() => {
      vi.unstubAllEnvs();
    });
    const banner = campagne({ perDag: 1, cooldownDagen: 0 });
    const zones = ["UTC", "America/Los_Angeles", "Pacific/Auckland", "Europe/Amsterdam"];

    for (const zone of zones) {
      it(`wisselt om middernacht Nederlandse tijd (browserzone ${zone})`, () => {
        vi.stubEnv("TZ", zone);
        // Winter: 23:59 NL = 22:59 UTC; 00:01 NL = 23:01 UTC (zelfde UTC-dag).
        expect(magOpnieuwTonen(banner, ["2026-11-08T22:59:00Z"], new Date("2026-11-08T23:01:00Z"))).toBe(true);
        // Gezien 00:01 NL: om 23:59 NL dezelfde dag nog niet, om 00:01 NL de volgende wel.
        expect(magOpnieuwTonen(banner, ["2026-11-08T23:01:00Z"], new Date("2026-11-09T22:59:00Z"))).toBe(false);
        expect(magOpnieuwTonen(banner, ["2026-11-08T23:01:00Z"], new Date("2026-11-09T23:01:00Z"))).toBe(true);
        // Zomer (CEST): 23:59 NL = 21:59 UTC.
        expect(magOpnieuwTonen(banner, ["2026-07-01T21:59:00Z"], new Date("2026-07-01T22:01:00Z"))).toBe(true);
      });

      it(`houdt 25-10-2026 (25 uur, wintertijd) één Nederlandse dag (browserzone ${zone})`, () => {
        vi.stubEnv("TZ", zone);
        // Gezien 00:30 CEST; precies 24 uur later is het 23:30 CET: dezelfde Nederlandse dag.
        expect(magOpnieuwTonen(banner, ["2026-10-24T22:30:00Z"], new Date("2026-10-25T22:30:00Z"))).toBe(false);
        expect(magOpnieuwTonen(banner, ["2026-10-24T22:30:00Z"], new Date("2026-10-25T23:01:00Z"))).toBe(true);
      });
    }

    it("geeft dezelfde dagnaam in elke browserzone", () => {
      const t = new Date("2026-11-08T23:30:00Z");
      const dagen = zones.map((zone) => {
        vi.stubEnv("TZ", zone);
        return nederlandseDag(t);
      });
      expect(new Set(dagen)).toEqual(new Set(["2026-11-09"]));
    });
  });

  it("gebruikt de vertoningen uit de tipstaat in de selectie", () => {
    const c = campagne({ cooldownDagen: 30 });
    const prefs = voorkeuren({ vertoningen: { [c.id]: [nu.toISOString()] } });
    expect(selectPartnerTip([c], prefs, "dashboard", nu)).toBeNull();
    expect(selectPartnerTip([c], voorkeuren(), "dashboard", nu)?.id).toBe(c.id);
  });

  it("zet een feedtip om naar een ingeschakelde campagne met host en frequentie", () => {
    const c = campagneUitPartnertip({
      id: "c-1",
      partnerId: "p-1",
      partnernaam: "Voorbeeldpartner A",
      variantId: "v-2",
      label: PARTNER_TIP_LABEL,
      placement: ["dashboard"],
      title: "Titel",
      description: "Tekst",
      ctaText: "Meer",
      ctaUrl: "https://voorbeeld.invalid/x",
      ctaHost: "voorbeeld.invalid",
      perDag: 1,
      cooldownDagen: 30,
      waarom: [],
      banner: null,
    });
    expect(c.enabled).toBe(true);
    expect(c.banner).toBeNull();
    expect(c.ctaHost).toBe("voorbeeld.invalid");
    expect([c.perDag, c.cooldownDagen]).toEqual([1, 30]);
    // Zonder gidskoppeling in de feed: geen link naar de gids (GS-B10).
    expect(c.gidsUuid).toBeNull();
  });

  it("neemt de gidskoppeling uit de feed over (GS-B10)", () => {
    const c = campagneUitPartnertip({
      id: "c-1",
      partnerId: "p-1",
      partnernaam: "Voorbeeldpartner A",
      variantId: "v-2",
      label: PARTNER_TIP_LABEL,
      placement: ["dashboard"],
      title: "Titel",
      description: "Tekst",
      ctaText: "Meer",
      ctaUrl: "https://voorbeeld.invalid/x",
      ctaHost: "voorbeeld.invalid",
      perDag: 1,
      cooldownDagen: 30,
      waarom: [],
      gidsUuid: "0b8e6c1a-2f4d-4e7a-9c3b-5d6e7f8a9b0c",
      banner: null,
    });
    expect(c.gidsUuid).toBe("0b8e6c1a-2f4d-4e7a-9c3b-5d6e7f8a9b0c");
    // Zonder uitleg van de kern: een lege lijst, nooit een verzonnen reden (RESTB-2).
    expect(c.waarom).toEqual([]);
  });

  it("neemt de uitleg van de rekenkern over (RESTB-2)", () => {
    const c = campagneUitPartnertip({
      id: "c-1",
      partnerId: "p-1",
      partnernaam: "Voorbeeldpartner A",
      variantId: "v-2",
      label: PARTNER_TIP_LABEL,
      placement: ["dashboard"],
      title: "Titel",
      description: "Tekst",
      ctaText: "Meer",
      ctaUrl: "https://voorbeeld.invalid/x",
      ctaHost: "voorbeeld.invalid",
      perDag: 1,
      cooldownDagen: 30,
      banner: null,
      waarom: ["Uw bedrijf is een bv of nv."],
    });
    expect(c.waarom).toEqual(["Uw bedrijf is een bv of nv."]);
  });
});

describe("banners (DG-B29)", () => {
  const nu = new Date("2026-11-08T10:00:00Z");
  const banner = campagne({
    id: "advertentie-10",
    partnerId: ADVERTENTIE_PARTNER_ID,
    label: ADVERTENTIE_LABEL,
    perDag: 1,
    cooldownDagen: 0,
    waarom: [],
    banner: { afbeelding: "plaatshouder-1" },
  });
  const tip = campagne({ id: "c-1" });

  it("een banner is nooit de tip van P8 en de tip nooit de banner", () => {
    expect(isBanner(banner)).toBe(true);
    expect(isBanner(tip)).toBe(false);
    expect(selectPartnerTip([banner, tip], voorkeuren(), "dashboard", nu)?.id).toBe("c-1");
    expect(selectPartnerTip([banner], voorkeuren(), "dashboard", nu)).toBeNull();
    expect(selectBanner([banner], voorkeuren(), "dashboard", nu)?.id).toBe("advertentie-10");
    expect(selectBanner([tip], voorkeuren(), "dashboard", nu)).toBeNull();
  });

  it("DG-B31: geen banner op een scherm waar al een tip staat, wel zodra er geen tip is", () => {
    // Met een tip die getoond wordt: geen banner, in welke volgorde de feed ze ook geeft.
    expect(selectBanner([tip, banner], voorkeuren(), "dashboard", nu)).toBeNull();
    expect(selectBanner([banner, tip], voorkeuren(), "dashboard", nu)).toBeNull();
    // Een tip die niet getoond mag worden (verborgen, partner uit, andere plaatsing) houdt de banner
    // niet tegen.
    expect(selectBanner([tip, banner], voorkeuren({ dismissed: [tip.id] }), "dashboard", nu)?.id).toBe(banner.id);
    expect(selectBanner([tip, banner], voorkeuren({ mutedPartners: [tip.partnerId] }), "dashboard", nu)?.id).toBe(
      banner.id,
    );
    const tipElders = campagne({ id: "c-2", placement: ["facturen"] });
    expect(selectBanner([tipElders, banner], voorkeuren(), "dashboard", nu)?.id).toBe(banner.id);
  });

  it("een banner moet een advertentie zijn en volgt de tipstaat", () => {
    const alsPartnertip = { ...banner, label: PARTNER_TIP_LABEL };
    expect(selectBanner([alsPartnertip], voorkeuren(), "dashboard", nu)).toBeNull();
    expect(selectBanner([banner], voorkeuren({ disabled: true }), "dashboard", nu)).toBeNull();
    expect(selectBanner([banner], voorkeuren({ dismissed: [banner.id] }), "dashboard", nu)).toBeNull();
    expect(selectBanner([banner], voorkeuren({ mutedPartners: [ADVERTENTIE_PARTNER_ID] }), "dashboard", nu)).toBeNull();
    expect(selectBanner([banner], voorkeuren(), "facturen", nu)).toBeNull();
    // Eén vertoning per dag (voorstel): vandaag weg, morgen weer.
    const vandaag = voorkeuren({ vertoningen: { [banner.id]: [nu.toISOString()] } });
    expect(selectBanner([banner], vandaag, "dashboard", nu)).toBeNull();
    expect(selectBanner([banner], vandaag, "dashboard", new Date("2026-11-09T10:00:00Z"))?.id).toBe(banner.id);
  });

  it("neemt de plaatshouder uit de feed over", () => {
    const c = campagneUitPartnertip({
      id: "advertentie-10",
      partnerId: ADVERTENTIE_PARTNER_ID,
      partnernaam: "",
      variantId: "feed",
      label: ADVERTENTIE_LABEL,
      placement: ["dashboard"],
      title: "Banner",
      description: "Tekst",
      ctaText: "Meer informatie",
      ctaUrl: "https://server.invalid/c/abc.def",
      ctaHost: "",
      perDag: 1,
      cooldownDagen: 0,
      waarom: [],
      banner: { afbeelding: "plaatshouder-2" },
    });
    expect(c.banner).toEqual({ afbeelding: "plaatshouder-2" });
  });
});
