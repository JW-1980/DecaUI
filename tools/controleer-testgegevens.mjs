#!/usr/bin/env node
// Controle dat de repository alleen aantoonbaar synthetische gegevens bevat (docs/TESTGEGEVENS.md).
// Gebruik: node tools/controleer-testgegevens.mjs [wortelmap]
import { execFileSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative, basename } from "node:path";
import { fileURLToPath } from "node:url";

const SLA_OVER_BASENAMES = new Set(["THIRD-PARTY-NOTICES.md", "LICENSE.md", "iban-lengtes.csv"]);
const SLA_OVER_PAD = /(^|\/)(node_modules|\.git)\//;
const SLA_OVER_EXT = /\.(svg|png|jpe?g|gif|webp|ico|woff2?|ttf|otf|pdf|zip|gz|wasm)$/i;
const SLA_OVER_LOCK = /(^|\/)(package-lock\.json|pnpm-lock\.yaml|yarn\.lock|.*\.lock)$/;

export function iban97(iban) {
  const s = iban.slice(4) + iban.slice(0, 4);
  let rest = 0;
  for (const ch of s) {
    const v = /[0-9]/.test(ch) ? ch : String(ch.charCodeAt(0) - 55);
    for (const d of v) rest = (rest * 10 + Number(d)) % 97;
  }
  return rest === 1;
}

function lijstBestanden(wortel) {
  let lijst;
  try {
    lijst = execFileSync("git", ["ls-files"], { cwd: wortel, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] })
      .split("\n").filter(Boolean);
  } catch {
    lijst = [];
    const loop = (map) => {
      for (const naam of readdirSync(map)) {
        const p = join(map, naam);
        if (statSync(p).isDirectory()) { if (naam !== ".git" && naam !== "node_modules") loop(p); }
        else lijst.push(relative(wortel, p).split("\\").join("/"));
      }
    };
    loop(wortel);
  }
  return lijst.filter((f) => !SLA_OVER_PAD.test(f) && !SLA_OVER_EXT.test(f) && !SLA_OVER_LOCK.test(f) && !SLA_OVER_BASENAMES.has(basename(f)));
}

function leesToegestaan(wortel) {
  const p = join(wortel, "tools", "testgegevens-toegestaan.json");
  const leeg = { iban: new Set(), btw: new Set(), bsn: new Set(), kvk: new Set(), telefoon: new Set() };
  if (!existsSync(p)) return leeg;
  const json = JSON.parse(readFileSync(p, "utf8"));
  for (const soort of Object.keys(leeg)) {
    for (const e of json[soort] ?? []) {
      if (!e.waarde || !e.reden) throw new Error(`testgegevens-toegestaan.json: ${soort}-item zonder waarde of reden`);
      leeg[soort].add(String(e.waarde).replace(/[\s-]/g, ""));
    }
  }
  return leeg;
}

const sch = (s) => s.replace(/[\s-]/g, "");

export function controleer(wortel) {
  const toegestaan = leesToegestaan(wortel);
  const fouten = [];
  const meld = (f, i, soort, waarde) => fouten.push(`${f}:${i + 1}: ${soort} ${waarde}`);
  for (const f of lijstBestanden(wortel)) {
    let tekst;
    try { tekst = readFileSync(join(wortel, f), "utf8"); } catch { continue; }
    if (tekst.includes("\u0000")) continue;
    tekst.split("\n").forEach((regel, i) => {
      for (const m of regel.matchAll(/[A-Za-z0-9._%+-]+@([A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.([A-Za-z]{2,}))\b/g)) {
        if (m[2].toLowerCase() !== "example") meld(f, i, "e-mailadres buiten .example:", m[0]);
      }
      for (const m of regel.matchAll(/(?<![A-Za-z0-9])[A-Z]{2}[0-9]{2}[A-Z0-9]{11,30}(?![A-Za-z0-9])/g)) {
        if (iban97(m[0]) && !toegestaan.iban.has(m[0])) meld(f, i, "IBAN niet toegestaan:", m[0]);
      }
      for (const m of regel.matchAll(/(?<![A-Za-z0-9])NL\d{9}B\d{2}(?![A-Za-z0-9])/g)) {
        if (!toegestaan.btw.has(m[0])) meld(f, i, "BTW-id niet toegestaan:", m[0]);
      }
      for (const m of regel.matchAll(/kvk[^0-9\n]{0,12}(\d{4} ?\d{4,5})(?!\d)/gi)) {
        if (!toegestaan.kvk.has(sch(m[1]))) meld(f, i, "KvK-nummer niet toegestaan:", m[1]);
      }
      for (const m of regel.matchAll(/(?:bsn|burgerservicenummer)[^0-9\n]{0,6}(\d{3} ?\d{3} ?\d{3})(?!\d)/gi)) {
        if (!toegestaan.bsn.has(sch(m[1]))) meld(f, i, "BSN niet toegestaan:", m[1]);
      }
      for (const m of regel.matchAll(/(?<![\w.,])(?:(?:\+31|0031)[ -]?\(?0?\)?[1-9][0-9 -]{7,10}[0-9]|06[ -]?[0-9]{8}|0[1-9][0-9]{1,2}-[0-9]{6,8})(?![\d-])/g)) {
        if (!toegestaan.telefoon.has(sch(m[0]))) meld(f, i, "telefoonnummer niet toegestaan:", m[0]);
      }
    });
  }
  return fouten;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const wortel = process.argv[2] ?? join(fileURLToPath(import.meta.url), "..", "..");
  const fouten = controleer(wortel);
  if (fouten.length) {
    console.error(`Testgegevenscontrole GEFAALD (${fouten.length}):\n${fouten.join("\n")}`);
    process.exit(1);
  }
  console.log("Testgegevenscontrole geslaagd: geen niet-toegestane gegevens gevonden.");
}
