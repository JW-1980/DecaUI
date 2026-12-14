import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import postcss from 'postcss';
// @ts-expect-error The tool is plain JavaScript without declarations.
import { controleerAliassen, leesBron, renderAliasCss } from '../tools/maak-aliassen.mjs';

/** The optional alias tool. Needs postcss from the host that runs the tests. */
const bron = leesBron(resolve(__dirname, '../css')) as string;
const voorbeeld = JSON.parse(readFileSync(resolve(__dirname, '../tools/aliassen.voorbeeld.json'), 'utf8')) as Record<string, string[]>;

describe('tools/maak-aliassen.mjs', () => {
    it('repeats the rules of a hook for each alias, at-rules included, and keeps the hooks out', () => {
        const css = renderAliasCss(postcss, bron, voorbeeld) as string;

        expect(css).toContain('.knop-primair:active:not(:disabled):not([aria-disabled=\'true\'])');
        expect(css).toContain('.knop-secundair:active');
        expect(css).toMatch(/@media \(prefers-reduced-motion: no-preference\) \{\s*\.knop-primair:active/);
        expect(css).toContain('.balk-vulling.balk-vulling--vol');
        expect(css).not.toMatch(/\.im-[\w-]+/);
        expect(css).not.toContain('@keyframes');
    });

    it('does not take a hook for a longer class that starts with it', () => {
        const css = renderAliasCss(postcss, '.im-vulling--bijna-vol { opacity: 1; } .im-vulling { opacity: 0; }', { '.im-vulling': ['.v'] }) as string;

        expect(css).toContain('.v {');
        expect(css).not.toContain('.v--bijna-vol');
    });

    it('refuses an aliases file that names no hook of this package or holds a broken selector', () => {
        expect(() => controleerAliassen({ '.knop': ['.x'] })).toThrow(/Onbekende haak/);
        expect(() => controleerAliassen({ '.im-druk': ['.x { color: red }'] })).toThrow(/Ongeldige alias/);
        expect(() => controleerAliassen([])).toThrow(/object/);
        expect(controleerAliassen(voorbeeld)).toBe(voorbeeld);
    });
});
