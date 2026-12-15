#!/usr/bin/env node
/**
 * DecaUI — periodieke controle van de pasmodellen
 * ------------------------------------------------------------------
 * Kijkt of de banken hun betaalpas- of creditcardontwerp hebben
 * aangepast. Geen AI nodig om te détecteren: het script downloadt de
 * bronpagina's en referentieafbeeldingen uit bronnen.json, maakt
 * vingerafdrukken en vergelijkt die met status.json.
 *
 * Gebruik:
 *   node tools/pasmodellen/controleer-pasmodellen.mjs
 *   node tools/pasmodellen/controleer-pasmodellen.mjs --force
 *   node tools/pasmodellen/controleer-pasmodellen.mjs --force --dry-run
 *   node tools/pasmodellen/controleer-pasmodellen.mjs --webhook=https://...
 *
 * Exitcodes: 0 = geen meldingen / nog niet aan de beurt / nulmeting,
 *            1 = controle nodig (gewijzigd of bron stuk), 2 = fataal.
 */
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const HIER = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HIER, '..', '..');
const CONFIG_PAD = join(HIER, 'bronnen.json');
const STATUS_PAD = join(HIER, 'status.json');
const RAPPORT_PAD = join(HIER, 'rapport.md');
const REFERENTIES_MAP = join(HIER, 'referenties');

const ARGUMENTEN = process.argv.slice(2);
const vlag = (...namen) => namen.some((naam) => ARGUMENTEN.includes(naam));
const waardeVan = (naam) => {
  const met = ARGUMENTEN.find((arg) => arg.startsWith(`${naam}=`));
  if (met) return met.slice(naam.length + 1);
  const index = ARGUMENTEN.indexOf(naam);
  return index >= 0 && ARGUMENTEN[index + 1] && !ARGUMENTEN[index + 1].startsWith('--') ? ARGUMENTEN[index + 1] : '';
};

const FORCE = vlag('--force', '--nu');
const DRY_RUN = vlag('--dry-run', '--droog');
const HELP = vlag('--help', '-h');
const WEBHOOK = waardeVan('--webhook') || process.env.PASMODELLEN_WEBHOOK || '';
const MAANDEN_ARG = Number.parseInt(waardeVan('--maanden') || waardeVan('--interval'), 10);

function help() {
  console.log(`DecaUI — pasmodellen periodiek controleren

Gebruik:
  node tools/pasmodellen/controleer-pasmodellen.mjs [opties]

Standaard draait de controle alleen als status.json zegt dat het weer tijd is
(elke 3 maanden, ingesteld met "intervalMaanden" in bronnen.json). Zonder
status.json wordt een nulmeting vastgelegd.

Opties:
  --force, --nu          voer de controle nu uit, ook als de volgende datum nog niet is bereikt
  --dry-run, --droog     doe de controle en toon de uitkomst, maar schrijf niets weg
  --maanden=6            gebruik een ander interval voor de volgende controle (1-24)
  --webhook=URL          POST een JSON-samenvatting bij meldingen (of zet PASMODELLEN_WEBHOOK)
  --help, -h             deze uitleg

Exitcodes: 0 = niets aan de hand, 1 = controle nodig, 2 = fout in configuratie of status.
`);
}

function fataal(tekst) {
  console.error(`FOUT: ${tekst}`);
  process.exit(2);
}

const sha256 = (data) => createHash('sha256').update(data).digest('hex');

function decodeer(tekst) {
  const benoemd = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', euro: '€', ndash: '–', mdash: '—', hellip: '…', copy: '©', reg: '®', trade: '™', lsquo: '‘', rsquo: '’', ldquo: '“', rdquo: '”', pound: '£', times: '×', bull: '•' };
  return String(tekst)
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec) => String.fromCodePoint(Number(dec)))
    .replace(/&([a-z]+);/gi, (m, naam) => benoemd[naam.toLowerCase()] ?? m);
}

function attr(tag, naam) {
  const patroon = new RegExp(`(?:^|\\s)${naam}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`, 'i');
  const m = tag.match(patroon);
  return m ? decodeer(m[1] ?? m[2] ?? m[3] ?? '').trim() : '';
}

function leesConfig() {
  if (!existsSync(CONFIG_PAD)) fataal(`bronnen.json ontbreekt op ${CONFIG_PAD}`);
  let cfg;
  try {
    cfg = JSON.parse(readFileSync(CONFIG_PAD, 'utf8'));
  } catch (fout) {
    fataal(`bronnen.json is geen geldige JSON: ${fout.message}`);
  }
  if (!cfg || !Array.isArray(cfg.passen) || !cfg.passen.length) fataal('bronnen.json bevat geen "passen"-lijst.');
  const ids = new Set();
  for (const entry of cfg.passen) {
    if (!entry.id || !entry.label || !Array.isArray(entry.paginas) || !Array.isArray(entry.afbeeldingen)) {
      fataal(`Onvolledige pas in bronnen.json: ${entry.id || '(zonder id)'}`);
    }
    if (ids.has(entry.id)) fataal(`Dubbele id in bronnen.json: ${entry.id}`);
    ids.add(entry.id);
    for (const bron of [...entry.paginas, ...entry.afbeeldingen]) {
      try {
        const u = new URL(bron.url);
        if (!/^https?:$/.test(u.protocol)) throw new Error('geen http(s)');
      } catch {
        fataal(`Ongeldige URL bij ${entry.id}: ${bron.url}`);
      }
    }
  }
  cfg.intervalMaanden = Number.isFinite(Number(cfg.intervalMaanden)) ? Math.min(24, Math.max(1, Number(cfg.intervalMaanden))) : 3;
  cfg.timeoutSeconden = Number.isFinite(Number(cfg.timeoutSeconden)) ? Math.min(60, Math.max(5, Number(cfg.timeoutSeconden))) : 20;
  cfg.userAgent = cfg.userAgent || 'DecaUI-PasmodellenControle/1.0';
  return cfg;
}

function leesStatus() {
  if (!existsSync(STATUS_PAD)) return null;
  try {
    const data = JSON.parse(readFileSync(STATUS_PAD, 'utf8'));
    return data && typeof data === 'object' ? data : null;
  } catch (fout) {
    fataal(`status.json is beschadigd (${fout.message}). Verwijder of herstel het bestand en probeer opnieuw.`);
  }
}

function voegMaandenToe(datum, maanden) {
  const d = new Date(datum.getTime());
  const dag = d.getDate();
  d.setDate(1);
  d.setMonth(d.getMonth() + maanden);
  const laatsteDag = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
  d.setDate(Math.min(dag, laatsteDag));
  return d;
}

function datumKort(datum) {
  try {
    return new Intl.DateTimeFormat('nl-NL', { dateStyle: 'medium', timeStyle: 'short' }).format(datum);
  } catch {
    return datum.toISOString();
  }
}

const datumMap = (datum = new Date()) =>
  `${datum.getFullYear()}-${String(datum.getMonth() + 1).padStart(2, '0')}-${String(datum.getDate()).padStart(2, '0')}`;

function kort(hash) {
  return hash ? String(hash).slice(0, 12) : '—';
}

/* ------------------------------------------------------------------ */
/* Ophalen                                                             */
/* ------------------------------------------------------------------ */
async function haalEenKeer(url, extraHeaders, timeoutSeconden, userAgent) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutSeconden * 1000);
  try {
    const antwoord = await fetch(url, {
      redirect: 'follow',
      signal: controller.signal,
      headers: {
        'User-Agent': userAgent,
        'Accept-Language': 'nl-NL,nl;q=0.9,en;q=0.6',
        Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,image/png,image/jpeg,*/*;q=0.8',
        ...(extraHeaders || {}),
      },
    });
    const buf = Buffer.from(await antwoord.arrayBuffer());
    return { ok: antwoord.ok, status: antwoord.status, buf, contentType: antwoord.headers.get('content-type') || '' };
  } catch (fout) {
    const reden = fout?.name === 'AbortError' ? 'timeout' : fout?.cause?.code || fout?.message || 'netwerkfout';
    return { ok: false, status: 0, buf: null, contentType: '', fout: String(reden) };
  } finally {
    clearTimeout(timer);
  }
}

/* Eén korte herhaling voor netwerkfouten, timeouts, 429 en 5xx voorkomt
   valse "bron stuk"-meldingen door een tijdelijke hapering. */
async function haal(url, extraHeaders, timeoutSeconden, userAgent) {
  let resultaat = await haalEenKeer(url, extraHeaders, timeoutSeconden, userAgent);
  if (resultaat.ok) return resultaat;
  const tijdelijk = resultaat.status === 0 || resultaat.status === 429 || resultaat.status >= 500;
  if (!tijdelijk) return resultaat;
  await new Promise((resolve) => setTimeout(resolve, 1200));
  resultaat = await haalEenKeer(url, extraHeaders, timeoutSeconden, userAgent);
  return resultaat;
}

async function metPool(taken, breedte, fn) {
  const resultaten = new Array(taken.length);
  let volgende = 0;
  const werkers = Array.from({ length: Math.min(breedte, taken.length) }, async () => {
    while (true) {
      const index = volgende++;
      if (index >= taken.length) break;
      resultaten[index] = await fn(taken[index], index);
    }
  });
  await Promise.all(werkers);
  return resultaten;
}

/* ------------------------------------------------------------------ */
/* Pagina- en beeldvingerafdrukken                                     */
/* ------------------------------------------------------------------ */
const KERN_WOORDEN = /betaalpas|debit|creditcard|credit card|mastercard|visa|maestro|nieuwe pas|nieuwe creditcard|pasontwerp|kaartontwerp|pinpas/i;
const UITSLUIT_WOORDEN = /cookie|privacy|javascript|nieuwsbrief|accepteer|inloggen|wachtwoord|iban|sortcode|bic\b/i;

function canoniekeUrl(bron, waarde) {
  if (!waarde || /^(data:|javascript:|mailto:|#)/i.test(waarde)) return '';
  try {
    const u = new URL(waarde, bron);
    if (!/^https?:$/.test(u.protocol)) return '';
    return `${u.origin}${u.pathname}`;
  } catch {
    return '';
  }
}

function zichtbareTekst(html, volledig = false) {
  let zonder = html
    .replace(/<script\b[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style\b[\s\S]*?<\/style>/gi, ' ')
    .replace(/<noscript\b[\s\S]*?<\/noscript>/gi, ' ')
    .replace(/<template\b[\s\S]*?<\/template>/gi, ' ')
    .replace(/<svg\b[\s\S]*?<\/svg>/gi, ' ');
  if (!volledig) {
    zonder = zonder.replace(/<(?:nav|header|footer)\b[\s\S]*?<\/(?:nav|header|footer)>/gi, ' ');
  }
  zonder = zonder.replace(/<[^>]+>/g, ' ');
  return decodeer(zonder).replace(/\s+/g, ' ').trim();
}

function kernzinnenUit(tekst) {
  const stukken = tekst.split(/(?<=[.!?])\s+|\s{2,}/);
  const gezien = new Set();
  const uit = [];
  for (const stuk of stukken) {
    const zin = stuk.replace(/\s+/g, ' ').trim();
    if (zin.length < 28 || zin.length > 260) continue;
    if (!KERN_WOORDEN.test(zin) || UITSLUIT_WOORDEN.test(zin)) continue;
    const sleutel = zin.toLowerCase();
    if (gezien.has(sleutel)) continue;
    gezien.add(sleutel);
    uit.push(zin);
    if (uit.length >= 24) break;
  }
  return uit;
}

function fingerprintPagina(html, paginaUrl, entry) {
  const titelMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  const titel = titelMatch ? decodeer(titelMatch[1]).replace(/\s+/g, ' ').trim() : '';
  let omschrijving = '';
  const metaTags = [...html.matchAll(/<meta\b[^>]*>/gi)].map((m) => m[0]);
  for (const tag of metaTags) {
    const naam = (attr(tag, 'name') || attr(tag, 'property') || '').toLowerCase();
    if (!omschrijving && ['description', 'og:description', 'twitter:description'].includes(naam)) {
      omschrijving = attr(tag, 'content').replace(/\s+/g, ' ').trim();
    }
  }
  const signalen = new Set();
  for (const tag of metaTags) {
    const naam = (attr(tag, 'property') || attr(tag, 'name') || '').toLowerCase();
    if (['og:image', 'og:image:secure_url', 'twitter:image', 'twitter:image:src'].includes(naam)) {
      const url = canoniekeUrl(paginaUrl, attr(tag, 'content'));
      if (url) signalen.add(url);
    }
  }
  for (const m of html.matchAll(/<(?:img|source)\b[^>]*>/gi)) {
    const tag = m[0];
    const alt = attr(tag, 'alt') || attr(tag, 'title') || '';
    const srcRuw = attr(tag, 'src') || attr(tag, 'data-src') || attr(tag, 'data-lazy-src') || (attr(tag, 'srcset').split(',')[0] || '').trim().split(/\s+/)[0] || '';
    if (!srcRuw || /^data:/i.test(srcRuw)) continue;
    const kandidaat = `${alt} ${srcRuw}`;
    const isRaster = /\.(png|jpe?g|webp|avif|gif)(\?|#|$)/i.test(srcRuw);
    if (!KERN_WOORDEN.test(kandidaat) && !(isRaster && /pas|kaart|card/i.test(alt))) continue;
    if (/\.svg(\?|#|$)/i.test(srcRuw) && !KERN_WOORDEN.test(alt)) continue;
    const url = canoniekeUrl(paginaUrl, srcRuw);
    if (url) signalen.add(url);
  }
  const signaalLijst = [...signalen].sort().slice(0, 30);
  const tekst = zichtbareTekst(html);
  const kernzinnen = kernzinnenUit(tekst);
  /* Sterke vingerafdruk: titel + relevante bronafbeeldingen. Lopende marketingtekst
     en de meta-omschrijving veranderen regelmatig zonder dat het pasontwerp wijzigt;
     die krijgen een aparte tekstHash en leveren alleen een informatieve melding op. */
  const hash = sha256(JSON.stringify({ titel, signalen: signaalLijst }));
  const tekstHash = sha256(JSON.stringify(kernzinnen));
  const resultaat = { ok: true, status: 200, hash, tekstHash, titel, omschrijving, signalen: signaalLijst, kernzinnen };
  if (entry.waarschuwingAlsAfwezig) {
    const volledigeTekst = zichtbareTekst(html, true).toLowerCase();
    resultaat.letopGevonden = volledigeTekst.includes(entry.waarschuwingAlsAfwezig.toLowerCase());
  }
  return resultaat;
}

function leesBeeldType(buf) {
  if (!buf || buf.length < 12) return '';
  if (buf[0] === 0x89 && buf.toString('ascii', 1, 4) === 'PNG') return 'png';
  if (buf[0] === 0xff && buf[1] === 0xd8) return 'jpeg';
  if (buf.toString('ascii', 0, 4) === 'RIFF' && buf.toString('ascii', 8, 12) === 'WEBP') return 'webp';
  if (buf.toString('ascii', 0, 3) === 'GIF') return 'gif';
  return '';
}

function beeldAfmetingen(buf, type) {
  try {
    if (type === 'png' && buf.length >= 24) return { breedte: buf.readUInt32BE(16), hoogte: buf.readUInt32BE(20) };
    if (type === 'gif' && buf.length >= 10) return { breedte: buf.readUInt16LE(6), hoogte: buf.readUInt16LE(8) };
    if (type === 'jpeg') {
      let i = 2;
      while (i + 9 < buf.length) {
        if (buf[i] !== 0xff) { i++; continue; }
        const marker = buf[i + 1];
        if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) {
          return { hoogte: buf.readUInt16BE(i + 5), breedte: buf.readUInt16BE(i + 7) };
        }
        const lengte = buf.readUInt16BE(i + 2);
        if (lengte < 2) break;
        i += 2 + lengte;
      }
      return null;
    }
    if (type === 'webp' && buf.length >= 30) {
      const chunk = buf.toString('ascii', 12, 16);
      if (chunk === 'VP8X') return { breedte: 1 + buf.readUIntLE(24, 3), hoogte: 1 + buf.readUIntLE(27, 3) };
      if (chunk === 'VP8 ') return { breedte: buf.readUInt16LE(26) & 0x3fff, hoogte: buf.readUInt16LE(28) & 0x3fff };
      if (chunk === 'VP8L') {
        const b0 = buf[21], b1 = buf[22], b2 = buf[23], b3 = buf[24];
        return { breedte: 1 + (b0 | ((b1 & 0x3f) << 8)), hoogte: 1 + ((b1 >> 6) | (b2 << 2) | ((b3 & 0x0f) << 10)) };
      }
    }
  } catch {
    /* onbekend formaat: geen afmetingen */
  }
  return null;
}

/* ------------------------------------------------------------------ */
/* Bronnen ophalen en vergelijken                                      */
/* ------------------------------------------------------------------ */
async function verwerkPagina(entry, bron, cfg) {
  const antwoord = await haal(bron.url, bron.headers, cfg.timeoutSeconden, cfg.userAgent);
  if (!antwoord.ok || !antwoord.buf || antwoord.buf.length < 200) {
    return {
      ok: false,
      status: antwoord.status,
      fout: antwoord.fout || (antwoord.ok ? 'lege pagina' : `HTTP ${antwoord.status}`),
      url: bron.url,
      label: bron.label || bron.url,
    };
  }
  const fp = fingerprintPagina(antwoord.buf.toString('utf8'), bron.url, entry);
  return { ...fp, url: bron.url, label: bron.label || bron.url };
}

async function verwerkAfbeelding(entry, bron, cfg) {
  const antwoord = await haal(bron.url, bron.headers, cfg.timeoutSeconden, cfg.userAgent);
  if (!antwoord.ok || !antwoord.buf) {
    return {
      resultaat: {
        ok: false,
        status: antwoord.status,
        fout: antwoord.fout || `HTTP ${antwoord.status}`,
        url: bron.url,
        referentie: bron.referentie || '',
        label: bron.label || bron.url,
      },
      buf: null,
    };
  }
  const type = leesBeeldType(antwoord.buf);
  if (!type) {
    return {
      resultaat: {
        ok: false,
        status: antwoord.status,
        fout: `geen afbeelding (${(antwoord.contentType || 'onbekend type').split(';')[0]})`,
        url: bron.url,
        referentie: bron.referentie || '',
        label: bron.label || bron.url,
      },
      buf: null,
    };
  }
  const maten = beeldAfmetingen(antwoord.buf, type);
  return {
    resultaat: {
      ok: true,
      status: antwoord.status,
      hash: sha256(antwoord.buf),
      bytes: antwoord.buf.length,
      type,
      breedte: maten?.breedte ?? null,
      hoogte: maten?.hoogte ?? null,
      url: bron.url,
      referentie: bron.referentie || '',
      label: bron.label || bron.url,
    },
    buf: antwoord.buf,
  };
}

function verschilSets(oud, nieuw) {
  const oudSet = new Set(oud || []);
  const nieuwSet = new Set(nieuw || []);
  const toegevoegd = [...nieuwSet].filter((x) => !oudSet.has(x));
  const verdwenen = [...oudSet].filter((x) => !nieuwSet.has(x));
  return { toegevoegd, verdwenen };
}

function vergelijkPagina(oud, nieuw) {
  const uit = [];
  if ((oud.titel || '') !== (nieuw.titel || '')) uit.push(`titel gewijzigd: "${oud.titel || '—'}" → "${nieuw.titel || '—'}"`);
  const sig = verschilSets(oud.signalen, nieuw.signalen);
  if (sig.toegevoegd.length) uit.push(`nieuwe bronafbeelding(en): ${sig.toegevoegd.slice(0, 4).join(', ')}`);
  if (sig.verdwenen.length) uit.push(`verdwenen bronafbeelding(en): ${sig.verdwenen.slice(0, 4).join(', ')}`);
  const zin = verschilSets(oud.kernzinnen, nieuw.kernzinnen);
  if (zin.toegevoegd.length) uit.push(`nieuwe tekst: "${zin.toegevoegd[0]}"${zin.toegevoegd.length > 1 ? ` (+${zin.toegevoegd.length - 1} meer)` : ''}`);
  if (zin.verdwenen.length) uit.push(`verdwenen tekst: "${zin.verdwenen[0]}"${zin.verdwenen.length > 1 ? ` (+${zin.verdwenen.length - 1} meer)` : ''}`);
  if (!uit.length) uit.push('de vingerafdruk is anders, maar titel, bronafbeeldingen en kerntekst zijn gelijk');
  return uit;
}

function bewaarReferentie(entry, bron, buf, datum) {
  const map = join(REFERENTIES_MAP, datumMap(datum));
  mkdirSync(map, { recursive: true });
  const type = leesBeeldType(buf) || 'bin';
  const basis = (bron.referentie || `${entry.id.replace(/[^a-z0-9]+/gi, '-')}.${type}`).replace(/[^a-zA-Z0-9._-]/g, '-');
  const pad = join(map, basis);
  writeFileSync(pad, buf);
  return relative(ROOT, pad).replaceAll('\\', '/');
}

function omschrijfBron(type, res) {
  if (!res.ok) return `niet bereikbaar (${res.fout || `HTTP ${res.status}`})`;
  if (type === 'afbeelding') {
    const maat = res.breedte && res.hoogte ? `${res.breedte}×${res.hoogte}` : 'afmeting onbekend';
    return `${res.type.toUpperCase()} · ${res.bytes} bytes · ${maat}`;
  }
  return `${res.signalen?.length || 0} bronafbeelding(en) · ${res.kernzinnen?.length || 0} kernzin(nen)`;
}

async function controleer(cfg, status) {
  const isBaseline = !status || !status.items || !Object.keys(status.items).length;
  const nuDatum = new Date();
  const taken = [];
  for (const entry of cfg.passen) {
    for (const bron of entry.paginas) taken.push({ type: 'pagina', entry, bron, url: bron.url });
    for (const bron of entry.afbeeldingen) taken.push({ type: 'afbeelding', entry, bron, url: bron.url });
  }

  const ruw = await metPool(taken, 6, async (taak) => {
    try {
      if (taak.type === 'pagina') {
        return { taak, resultaat: await verwerkPagina(taak.entry, taak.bron, cfg), buf: null };
      }
      const { resultaat, buf } = await verwerkAfbeelding(taak.entry, taak.bron, cfg);
      return { taak, resultaat, buf };
    } catch (fout) {
      return {
        taak,
        resultaat: { ok: false, status: 0, fout: String(fout?.message || fout), url: taak.url, label: taak.bron.label || taak.url },
        buf: null,
      };
    }
  });

  const huidig = {};
  for (const entry of cfg.passen) {
    huidig[entry.id] = {
      bank: entry.bank || '',
      soort: entry.soort || '',
      label: entry.label,
      model: entry.model || null,
      ...(entry.beschikbaar === false ? { beschikbaar: false } : {}),
      paginas: {},
      afbeeldingen: {},
    };
  }

  const alerts = [];
  const info = [];
  const nieuweItemsGemeld = new Set();

  for (const item of ruw) {
    const { taak, resultaat: res, buf } = item;
    const entry = taak.entry;
    const type = taak.type;
    const bron = taak.bron;
    const verzamel = type === 'pagina' ? 'paginas' : 'afbeeldingen';
    huidig[entry.id][verzamel][bron.url] = res;
    const oudItem = status?.items?.[entry.id];
    const oud = oudItem?.[verzamel]?.[bron.url];
    const bronNaam = bron.label || bron.url;

    if (isBaseline) {
      if (!res.ok) {
        info.push({ type: 'onbereikbaar', entryId: entry.id, label: entry.label, bron: bronNaam, omschrijving: `bij nulmeting niet bereikbaar: ${res.fout || `HTTP ${res.status}`}` });
      }
      if (type === 'pagina' && entry.waarschuwingAlsAfwezig && res.ok && res.letopGevonden === false) {
        info.push({ type: 'letop', entryId: entry.id, label: entry.label, bron: bronNaam, omschrijving: `de zin "${entry.waarschuwingAlsAfwezig}" staat niet op de pagina; controleer de monitoring.` });
      }
      continue;
    }

    if (!oudItem) {
      if (!nieuweItemsGemeld.has(entry.id)) {
        nieuweItemsGemeld.add(entry.id);
        info.push({ type: 'nieuw', entryId: entry.id, label: entry.label, omschrijving: 'nieuwe pas in de controle; vingerafdruk als basis vastgelegd' });
      }
      continue;
    }

    if (!oud) {
      info.push({ type: 'nieuw', entryId: entry.id, label: entry.label, bron: bronNaam, omschrijving: 'nieuwe bron in de controle' });
      continue;
    }

    if (res.ok && oud.ok) {
      if (res.hash !== oud.hash) {
        if (type === 'pagina') {
          alerts.push({ type: 'pagina', entryId: entry.id, label: entry.label, model: entry.model || null, bron: bronNaam, url: bron.url, verschillen: vergelijkPagina(oud, res) });
        } else {
          let bestand = null;
          if (!DRY_RUN && buf) bestand = bewaarReferentie(entry, bron, buf, nuDatum);
          alerts.push({
            type: 'afbeelding',
            entryId: entry.id,
            label: entry.label,
            model: entry.model || null,
            bron: bronNaam,
            url: bron.url,
            oud: { hash: oud.hash, bytes: oud.bytes, type: oud.type, breedte: oud.breedte, hoogte: oud.hoogte },
            nieuw: { hash: res.hash, bytes: res.bytes, type: res.type, breedte: res.breedte, hoogte: res.hoogte },
            bestand,
          });
        }
      }
      if (type === 'pagina' && res.hash === oud.hash && res.tekstHash && oud.tekstHash && res.tekstHash !== oud.tekstHash) {
        const zin = verschilSets(oud.kernzinnen, res.kernzinnen);
        const eerste = zin.toegevoegd?.[0] || zin.verdwenen?.[0] || 'lopende tekst';
        info.push({ type: 'pagina-tekst', entryId: entry.id, label: entry.label, bron: bronNaam, omschrijving: `lopende tekst gewijzigd (ter info, geen ontwerp-signaal): "${eerste.slice(0, 140)}"` });
      }
      if (type === 'pagina' && entry.waarschuwingAlsAfwezig) {
        if (oud.letopGevonden === true && res.letopGevonden === false) {
          alerts.push({ type: 'letop', entryId: entry.id, label: entry.label, model: entry.model || null, bron: bronNaam, url: bron.url, omschrijving: `De zin "${entry.waarschuwingAlsAfwezig}" staat niet meer op de pagina. Mogelijk biedt ${entry.bank} nu wel een creditcard aan; bekijk de pagina en voeg zo nodig een model toe.` });
        } else if (oud.letopGevonden === false && res.letopGevonden === true) {
          info.push({ type: 'hersteld', entryId: entry.id, label: entry.label, bron: bronNaam, omschrijving: `De zin "${entry.waarschuwingAlsAfwezig}" staat weer op de pagina.` });
        }
      }
    } else if (res.ok && !oud.ok) {
      info.push({ type: 'hersteld', entryId: entry.id, label: entry.label, bron: bronNaam, omschrijving: 'bron is weer bereikbaar' });
    } else if (!res.ok && oud.ok) {
      alerts.push({ type: 'onbereikbaar', entryId: entry.id, label: entry.label, model: entry.model || null, bron: bronNaam, url: bron.url, omschrijving: `bron was bereikbaar, nu niet: ${res.fout || `HTTP ${res.status}`}` });
    } else if (oud.status !== res.status || (oud.fout || '') !== (res.fout || '')) {
      info.push({ type: 'onbereikbaar', entryId: entry.id, label: entry.label, bron: bronNaam, omschrijving: `nog steeds niet bereikbaar (${res.fout || `HTTP ${res.status}`})` });
    }
  }

  if (!isBaseline && status?.items) {
    for (const oudId of Object.keys(status.items)) {
      if (!huidig[oudId]) info.push({ type: 'verwijderd', entryId: oudId, label: status.items[oudId].label || oudId, omschrijving: 'staat niet meer in bronnen.json' });
    }
  }

  return { isBaseline, huidig, alerts, info, nuDatum };
}

/* ------------------------------------------------------------------ */
/* Rapport en melding                                                  */
/* ------------------------------------------------------------------ */
function maakRapport({ cfg, status, nieuwStatus, alerts, info, isBaseline, nuDatum, interval, dryRun }) {
  const L = [];
  const paginas = cfg.passen.reduce((n, e) => n + e.paginas.length, 0);
  const afbeeldingen = cfg.passen.reduce((n, e) => n + e.afbeeldingen.length, 0);
  L.push('# Pasmodellen — periodieke controle');
  L.push('');
  L.push(`**Datum:** ${datumKort(nuDatum)}  `);
  L.push(`**Interval:** ${interval} maanden  `);
  L.push(`**Volgende controle:** ${datumKort(new Date(nieuwStatus.volgendeControle))}  `);
  L.push(`**Bronnen:** ${cfg.passen.length} passen · ${paginas} pagina's · ${afbeeldingen} referentieafbeeldingen${dryRun ? '  ' : ''}`);
  if (dryRun) L.push('**Let op:** dit is een droge run; status.json en referentiebeelden zijn niet bijgewerkt.');
  L.push('');
  if (isBaseline) {
    L.push('**Uitkomst:** nulmeting vastgelegd. Er is nog geen eerdere vingerafdruk om mee te vergelijken.');
  } else if (alerts.length) {
    L.push(`**Uitkomst:** ${alerts.length} melding${alerts.length === 1 ? '' : 'en'} — controle nodig.`);
  } else {
    L.push('**Uitkomst:** geen ontwerpwijzigingen of nieuwe bronproblemen gevonden.');
  }
  L.push('');

  if (alerts.length) {
    L.push('## Controleren');
    L.push('');
    alerts.forEach((alert, index) => {
      L.push(`### ${index + 1}. ${alert.label} — ${alert.bron}`);
      L.push('');
      L.push(`- **Soort:** ${alert.type}`);
      L.push(`- **Bron:** ${alert.url}`);
      if (alert.type === 'afbeelding') {
        const maatOud = alert.oud.breedte && alert.oud.hoogte ? `${alert.oud.breedte}×${alert.oud.hoogte}` : 'afmeting onbekend';
        const maatNieuw = alert.nieuw.breedte && alert.nieuw.hoogte ? `${alert.nieuw.breedte}×${alert.nieuw.hoogte}` : 'afmeting onbekend';
        L.push(`- **Wat:** de referentieafbeelding is gewijzigd.`);
        L.push(`- **Oud:** \`${kort(alert.oud.hash)}\` · ${alert.oud.bytes} bytes · ${maatOud}`);
        L.push(`- **Nieuw:** \`${kort(alert.nieuw.hash)}\` · ${alert.nieuw.bytes} bytes · ${maatNieuw}`);
        if (alert.bestand) L.push(`- **Nieuw referentiebeeld:** \`${alert.bestand}\``);
        else if (dryRun) L.push('- **Nieuw referentiebeeld:** niet opgeslagen (droge run).');
      } else if (alert.type === 'pagina') {
        L.push('- **Wat:** de pagina-inhoud is gewijzigd.');
        for (const verschil of alert.verschillen || []) L.push(`  - ${verschil}`);
      } else {
        L.push(`- **Wat:** ${alert.omschrijving}`);
      }
      if (alert.model) L.push(`- **Model:** \`${alert.model}\` in \`showcase/assets/css/pasmodellen.css\` en \`showcase/assets/js/pasmodellen.js\``);
      L.push('');
    });
  }

  if (info.length) {
    L.push('## Informatie');
    L.push('');
    for (const melding of info) {
      const infoLabel = melding.type === 'onbereikbaar' ? 'Niet bereikbaar' : melding.type === 'nieuw' ? 'Nieuw' : melding.type === 'hersteld' ? 'Hersteld' : melding.type === 'verwijderd' ? 'Verwijderd' : melding.type === 'pagina-tekst' ? 'Tekst' : 'Let op';
      L.push(`- ${infoLabel}: **${melding.label}**${melding.bron ? ` — ${melding.bron}` : ''}: ${melding.omschrijving}`);
    }
    L.push('');
  }

  L.push('## Alle bronnen');
  L.push('');
  L.push('| Pas | Soort | Onderdeel | Status | Vingerafdruk |');
  L.push('|---|---|---|---|---|');
  for (const entry of cfg.passen) {
    const item = nieuwStatus.items[entry.id];
    const rijen = [];
    for (const bron of entry.paginas) {
      const res = item.paginas[bron.url];
      if (res) rijen.push([bron.label || bron.url, res.ok ? 'OK' : `NIET BEREIKBAAR (${res.fout || `HTTP ${res.status}`})`, res.ok ? kort(res.hash) : '—']);
    }
    for (const bron of entry.afbeeldingen) {
      const res = item.afbeeldingen[bron.url];
      if (res) rijen.push([bron.label || bron.url, res.ok ? `OK · ${omschrijfBron('afbeelding', res)}` : `NIET BEREIKBAAR (${res.fout || `HTTP ${res.status}`})`, res.ok ? kort(res.hash) : '—']);
    }
    if (!rijen.length) rijen.push(['(geen bronnen)', '—', '—']);
    for (const [onderdeel, statusTekst, hash] of rijen) {
      L.push(`| ${entry.label.replaceAll('|', '\\|')} | ${entry.soort} | ${String(onderdeel).replaceAll('|', '\\|')} | ${String(statusTekst).replaceAll('|', '\\|')} | \`${hash}\` |`);
    }
  }
  L.push('');
  L.push('## Als er iets is gewijzigd');
  L.push('');
  L.push('1. Beoordeel de nieuwe referentiebeelden in `tools/pasmodellen/referenties/` en de bronpagina\'s hierboven.');
  L.push('2. Werk het model bij in `showcase/assets/css/pasmodellen.css` (voorkant) en `showcase/assets/js/pasmodellen.js` (bankconfiguratie, opties, teksten); voeg nieuwe logo\'s toe aan `showcase/assets/logos/` en leg de herkomst vast in `showcase/assets/logos/README.md`.');
  L.push('3. Werk de bronnenlijst op `showcase/pasmodellen.html`, `showcase/README.md` en `tools/pasmodellen/bronnen.json` bij als een URL of ontwerpnaam is veranderd.');
  L.push('4. Test: `python3 -m http.server 8811 --directory showcase`, open `http://localhost:8811/pasmodellen.html`, controleer de 15 passen, de Three.js-weergave, mobiel en `node showcase/tools/check-links.mjs`.');
  L.push(`5. De nieuwe vingerafdruk staat al in \`status.json\`; de volgende automatische controle staat gepland over ${interval} maanden.`);
  L.push('');
  return L.join('\n');
}

async function stuurWebhook(webhookUrl, payload) {
  if (!webhookUrl) return;
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 10000);
    const antwoord = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'User-Agent': 'DecaUI-PasmodellenControle/1.0' },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
    clearTimeout(timer);
    console.log(antwoord.ok ? `Webhook verzonden (HTTP ${antwoord.status}).` : `Webhook gaf HTTP ${antwoord.status}; de controle zelf is wel uitgevoerd.`);
  } catch (fout) {
    console.log(`Webhook mislukt (${fout?.message || fout}); de controle zelf is wel uitgevoerd.`);
  }
}

async function main() {
  if (HELP) {
    help();
    return;
  }
  const cfg = leesConfig();
  const status = leesStatus();
  const interval = Number.isFinite(MAANDEN_ARG) ? Math.min(24, Math.max(1, MAANDEN_ARG)) : cfg.intervalMaanden;
  const nuDatum = new Date();

  if (status?.volgendeControle && !FORCE) {
    const volgende = new Date(status.volgendeControle);
    if (!Number.isNaN(volgende.getTime()) && nuDatum < volgende) {
      console.log(`Pasmodellen-controle: nog niet aan de beurt. Laatste controle: ${status.laatsteControle ? datumKort(new Date(status.laatsteControle)) : 'onbekend'}; volgende controle: ${datumKort(volgende)}. Gebruik --force om nu te controleren.`);
      return;
    }
  }

  const { isBaseline, huidig, alerts, info } = await controleer(cfg, status);
  const volgendeDatum = voegMaandenToe(nuDatum, interval);
  const nieuwStatus = {
    versie: 1,
    intervalMaanden: interval,
    laatsteControle: nuDatum.toISOString(),
    volgendeControle: volgendeDatum.toISOString(),
    ...(alerts.length ? { laatsteWijziging: nuDatum.toISOString() } : status?.laatsteWijziging ? { laatsteWijziging: status.laatsteWijziging } : {}),
    items: huidig,
  };
  const rapport = maakRapport({ cfg, status, nieuwStatus, alerts, info, isBaseline, nuDatum, interval, dryRun: DRY_RUN });

  if (!DRY_RUN) {
    writeFileSync(RAPPORT_PAD, rapport + '\n', 'utf8');
    const tmp = `${STATUS_PAD}.tmp`;
    writeFileSync(tmp, JSON.stringify(nieuwStatus, null, 2) + '\n', 'utf8');
    renameSync(tmp, STATUS_PAD);
  }

  const paginas = cfg.passen.reduce((n, e) => n + e.paginas.length, 0);
  const afbeeldingen = cfg.passen.reduce((n, e) => n + e.afbeeldingen.length, 0);
  console.log(`Pasmodellen-controle — ${datumKort(nuDatum)}`);
  console.log(
    isBaseline
      ? 'Nulmeting vastgelegd. Vanaf de volgende controle worden wijzigingen gemeld.'
      : alerts.length
        ? `${alerts.length} melding${alerts.length === 1 ? '' : 'en'} die controle nodig hebben.`
        : 'Geen ontwerpwijzigingen of nieuwe bronproblemen gevonden.'
  );
  console.log(`Bronnen: ${cfg.passen.length} passen · ${paginas} pagina's · ${afbeeldingen} referentieafbeeldingen`);
  console.log(`Volgende controle: ${datumKort(volgendeDatum)} (over ${interval} maanden)`);
  for (const alert of alerts.slice(0, 12)) {
    console.log(`[LET OP] ${alert.type} · ${alert.label} — ${alert.bron}${alert.bestand ? ` (nieuw beeld: ${alert.bestand})` : ''}`);
  }
  if (alerts.length > 12) console.log(`… en nog ${alerts.length - 12} melding(en) in het rapport.`);
  if (info.length && (isBaseline || !alerts.length)) {
    const telling = new Map();
    for (const melding of info) telling.set(melding.type, (telling.get(melding.type) || 0) + 1);
    console.log(`Info: ${[...telling.entries()].map(([type, n]) => `${n}× ${type}`).join(', ')}`);
  }
  console.log(DRY_RUN ? 'Droge run: status.json, rapport.md en referentiebeelden zijn niet bijgewerkt.' : `Rapport: ${relative(ROOT, RAPPORT_PAD)}`);
  if (DRY_RUN) {
    console.log('--- rapport (eerste regels) ---');
    console.log(rapport.split('\n').slice(0, alerts.length ? 44 : 14).join('\n'));
  }

  if (alerts.length && !DRY_RUN && WEBHOOK) {
    await stuurWebhook(WEBHOOK, {
      bron: 'DecaUI — Pasmodellen',
      datum: nuDatum.toISOString(),
      volgendeControle: volgendeDatum.toISOString(),
      aantalMeldingen: alerts.length,
      meldingen: alerts.map((a) => ({ type: a.type, pas: a.label, bron: a.bron, url: a.url, bestand: a.bestand || null, omschrijving: a.omschrijving || null, verschillen: a.verschillen || null })),
      rapport: relative(ROOT, RAPPORT_PAD).replaceAll('\\', '/'),
    });
  }
  process.exitCode = alerts.length ? 1 : 0;
}

main().catch((fout) => fataal(fout?.stack || String(fout)));
