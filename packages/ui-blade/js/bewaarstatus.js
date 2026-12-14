/**
 * bewaarstatus · "Stand vloeit over" (see css/bewaarstatus.css).
 *
 * Set the text of a status line. The line cross-fades once, and only when the text really changes: a status that
 * is rewritten on every keystroke with the same words stays perfectly still.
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
