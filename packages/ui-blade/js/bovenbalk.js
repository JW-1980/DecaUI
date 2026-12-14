/**
 * bovenbalk / paginakop · "Kop die bij scrollen loskomt" (see css/bovenbalk.css).
 * Marks every .im-bovenbalk with data-im-los once the page has scrolled, so its pre-drawn shadow fades in.
 */
export function initBovenbalk(root = document, { drempel = 10 } = {}) {
    const balken = root.querySelectorAll('.im-bovenbalk');
    if (balken.length === 0) return;

    const werkBij = () => {
        const los = window.scrollY > drempel;
        balken.forEach((balk) => balk.toggleAttribute('data-im-los', los));
    };
    window.addEventListener('scroll', werkBij, { passive: true });
    werkBij();
}
