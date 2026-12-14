import { afterEach, describe, expect, it } from 'vitest';
import { OPENER_GESTURE_MS, ORIGIN_MARGIN_PX, openerCentre, scaleFromOpener, watchOpeners } from '../src/immersief/openerOrigin';

function box(left: number, top: number, width: number, height: number): DOMRect {
    return { left, top, width, height, right: left + width, bottom: top + height, x: left, y: top, toJSON: () => ({}) };
}

function control(tag: string, rect: DOMRect | null): HTMLElement {
    const element = document.createElement(tag);
    document.body.append(element);
    if (rect !== null) {
        element.getBoundingClientRect = () => rect;
    }

    return element;
}

function windowAt(rect: DOMRect, width: number, height: number): HTMLElement {
    const element = control('div', rect);
    Object.defineProperty(element, 'offsetWidth', { value: width });
    Object.defineProperty(element, 'offsetHeight', { value: height });

    return element;
}

afterEach(() => {
    document.body.innerHTML = '';
});

describe('opener origin: who opened the window', () => {
    it('is the control the reader pressed, whether or not the press focused it', () => {
        watchOpeners();
        const button = control('button', box(100, 400, 80, 40));
        button.dispatchEvent(new Event('pointerdown', { bubbles: true }));

        expect(document.activeElement).not.toBe(button);
        expect(openerCentre()).toEqual({ x: 140, y: 420 });
    });

    it('is the control, not the icon inside it that took the press', () => {
        watchOpeners();
        const button = control('button', box(100, 400, 80, 40));
        const icon = document.createElement('span');
        icon.getBoundingClientRect = () => box(130, 412, 16, 16);
        button.append(icon);
        icon.dispatchEvent(new Event('pointerdown', { bubbles: true }));

        expect(openerCentre()).toEqual({ x: 140, y: 420 });
    });

    it('is the control activated with Enter or Space, not one that only saw another key', () => {
        watchOpeners();
        const first = control('button', box(0, 0, 40, 40));
        const second = control('button', box(200, 0, 40, 40));
        first.dispatchEvent(new KeyboardEvent('keydown', { key: ' ', bubbles: true }));
        second.dispatchEvent(new KeyboardEvent('keydown', { key: 'Tab', bubbles: true }));

        expect(openerCentre()).toEqual({ x: 20, y: 20 });
    });

    it('is nobody when the last gesture is older than the window that opens now', () => {
        watchOpeners();
        const button = control('button', box(100, 400, 80, 40));
        button.dispatchEvent(new Event('pointerdown', { bubbles: true }));
        button.focus();

        expect(openerCentre({ now: Date.now() + OPENER_GESTURE_MS + 1 })).toBeNull();
    });

    it('is nobody when the pressed control is gone or has no box', () => {
        watchOpeners();
        const gone = control('button', box(100, 400, 80, 40));
        gone.dispatchEvent(new Event('pointerdown', { bubbles: true }));
        gone.remove();
        expect(openerCentre()).toBeNull();

        const hidden = control('button', box(0, 0, 0, 0));
        hidden.dispatchEvent(new Event('pointerdown', { bubbles: true }));
        expect(openerCentre()).toBeNull();
    });

    it('is whoever the host names, and nobody when the host says so, whatever was pressed', () => {
        watchOpeners();
        const pressed = control('button', box(100, 400, 80, 40));
        const named = control('button', box(0, 0, 20, 20));
        pressed.dispatchEvent(new Event('pointerdown', { bubbles: true }));

        expect(openerCentre({ opener: named })).toEqual({ x: 10, y: 10 });
        expect(openerCentre({ opener: null })).toBeNull();
    });
});

describe('opener origin: the origin of the scale', () => {
    it('is the opener centre inside the window\'s own box', () => {
        const element = windowAt(box(300, 200, 400, 300), 400, 300);

        scaleFromOpener(element, { x: 440, y: 280 });

        expect(element.style.transformOrigin).toBe('140px 80px');
    });

    it('reads the layout box when the window is already scaled about its centre', () => {
        // 400 x 300 drawn at 95%: 380 x 285 around the same centre (500, 350).
        const element = windowAt(box(310, 207.5, 380, 285), 400, 300);

        scaleFromOpener(element, { x: 440, y: 280 });

        expect(element.style.transformOrigin).toBe('140px 80px');
    });

    it('is held within a small margin of the window, so a far opener cannot make the window slide', () => {
        const element = windowAt(box(300, 200, 400, 300), 400, 300);

        scaleFromOpener(element, { x: 0, y: 2000 });

        expect(element.style.transformOrigin).toBe(`${-ORIGIN_MARGIN_PX}px ${300 + ORIGIN_MARGIN_PX}px`);
    });

    it('is cleared when nobody opened the window, and nothing happens without a window', () => {
        const element = windowAt(box(300, 200, 400, 300), 400, 300);
        element.style.transformOrigin = '5px 5px';

        scaleFromOpener(element, null);
        expect(element.style.transformOrigin).toBe('');

        expect(() => scaleFromOpener(null, { x: 1, y: 1 })).not.toThrow();
    });
});

describe('opener origin: watching stops (added in the port)', () => {
    function pressIn(doc: Document): HTMLElement {
        const button = doc.createElement('button');
        button.getBoundingClientRect = () => box(10, 10, 20, 20);
        doc.body.append(button);
        button.dispatchEvent(new Event('pointerdown', { bubbles: true }));

        return button;
    }

    it('notes nothing in a document that no caller watches', () => {
        const doc = document.implementation.createHTMLDocument('los');
        pressIn(doc);

        expect(openerCentre({ doc })).toBeNull();
    });

    it('keeps watching while one caller still watches, and stops when the last one stops', () => {
        const doc = document.implementation.createHTMLDocument('twee');
        const stopFirst = watchOpeners(doc);
        const stopSecond = watchOpeners(doc);

        stopFirst();
        // Calling the same stop twice must not take the other caller's watch away.
        stopFirst();
        pressIn(doc);
        expect(openerCentre({ doc })).toEqual({ x: 20, y: 20 });

        stopSecond();
        expect(openerCentre({ doc })).toBeNull();
        pressIn(doc);
        expect(openerCentre({ doc })).toBeNull();
    });

    it('removes its document listeners when the last caller stops', () => {
        const doc = document.implementation.createHTMLDocument('luisteraars');
        const added: string[] = [];
        const removed: string[] = [];
        const add = doc.addEventListener.bind(doc);
        const remove = doc.removeEventListener.bind(doc);
        doc.addEventListener = ((type: string, ...rest: unknown[]) => {
            added.push(type);
            (add as (...args: unknown[]) => void)(type, ...rest);
        }) as typeof doc.addEventListener;
        doc.removeEventListener = ((type: string, ...rest: unknown[]) => {
            removed.push(type);
            (remove as (...args: unknown[]) => void)(type, ...rest);
        }) as typeof doc.removeEventListener;

        const stopA = watchOpeners(doc);
        const stopB = watchOpeners(doc);
        expect(added.sort()).toEqual(['keydown', 'pointerdown']);

        stopA();
        expect(removed).toEqual([]);
        stopB();
        expect(removed.sort()).toEqual(['keydown', 'pointerdown']);
    });
});
