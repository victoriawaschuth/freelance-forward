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

    const competenceObserver = new IntersectionObserver(
        entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                } else {
                    entry.target.classList.remove('is-visible');
                }
            });
        },
        { threshold: 0.2 }
    );

    competenceObserver.observe(competenceExpansion);
}

/* FREEDOM — DATA VISUALIZATION */

#freiheit .freedom-visual {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    gap: clamp(24px, 3vw, 55px);
    align-items: center;
}

#freiheit .freedom-number {
    font-size: clamp(72px, 10vw, 180px);
    line-height: 1;
    white-space: nowrap;
    color: #e83c35;
}

#freiheit #freedom-counter {
    font-size: inherit;
    letter-spacing: inherit;
    margin: 0;
}

#freiheit .freedom-percent {
    font-size: 0.55em;
}

#freiheit .freedom-matrix {
    display: grid;
    grid-template-columns: repeat(10, minmax(0, 1fr));
    gap: clamp(3px, 0.4vw, 7px);
    width: 100%;
    max-width: 260px;
}

#freiheit .freedom-dot {
    aspect-ratio: 1 / 1;
    border-radius: 50%;
    background: #e0e0e0;
}

#freiheit .freedom-dot.active {
    background: #e83c35;
}

@media (max-width: 768px) {
    #freiheit .freedom-visual {
        gap: 20px;
    }

    #freiheit .freedom-number {
        font-size: clamp(72px, 22vw, 150px);
    }
}
