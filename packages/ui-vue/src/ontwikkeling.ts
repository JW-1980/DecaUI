/**
 * Warnings for the developer of the host, never for the reader. Left out of a production build: a bundler that
 * replaces `process.env.NODE_ENV` (Vite, webpack, Rollup with the replace plugin) turns the check into a constant;
 * without such a replacement the check throws in the browser and the warning is given.
 */
declare const process: { env: { NODE_ENV?: string } };

function isProductie(): boolean {
    try {
        return process.env.NODE_ENV === 'production';
    } catch {
        return false;
    }
}

export function waarschuw(bericht: string): void {
    if (!isProductie()) {
        console.warn(bericht);
    }
}
