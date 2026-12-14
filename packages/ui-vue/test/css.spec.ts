import { describe, expect, it } from 'vitest';
import { readdirSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';

/**
 * The animation budget (docs/IMMERSIEF-BEELDTAAL.md §4 in boekhouderv3) and the host-free contract, read from the
 * sheets themselves, so a block added later cannot quietly break them. Adapted from Nutricompare
 * resources/js/immersive/immersiveCss.spec.ts (5c8c8e0b) to the per-component sheets and the shared token names.
 */
const map = resolve(__dirname, '../css');
const bestanden = readdirSync(map).filter((naam) => naam.endsWith('.css'));
const zonderCommentaar = (tekst: string): string => tekst.replace(/\/\*[\s\S]*?\*\//g, '');
const bladen = Object.fromEntries(bestanden.map((naam) => [naam, readFileSync(resolve(map, naam), 'utf8')]));
const onderdelen = bestanden.filter((naam) => naam !== 'tokens.css' && naam !== 'index.css');
const css = onderdelen.map((naam) => zonderCommentaar(bladen[naam])).join('\n');

/** Compositor properties, colour feedback, plus the recorded exceptions of rule 12. */
const TOEGESTAAN = new Set([
    'opacity',
    'transform',
    'filter',
    // invoerveld "Groeiende onderlijn": the line is the field's own background.
    'background-size',
    // selectievakje "Tekenend vinkje", kopieerknop "Vinkje tekenen".
    'stroke-dashoffset',
    // uitklapper "Zachte hoogte" and reactiedraad "Antwoordveld klapt uit", with their discrete switches.
    'height',
    'content-visibility',
    'overflow',
]);

/** Which sheets may use which exception: an exception is recorded per component, not for the whole package. */
const UITZONDERINGEN: Record<string, string[]> = {
    'background-size': ['invoerveld.css'],
    'stroke-dashoffset': ['selectievakje.css', 'kopieerknop.css'],
    height: ['uitklapper.css', 'reactiedraad.css'],
    'content-visibility': ['uitklapper.css'],
    overflow: ['uitklapper.css', 'reactiedraad.css'],
};

function overgangen(tekst: string): string[] {
    const gevonden: string[] = [];
    for (const match of tekst.matchAll(/transition:\s*([^;]+);/g)) {
        for (const deel of match[1].split(/,(?![^(]*\))/)) {
            gevonden.push(deel.trim().split(/\s+/)[0]);
        }
    }

    return gevonden;
}

function sleutelbeelden(tekst: string): string[] {
    const gevonden: string[] = [];
    for (const blok of tekst.matchAll(/@keyframes\s+[\w-]+\s*\{((?:[^{}]*\{[^{}]*\})*)[^{}]*\}/g)) {
        for (const declaratie of blok[1].matchAll(/([\w-]+)\s*:/g)) {
            gevonden.push(declaratie[1]);
        }
    }

    return gevonden;
}

/** `tekst` without every block that starts with `kop`, nested braces included. */
function zonderBlokken(tekst: string, kop: string): string {
    let uit = tekst;
    for (let begin = uit.indexOf(kop); begin !== -1; begin = uit.indexOf(kop)) {
        let diepte = 0;
        let eind = uit.indexOf('{', begin);
        for (; eind < uit.length; eind += 1) {
            if (uit[eind] === '{') {
                diepte += 1;
            } else if (uit[eind] === '}') {
                diepte -= 1;
                if (diepte === 0) {
                    break;
                }
            }
        }
        uit = uit.slice(0, begin) + uit.slice(eind + 1);
    }

    return uit;
}

describe('the sheets keep the animation budget', () => {
    it('transition only the allowed properties', () => {
        const eigenschappen = overgangen(css);

        expect(eigenschappen.length).toBeGreaterThan(15);
        expect(eigenschappen.filter((eigenschap) => !TOEGESTAAN.has(eigenschap))).toEqual([]);
    });

    it('keyframe only the allowed properties', () => {
        const eigenschappen = sleutelbeelden(css);

        expect(eigenschappen.length).toBeGreaterThan(4);
        expect(eigenschappen.filter((eigenschap) => !TOEGESTAAN.has(eigenschap))).toEqual([]);
    });

    it('use an exception of rule 12 only in the sheet it is recorded for, with the record in that sheet', () => {
        for (const naam of onderdelen) {
            const eigen = zonderCommentaar(bladen[naam]);
            for (const eigenschap of [...overgangen(eigen), ...sleutelbeelden(eigen)]) {
                const toegestaan = UITZONDERINGEN[eigenschap];
                if (toegestaan === undefined) {
                    continue;
                }
                expect(toegestaan, `${naam}: ${eigenschap}`).toContain(naam);
                expect(bladen[naam], naam).toContain('RECORDED EXCEPTION');
            }
        }
    });

    it('have nothing that loops, and no colour or easing of their own', () => {
        expect(css).not.toMatch(/infinite|animation-iteration-count/);
        expect(css).not.toMatch(/cubic-bezier|#[0-9a-f]{3,8}\b|rgba?\(|hsla?\(/i);
    });

    it('take every duration from a token; a literal is only a cap inside min() or a 0s discrete switch', () => {
        const zonderKappen = css.replace(/min\(var\(--immersie-[\w-]+\),\s*\d+ms\)/g, 'KAP').replace(/\b0s\b/g, 'NUL');

        expect(zonderKappen).not.toMatch(/\d(?:ms|s)\b/);
        // A cap never exceeds the budget of rule 6: reactions and overlays at most 200 ms here.
        for (const kap of css.matchAll(/min\(var\(--immersie-[\w-]+\),\s*(\d+)ms\)/g)) {
            expect(Number(kap[1])).toBeLessThanOrEqual(200);
        }
    });

    it('let a reader who asked for less motion see at most a fade: every transform transition sits behind no-preference', () => {
        for (const naam of onderdelen) {
            const eigen = zonderCommentaar(bladen[naam]);
            // Remove the blocks that are only active without a motion preference; what is left must not move.
            const zonderVoorkeur = zonderBlokken(eigen, '@media (prefers-reduced-motion: no-preference)');
            const bewegend = overgangen(zonderVoorkeur).filter((eigenschap) => eigenschap === 'transform' || eigenschap === 'height');
            expect(bewegend, naam).toEqual([]);
        }
    });

    it('animate height only where the browser can do it, behind a feature query', () => {
        for (const naam of ['uitklapper.css', 'reactiedraad.css']) {
            const eigen = zonderCommentaar(bladen[naam]);
            const grens = eigen.indexOf('@supports (interpolate-size: allow-keywords)');
            expect(grens, naam).toBeGreaterThan(-1);
            expect(eigen.slice(0, grens), naam).not.toMatch(/\bheight\s+var\(/);
        }
    });
});

describe('the sheets name nothing of a host', () => {
    it('use only im- classes and --immersie- or --im- custom properties', () => {
        const alles = Object.values(bladen).map(zonderCommentaar).join('\n').replace(/@import [^;]+;/g, '');
        const klassen = [...alles.matchAll(/\.(-?[a-z_][\w-]*)/gi)].map((match) => match[1]).filter((naam) => !/^\d/.test(naam));
        const eigenschappen = [...alles.matchAll(/(?<![\w-])(--[\w-]+)/g)].map((match) => match[1]);

        expect(klassen.length).toBeGreaterThan(60);
        expect(klassen.filter((naam) => !naam.startsWith('im-'))).toEqual([]);
        expect(eigenschappen.filter((naam) => !naam.startsWith('--immersie-') && !naam.startsWith('--im-'))).toEqual([]);
        expect(alles).not.toMatch(/\b(?:nc|rr)-[a-z]/);
    });

    it('use no token that tokens.css does not define', () => {
        const gedefinieerd = new Set([...bladen['tokens.css'].matchAll(/^\s*(--immersie-[\w-]+)\s*:/gm)].map((match) => match[1]));
        const gebruikt = new Set([...css.matchAll(/var\((--immersie-[\w-]+)/g)].map((match) => match[1]));

        expect([...gebruikt].filter((naam) => !gedefinieerd.has(naam))).toEqual([]);
    });

    it('define the tokens with zero specificity, so any host rule wins', () => {
        expect(zonderCommentaar(bladen['tokens.css'])).toMatch(/^\s*:where\(:root\)\s*\{/);
    });

    it('import every sheet in index.css, tokens first', () => {
        const imports = [...bladen['index.css'].matchAll(/@import '\.\/([\w-]+\.css)'/g)].map((match) => match[1]);

        expect(imports[0]).toBe('tokens.css');
        expect([...imports].sort()).toEqual(bestanden.filter((naam) => naam !== 'index.css').sort());
    });
});

describe('the sheets keep the behaviour of the hooks', () => {
    it('clamp the progress value and slide the fill by transform, mirrored right to left', () => {
        const vulling = zonderCommentaar(bladen['voortgangsbalk.css']);

        expect(vulling).toContain('--im-waarde-binnen: clamp(0%, var(--im-waarde, 0%), 100%)');
        expect(vulling).toContain('transform: translateX(calc(var(--im-waarde-binnen) - 100%))');
        expect(vulling).toMatch(/\[dir='rtl'\] \.im-vulling \{[^}]*transform: translateX\(calc\(100% - var\(--im-waarde-binnen\)\)\)/);
        expect(vulling).toMatch(/\.im-vulling\.im-vulling--bijna-vol \{\s*background-color: var\(--immersie-aandacht\);\s*background-image: none;/);
    });

    it('leave a control that says it is disabled unpressed, whichever way it says so', () => {
        expect(css).toContain(".im-druk:active:not(:disabled):not([aria-disabled='true']) {");
    });

    it('hide the current item\'s own mark only while the gliding marker is there', () => {
        expect(css).toMatch(/\.im-tabs\[data-im-streep\] \.im-tab\[aria-current\] \{\s*box-shadow: none;/);
        expect(css).toMatch(/\.im-paginering-strook\[data-im-pil\] \.im-pagina\[aria-current='page'\]/);
    });

    it('let the pointer through a skeleton that fades over the content, out of the cell', () => {
        expect(css).toMatch(/\.im-skelet-leave-active \{\s*pointer-events: none;\s*position: absolute;\s*inset: 0;\s*overflow: hidden;/);
    });

    it('keep an empty copy status in the accessibility tree instead of display:none', () => {
        const kopieer = zonderCommentaar(bladen['kopieerknop.css']);

        expect(kopieer).not.toMatch(/\.im-kopieer-status:empty \{[^}]*display:\s*none/);
    });

    it('never move the window\'s transform-origin, so the opener origin is set, not animated', () => {
        expect(css).not.toMatch(/transition:[^;]*transform-origin/);
        expect(css).not.toMatch(/transition:\s*all\b/);
    });

    it('generate no content from an attribute', () => {
        expect(css).not.toMatch(/content:\s*attr\(/);
    });
});
