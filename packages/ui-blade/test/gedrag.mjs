/**
 * Behaviour check of @boekhouder/ui-blade in a real Chromium, on the static page test/proef.html.
 *
 * Not part of any CI pipeline and not a dependency of the package: run it by hand.
 *
 *   PLAYWRIGHT_MODULE=/path/to/node_modules/playwright/index.mjs \
 *   CHROME_PAD=/usr/bin/google-chrome \
 *   node packages/ui-blade/test/gedrag.mjs
 *
 * PLAYWRIGHT_MODULE defaults to the bare specifier 'playwright' (resolved from this folder); CHROME_PAD is
 * optional (without it Playwright uses its own downloaded Chromium). The script serves the package folder on
 * 127.0.0.1 with a random port, runs every check, prints one line per check and exits with 1 when one fails.
 */
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const { chromium } = await import(process.env.PLAYWRIGHT_MODULE ?? 'playwright');

const PAKKET = resolve(fileURLToPath(new URL('..', import.meta.url)));
const SOORT = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8' };

const server = createServer(async (verzoek, antwoord) => {
    const pad = normalize(join(PAKKET, decodeURIComponent(new URL(verzoek.url, 'http://x').pathname)));
    if (!pad.startsWith(PAKKET)) {
        antwoord.writeHead(403).end();
        return;
    }
    try {
        const inhoud = await readFile(pad);
        antwoord.writeHead(200, { 'content-type': SOORT[extname(pad)] ?? 'application/octet-stream' }).end(inhoud);
    } catch {
        antwoord.writeHead(404).end();
    }
});
await new Promise((klaar) => server.listen(0, '127.0.0.1', klaar));
const BASIS = `http://127.0.0.1:${server.address().port}/test/proef.html`;

const browser = await chromium.launch(process.env.CHROME_PAD ? { executablePath: process.env.CHROME_PAD } : {});
const uitkomsten = [];
const controleer = (naam, ok, detail = '') => {
    uitkomsten.push(ok);
    console.log(`${ok ? 'GESLAAGD' : 'MISLUKT '}  ${naam}${detail ? ` (${detail})` : ''}`);
};

/** Open the page with the package loaded as window.ui and showModal() counted in window.__vensters. */
async function open({ reducedMotion = 'no-preference', html = null } = {}) {
    const context = await browser.newContext({ reducedMotion, viewport: { width: 1280, height: 800 } });
    await context.grantPermissions(['clipboard-read', 'clipboard-write'], { origin: new URL(BASIS).origin });
    const page = await context.newPage();
    await page.addInitScript(() => {
        window.__vensters = 0;
        const echt = HTMLDialogElement.prototype.showModal;
        HTMLDialogElement.prototype.showModal = function showModal() {
            window.__vensters += 1;
            return echt.call(this);
        };
        window.__meldingen = [];
    });
    await page.goto(BASIS);
    if (html !== null) await page.evaluate((h) => document.getElementById('balkhouder').insertAdjacentHTML('beforeend', h), html);
    await page.addScriptTag({ type: 'module', content: "import * as ui from '../js/index.js'; window.ui = ui;" });
    await page.waitForFunction(() => window.ui !== undefined);
    return { context, page };
}

/** Number of event listeners on document and window, through the DevTools protocol. */
async function luisteraars(page, expressie = 'document') {
    const cdp = await page.context().newCDPSession(page);
    const { result } = await cdp.send('Runtime.evaluate', { expression: expressie });
    const { listeners } = await cdp.send('DOMDebugger.getEventListeners', { objectId: result.objectId });
    await cdp.detach();
    return listeners.length;
}

const telAlles = async (page) => (await luisteraars(page, 'document')) + (await luisteraars(page, 'window'));

try {
    // 1. Idempotent and removable.
    {
        const { context, page } = await open();
        const nul = await telAlles(page);
        await page.evaluate(() => { window.op1 = window.ui.initImmersief({ meld: (b) => window.__meldingen.push(b) }); });
        const een = await telAlles(page);
        const tabEen = await luisteraars(page, "document.querySelector('#tabs [role=tablist]')");
        await page.evaluate(() => { window.op2 = window.ui.initImmersief({ meld: (b) => window.__meldingen.push(b) }); });
        const twee = await telAlles(page);
        const tabTwee = await luisteraars(page, "document.querySelector('#tabs [role=tablist]')");
        controleer('dubbele initImmersief voegt geen luisteraars toe', een > nul && twee === een && tabTwee === tabEen, `document+window ${nul} -> ${een} -> ${twee}, tablist ${tabEen} -> ${tabTwee}`);
        await page.evaluate(() => window.op2());
        const na = await telAlles(page);
        const tabNa = await luisteraars(page, "document.querySelector('#tabs [role=tablist]')");
        const streep = await page.locator('.im-tabbladen-streep').count();
        controleer('opruimen haalt alle luisteraars weg', na === nul && tabNa === 0 && streep === 0, `document+window ${na} (begin ${nul}), tablist ${tabNa}, streep ${streep}`);
        await context.close();
    }

    // 2. A confirmed submit goes through after a double init: one question, then navigation.
    {
        const { context, page } = await open();
        await page.evaluate(() => { window.ui.initImmersief(); window.ui.initImmersief(); });
        await page.click('#verwijder button');
        await page.waitForSelector('dialog.im-actiedialoog[open]');
        const vensters = await page.evaluate(() => window.__vensters);
        await page.click('dialog.im-actiedialoog[open] .im-actiedialoog-knoppen button:last-child');
        await page.waitForURL(/verzonden=ja/, { timeout: 3000 }).catch(() => {});
        controleer('dubbele init: één vraag en het formulier wordt verzonden', vensters === 1 && page.url().includes('verzonden=ja'), `showModal ${vensters}x, url ${new URL(page.url()).search}`);
        await context.close();
    }

    // 3. Nested roots ask once.
    {
        const { context, page } = await open();
        await page.evaluate(() => {
            window.ui.initActiedialoog(document);
            window.ui.initActiedialoog(document.getElementById('formulieren'));
        });
        await page.click('#verwijder button');
        await page.waitForSelector('dialog.im-actiedialoog[open]');
        const vensters = await page.evaluate(() => window.__vensters);
        await page.click('dialog.im-actiedialoog[open] .im-actiedialoog-knoppen button:last-child');
        await page.waitForURL(/verzonden=ja/, { timeout: 3000 }).catch(() => {});
        controleer('geneste wortels: één vraag en verzonden', vensters === 1 && page.url().includes('verzonden=ja'), `showModal ${vensters}x, url ${new URL(page.url()).search}`);
        await context.close();
    }

    // 4. Cancel keeps the page; after cleanup the form submits unasked.
    {
        const { context, page } = await open();
        await page.evaluate(() => { window.op = window.ui.initImmersief(); });
        await page.click('#verwijder button');
        await page.waitForSelector('dialog.im-actiedialoog[open]');
        await page.click('dialog.im-actiedialoog[open] .im-actiedialoog-knoppen button:first-child');
        await page.waitForTimeout(300);
        const blijft = !page.url().includes('verzonden');
        await page.evaluate(() => window.op());
        await page.click('#verwijder button');
        await page.waitForURL(/verzonden=ja/, { timeout: 3000 }).catch(() => {});
        controleer('annuleren verzendt niet; na opruimen verzendt het zonder vraag', blijft && page.url().includes('verzonden=ja'), `na annuleren op de pagina: ${blijft}`);
        await context.close();
    }

    // 5. An aborted signal removes everything as well.
    {
        const { context, page } = await open();
        const nul = await telAlles(page);
        await page.evaluate(() => {
            window.ac = new AbortController();
            window.ui.initImmersief({ signal: window.ac.signal });
        });
        const een = await telAlles(page);
        await page.evaluate(() => window.ac.abort());
        const na = await telAlles(page);
        controleer('AbortSignal ruimt op', een > nul && na === nul, `${nul} -> ${een} -> ${na}`);
        await context.close();
    }

    // 6. The copy button announces once after a double init.
    {
        const { context, page } = await open();
        await page.evaluate(() => {
            const meld = (b) => window.__meldingen.push(b);
            window.ui.initImmersief({ meld });
            window.ui.initImmersief({ meld });
            window.ui.initKopieerknop(document.getElementById('formulieren'), { meld });
        });
        await page.click('#kopieer');
        await page.waitForTimeout(300);
        const meldingen = await page.evaluate(() => window.__meldingen);
        const klembord = await page.evaluate(() => navigator.clipboard.readText());
        controleer('kopieerknop: één melding en de waarde op het klembord', meldingen.length === 1 && meldingen[0] === 'Gekopieerd' && klembord === 'NL00BANK0123456789', `meldingen ${JSON.stringify(meldingen)}, klembord ${klembord}`);
        await context.close();
    }

    // 7. Tabs: keyboard, panels, roving tabindex and the underline.
    {
        const { context, page } = await open();
        await page.evaluate(() => window.ui.initImmersief());
        await page.focus('#tab-1');
        await page.keyboard.press('ArrowRight');
        await page.waitForTimeout(450);
        const stand = await page.evaluate(() => {
            const tab = document.getElementById('tab-2');
            const streep = document.querySelector('.im-tabbladen-streep');
            return {
                gekozen: [...document.querySelectorAll('[role=tab]')].map((t) => `${t.id}:${t.getAttribute('aria-selected')}:${t.tabIndex}`).join(' '),
                panelen: ['paneel-1', 'paneel-2', 'paneel-3'].map((id) => document.getElementById(id).hidden).join(','),
                focus: document.activeElement.id,
                x: streep.style.getPropertyValue('--im-streep-x'),
                verwacht: `${tab.offsetLeft + 12}px`,
                b: Number(streep.style.getPropertyValue('--im-streep-b')),
                breedte: tab.offsetWidth - 24,
                glijdt: streep.classList.contains('is-glijdend'),
            };
        });
        controleer('tabbladen: pijl rechts kiest het volgende tabblad', stand.gekozen === 'tab-1:false:-1 tab-2:true:0 tab-3:false:-1' && stand.panelen === 'true,false,true' && stand.focus === 'tab-2', `${stand.gekozen}; verborgen ${stand.panelen}`);
        controleer('tabbladen: de onderstreping staat onder het gekozen tabblad', stand.x === stand.verwacht && stand.b === stand.breedte && !stand.glijdt, `x ${stand.x} (verwacht ${stand.verwacht}), b ${stand.b} (verwacht ${stand.breedte})`);
        await page.keyboard.press('End');
        const eind = await page.evaluate(() => document.activeElement.id + ':' + document.getElementById('tab-3').getAttribute('aria-selected'));
        await page.keyboard.press('Home');
        const begin = await page.evaluate(() => document.activeElement.id + ':' + document.getElementById('tab-1').getAttribute('aria-selected'));
        await page.click('#tab-3');
        const klik = await page.evaluate(() => document.getElementById('paneel-3').hidden === false);
        controleer('tabbladen: End, Home en klikken', eind === 'tab-3:true' && begin === 'tab-1:true' && klik, `${eind}, ${begin}, klik ${klik}`);
        await context.close();
    }
    {
        const { context, page } = await open();
        const zonderScript = await page.evaluate(() => getComputedStyle(document.getElementById('tab-1')).boxShadow);
        await page.evaluate(() => window.ui.initImmersief());
        const metScript = await page.evaluate(() => getComputedStyle(document.getElementById('tab-1')).boxShadow);
        controleer('tabbladen: zonder script een vaste onderstreping, met script de glijdende', zonderScript !== 'none' && metScript === 'none', `${zonderScript} / ${metScript}`);
        await context.close();
    }

    // 8. Beoordeling: word and sentence, fill without script logic.
    {
        const { context, page } = await open();
        await page.evaluate(() => window.ui.initImmersief());
        const leeg = await page.evaluate(() => document.querySelector('[data-im-beoordeling-tekst]').textContent);
        await page.click('#beoordeling .im-beoordeling-ster:nth-child(4)');
        await page.mouse.move(0, 0);
        const stand = await page.evaluate(() => ({
            woord: document.querySelector('[data-im-beoordeling-woord]').textContent,
            tekst: document.querySelector('[data-im-beoordeling-tekst]').textContent,
            vulling: [...document.querySelectorAll('.im-beoordeling-svg')].map((s) => getComputedStyle(s).fill),
            transitie: getComputedStyle(document.querySelector('.im-beoordeling-svg')).transitionDuration,
        }));
        const vol = 'rgb(43, 59, 196)';
        controleer('beoordeling: woord en zin bij 4 sterren', leeg === 'Kies 1 tot en met 5 sterren.' && stand.woord === 'Goed' && stand.tekst === '4 van 5 sterren', `"${leeg}" -> "${stand.woord}", "${stand.tekst}"`);
        controleer('beoordeling: sterren 1-4 gevuld, 5 leeg, geen beweging', stand.vulling.slice(0, 4).every((v) => v === vol) && stand.vulling[4] !== vol && stand.transitie === '0s', stand.vulling.join(' | '));
        await context.close();
    }

    // 9. Melding "Stil bijwerkend".
    {
        const { context, page } = await open();
        const stand = await page.evaluate(async () => {
            const melding = document.getElementById('stil');
            window.ui.werkMeldingBij(melding, { soort: 'succes', titel: 'Debet en credit zijn gelijk.', tekst: 'De boeking sluit.' });
            await new Promise((klaar) => setTimeout(klaar, 450));
            let fout = '';
            try {
                window.ui.werkMeldingBij(melding, { soort: 'onzin' });
            } catch (e) {
                fout = e.name;
            }
            const stijl = getComputedStyle(melding);
            return {
                soort: melding.dataset.imSoort,
                teken: melding.querySelector('.im-melding-teken').textContent,
                titel: melding.querySelector('.im-melding-titel').textContent,
                vlak: stijl.backgroundColor,
                transitie: stijl.transitionProperty,
                live: melding.hasAttribute('aria-live') || melding.hasAttribute('role'),
                fout,
            };
        });
        controleer('melding: kleurt om op dezelfde plek, zonder live region', stand.soort === 'succes' && stand.teken === '✓' && stand.titel === 'Debet en credit zijn gelijk.' && stand.vlak === 'rgb(236, 253, 245)' && stand.transitie.includes('--im-melding-vlak') && !stand.live && stand.fout === 'RangeError', JSON.stringify(stand));
        await context.close();
    }

    // 10. Toast close label from the host texts.
    {
        const { context, page } = await open();
        const label = await page.evaluate(() => {
            window.ui.initImmersief({ teksten: { meldingSluiten: 'Close notice' } });
            const toast = window.ui.toon('Mislukt', { soort: 'fout' });
            return toast.querySelector('[data-im-toast-sluit]').getAttribute('aria-label');
        });
        controleer('toast: sluitknop gebruikt teksten.meldingSluiten', label === 'Close notice', label);
        await context.close();
    }

    // 11. Voortgangsbalk grows once; not under reduced motion and not on the same route.
    const balk = '<div class="im-voortgangsbalk" id="balk" style="--im-waarde: 50%; width: 400px"><span></span></div>';
    const meetBalk = (page) => page.evaluate(() => new DOMMatrix(getComputedStyle(document.querySelector('#balk > span')).transform).m41);
    {
        const { context, page } = await open();
        await page.evaluate((h) => document.getElementById('balkhouder').insertAdjacentHTML('beforeend', h), balk);
        await page.waitForTimeout(80);
        const vroeg = await meetBalk(page);
        await page.waitForTimeout(800);
        const laat = await meetBalk(page);
        controleer('voortgangsbalk: groeit eenmaal naar zijn waarde', vroeg < -200 && laat === -200, `na 80 ms ${vroeg.toFixed(1)} px, na 880 ms ${laat} px`);
        await page.evaluate(() => document.documentElement.classList.add('im-zelfde-route'));
        await page.evaluate((h) => document.getElementById('balkhouder').insertAdjacentHTML('beforeend', h.replace('id="balk"', 'id="balk2"')), balk);
        await page.waitForTimeout(80);
        const route = await page.evaluate(() => new DOMMatrix(getComputedStyle(document.querySelector('#balk2 > span')).transform).m41);
        controleer('voortgangsbalk: zelfde route staat direct op zijn waarde', route === -200, `${route} px`);
        await context.close();
    }
    {
        const { context, page } = await open({ reducedMotion: 'reduce' });
        await page.evaluate((h) => document.getElementById('balkhouder').insertAdjacentHTML('beforeend', h), balk);
        await page.waitForTimeout(80);
        const direct = await meetBalk(page);
        controleer('voortgangsbalk: minder beweging staat direct op zijn waarde', direct === -200, `${direct} px`);
        await context.close();
    }

    // 12. Kerncijfer: the first viewport keeps its value after paint; a tile below counts when it comes near.
    {
        const { context, page } = await open({ html: '<a class="im-kerncijfer" href="#" id="tegel-boven"><span class="im-kerncijfer-waarde" data-im-tel id="getal-boven">56</span></a>' });
        await page.evaluate(() => window.ui.initImmersief());
        const boven = await page.evaluate(() => ({ kinderen: document.getElementById('getal-boven').children.length, tekst: document.getElementById('getal-boven').textContent }));
        await page.evaluate(() => {
            const getal = document.getElementById('getal');
            window.scrollTo(0, getal.getBoundingClientRect().top + window.scrollY - window.innerHeight * 1.1);
        });
        await page.waitForTimeout(120);
        const tijdens = await page.evaluate(() => ({
            doel: document.getElementById('getal').dataset.imDoel,
            exact: document.querySelector('#getal .im-sr-only')?.textContent,
            bewegend: document.querySelector('#getal [aria-hidden]')?.textContent,
        }));
        await page.waitForTimeout(700);
        const klaar = await page.evaluate(() => document.querySelector('#getal [aria-hidden]')?.textContent);
        controleer('kerncijfer: eerste beeld behoudt zijn waarde na de eerste weergave', boven.kinderen === 0 && boven.tekst === '56', JSON.stringify(boven));
        controleer('kerncijfer: tegel onder de vouw telt op bij naderen', tijdens.doel === '1234' && tijdens.exact === '1.234' && tijdens.bewegend !== '1.234' && klaar === '1.234', `${JSON.stringify(tijdens)}, eind ${klaar}`);
        await context.close();
    }

    // 13. Tabel: row and column tint, a step deeper where they cross.
    {
        const { context, page } = await open();
        await page.hover('#tabel tbody tr:nth-child(2) td:nth-child(2)');
        const stand = await page.evaluate(() => {
            const cel = (r, k) => getComputedStyle(document.querySelector(`#tabel tbody tr:nth-child(${r}) > :nth-child(${k})`)).backgroundImage;
            return { rijkop: cel(2, 1), kruis: cel(2, 2), kolom: cel(1, 2), ander: cel(1, 3) };
        });
        const lagen = (b) => (b.match(/linear-gradient/g) ?? []).length;
        controleer('tabel: rij en kolom lichten op, kruispunt dieper', lagen(stand.rijkop) === 1 && lagen(stand.kolom) === 1 && lagen(stand.kruis) === 2 && stand.ander === 'none', `rijkop ${lagen(stand.rijkop)}, kolom ${lagen(stand.kolom)}, kruispunt ${lagen(stand.kruis)}, ander ${stand.ander}`);
        await context.close();
    }

    // 14. Keuzetegels: the whole tile chooses; the chosen tile takes the accent border.
    {
        const { context, page } = await open();
        await page.click('#tegels .im-keuzetegel:nth-of-type(2)');
        const stand = await page.evaluate(() => {
            const tegels = document.querySelectorAll('#tegels .im-keuzetegel');
            return {
                gekozen: document.querySelector('#tegels input:checked').value,
                rand: getComputedStyle(tegels[1]).borderTopColor,
                andere: getComputedStyle(tegels[0]).borderTopColor,
                // A fieldset reports its grid template unresolved; the positions show the two columns.
                kolommen: tegels[0].getBoundingClientRect().top === tegels[1].getBoundingClientRect().top && tegels[1].getBoundingClientRect().left > tegels[0].getBoundingClientRect().right ? 2 : 1,
            };
        });
        controleer('keuzetegels: tegel kiest, accentrand, twee kolommen', stand.gekozen === 'kas' && stand.rand === 'rgb(43, 59, 196)' && stand.andere !== stand.rand && stand.kolommen === 2, JSON.stringify(stand));
        await context.close();
    }

    // 15. Keuzetegels: the dot sits in the tile's top-right corner, out of the text flow, for a radio with the
    //     component class and for a plain radio in [data-im-keuzevelden] (whose rule has specificity 0,3,1).
    {
        const { context, page } = await open();
        const stand = await page.evaluate(() => ['#tegels', '#tegels-velden'].map((id) => {
            const tegel = document.querySelector(`${id} .im-keuzetegel`);
            const rondje = tegel.querySelector('input');
            const tekst = tegel.querySelector('span');
            const t = tegel.getBoundingClientRect();
            const r = rondje.getBoundingClientRect();
            return {
                id,
                positie: getComputedStyle(rondje).position,
                boven: Math.round(r.top - t.top),
                rechts: Math.round(t.right - r.right),
                // In the text flow the label text would start below or beside the dot; in the corner it starts at the top.
                tekstBoven: Math.round(tekst.getBoundingClientRect().top - t.top),
            };
        }));
        const ok = stand.every((s) => s.positie === 'absolute' && s.boven >= 6 && s.boven <= 10 && s.rechts >= 6 && s.rechts <= 10 && s.tekstBoven <= 14);
        controleer('keuzetegels: rondje in de hoek rechtsboven, niet in de tekst', ok, JSON.stringify(stand));
        await context.close();
    }

    // 16. Beoordeling: a scripted change fires no change event; the bubbling im:beoordeling event writes the word again.
    {
        const { context, page } = await open();
        await page.evaluate(() => window.ui.initImmersief());
        await page.click('#beoordeling .im-beoordeling-ster:nth-child(4)');
        const lees = () => page.evaluate(() => ({
            woord: document.querySelector('[data-im-beoordeling-woord]').textContent,
            tekst: document.querySelector('[data-im-beoordeling-tekst]').textContent,
        }));
        await page.evaluate(() => { document.querySelector('#beoordeling input[value="2"]').checked = true; });
        const zonder = await lees();
        await page.evaluate(() => document.querySelector('#beoordeling input[value="2"]').dispatchEvent(new Event('im:beoordeling', { bubbles: true })));
        const met = await lees();
        await page.evaluate(() => {
            document.querySelectorAll('#beoordeling input').forEach((i) => { i.checked = false; });
            document.getElementById('beoordeling').dispatchEvent(new Event('im:beoordeling', { bubbles: true }));
        });
        const leeg = await lees();
        controleer('beoordeling: im:beoordeling schrijft woord en zin na een wijziging door script', zonder.woord === 'Goed' && met.woord === 'Matig' && met.tekst === '2 van 5 sterren' && leeg.woord === '' && leeg.tekst === 'Kies 1 tot en met 5 sterren.', `zonder gebeurtenis ${JSON.stringify(zonder)}, met ${JSON.stringify(met)}, gewist ${JSON.stringify(leeg)}`);
        await context.close();
    }

    // 17. Kerncijfer with taal en-US: "1,234" counts and is written back as "1,234"; the nl-NL notation "1.234"
    //     (a decimal in en-US) is left alone.
    {
        const { context, page } = await open();
        await page.evaluate(() => {
            document.getElementById('getal').textContent = '1,234';
            document.getElementById('tegel').insertAdjacentHTML('afterend', '<a class="im-kerncijfer" href="#"><span class="im-kerncijfer-waarde" data-im-tel id="getal-ander">1.234</span></a>');
            window.ui.initImmersief({ taal: 'en-US' });
            const getal = document.getElementById('getal');
            window.scrollTo(0, getal.getBoundingClientRect().top + window.scrollY - window.innerHeight * 1.1);
        });
        await page.waitForTimeout(120);
        const tijdens = await page.evaluate(() => ({
            doel: document.getElementById('getal').dataset.imDoel,
            exact: document.querySelector('#getal .im-sr-only')?.textContent,
            bewegend: document.querySelector('#getal [aria-hidden]')?.textContent,
        }));
        await page.waitForTimeout(700);
        const klaar = await page.evaluate(() => ({
            eind: document.querySelector('#getal [aria-hidden]')?.textContent,
            ander: document.getElementById('getal-ander').textContent,
            anderKinderen: document.getElementById('getal-ander').children.length,
            anderDoel: document.getElementById('getal-ander').dataset.imDoel ?? null,
        }));
        controleer('kerncijfer: en-US telt "1,234" en laat "1.234" staan', tijdens.doel === '1234' && tijdens.exact === '1,234' && tijdens.bewegend !== '1,234' && klaar.eind === '1,234' && klaar.ander === '1.234' && klaar.anderKinderen === 0 && klaar.anderDoel === null, `${JSON.stringify(tijdens)}, ${JSON.stringify(klaar)}`);
        await context.close();
    }

    // 18. Reactiedraad: a reply put into [data-im-antwoordveld] grows from no height while it fades in, once.
    {
        const { context, page } = await open({ html: '<div data-im-antwoordveld id="antwoordveld"></div>' });
        const stand = await page.evaluate(async () => {
            const veld = document.getElementById('antwoordveld');
            veld.insertAdjacentHTML('beforeend', '<form id="antwoord" style="padding:0;margin:0"><textarea rows="4" style="display:block;margin:0"></textarea></form>');
            const vorm = document.getElementById('antwoord');
            await new Promise((klaar) => setTimeout(klaar, 60));
            // The computed height, not the box: a transform would shrink the box but leave the height alone.
            const tijdens = { hoogte: parseFloat(getComputedStyle(vorm).height), zicht: Number(getComputedStyle(vorm).opacity) };
            await new Promise((klaar) => setTimeout(klaar, 500));
            return { tijdens, eind: { hoogte: parseFloat(getComputedStyle(vorm).height), zicht: Number(getComputedStyle(vorm).opacity), overflow: getComputedStyle(vorm).overflow } };
        });
        controleer('reactiedraad: antwoordveld klapt uit met hoogte en doorzichtigheid', stand.tijdens.hoogte > 0 && stand.tijdens.hoogte < stand.eind.hoogte && stand.tijdens.zicht < 1 && stand.eind.zicht === 1 && stand.eind.overflow === 'visible', JSON.stringify(stand));
        await context.close();
    }
} finally {
    await browser.close();
    server.close();
}

const mislukt = uitkomsten.filter((ok) => !ok).length;
console.log(`\n${uitkomsten.length} controles, ${uitkomsten.length - mislukt} geslaagd, ${mislukt} mislukt`);
process.exit(mislukt === 0 ? 0 : 1);
