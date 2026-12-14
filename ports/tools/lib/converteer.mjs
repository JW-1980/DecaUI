/**
 * Omzetters voor de poortgenerator.
 * De canonieke demo-markup is HTML; per doelframework wordt hij omgezet naar
 * JSX (React/Preact/Solid) of als template gebruikt (Vue/Angular/Svelte/Ember/
 * Lit/Alpine/jQuery).
 */

export const LEGE_ELEMENTEN = new Set([
  'area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta',
  'param', 'source', 'track', 'wbr',
]);

const SVG_ATTRS = {
  'stroke-width': 'strokeWidth',
  'stroke-linecap': 'strokeLinecap',
  'stroke-linejoin': 'strokeLinejoin',
  'stroke-dasharray': 'strokeDasharray',
  'stroke-dashoffset': 'strokeDashoffset',
  'stroke-miterlimit': 'strokeMiterlimit',
  'stroke-opacity': 'strokeOpacity',
  'fill-opacity': 'fillOpacity',
  'fill-rule': 'fillRule',
  'clip-rule': 'clipRule',
  'clip-path': 'clipPath',
  'stop-color': 'stopColor',
  'stop-opacity': 'stopOpacity',
  'flood-color': 'floodColor',
  'flood-opacity': 'floodOpacity',
  'color-interpolation-filters': 'colorInterpolationFilters',
  'shape-rendering': 'shapeRendering',
  'text-rendering': 'textRendering',
  'font-family': 'fontFamily',
  'font-size': 'fontSize',
  'font-weight': 'fontWeight',
  'letter-spacing': 'letterSpacing',
  'dominant-baseline': 'dominantBaseline',
  'alignment-baseline': 'alignmentBaseline',
  'baseline-shift': 'baselineShift',
  'marker-start': 'markerStart',
  'marker-mid': 'markerMid',
  'marker-end': 'markerEnd',
  'paint-order': 'paintOrder',
  'vector-effect': 'vectorEffect',
  'xlink:href': 'xlinkHref',
};

const HTML_ATTRS = {
  class: 'className',
  for: 'htmlFor',
  tabindex: 'tabIndex',
  maxlength: 'maxLength',
  minlength: 'minLength',
  autocomplete: 'autoComplete',
  inputmode: 'inputMode',
  readonly: 'readOnly',
  autofocus: 'autoFocus',
  contenteditable: 'contentEditable',
  spellcheck: 'spellCheck',
  novalidate: 'noValidate',
  enctype: 'encType',
  formaction: 'formAction',
  formenctype: 'formEncType',
  formmethod: 'formMethod',
  formnovalidate: 'formNoValidate',
  formtarget: 'formTarget',
  srcset: 'srcSet',
  referrerpolicy: 'referrerPolicy',
  crossorigin: 'crossOrigin',
  datetime: 'dateTime',
  usemap: 'useMap',
  accesskey: 'accessKey',
  allowfullscreen: 'allowFullScreen',
  frameborder: 'frameBorder',
  marginheight: 'marginHeight',
  marginwidth: 'marginWidth',
};

function stijlObject(style, behoudKebab = false) {
  const delen = style
    .split(';')
    .map((d) => d.trim())
    .filter(Boolean);
  const paren = [];
  for (const deel of delen) {
    const dubbele = deel.indexOf(':');
    if (dubbele < 0) continue;
    let sleutel = deel.slice(0, dubbele).trim();
    const waarde = deel.slice(dubbele + 1).trim();
    if (!sleutel) continue;
    if (sleutel.startsWith('--')) {
      paren.push(`${JSON.stringify(sleutel)}: ${JSON.stringify(waarde)}`);
    } else if (behoudKebab) {
      // Solid zet stijlen als DOM-eigenschappen; kebab-case blijft kebab-case.
      paren.push(
        /^[a-zA-Z_$][\w$]*$/.test(sleutel)
          ? `${sleutel}: ${JSON.stringify(waarde)}`
          : `${JSON.stringify(sleutel)}: ${JSON.stringify(waarde)}`,
      );
    } else {
      sleutel = sleutel.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
      paren.push(`${sleutel}: ${JSON.stringify(waarde)}`);
    }
  }
  return `{{ ${paren.join(', ')} }}`;
}

export function escapeHtmlWaarde(waarde) {
  return String(waarde).replace(/"/g, '&quot;');
}

/** Verwerkt één openings-tag. */
function verwerkTag(tag, opties) {
  if (/^<\//.test(tag) || /^<!--/.test(tag)) return tag;
  const m = tag.match(/^<\s*([a-zA-Z][\w:-]*)([\s\S]*?)(\/?)>$/);
  if (!m) return tag;
  const naam = m[1];
  const rest = m[2];
  const zelfSluitend = m[3] === '/';
  const isJsx = opties.jsx;
  const soort = opties.soort || 'react';
  const reactAchtig = soort === 'react' || soort === 'preact';
  const isFormulier = ['input', 'textarea', 'select'].includes(naam.toLowerCase());
  const typeMatch = rest.match(/\btype\s*=\s*["']([^"']+)/);
  const veldType = (typeMatch ? typeMatch[1] : 'text').toLowerCase();
  const vasteWaarde =
    naam.toLowerCase() === 'input' &&
    ['radio', 'checkbox', 'hidden', 'submit', 'button', 'reset', 'image', 'file'].includes(veldType);

  const attrRe = /([a-zA-Z_:][-a-zA-Z0-9_:.]*)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+)))?/g;
  let attributen = '';
  for (const a of rest.matchAll(attrRe)) {
    let naamAttr = a[1];
    const waarde = a[2] ?? a[3] ?? a[4];
    if (!isJsx) {
      attributen += waarde === undefined ? ` ${naamAttr}` : ` ${naamAttr}="${escapeHtmlWaarde(waarde)}"`;
      continue;
    }
    if (naamAttr === 'class') naamAttr = opties.classNaam;
    else if (naamAttr === 'for') naamAttr = opties.forNaam;
    else if (reactAchtig && isFormulier && naamAttr === 'value' && !vasteWaarde) naamAttr = 'defaultValue';
    else if (reactAchtig && isFormulier && naamAttr === 'checked') naamAttr = 'defaultChecked';
    else if (HTML_ATTRS[naamAttr]) naamAttr = HTML_ATTRS[naamAttr];
    else if (soort === 'react' && SVG_ATTRS[naamAttr]) naamAttr = SVG_ATTRS[naamAttr];

    if (waarde === undefined) {
      // Een bare data-attribuut is in HTML leeg, niet "true".
      attributen += naamAttr.startsWith('data-') ? ` ${naamAttr}=""` : ` ${naamAttr}`;
    } else if (naamAttr === 'style') {
      attributen += ` style=${stijlObject(waarde, soort === 'solid')}`;
    } else {
      attributen += ` ${naamAttr}="${escapeHtmlWaarde(waarde)}"`;
    }
  }

  if (isJsx) {
    if (LEGE_ELEMENTEN.has(naam.toLowerCase()) || zelfSluitend) return `<${naam}${attributen} />`;
    return `<${naam}${attributen}>`;
  }
  return `<${naam}${attributen}>`;
}

function escapeJsxTekst(tekst) {
  // Accolades in lopende tekst zijn in JSX expressies; maak ze letterlijk.
  return tekst.replace(/[{}]/g, (teken) => (teken === '{' ? "{'{'}" : "{'}'}"));
}

/**
 * HTML → JSX.
 * @param {string} html
 * @param {{classNaam?: string, forNaam?: string}} opties
 */
export function naarJsx(html, opties = {}) {
  const instellingen = { jsx: true, soort: 'react', classNaam: 'className', forNaam: 'htmlFor', ...opties };
  const delen = html.split(/(<[^>]*>)/g);
  let uit = '';
  for (const deel of delen) {
    if (!deel) continue;
    if (deel.startsWith('<')) uit += verwerkTag(deel, instellingen);
    else uit += escapeJsxTekst(deel);
  }
  return uit;
}

/**
 * Voor Svelte en Angular: accolades in lopende tekst zijn sjabloonexpressies.
 * Ze worden HTML-entiteiten, zodat ze letterlijk zichtbaar blijven.
 */
export function escapeTemplateBraces(html) {
  const delen = html.split(/(<[^>]*>)/g);
  return delen
    .map((deel) => {
      if (!deel || deel.startsWith('<')) return deel;
      return deel.replace(/\{/g, '&#123;').replace(/\}/g, '&#125;');
    })
    .join('');
}

/** Voor Lit/Angular-template-literals. */
export function escapeTemplateLiteral(html) {
  return html.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${');
}

/** Voor JS-stringconstanten. */
export function jsString(tekst) {
  return JSON.stringify(tekst);
}

/** Inspringen van een markupblok, zonder de inhoud van <pre>/<textarea> te raken. */
export function indent(tekst, ruimte = 6) {
  const pad = ' '.repeat(ruimte);
  const blokken = [];
  const beschermd = tekst.replace(/<(pre|textarea)\b[^>]*>[\s\S]*?<\/\1>/gi, (blok) => {
    const token = `\u0000DECA_BLOK_${blokken.length}\u0000`;
    blokken.push(blok);
    return token;
  });
  const uit = beschermd
    .split('\n')
    .map((regel) => (regel.trim() ? pad + regel.trimStart() : ''))
    .join('\n');
  return uit.replace(/\u0000DECA_BLOK_(\d+)\u0000/g, (_, nummer) => blokken[Number(nummer)]);
}

/** PascalCase uit een component-id. */
export function pascal(id) {
  return id
    .split(/[-_]/)
    .filter(Boolean)
    .map((d) => d.charAt(0).toUpperCase() + d.slice(1))
    .join('');
}

/** camelCase uit een component-id. */
export function camel(id) {
  const p = pascal(id);
  return p.charAt(0).toLowerCase() + p.slice(1);
}
