// Themavoorbeeld van de componentcatalogus (besluit operator THEMA-IMMERSIEF-1, docs/THEMA-IMMERSIEF-FO.md).
//
// Het component gaat boven het thema: de bronbestanden van de immersieve varianten blijven ongewijzigd. Deze module
// is de themalaag van de generator en levert drie dingen, allemaal als zuivere functies:
//
// 1. `themaCss(tokensCss)`: de echte `--color-*`-tokens per thema, de catalogusnamen (`--surface`, `--primary`, …)
//    als alias daarop, en de immersietokens met de regels op `[data-immersief]`, alles gelezen uit
//    `packages/ui/src/tokens.css` (niets overgetypt). Verandert `tokens.css`, dan verandert de catalogus mee en vangt
//    `genereer-catalogus.mjs --controleer` het verschil.
// 2. `vertaalKleuren(css, tokensCss)`: de kleurvertaler. Zet vaste kleuren in de verzamelde CSS van de varianten om
//    naar `var(--immersie-…)` of `var(--color-…)` volgens de tabel in FO §3.3, rolbewust (tekst, lijn, vlak,
//    schaduw). In het lichte standaardthema verandert er niets: waar het token in licht niet exact de ontwerpkleur
//    is, wordt de vertaling `var(--im-licht-<kleur>, var(<token>))` en zet `lichtOntwerpCss()` die ruwe variabele
//    alleen in het lichte thema (zonder `data-theme`) op de ontwerpkleur. Elk ander thema valt terug op het token.
// 3. `themakiezer()`: de bediening in de zijbalk (HTML, CSS en script) met de echte namen en `data-theme`-waarden.

/* ------------------------------------------------------------------------------------------------------------ */
/* CSS ontleden                                                                                                  */
/* ------------------------------------------------------------------------------------------------------------ */

/**
 * Ontleedt CSS tot een boom met posities in de brontekst. Knopen:
 * - `{ type: "regel", prelude, start, eind, kinderen }` voor een selector of at-regel met een blok;
 * - `{ type: "decl", eigenschap, waarde, start, eind, waardeStart, waardeEind }` voor een declaratie;
 * - `{ type: "opdracht", tekst, start, eind }` voor een at-regel zonder blok.
 * Commentaar, tekenreeksen en haakjes worden overgeslagen bij het zoeken naar `;`, `{` en `}`.
 */
export function ontleedCss(tekst) {
  let i = 0;
  const n = tekst.length;
  const slaCommentaarOver = () => {
    if (tekst[i] === "/" && tekst[i + 1] === "*") {
      const e = tekst.indexOf("*/", i + 2);
      i = e < 0 ? n : e + 2;
      return true;
    }
    return false;
  };
  function blok(eindTeken) {
    const kinderen = [];
    for (;;) {
      while (i < n) {
        if (/\s/.test(tekst[i])) i++;
        else if (!slaCommentaarOver()) break;
      }
      if (i >= n) return kinderen;
      if (tekst[i] === "}") {
        if (eindTeken === "}") return kinderen;
        i++;
        continue;
      }
      const start = i;
      let diepte = 0;
      let stop = -1;
      while (i < n) {
        const c = tekst[i];
        if (slaCommentaarOver()) continue;
        if (c === '"' || c === "'") {
          i++;
          while (i < n && tekst[i] !== c) i += tekst[i] === "\\" ? 2 : 1;
          i++;
          continue;
        }
        if (c === "(" || c === "[") diepte++;
        else if (c === ")" || c === "]") diepte--;
        else if (diepte <= 0 && (c === ";" || c === "{" || c === "}")) {
          stop = i;
          break;
        }
        i++;
      }
      if (stop < 0) stop = n;
      const teken = tekst[stop];
      if (teken === "{") {
        const prelude = tekst.slice(start, stop).trim();
        i = stop + 1;
        const kids = blok("}");
        i++; // sluitend }
        kinderen.push({ type: "regel", prelude, start, eind: i, kinderen: kids });
      } else {
        const stuk = tekst.slice(start, stop);
        if (stuk.trim().startsWith("@")) {
          kinderen.push({ type: "opdracht", tekst: stuk.trim(), start, eind: stop });
        } else {
          const dubbel = dubbelePunt(stuk);
          if (dubbel > 0) {
            const eigenschap = stuk.slice(0, dubbel).trim();
            let waardeStart = start + dubbel + 1;
            while (waardeStart < stop && /\s/.test(tekst[waardeStart])) waardeStart++;
            let waardeEind = stop;
            while (waardeEind > waardeStart && /\s/.test(tekst[waardeEind - 1])) waardeEind--;
            kinderen.push({ type: "decl", eigenschap, waarde: tekst.slice(waardeStart, waardeEind), start, eind: stop, waardeStart, waardeEind });
          }
        }
        i = teken === ";" ? stop + 1 : stop;
      }
    }
  }
  return { type: "wortel", kinderen: blok(null) };
}

function dubbelePunt(stuk) {
  let diepte = 0;
  for (let j = 0; j < stuk.length; j++) {
    const c = stuk[j];
    if (c === "(" || c === "[") diepte++;
    else if (c === ")" || c === "]") diepte--;
    else if (c === ":" && diepte === 0) return j;
  }
  return -1;
}

/* ------------------------------------------------------------------------------------------------------------ */
/* Kleuren                                                                                                       */
/* ------------------------------------------------------------------------------------------------------------ */

const NAAMKLEUREN = { white: [255, 255, 255, 1], black: [0, 0, 0, 1] };

/** Zet een kleurnotatie om naar `[r, g, b, a]` (0–255, a 0–1), of `null` als het geen eenvoudige sRGB-kleur is. */
export function leesKleur(tekst) {
  const t = tekst.trim().toLowerCase();
  if (NAAMKLEUREN[t]) return [...NAAMKLEUREN[t]];
  let m = /^#([0-9a-f]{3,8})$/.exec(t);
  if (m) {
    let h = m[1];
    if (h.length === 3 || h.length === 4) h = [...h].map((c) => c + c).join("");
    if (h.length !== 6 && h.length !== 8) return null;
    const a = h.length === 8 ? parseInt(h.slice(6, 8), 16) / 255 : 1;
    return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16), a];
  }
  m = /^rgba?\(([^)]*)\)$/.exec(t);
  if (m) {
    const delen = m[1].replace(/\//, " , ").split(/[\s,]+/).filter(Boolean);
    if (delen.length < 3 || delen.length > 4) return null;
    const kanaal = (d) => (d.endsWith("%") ? (parseFloat(d) / 100) * 255 : parseFloat(d));
    const rgb = delen.slice(0, 3).map(kanaal);
    if (rgb.some((v) => !Number.isFinite(v))) return null;
    const a = delen[3] === undefined ? 1 : delen[3].endsWith("%") ? parseFloat(delen[3]) / 100 : parseFloat(delen[3]);
    if (!Number.isFinite(a)) return null;
    return [...rgb.map((v) => Math.round(v)), a];
  }
  return null;
}

const hex2 = (v) => Math.round(v).toString(16).padStart(2, "0");
/** Korte, stabiele sleutel voor een kleur: `rrggbb` of `rrggbbaa`. */
export const kleurSleutel = ([r, g, b, a]) => hex2(r) + hex2(g) + hex2(b) + (a < 1 ? hex2(a * 255) : "");
const zelfdeKleur = (x, y) => x && y && x[0] === y[0] && x[1] === y[1] && x[2] === y[2] && Math.abs(x[3] - y[3]) < 0.5 / 255;
const zelfdeRgb = (x, y) => x && y && x[0] === y[0] && x[1] === y[1] && x[2] === y[2];
const luminantie = ([r, g, b]) => {
  const lin = (v) => {
    const s = v / 255;
    return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
};

/**
 * Vindt de kleuren in een CSS-waarde, met hun positie en de functies eromheen. Overgeslagen: tekenreeksen,
 * commentaar en `url(…)` (een kleur in een data-URL kan geen `var()` zijn).
 */
export function vindKleuren(waarde) {
  const uit = [];
  const stapel = [];
  let i = 0;
  const n = waarde.length;
  while (i < n) {
    const c = waarde[i];
    if (c === '"' || c === "'") {
      i++;
      while (i < n && waarde[i] !== c) i += waarde[i] === "\\" ? 2 : 1;
      i++;
      continue;
    }
    if (c === "/" && waarde[i + 1] === "*") {
      const e = waarde.indexOf("*/", i + 2);
      i = e < 0 ? n : e + 2;
      continue;
    }
    if (c === "#") {
      const m = /^#[0-9a-fA-F]+/.exec(waarde.slice(i));
      const voor = waarde[i - 1];
      if (m && [3, 4, 6, 8].includes(m[0].length - 1) && !/[\w-]/.test(waarde[i + m[0].length] ?? "") && !/[\w-]/.test(voor ?? "")) {
        uit.push({ start: i, eind: i + m[0].length, tekst: m[0], kleur: leesKleur(m[0]), functies: [...stapel] });
        i += m[0].length;
        continue;
      }
      i++;
      continue;
    }
    if (/[a-zA-Z_-]/.test(c) && !/[\w-]/.test(waarde[i - 1] ?? "")) {
      const m = /^[a-zA-Z_-][\w-]*/.exec(waarde.slice(i));
      const naam = m[0];
      const na = i + naam.length;
      if (waarde[na] === "(") {
        const laag = naam.toLowerCase();
        if (laag === "url") {
          let diepte = 0;
          let j = na;
          for (; j < n; j++) {
            if (waarde[j] === "(") diepte++;
            else if (waarde[j] === ")" && --diepte === 0) break;
          }
          i = j + 1;
          continue;
        }
        if (/^(rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)$/.test(laag)) {
          const e = waarde.indexOf(")", na);
          const eind = e < 0 ? n : e + 1;
          const tekst = waarde.slice(i, eind);
          uit.push({ start: i, eind, tekst, kleur: leesKleur(tekst), functies: [...stapel] });
          i = eind;
          continue;
        }
        stapel.push(laag);
        i = na + 1;
        continue;
      }
      const laag = naam.toLowerCase();
      if (NAAMKLEUREN[laag]) uit.push({ start: i, eind: na, tekst: naam, kleur: leesKleur(laag), functies: [...stapel] });
      i = na;
      continue;
    }
    if (c === ")") stapel.pop();
    i++;
  }
  return uit;
}

/* ------------------------------------------------------------------------------------------------------------ */
/* tokens.css lezen                                                                                              */
/* ------------------------------------------------------------------------------------------------------------ */

const declaraties = (knoop) => (knoop.kinderen ?? []).filter((k) => k.type === "decl");
const bevat = (tekst, knoop, ...woorden) => woorden.some((w) => tekst.slice(knoop.start, knoop.eind).includes(w));

/** Leest de kleurtokens van het standaardthema en van elk vast thema uit `tokens.css`. */
export function leesThemas(tokensCss) {
  const boom = ontleedCss(tokensCss);
  const theme = boom.kinderen.find((k) => k.type === "regel" && /^@theme\b/.test(k.prelude));
  if (!theme) throw new Error("tokens.css: geen @theme-blok gevonden");
  const kleur = (d) => d.eigenschap.startsWith("--color-");
  const licht = declaraties(theme).filter(kleur).map((d) => [d.eigenschap, d.waarde]);
  const themas = [];
  for (const k of boom.kinderen) {
    const m = k.type === "regel" && /^:root\[data-theme="([a-z-]+)"\]$/.exec(k.prelude);
    if (!m || m[1] === "custom") continue;
    const decls = declaraties(k);
    const kleuren = decls.filter(kleur).map((d) => [d.eigenschap, d.waarde]);
    if (kleuren.length === 0) continue;
    const schema = decls.find((d) => d.eigenschap === "color-scheme")?.waarde ?? null;
    themas.push({ id: m[1], kleurschema: schema, kleuren });
  }
  return { boom, licht, themas };
}

/**
 * De blokken van `tokens.css` die met immersieve componenten te maken hebben (immersietokens, de wijkregels van de
 * thema-effecten en de regels die effecten uitzetten), letterlijk overgenomen, plus de basisregel *Alle animaties
 * uit* (ANIM-1) uit `@layer base`. Een blok telt mee als het `--immersie` of `data-immersief` bevat.
 */
export function immersieRegels(tokensCss, boom = ontleedCss(tokensCss)) {
  const delen = [];
  for (const k of boom.kinderen) {
    if (k.type !== "regel") continue;
    if (bevat(tokensCss, k, "--immersie", "data-immersief")) {
      delen.push(tokensCss.slice(k.start, k.eind));
    } else if (/^@layer\s+base$/.test(k.prelude)) {
      const anim = k.kinderen.filter((c) => c.type === "regel" && c.prelude.includes("animaties-uit"));
      if (anim.length) delen.push(`@layer base {\n${anim.map((c) => "  " + tokensCss.slice(c.start, c.eind)).join("\n")}\n}`);
    }
  }
  return delen.join("\n");
}

/**
 * Catalogusnaam → token. De catalogus gebruikt korte namen; de waarde is altijd het echte token, zodat elk thema
 * de catalogus hertint. `--font` en `--mono` blijven eigen catalogusvariabelen (geen kleur).
 */
export const CATALOGUS_ALIASSEN = [
  ["--surface", "--color-surface"],
  ["--surface-lowest", "--color-surface-container-lowest"],
  ["--surface-low", "--color-surface-container-low"],
  ["--surface-container", "--color-surface-container"],
  ["--surface-high", "--color-surface-container-high"],
  ["--on-surface", "--color-on-surface"],
  ["--on-surface-variant", "--color-on-surface-variant"],
  ["--outline", "--color-outline"],
  ["--outline-variant", "--color-outline-variant"],
  ["--primary", "--color-primary"],
  ["--on-primary", "--color-on-primary"],
  ["--primary-container", "--color-primary-container"],
  ["--secondary", "--color-secondary"],
  ["--error", "--color-error"],
  ["--error-container", "--color-error-container"],
  ["--disabled", "--color-disabled-vlak"],
  ["--on-disabled", "--color-on-disabled"],
  ["--zebra", "--color-tabel-zebra"],
  ...["succes", "aandacht", "kritiek", "info"].flatMap((s) =>
    ["tekst", "vlak", "rand"].map((d) => [`--${s}-${d}`, `--color-status-${s}-${d}`]),
  ),
];

/** Papier in de catalogus (A4, brief, watermerk): blijft licht in elk thema, net als `.rapportdocument` in de app. */
export const PAPIER = [".page-a4", ".brief", ".watermark-box"];

/**
 * Alle CSS van de themalaag van de catalogus. `:root` krijgt de lichte tokens en de aliassen; elk vast thema
 * krijgt een blok `:root[data-theme="…"]` met zijn eigen kleurtokens en kleurschema; daarna de immersieregels.
 */
export function themaCss(tokensCss) {
  const { boom, licht, themas } = leesThemas(tokensCss);
  const regels = (paren, inspring = "  ") => paren.map(([k, v]) => `${inspring}${k}: ${v};`).join("\n");
  const aliassen = CATALOGUS_ALIASSEN.map(([k, t]) => [k, `var(${t})`]);
  const lichtWaarde = Object.fromEntries(licht);
  const papierWaarden = [
    ["color-scheme", "light"],
    ...licht,
    ...aliassen,
    ["--immersie-thema-accent-1", "#00288e"],
    ["--immersie-thema-accent-2", "#316bf3"],
    ["--immersie-thema-accent-3", "#7c3aed"],
    ["--immersie-thema-op-accent", "#ffffff"],
    ["color", "var(--color-on-surface)"],
  ];
  for (const [k] of aliassen) if (!(CATALOGUS_ALIASSEN.find(([a]) => a === k)[1] in lichtWaarde)) throw new Error(`tokens.css mist ${k}`);
  return [
    "/* Themalaag: gegenereerd uit packages/ui/src/tokens.css door tools/componenten/thema-voorbeeld.mjs. */",
    `:root {\n${regels(licht)}\n}`,
    ...themas.map((t) => `:root[data-theme="${t.id}"] {\n${t.kleurschema ? `  color-scheme: ${t.kleurschema};\n` : ""}${regels(t.kleuren)}\n}`),
    `/* Catalogusnamen als alias op de tokens; op :root, dus met de waarden van het actieve thema. */\n:root {\n${regels(aliassen)}\n}`,
    `/* Papier blijft licht, zoals .rapportdocument in tokens.css; in het lichte thema verandert er niets. */\n:root[data-theme] :is(${PAPIER.join(", ")}) {\n${regels(papierWaarden)}\n}`,
    "/* Immersietokens en de regels op [data-immersief], letterlijk uit tokens.css (THEMA-IMMERSIEF-1). */",
    immersieRegels(tokensCss, boom),
  ].join("\n");
}

/* ------------------------------------------------------------------------------------------------------------ */
/* Lichte waarde van een token (voor de beslissing: exact of via de ruwe ontwerpvariabele)                       */
/* ------------------------------------------------------------------------------------------------------------ */

/** De declaraties die in het lichte standaardthema op `:root` gelden: @theme, de immersietokens en de lichte afwijking. */
function lichteDeclaraties(tokensCss) {
  const { boom, licht } = leesThemas(tokensCss);
  const map = new Map(licht);
  for (const k of boom.kinderen) {
    if (k.type !== "regel") continue;
    if (k.prelude.replace(/\s+/g, "") === ":root,[data-immersief]" || k.prelude === ":root:is(:not([data-theme]), [data-theme=\"light\"])") {
      for (const d of declaraties(k)) map.set(d.eigenschap, d.waarde);
    }
  }
  return map;
}

/** Rekent een tokenwaarde in het lichte thema uit: `var()`-ketens en `color-mix(in srgb, …)` met twee kleuren. */
export function lichteKleurVan(tokensCss) {
  const map = lichteDeclaraties(tokensCss);
  const cache = new Map();
  const evalueer = (expr, diepte = 0) => {
    if (diepte > 20) return null;
    const t = expr.trim();
    let m = /^var\(\s*(--[\w-]+)\s*(?:,(.*))?\)$/s.exec(t);
    if (m) {
      if (map.has(m[1])) return token(m[1], diepte + 1);
      return m[2] !== undefined ? evalueer(m[2], diepte + 1) : null;
    }
    m = /^color-mix\(\s*in srgb\s*,(.*)\)$/s.exec(t);
    if (m) {
      const args = splitsKomma(m[1]);
      if (args.length !== 2) return null;
      const deel = (a) => {
        const p = /^(.*?)\s+([\d.]+)%$/s.exec(a.trim());
        return p ? [p[1], parseFloat(p[2]) / 100] : [a.trim(), null];
      };
      let [x, px] = deel(args[0]);
      let [y, py] = deel(args[1]);
      if (px === null && py === null) px = py = 0.5;
      else if (px === null) px = 1 - py;
      else if (py === null) py = 1 - px;
      const cx = x === "transparent" ? [0, 0, 0, 0] : evalueer(x, diepte + 1);
      const cy = y === "transparent" ? [0, 0, 0, 0] : evalueer(y, diepte + 1);
      if (!cx || !cy) return null;
      const som = px + py;
      const wx = px / som;
      const wy = py / som;
      const a = cx[3] * wx + cy[3] * wy;
      const kan = (i) => (a === 0 ? 0 : (cx[i] * cx[3] * wx + cy[i] * cy[3] * wy) / a);
      const mult = Math.min(1, som);
      return [kan(0), kan(1), kan(2), a * mult].map((v, i) => (i < 3 ? Math.round(v) : v));
    }
    return leesKleur(t);
  };
  const token = (naam, diepte = 0) => {
    if (cache.has(naam)) return cache.get(naam);
    const w = map.has(naam) ? evalueer(map.get(naam), diepte) : null;
    cache.set(naam, w);
    return w;
  };
  return (naam) => token(naam);
}

function splitsKomma(s) {
  const uit = [];
  let diepte = 0;
  let start = 0;
  for (let i = 0; i < s.length; i++) {
    if (s[i] === "(") diepte++;
    else if (s[i] === ")") diepte--;
    else if (s[i] === "," && diepte === 0) {
      uit.push(s.slice(start, i));
      start = i + 1;
    }
  }
  uit.push(s.slice(start));
  return uit;
}

/* ------------------------------------------------------------------------------------------------------------ */
/* De kleurvertaler                                                                                              */
/* ------------------------------------------------------------------------------------------------------------ */

/** Rol van een kleur, afgeleid van de CSS-eigenschap. `null`: niet vertalen (masker). */
export function rolVan(eigenschap) {
  const e = eigenschap.toLowerCase();
  if (e.startsWith("--")) return "vrij";
  if (/^(-webkit-)?mask/.test(e)) return null;
  if (/^(color|fill|caret-color|-webkit-text-fill-color|text-decoration-color|text-emphasis-color)$/.test(e)) return "tekst";
  if (/^(stroke|border|outline|column-rule|-webkit-text-stroke|text-decoration$)/.test(e)) return "lijn";
  if (/^background/.test(e)) return "vlak";
  if (/^(box-shadow|text-shadow|(-webkit-)?filter)$/.test(e)) return "schaduw";
  return "vrij";
}

// Tabel FO §3.3 (docs/THEMA-IMMERSIEF-FO.md): vaste kleur → token, zonder voorwaarde aan de rol.
const TABEL_VAST = {
  "00288e": "--immersie-accent-1",
  "316bf3": "--immersie-accent-2",
  "7c3aed": "--immersie-accent-3",
  "0051d5": "--color-secondary",
  "1e40af": "--color-primary-container",
  "047857": "--color-status-succes-tekst",
  b45309: "--color-status-aandacht-tekst",
  b91c1c: "--color-status-kritiek-tekst",
};
// Tabel FO §3.3: randen → `--immersie-rand` (voor lijn, schaduw en vlak), tinten → vlaktokens.
const TABEL_RAND = new Set(["7fa3f5", "9db8f7", "9db8f2", "b9c9f2", "c9d6f5", "b4c8f6"]);
const TABEL_TINT = {
  f3f6ff: "--color-surface-container-low",
  eef3ff: "--color-surface-container-low",
  f6f8ff: "--color-surface-container-low",
  f7f9ff: "--color-surface-container-low",
  eef2ff: "--color-surface-container-low",
  f1f5ff: "--color-surface-container-low",
  dfe8ff: "--color-surface-container-high",
  dbe6ff: "--color-surface-container-high",
  dce9ff: "--color-surface-container-high",
};
// Lichte tokens met dezelfde waarde: de eerste naam is de rol die de catalogus bedoelt.
const VOORKEUR_BIJ_GELIJKE_WAARDE = [
  "--color-surface",
  "--color-on-surface",
  "--color-on-surface-variant",
  "--color-surface-container",
  "--color-surface-container-highest",
  "--color-surface-container-lowest",
];
const VLAKTOKENS = [
  "--color-surface",
  "--color-surface-container-lowest",
  "--color-surface-container-low",
  "--color-surface-container",
  "--color-surface-container-high",
  "--color-surface-container-highest",
];
// Donkere kleuren die als schaduw dienen (FO §3.3: #00288e, #0c1938 en #0f2a5c met lage dekking), plus zwart en
// on-surface (#0b1c30) als het in een schaduw staat.
const SCHADUWFAMILIE = ["00288e", "0c1938", "0f2a5c", "000000", "0b1c30"];

/** Regels van de vertaler, voor de documentatie en het rapport (zelfde volgorde als `beslis`). */
export const VERTAALREGELS = [
  ["R0", "Overgeslagen", "kleur in `url()`, in een `var()`-terugval, in `mask*`, in `@property` of geheel doorzichtig"],
  ["R1", "Tabel FO §3.3, vaste kleur", "`#00288e`, `#316bf3`, `#7c3aed`, `#0051d5`, `#1e40af`, de drie statustekstkleuren → hun token, in elke rol"],
  ["R2", "Wit, dekkend", "in `color-mix()` of als vlak of schaduw → `--color-surface-container-lowest`; als tekst of lijn (`color`, `fill`, `stroke`, `border`, `outline`) → `--immersie-op-accent`; in een eigen variabele: rest"],
  ["R3", "Wit, doorschijnend", "`.35` → `--immersie-glans`; `.7`–`.8` als vlak met `backdrop-filter` in dezelfde regel → `--immersie-glas`; anders `color-mix()` van op-accent (tekst, lijn) of het kaartvlak (vlak, schaduw) met dezelfde dekking; in een eigen variabele: rest"],
  ["R4", "Gloed", "`rgba(49,107,243,a)`: `a` .14–.18 → `--immersie-gloed`, .22–.35 → `--immersie-gloed-sterk`, anders `color-mix(--immersie-accent-2 a)`"],
  ["R5", "Schaduw", "`#0f2a5c` met dekking .08–.15 → `--immersie-schaduw` (elke rol); `rgba(0,40,142,.08–.12)` en `rgba(12,25,56,.10–.16)` in een schaduw → `--immersie-schaduw`; andere donkere schaduwkleur (zwart, `#0b1c30`, `#0c1938`, `#0f2a5c`, `#00288e`) met dekking tot .35 in `box-shadow`, `text-shadow` of `filter` → `--immersie-schaduw`; een sluier (vlak) van die donkere kleuren boven .15 → `color-mix(--color-overlay a%)`"],
  ["R6", "Randen", "de randen uit de tabel (`#7fa3f5`, `#9db8f7`, `#9db8f2`, `#b9c9f2`, `#c9d6f5`, `#b4c8f6`) als lijn, schaduw of vlak, en een andere blauwe of violette lijnkleur met luminantie 0,35–0,8 → `--immersie-rand`"],
  ["R7", "Tinten (tabel)", "`#f3f6ff`, `#eef3ff`, `#f6f8ff`, `#f7f9ff`, `#eef2ff`, `#f1f5ff` → `--color-surface-container-low`; `#dfe8ff`, `#dbe6ff`, `#dce9ff` → `--color-surface-container-high` (vlak, lijn, schaduw); als tekst → `--immersie-op-accent`"],
  ["R8", "Exact gelijk aan een licht token", "een dekkende kleur die in het lichte thema precies een `--color-*`-token is → dat token"],
  ["R9", "Token met dekking", "`rgba()` of `#rrggbbaa` waarvan de kleur een kleur uit R1 of precies een licht token is → `color-mix(in srgb, var(token) a%, transparent)`"],
  ["R10", "Licht vlak, donkere tekst", "een overige lichte kleur als vlak of schaduw (luminantie ≥ 0,6) of als lijn (≥ 0,8) → het dichtstbijzijnde vlaktoken; als tekst (≥ 0,8) → `--immersie-op-accent`; een donkere grijze tekstkleur (kanalen hoogstens 48 uiteen) → `--color-on-surface` (luminantie < 0,05) of `--color-on-surface-variant` (< 0,2)"],
  ["R11", "Rest", "al het andere blijft staan en wordt geteld"],
];

/**
 * Beslist voor één kleur. Uitkomst: `{ regel, token, mix? }` (mix = dekking in procenten voor `color-mix`), of
 * `{ regel: "R11", reden }` voor een rest, of `{ regel: "R0" }` voor overslaan.
 */
export function beslis({ kleur, rol, functies, metGlas }, lichtTokens) {
  if (!kleur || rol === null || functies.includes("var")) return { regel: "R0" };
  if (kleur[3] === 0) return { regel: "R0" };
  const [r, g, b, a] = kleur;
  const rgb = kleurSleutel([r, g, b, 1]);
  const wit = rgb === "ffffff";
  const dekkend = a >= 1;
  const tussen = (x, y) => a >= x - 1e-9 && a <= y + 1e-9;
  if (dekkend && TABEL_VAST[rgb]) return { regel: "R1", token: TABEL_VAST[rgb] };
  if (wit && dekkend) {
    if (functies.includes("color-mix")) return { regel: "R2", token: "--color-surface-container-lowest" };
    if (rol === "tekst" || rol === "lijn") return { regel: "R2", token: "--immersie-op-accent" };
    if (rol === "vlak" || rol === "schaduw") return { regel: "R2", token: "--color-surface-container-lowest" };
    return { regel: "R11", reden: "wit in een eigen variabele: rol onbekend" };
  }
  if (wit) {
    if (Math.abs(a - 0.35) < 1e-9) return { regel: "R3", token: "--immersie-glans" };
    if (tussen(0.7, 0.8) && metGlas && rol === "vlak") return { regel: "R3", token: "--immersie-glas", glas: true };
    if (rol === "tekst" || rol === "lijn") return { regel: "R3", token: "--immersie-op-accent", mix: a };
    if (rol === "vlak" || rol === "schaduw") return { regel: "R3", token: "--color-surface-container-lowest", mix: a };
    return { regel: "R11", reden: "doorschijnend wit in een eigen variabele: rol onbekend" };
  }
  if (rgb === "316bf3" && !dekkend) {
    if (tussen(0.14, 0.18)) return { regel: "R4", token: "--immersie-gloed" };
    if (tussen(0.22, 0.35)) return { regel: "R4", token: "--immersie-gloed-sterk" };
    return { regel: "R4", token: "--immersie-accent-2", mix: a };
  }
  if (!dekkend) {
    if (rgb === "0f2a5c" && tussen(0.078, 0.15)) return { regel: "R5", token: "--immersie-schaduw" };
    if (rol === "schaduw") {
      if (rgb === "00288e" && tussen(0.08, 0.12)) return { regel: "R5", token: "--immersie-schaduw" };
      if (rgb === "0c1938" && tussen(0.1, 0.16)) return { regel: "R5", token: "--immersie-schaduw" };
      if (SCHADUWFAMILIE.includes(rgb) && a <= 0.35 + 1e-9) return { regel: "R5", token: "--immersie-schaduw" };
    }
    // Een sluier achter een paneel of venster: een donkere tint uit de schaduwfamilie als vlak, boven .15. Het
    // token --color-overlay is in elk thema de deklaag achter vensters (tokens.css), met dezelfde dekking.
    if (rol === "vlak" && SCHADUWFAMILIE.includes(rgb) && a > 0.15) return { regel: "R5", token: "--color-overlay", mix: a };
  }
  if (!dekkend && TABEL_VAST[rgb]) return { regel: "R9", token: TABEL_VAST[rgb], mix: a };
  if (dekkend && TABEL_RAND.has(rgb)) {
    if (rol === "lijn" || rol === "schaduw" || rol === "vlak") return { regel: "R6", token: "--immersie-rand" };
    return { regel: "R11", reden: "randkleur als tekst of in een eigen variabele" };
  }
  if (dekkend && TABEL_TINT[rgb]) {
    if (rol === "tekst") return { regel: "R7", token: "--immersie-op-accent" };
    if (rol === "vrij") return { regel: "R11", reden: "lichte tint in een eigen variabele: rol onbekend" };
    return { regel: "R7", token: TABEL_TINT[rgb] };
  }
  const exact = lichtTokens.find(([, w]) => zelfdeRgb(w, kleur) && w[3] === 1);
  if (exact && dekkend) return { regel: "R8", token: exact[0] };
  if (exact && !dekkend) return { regel: "R9", token: exact[0], mix: a };
  if (dekkend && rol === "lijn" && b > r && b >= g && luminantie(kleur) >= 0.35 && luminantie(kleur) < 0.8) return { regel: "R6", token: "--immersie-rand" };
  if (dekkend && rol === "tekst" && Math.max(r, g, b) - Math.min(r, g, b) <= 48 && luminantie(kleur) < 0.2) {
    return { regel: "R10", token: luminantie(kleur) < 0.05 ? "--color-on-surface" : "--color-on-surface-variant" };
  }
  const drempel = rol === "vlak" || rol === "schaduw" ? 0.6 : 0.8;
  if (dekkend && luminantie(kleur) >= drempel) {
    if (rol === "tekst") return { regel: "R10", token: "--immersie-op-accent" };
    if (rol === "vrij") return { regel: "R11", reden: "lichte kleur in een eigen variabele: rol onbekend" };
    let best = null;
    for (const naam of VLAKTOKENS) {
      const w = lichtTokens.find(([n]) => n === naam)?.[1];
      if (!w) continue;
      const d = (w[0] - r) ** 2 + (w[1] - g) ** 2 + (w[2] - b) ** 2;
      if (!best || d < best[1]) best = [naam, d];
    }
    if (best) return { regel: "R10", token: best[0] };
  }
  return { regel: "R11", reden: dekkend ? "geen eenduidig token" : "doorschijnende kleur zonder eenduidig token" };
}

// De browser bewaart de dekking van `rgba()` en `#rrggbbaa` in 8 bits; `color-mix()` niet. Daarom de dekking eerst
// op 1/255 afronden, zodat de gemengde kleur in licht exact gelijk is aan de oorspronkelijke.
const procent = (a) => `${+((Math.round(a * 255) / 255) * 100).toFixed(3)}%`;

/** Lichte tokens als `[naam, [r,g,b,a]]`, in de voorkeursvolgorde bij gelijke waarde. */
function lichtTokenLijst(tokensCss) {
  const { licht } = leesThemas(tokensCss);
  const lijst = licht.map(([n, w]) => [n, leesKleur(w)]).filter(([, k]) => k);
  const rang = (n) => {
    const i = VOORKEUR_BIJ_GELIJKE_WAARDE.indexOf(n);
    return i < 0 ? VOORKEUR_BIJ_GELIJKE_WAARDE.length : i;
  };
  // Tokens die alleen een bijzondere rol hebben, doen niet mee als bestemming van een gewone kleur.
  const uitgesloten = /^--color-(overlay|surface-tint|surface-bright|surface-dim|background|on-background|surface-variant|disabled-vlak|on-disabled|tabel-zebra|inverse-.*|on-(primary|secondary|tertiary|error)(-container)?)$/;
  return lijst.filter(([n]) => !uitgesloten.test(n)).sort((x, y) => rang(x[0]) - rang(y[0]));
}

/**
 * Vertaalt de vaste kleuren in `css`. Geeft de nieuwe CSS terug, de ruwe ontwerpvariabelen voor het lichte thema
 * (`ontwerp`: naam → `{ kleur, glas }`), elke vertaling (`vertaald`) en elke rest (`rest`).
 */
export function vertaalKleuren(css, tokensCss) {
  const lichtTokens = lichtTokenLijst(tokensCss);
  const lichtVan = lichteKleurVan(tokensCss);
  const boom = ontleedCss(css);
  const vervangingen = [];
  const vertaald = [];
  const rest = [];
  const ontwerp = new Map();
  const loop = (knopen, voorouders) => {
    for (const k of knopen) {
      if (k.type === "regel") {
        if (/^@property\b/.test(k.prelude)) continue;
        loop(k.kinderen, [...voorouders, k]);
        continue;
      }
      if (k.type !== "decl") continue;
      const rol = rolVan(k.eigenschap);
      const ouder = voorouders.at(-1);
      const metGlas = (ouder?.kinderen ?? []).some((d) => d.type === "decl" && /^(-webkit-)?backdrop-filter$/i.test(d.eigenschap) && !/^none\b/i.test(d.waarde));
      for (const kl of vindKleuren(k.waarde)) {
        const besluit = beslis({ kleur: kl.kleur, rol, functies: kl.functies, metGlas }, lichtTokens);
        if (besluit.regel === "R0") continue;
        const plek = { eigenschap: k.eigenschap, selector: ouder?.prelude ?? "", kleur: kl.tekst, positie: k.waardeStart + kl.start };
        if (besluit.regel === "R11") {
          rest.push({ ...plek, rol, reden: besluit.reden });
          continue;
        }
        const tokenLicht = lichtVan(besluit.token);
        let nieuw;
        if (besluit.mix !== undefined) {
          nieuw = `color-mix(in srgb, var(${besluit.token}) ${procent(besluit.mix)}, transparent)`;
          const exact = tokenLicht && zelfdeRgb(tokenLicht, kl.kleur) && tokenLicht[3] === 1;
          if (!exact) nieuw = ontwerpVar(ontwerp, kl.kleur, nieuw, false);
        } else {
          nieuw = `var(${besluit.token})`;
          if (!zelfdeKleur(tokenLicht, kl.kleur)) nieuw = ontwerpVar(ontwerp, kl.kleur, nieuw, Boolean(besluit.glas));
        }
        vervangingen.push([k.waardeStart + kl.start, k.waardeStart + kl.eind, nieuw]);
        vertaald.push({ ...plek, rol, regel: besluit.regel, token: besluit.token, nieuw });
      }
    }
  };
  loop(boom.kinderen, []);
  vervangingen.sort((x, y) => x[0] - y[0]);
  let uit = "";
  let vorig = 0;
  for (const [s, e, t] of vervangingen) {
    uit += css.slice(vorig, s) + t;
    vorig = e;
  }
  uit += css.slice(vorig);
  return { css: uit, ontwerp, vertaald, rest };
}

function ontwerpVar(ontwerp, kleur, terugval, glas) {
  const naam = `--im-licht-${glas ? "glas-" : ""}${kleurSleutel(kleur)}`;
  const [r, g, b, a] = kleur;
  ontwerp.set(naam, { kleur: a < 1 ? `rgba(${r}, ${g}, ${b}, ${+a.toFixed(4)})` : `#${kleurSleutel(kleur)}`, glas });
  return `var(${naam}, ${terugval})`;
}

/**
 * De ruwe ontwerpvariabelen: alleen in het lichte standaardthema (geen `data-theme` op `<html>`) houden de varianten
 * daarmee hun ontwerpkleur. Een glasvariabele geldt bovendien alleen als het glas aan staat, zodat *Glas uit*,
 * `prefers-reduced-transparency`, geforceerde kleuren, een browser zonder `backdrop-filter` en afdrukken het effen
 * glas van het contract krijgen (FO §5).
 */
export function lichtOntwerpCss(ontwerp) {
  const gewoon = [...ontwerp].filter(([, v]) => !v.glas);
  const glas = [...ontwerp].filter(([, v]) => v.glas);
  const blok = (sel, lijst) => (lijst.length ? `${sel} {\n${lijst.map(([n, v]) => `  ${n}: ${v.kleur};`).join("\n")}\n}` : "");
  const uit = (lijst) => lijst.map(([n]) => `  ${n}: initial;`).join("\n");
  return [
    "/* Ontwerpkleuren van de varianten, alleen in het lichte standaardthema (tools/componenten/thema-voorbeeld.mjs). */",
    blok(":root:not([data-theme])", gewoon),
    blok(':root:not([data-theme]):not([data-glas="uit"])', glas),
    glas.length
      ? `@media (prefers-reduced-transparency: reduce), (forced-colors: active), print {\n  :root {\n${uit(glas).replaceAll("\n", "\n  ").replace(/^/, "  ")}\n  }\n}\n@supports not ((-webkit-backdrop-filter: blur(1px)) or (backdrop-filter: blur(1px))) {\n  :root {\n${uit(glas).replaceAll("\n", "\n  ").replace(/^/, "  ")}\n  }\n}`
      : "",
  ]
    .filter(Boolean)
    .join("\n");
}

/** De kleuren uit FO §3.3 die nog als vaste waarde in `css` staan (zelfde overslaanregels als de vertaler). */
export function telFoResten(css) {
  const fo = new Set(["00288e", "316bf3", "7c3aed", "ffffff", "0051d5", "1e40af", "047857", "b45309", "b91c1c", "0f2a5c", "0c1938", ...TABEL_RAND, ...Object.keys(TABEL_TINT)]);
  let n = 0;
  const loop = (knopen) => {
    for (const k of knopen) {
      if (k.type === "regel") {
        if (!/^@property\b/.test(k.prelude)) loop(k.kinderen);
        continue;
      }
      if (k.type !== "decl" || rolVan(k.eigenschap) === null || k.eigenschap.startsWith("--im-licht-")) continue;
      for (const kl of vindKleuren(k.waarde)) {
        if (!kl.kleur || kl.kleur[3] === 0 || kl.functies.includes("var")) continue;
        if (fo.has(kleurSleutel([...kl.kleur.slice(0, 3), 1]))) n++;
      }
    }
  };
  loop(ontleedCss(css).kinderen);
  return n;
}

/* ------------------------------------------------------------------------------------------------------------ */
/* De themakiezer                                                                                                */
/* ------------------------------------------------------------------------------------------------------------ */

/** Leest de vaste thema's met hun naam uit `packages/weergave/src/index.ts`, in de volgorde van `VASTE_THEMAS`. */
export function leesThemaNamen(weergaveTs) {
  const volgorde = /VASTE_THEMAS[^=]*=\s*\[([^\]]*)\]/.exec(weergaveTs)?.[1].match(/"([a-z-]+)"/g)?.map((s) => s.slice(1, -1));
  const blokTekst = /VAST_BLOK[^=]*=\s*\{([\s\S]*?)\};/.exec(weergaveTs)?.[1] ?? "";
  const keuzeVan = Object.fromEntries([...blokTekst.matchAll(/"?([a-z-]+)"?\s*:\s*"([a-z-]+)"/g)].map((m) => [m[2], m[1]]));
  const tekstBlok = /THEMA_TEKSTEN[^=]*=\s*\{([\s\S]*?)\n\};/.exec(weergaveTs)?.[1] ?? "";
  const naamVan = Object.fromEntries([...tekstBlok.matchAll(/"?([a-z-]+)"?\s*:\s*\{\s*naam:\s*"([^"]+)"/g)].map((m) => [m[1], m[2]]));
  if (!volgorde || volgorde.length === 0) throw new Error("weergave: VASTE_THEMAS niet gevonden");
  return volgorde.map((id) => {
    const naam = naamVan[keuzeVan[id]];
    if (!naam) throw new Error(`weergave: geen naam voor thema ${id}`);
    return { id, naam };
  });
}

const escHtml = (s) => String(s).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");

/**
 * De themakiezer: een ingeklapte `<details>` in de zijbalk (één regel; CLAUDE.md §4.14), met een echte `<select>` en
 * twee selectievakjes. Het script zet alleen attributen op `<html>`, slaat niets op, en de pagina opent altijd licht.
 * Zonder script blijft de kiezer verborgen (`hidden`): de pagina is dan gewoon de lichte catalogus.
 * `themas`: uit `leesThemaNamen`; alleen thema's met een blok in tokens.css (`beschikbaar`) worden getoond.
 */
export function themakiezer(themas, beschikbaar) {
  const lijst = themas.filter((t) => t.id === "light" || beschikbaar.includes(t.id));
  const opties = lijst.map((t) => `<option value="${escHtml(t.id)}"${t.id === "light" ? " selected" : ""}>${escHtml(t.naam)}</option>`).join("");
  const html = `<details class="themakiezer" id="voorbeeldthema" hidden><summary>Thema: <span id="voorbeeldthema-naam">${escHtml(lijst[0]?.naam ?? "Licht")}</span></summary><div class="themakiezer-inhoud"><label for="voorbeeldthema-thema">Thema van het voorbeeld</label><select id="voorbeeldthema-thema">${opties}</select><label class="themakiezer-vak"><input type="checkbox" id="voorbeeldthema-glas"> Glas uit</label><label class="themakiezer-vak"><input type="checkbox" id="voorbeeldthema-animaties"> Alle animaties uit</label><p class="themakiezer-noot">Alleen voor dit voorbeeld; niets wordt bewaard.</p></div></details>`;
  const css = `.themakiezer { margin: 0 0 14px; font-size: .82rem; }
.themakiezer summary { display: list-item; min-height: 44px; padding: 0 8px; line-height: 42px; border: 1px solid var(--outline-variant); border-radius: 6px; cursor: pointer; color: var(--on-surface); }
.themakiezer summary:hover { background: var(--surface-low); }
.themakiezer-inhoud { display: flex; flex-direction: column; gap: 6px; padding: 8px 2px 0; }
.themakiezer-inhoud label { font-weight: 600; }
.themakiezer select { width: 100%; min-height: 44px; padding: 0 8px; border: 1px solid var(--outline); border-radius: 6px; background: var(--surface-low); color: var(--on-surface); font: inherit; }
.themakiezer .themakiezer-vak { display: flex; align-items: center; gap: 8px; min-height: 44px; font-weight: 400; cursor: pointer; }
.themakiezer-vak input { width: 18px; height: 18px; }
.sidebar .themakiezer-noot { margin: 0; font-size: .74rem; }
@media print { .themakiezer { display: none; } }`;
  const js = `(() => {
  const kiezer = document.getElementById("voorbeeldthema");
  if (!kiezer) return;
  const html = document.documentElement;
  const thema = document.getElementById("voorbeeldthema-thema");
  const naam = document.getElementById("voorbeeldthema-naam");
  const glas = document.getElementById("voorbeeldthema-glas");
  const anim = document.getElementById("voorbeeldthema-animaties");
  // Altijd licht openen: een door de browser hersteld formulier telt niet.
  thema.value = "light"; glas.checked = false; anim.checked = false;
  html.removeAttribute("data-theme"); html.removeAttribute("data-glas"); html.classList.remove("animaties-uit");
  thema.addEventListener("change", () => {
    if (thema.value === "light") html.removeAttribute("data-theme"); else html.setAttribute("data-theme", thema.value);
    naam.textContent = thema.options[thema.selectedIndex].textContent;
  });
  glas.addEventListener("change", () => { if (glas.checked) html.setAttribute("data-glas", "uit"); else html.removeAttribute("data-glas"); });
  anim.addEventListener("change", () => html.classList.toggle("animaties-uit", anim.checked));
  kiezer.hidden = false;
})();`;
  return { html, css, js };
}
