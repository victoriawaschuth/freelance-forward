/* EDITORIAL SCROLL ANIMATION */

const quote = document.querySelector('.market-quote');

if (quote && 'IntersectionObserver' in window) {

    quote.classList.add('reveal-ready');

    const observer = new IntersectionObserver(
        (entries) => {

            entries.forEach((entry) => {

                if (entry.intersectionRatio >= 0.3) {
                    entry.target.classList.add('is-visible');
                }

                if (!entry.isIntersecting) {
                    entry.target.classList.remove('is-visible');
                }

            });

        },
        {
            threshold: [0, 0.3]
        }
    );

    observer.observe(quote);
}
