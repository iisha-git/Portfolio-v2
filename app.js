window.addEventListener("load", () => {

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    document.querySelectorAll(".nav-links a[data-scroll]").forEach(link => {
        link.addEventListener("click", e => {
            e.preventDefault();
            const targetVh = parseFloat(link.dataset.scroll) || 0;
            window.scrollTo({
                top: targetVh * window.innerHeight,
                behavior: reduceMotion.matches ? "auto" : "smooth"
            });
        });
    });

});
