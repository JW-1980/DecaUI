/**
 * bewaarstatus · "Stand vloeit over" (see css/bewaarstatus.css).
 *
 * Set the text of a status line. The line cross-fades once, and only when the text really changes: a status that
 * is rewritten on every keystroke with the same words stays perfectly still.
 *
 * Host requirement: this module does not announce anything. The status line itself (the node passed here, or a
 * holder around it that is in the page from the start) carries role="status" or aria-live="polite", so a screen
 * reader hears the new state; zetStand() writes only real changes, so it is not repeated.
 *
 * @param {HTMLElement} node
 * @param {string} tekst
 * @returns {boolean} whether the text changed
 */
export function zetStand(node, tekst) {
    if (node.textContent === tekst) return false;

    node.textContent = tekst;
    wissel(node);

    return true;
}

/** Play the one cross-fade on a node whose content was just replaced. */
export function wissel(node) {
    node.classList.remove('im-wissel');
    // Reading the width restarts the animation when two changes follow each other quickly.
    void node.offsetWidth;
    node.classList.add('im-wissel');
}
