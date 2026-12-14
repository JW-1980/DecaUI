/**
 * Test setup. jsdom has no `showModal()`/`close()` on <dialog> and no `matchMedia`; both are given the smallest
 * behaviour the components rely on (the `open` attribute and a media query that never matches), so a test can see
 * whether the component called them.
 */
if (typeof HTMLDialogElement !== 'undefined') {
    const proto = HTMLDialogElement.prototype as HTMLDialogElement & { showModal?: () => void; close?: () => void };
    if (typeof proto.showModal !== 'function') {
        proto.showModal = function showModal(this: HTMLDialogElement): void {
            this.setAttribute('open', '');
        };
    }
    if (typeof proto.close !== 'function') {
        proto.close = function close(this: HTMLDialogElement): void {
            this.removeAttribute('open');
        };
    }
}

if (typeof window !== 'undefined' && typeof window.matchMedia !== 'function') {
    window.matchMedia = ((query: string) => ({
        matches: false,
        media: query,
        onchange: null,
        addEventListener: () => undefined,
        removeEventListener: () => undefined,
        addListener: () => undefined,
        removeListener: () => undefined,
        dispatchEvent: () => false,
    })) as unknown as typeof window.matchMedia;
}
