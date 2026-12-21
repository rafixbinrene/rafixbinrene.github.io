
/* ==========================================
   RBR PROFESSIONAL PORTFOLIO
   Scroll Reveal Engine
   ========================================== */

let observer: IntersectionObserver | null = null;

export function initializeScrollReveal(): void {

    const root = document.documentElement;

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    const animationsEnabled =
        root.dataset.animations !== "false";

    observer?.disconnect();
    observer = null;

    root.classList.remove("reveal-enabled");

    if (
        reducedMotion.matches ||
        !animationsEnabled ||
        !("IntersectionObserver" in window)
    ) {
        return;
    }

    const elements = document.querySelectorAll<HTMLElement>(
        "[data-reveal]"
    );

    if (!elements.length) return;

    observer = new IntersectionObserver(
        (entries, currentObserver) => {

            entries.forEach((entry) => {

                if (!entry.isIntersecting) return;

                entry.target.classList.add("is-visible");

                currentObserver.unobserve(entry.target);

            });

        },
        {
            threshold: 0.1,
            rootMargin: "0px 0px -20px 0px"
        }
    );

    root.classList.add("reveal-enabled");

    elements.forEach((element) => {

        const delay = Number(
            element.dataset.revealDelay ?? 0
        );

        const safeDelay = Number.isFinite(delay)
            ? Math.min(Math.max(delay, 0), 1000)
            : 0;

        element.style.transitionDelay =
            `${safeDelay}ms`;

        if (element.classList.contains("is-visible")) {
            return;
        }

        observer?.observe(element);

    });

}

/* ==========================================
   INITIALIZATION
   ========================================== */

initializeScrollReveal();

/* Support future Astro page transitions */

document.addEventListener(
    "astro:page-load",
    initializeScrollReveal
);

/* Respond to accessibility preference changes */

window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).addEventListener(
    "change",
    initializeScrollReveal
);
