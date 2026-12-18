/* EDITORIAL SCROLL ANIMATION */

const quote = document.querySelector('.market-quote');

if (quote && 'IntersectionObserver' in window) {
    quote.classList.add('reveal-ready');

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.intersectionRatio >= 0.3) {
                entry.target.classList.add('is-visible');
            }

            if (!entry.isIntersecting) {
                entry.target.classList.remove('is-visible');
            }
        });
    }, { threshold: [0, 0.3] });

    observer.observe(quote);
}


/* COMPENSATION — WORD WAVE */

const compensationWave = document.querySelector(
    '#verguetung .word-wave'
);

if (compensationWave && 'IntersectionObserver' in window) {
    const compensationObserver = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.6 }
    );

    compensationObserver.observe(compensationWave);
}
/* KI — COMPETENCE EXPANSION */

const competenceExpansion = document.querySelector(
    '#ki .competence-expansion'
);

if (competenceExpansion && 'IntersectionObserver' in window) {

    competenceExpansion.classList.add('reveal-ready');

    const competenceObserver = new IntersectionObserver(
        entries => {
            entries.forEach(entry => {

                if (entry.intersectionRatio >= 0.65) {
                    entry.target.classList.add('is-visible');
                }

                if (!entry.isIntersecting) {
                    entry.target.classList.remove('is-visible');
                }

            });
        },
        { threshold: [0, 0.65] }
    );

    competenceObserver.observe(competenceExpansion);
}
