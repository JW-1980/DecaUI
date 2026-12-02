/**
 * Een kleine, veilige rekenmachine voor een bedrag- of getalveld. Geen `eval`: de invoer wordt
 * getokeniseerd en met een recursive-descent-parser gelezen. De berekening gebeurt exact met
 * breuken van `bigint` (geen floating point, I1). Alleen de weergave wordt op het gevraagde aantal
 * decimalen HALF_UP afgerond; dat is een bewuste gebruikershandeling, geen afronding van een
 * boekhoudkundig totaal (I2).
 */

export class RekenFout extends Error {
  constructor(public readonly reden: "leeg" | "teken" | "deling_door_nul" | "te_groot") {
    super(reden);
    this.name = "RekenFout";
  }
}

interface Breuk {
  n: bigint;
  d: bigint;
}

const MAX_CIJFERS = 30;

function ggd(a: bigint, b: bigint): bigint {
  let x = a < 0n ? -a : a;
  let y = b < 0n ? -b : b;
  while (y !== 0n) {
    const r = x % y;
    x = y;
    y = r;
  }
  return x === 0n ? 1n : x;
}

function maak(n: bigint, d: bigint): Breuk {
  if (d === 0n) throw new RekenFout("deling_door_nul");
  if (d < 0n) {
    n = -n;
    d = -d;
  }
  if (n.toString().length > 4000 || d.toString().length > 4000) throw new RekenFout("te_groot");
  const deler = ggd(n, d);
  return { n: n / deler, d: d / deler };
}

const nul: Breuk = { n: 0n, d: 1n };

function plus(a: Breuk, b: Breuk): Breuk {
  return maak(a.n * b.d + b.n * a.d, a.d * b.d);
}
function min(a: Breuk, b: Breuk): Breuk {
  return maak(a.n * b.d - b.n * a.d, a.d * b.d);
}
function keer(a: Breuk, b: Breuk): Breuk {
  return maak(a.n * b.n, a.d * b.d);
}
function deel(a: Breuk, b: Breuk): Breuk {
  if (b.n === 0n) throw new RekenFout("deling_door_nul");
  return maak(a.n * b.d, a.d * b.n);
}

/** Leest `1.234,56`, `1234,56`, `1234.56` of `12` als exacte breuk. */
export function leesRekengetal(tekst: string): Breuk {
  let s = tekst.replace(/\u00a0/g, "").replace(/\s/g, "").trim();
  if (s === "") throw new RekenFout("leeg");
  if (s.startsWith("€")) s = s.slice(1);
  let negatief = false;
  if (s.startsWith("-") || s.startsWith("\u2212")) {
    negatief = true;
    s = s.slice(1);
  }
  if (!/^\d[\d.,]*$/.test(s)) throw new RekenFout("teken");
  // Een komma is het decimaalteken; punten daarvoor zijn duizendtallen. Zonder komma: een punt met
  // precies drie cijfers erachter is duizendtal, anders decimaal (zoals in het invoerveld).
  let geheel: string;
  let fractie: string;
  if (s.includes(",")) {
    const delen = s.split(",");
    if (delen.length > 2) throw new RekenFout("teken");
    geheel = delen[0] ?? "";
    fractie = delen[1] ?? "";
    if (!/^\d{1,3}(\.\d{3})*$|^\d+$/.test(geheel)) throw new RekenFout("teken");
  } else if (/^\d{1,3}(\.\d{3})+$/.test(s)) {
    geheel = s;
    fractie = "";
  } else if (s.includes(".")) {
    const punt = s.lastIndexOf(".");
    geheel = s.slice(0, punt);
    fractie = s.slice(punt + 1);
  } else {
    geheel = s;
    fractie = "";
  }
  if (!/^\d*$/.test(fractie)) throw new RekenFout("teken");
  const cijfers = geheel.replace(/\./g, "");
  if (cijfers.length + fractie.length > MAX_CIJFERS) throw new RekenFout("te_groot");
  const n = BigInt(`${cijfers === "" ? "0" : cijfers}${fractie === "" ? "" : fractie}`);
  const d = 10n ** BigInt(fractie.length);
  return maak(negatief ? -n : n, d);
}

/** De breuk als decimale tekst met hoogstens `decimalen` decimalen (HALF_UP), zonder overbodige nullen. */
export function breukAlsTekst(waarde: Breuk, decimalen = 2): string {
  const negatief = waarde.n < 0n;
  const teller = negatief ? -waarde.n : waarde.n;
  const schaal = 10n ** BigInt(decimalen);
  const geschaald = (teller * schaal) / waarde.d;
  const rest = (teller * schaal) % waarde.d;
  // HALF_UP: bij een rest van minstens de helft van de deler naar boven.
  const afgerond = rest * 2n >= waarde.d ? geschaald + 1n : geschaald;
  const tekst = afgerond.toString().padStart(decimalen + 1, "0");
  const geheel = tekst.slice(0, tekst.length - decimalen);
  const fractie = decimalen === 0 ? "" : tekst.slice(tekst.length - decimalen).replace(/0+$/, "");
  const uit = fractie === "" ? geheel : `${geheel},${fractie}`;
  return negatief && afgerond !== 0n ? `-${uit}` : uit;
}

interface Token {
  soort: "getal" | "teken";
  waarde: string;
}

function tokeniseer(invoer: string): Token[] {
  if (invoer.length > 200) throw new RekenFout("te_groot");
  const tokens: Token[] = [];
  let i = 0;
  while (i < invoer.length) {
    const c = invoer[i] ?? "";
    if (/\s/.test(c)) {
      i += 1;
      continue;
    }
    if ("+-*/()−".includes(c)) {
      tokens.push({ soort: "teken", waarde: c === "−" ? "-" : c });
      i += 1;
      continue;
    }
    if (/[0-9.,€]/.test(c)) {
      const begin = i;
      while (i < invoer.length && /[0-9.,€]/.test(invoer[i] ?? "")) i += 1;
      const tekst = invoer.slice(begin, i);
      if (tekst.trim() === "" || tekst.includes("€") && !tekst.startsWith("€")) throw new RekenFout("teken");
      tokens.push({ soort: "getal", waarde: tekst });
      continue;
    }
    throw new RekenFout("teken");
  }
  return tokens;
}

class Parser {
  private positie = 0;
  constructor(private readonly tokens: Token[]) {}

  parse(): Breuk {
    if (this.tokens.length === 0) throw new RekenFout("leeg");
    const waarde = this.expressie();
    if (this.positie < this.tokens.length) throw new RekenFout("teken");
    return waarde;
  }

  private kijk(): Token | undefined {
    return this.tokens[this.positie];
  }

  private neem(teken: string): boolean {
    const t = this.kijk();
    if (t?.soort === "teken" && t.waarde === teken) {
      this.positie += 1;
      return true;
    }
    return false;
  }

  private expressie(): Breuk {
    let waarde = this.term();
    for (;;) {
      if (this.neem("+")) waarde = plus(waarde, this.term());
      else if (this.neem("-")) waarde = min(waarde, this.term());
      else return waarde;
    }
  }

  private term(): Breuk {
    let waarde = this. factor();
    for (;;) {
      if (this.neem("*")) waarde = keer(waarde, this.factor());
      else if (this.neem("/")) waarde = deel(waarde, this.factor());
      else return waarde;
    }
  }

  private factor(): Breuk {
    if (this.neem("-")) return min(nul, this.factor());
    if (this.neem("+")) return this.factor();
    if (this.neem("(")) {
      const waarde = this.expressie();
      if (!this.neem(")")) throw new RekenFout("teken");
      return waarde;
    }
    const t = this.kijk();
    if (!t || t.soort !== "getal") throw new RekenFout("teken");
    this.positie += 1;
    return leesRekengetal(t.waarde);
  }
}

/**
 * Rekent een expressie uit. De uitkomst is een decimale tekst met `decimalen` decimalen (zonder
 * overbodige eindnullen), klaar om in een NL-invoerveld te zetten.
 */
export function rekenUit(expressie: string, decimalen = 2): string {
  const uitkomst = new Parser(tokeniseer(expressie)).parse();
  return breukAlsTekst(uitkomst, decimalen);
}

/** Of een tekst iets is dat de rekenmachine kan uitrekenen; voor de knop en een vroege fout. */
export function isRekenbaar(expressie: string): boolean {
  try {
    new Parser(tokeniseer(expressie)).parse();
    return true;
  } catch {
    return false;
  }
}
