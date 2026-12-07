import { describe, expect, it } from "vitest";
import {
  LOKALE_MODELLEN,
  LOKALE_MODELLIJST,
  LOKALE_PROFIELEN,
  STANDAARD_PROFIEL,
  formatGb,
  formatSnelheid,
  modelkaart,
  modelnaam,
  profiel,
} from "./lokale-ai";
import { MODELPROFIELEN } from "./index";

// De Rust-kant (crates/boekhoud-ai/src/lokale_modellen.rs) leest hetzelfde bestand en controleert
// dezelfde regels; deze test bewaakt de TypeScript-weergave.
describe("lokale modelkeuze (LOKALE-AI-3)", () => {
  it("heeft de drie maten uit het besluit, met klein als enige standaard", () => {
    expect(LOKALE_PROFIELEN.map((m) => m.model)).toEqual(["gemma3:1b", "gemma3:4b", "gemma4:12b"]);
    expect(LOKALE_PROFIELEN.map((m) => m.profiel)).toEqual(["klein", "middel", "groot"]);
    expect(LOKALE_PROFIELEN.filter((m) => m.standaard).map((m) => m.model)).toEqual(["gemma3:1b"]);
    expect(STANDAARD_PROFIEL.model).toBe("gemma3:1b");
    expect(STANDAARD_PROFIEL.profiel).toBe("klein");
  });

  it("houdt de maten en het advies gelijk aan het besluit", () => {
    expect(LOKALE_PROFIELEN.map((m) => m.downloadBereik)).toEqual(["806 MB", "3,4 GB", "7,7–8,0 GB"]);
    expect(LOKALE_PROFIELEN.map((m) => m.schijfBereik)).toEqual(["ca. 6,2 GB", "ca. 8,9 GB", "ca. 13,4 GB"]);
    expect(LOKALE_PROFIELEN.map((m) => m.geheugenAdvies)).toEqual([
      "vanaf 4 GB",
      "8–16 GB",
      "16 GB of meer (VRAM of unified memory)",
    ]);
  });

  it("geeft dezelfde drie maten als de instelling (MODELPROFIELEN)", () => {
    expect(MODELPROFIELEN).toHaveLength(3);
    expect(MODELPROFIELEN.map((m) => m.model)).toEqual(LOKALE_PROFIELEN.map((m) => m.model));
    expect(MODELPROFIELEN.map((m) => m.downloadBereik)).toEqual(LOKALE_PROFIELEN.map((m) => m.downloadBereik));
    expect(MODELPROFIELEN.map((m) => m.standaard)).toEqual(LOKALE_PROFIELEN.map((m) => m.standaard));
  });

  it("kent de bovengrens voor de schijfcontrole en geen verzonnen exacte bytes", () => {
    expect(LOKALE_PROFIELEN.map((m) => m.downloadBovengrensBytes)).toEqual([806_000_000, 3_400_000_000, 8_000_000_000]);
    expect(profiel("gemma3:1b")?.downloadBovengrensBytes).toBe(806_000_000);
    expect(LOKALE_PROFIELEN.map((m) => m.minimaleRamMb)).toEqual([4096, 8192, 16384]);
  });

  it("heeft op elke kaart de verplichte velden en https-links", () => {
    for (const m of LOKALE_PROFIELEN) {
      expect(Object.keys(m).sort()).toEqual(
        [
          "bron",
          "downloadBereik",
          "downloadBovengrensBytes",
          "geheugenAdvies",
          "land",
          "licentie",
          "licentieUrl",
          "maker",
          "manifestSha256",
          "minimaleRamMb",
          "model",
          "naam",
          "nadelen",
          "profiel",
          "schijfBereik",
          "specialisme",
          "standaard",
          "voordelen",
        ].sort(),
      );
      expect(m.licentieUrl.startsWith("https://")).toBe(true);
      expect(m.bron.startsWith("https://")).toBe(true);
      expect(m.voordelen.length).toBeGreaterThan(0);
      expect(m.nadelen.length).toBeGreaterThan(0);
    }
    // Elk model heeft de SHA-256 van zijn officiële manifest (spiegels, docs/AI-DOWNLOADBRONNEN.md).
    for (const m of [...LOKALE_PROFIELEN, ...LOKALE_MODELLEN]) {
      expect(m.manifestSha256).toMatch(/^[0-9a-f]{64}$/);
    }
    expect(LOKALE_MODELLIJST.vasteZin).toBe("Draait volledig op uw computer: bij deze keuze verlaten uw gegevens de computer niet.");
  });
});

describe("gemeten catalogus (AI-LOK-2)", () => {
  it("houdt de vijf gemeten modellen, zonder standaardkeuze", () => {
    expect(LOKALE_MODELLEN.map((m) => m.model)).toEqual([
      "gemma4:e4b",
      "qwen3.5:9b",
      "llama3.1:8b-instruct-q6_K",
      "mistral-nemo:12b-instruct-2407-q3_K_L",
      "gemma2:9b-instruct-q5_K_M",
    ]);
    expect(LOKALE_MODELLIJST.maxVerschilBytes).toBe(250_000_000);
    const bytes = LOKALE_MODELLEN.map((m) => m.bytes);
    expect(Math.max(...bytes) - Math.min(...bytes)).toBeLessThanOrEqual(250_000_000);
  });

  it("kent een model buiten de lijst niet (ander model) en toont GB zoals de desktop", () => {
    expect(modelkaart("gemma4:e2b")).toBeUndefined();
    expect(profiel("gemma4:e2b")).toBeUndefined();
    expect(modelkaart(" qwen3.5:9b ")?.naam).toBe("Qwen 3.5 9B");
    expect(profiel(" gemma3:1b ")?.naam).toBe("Gemma 3 1B");
    expect(modelnaam("gemma4:e4b")).toBe("Gemma 4 E4B");
    expect(modelnaam("gemma3:1b")).toBe("Gemma 3 1B");
    expect(modelnaam("gemma4:e2b")).toBeUndefined();
    expect(formatGb(6_583_656_505)).toBe("6,58 GB");
    expect(formatGb(6_550_825_550)).toBe("6,55 GB");
    expect(formatGb(4_999_999)).toBe("0,00 GB");
    expect(formatGb(1_234_567_890_123)).toBe("1.234,57 GB");
    expect(formatSnelheid(12_345_678)).toBe("12,3 MB/s");
    expect(formatSnelheid(1_000_000)).toBe("1,0 MB/s");
    expect(formatSnelheid(1_234_567_890)).toBe("1.234,6 MB/s");
    expect(formatSnelheid(40_000)).toBe("< 0,1 MB/s");
  });
});
