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
        {
            threshold: 0.6
        }
    );

    compensationObserver.observe(compensationWave);

}

/* INTERACTIVE PRODUCTION WORKFLOW */

(() => {

    const panel = document.querySelector("#ki .workflow-panel");

    if (!panel) return;

    const slider = panel.querySelector("#workflow-slider");
    const map = panel.querySelector(".workflow-map");
    const svg = panel.querySelector(".workflow-connections");
    const description = panel.querySelector(".workflow-description");
    const detail = panel.querySelector(".workflow-detail");
    const stageButtons = panel.querySelectorAll("[data-stage]");
    const roles = panel.querySelectorAll(".workflow-role");

    const findNode = name =>
        panel.querySelector(`[data-node="${name}"]`);

    let selectedRole = null;

    const stages = [

        {
            name: "Klassisch",

            tasks: [
                "Fotoshooting",
                "Layout & Grafik",
                "Filmdreh & Schnitt"
            ],

            text:
                "Die Kampagne entsteht durch klassische Foto-, " +
                "Design- und Filmproduktion.",

            details: {

                photo:
                    "Fotograf: Lichtsetzung, Bildkomposition, " +
                    "Modelshooting und Bildbearbeitung.",

                design:
                    "Designer: Layout, Typografie, Corporate Design " +
                    "und Gestaltung der Werbemittel.",

                video:
                    "Videograf: Kameraführung, Filmdreh, " +
                    "Schnitt und Postproduktion."

            }

        },

        {
            name: "Hybrid",

            tasks: [
                "Produktfotos & KI-Bildwelten",
                "Layout & generative Gestaltung",
                "Filmdreh & KI-Sequenzen"
            ],

            text:
                "Reales Bild- und Filmmaterial wird durch " +
                "KI-generierte Inhalte ergänzt.",

            details: {

                photo:
                    "Fotograf: Reale Produktaufnahmen lassen sich " +
                    "mit virtuellen Sets, Hintergründen und " +
                    "generierten Bildwelten kombinieren.",

                design:
                    "Designer: Eigene Bildwelten, Layouts und " +
                    "Animationen entstehen innerhalb eines " +
                    "gemeinsamen Gestaltungsprozesses.",

                video:
                    "Videograf: Reale Filmaufnahmen werden mit " +
                    "generierten Szenen und digitalen Effekten ergänzt."

            }

        },

        {
            name: "KI-gestützt",

            tasks: [
                "Virtuelle Shootings",
                "Integrierte Medienproduktion",
                "Generative Filmproduktion"
            ],

            text:
                "Spezialisten erweitern ihr Leistungsspektrum. " +
                "Neue Kombinationen von Kompetenzen ermöglichen " +
                "alternative Produktionswege.",

            details: {

                photo:
                    "Fotograf: Kenntnisse über Licht, Perspektive " +
                    "und Komposition werden auf virtuelle " +
                    "Shootings und digitale Produktinszenierungen übertragen.",

                design:
                    "Designer: Vom visuellen Konzept über eigene " +
                    "Bildwelten bis hin zu Animationen, " +
                    "Werbespots und Trailern.",

                video:
                    "Videograf: Kameraführung, Bewegung, " +
                    "Dramaturgie und Schnitt werden auch in " +
                    "virtuellen und generativen Filmproduktionen eingesetzt."

            }

        }

    ];

    function connect(from, to, color, dashed = false) {

        const first = findNode(from);
        const second = findNode(to);

        if (!first || !second || first.hidden || second.hidden) {
            return;
        }

        const bounds = map.getBoundingClientRect();
        const a = first.getBoundingClientRect();
        const b = second.getBoundingClientRect();

        const x1 = a.left + a.width / 2 - bounds.left;
        const y1 = a.bottom - bounds.top;

        const x2 = b.left + b.width / 2 - bounds.left;
        const y2 = b.top - bounds.top;

        const middle = (y1 + y2) / 2;

        const path = document.createElementNS(
            "http://www.w3.org/2000/svg",
            "path"
        );

        path.setAttribute(
            "d",
            `M ${x1} ${y1}
             C ${x1} ${middle},
               ${x2} ${middle},
               ${x2} ${y2}`
        );

        path.setAttribute("fill", "none");
        path.setAttribute("stroke", color);
        path.setAttribute("stroke-width", "1.5");

        if (dashed) {
            path.setAttribute("stroke-dasharray", "5 5");
        }

        svg.appendChild(path);

    }

    function drawConnections() {

        svg.replaceChildren();

        const stage = Number(slider.value);
        const neutral = "#929698";
        const kiwi = "#d3ef42";
        const coral = "#ff7657";

        const professions = ["photo", "design", "video"];

        connect("client", "direction", neutral);

        professions.forEach(role => {

            connect("direction", role, neutral);

            if (stage === 0) {

                connect(role, `task-${role}`, neutral);

            } else if (stage === 1) {

                connect(role, `task-${role}`, neutral);
                connect(role, "ai", coral, true);
                connect("ai", `task-${role}`, kiwi);

            } else {

                connect(role, "ai", coral);
                connect("ai", `task-${role}`, kiwi);

            }

            connect(
                `task-${role}`,
                "result",
                stage === 0 ? neutral : kiwi
            );

        });

        if (stage === 2) {

            connect("ai", "task-photo", kiwi);
            connect("ai", "task-video", kiwi);

        }

    }

    function updateWorkflow() {

        const stage = Number(slider.value);
        const model = stages[stage];

        slider.setAttribute("aria-valuetext", model.name);

        findNode("ai").hidden = stage === 0;

        ["photo", "design", "video"].forEach((role, index) => {

            const task = findNode(`task-${role}`);

            task.textContent = model.tasks[index];

            task.classList.toggle("expanded", stage > 0);

        });

        description.textContent = model.text;

        stageButtons.forEach(button => {

            const active = Number(button.dataset.stage) === stage;

            button.classList.toggle("active", active);
            button.setAttribute("aria-pressed", active);

        });

        if (selectedRole) {

            detail.textContent = model.details[selectedRole];

        }

        requestAnimationFrame(drawConnections);

    }

    slider.addEventListener("input", updateWorkflow);

    stageButtons.forEach(button => {

        button.addEventListener("click", () => {

            slider.value = button.dataset.stage;
            updateWorkflow();

        });

    });

    roles.forEach(button => {

        button.addEventListener("click", () => {

            selectedRole = button.dataset.node;

            roles.forEach(role => {

                const active = role === button;

                role.classList.toggle("selected", active);
                role.setAttribute("aria-pressed", active);

            });

            detail.textContent =
                stages[Number(slider.value)].details[selectedRole];

        });

    });

    new ResizeObserver(drawConnections).observe(map);

    updateWorkflow();

})();
