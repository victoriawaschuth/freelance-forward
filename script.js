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

const compensationWave = document.querySelector('#verguetung .word-wave');

if (compensationWave && 'IntersectionObserver' in window) {
    const compensationObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.6 });

    compensationObserver.observe(compensationWave);
}

/* INTERACTIVE PRODUCTION WORKFLOW */

(() => {
    const panel = document.querySelector('#ki .workflow-panel');
    if (!panel) return;

    const map = panel.querySelector('.workflow-map');
    const svg = panel.querySelector('.workflow-connections');
    const description = panel.querySelector('.workflow-description');
    const detail = panel.querySelector('.workflow-detail');
    const stageButtons = [...panel.querySelectorAll('[data-stage]')];
    const roles = [...panel.querySelectorAll('.workflow-role')];
    const findNode = name => panel.querySelector(`[data-node="${name}"]`);
    const professions = ['photo', 'design', 'video'];
    let stage = 0;
    let selectedRole = null;
    let frame = 0;

    // Illustrative production scenarios.
    const stages = [
        {
            name: 'Klassisch',
            tasks: ['Fotoshooting', 'Layout & Grafik', 'Filmdreh & Schnitt'],
            text: 'Die Kampagne entsteht durch klassische Foto-, Design- und Filmproduktion.',
            details: {
                photo: 'Fotograf: Lichtsetzung, Bildkomposition, Modelshooting und Bildbearbeitung.',
                design: 'Designer: Layout, Typografie, Corporate Design und Gestaltung der Werbemittel.',
                video: 'Videograf: Kameraführung, Filmdreh, Schnitt und Postproduktion.'
            }
        },
        {
            name: 'Hybrid',
            tasks: ['Produktfotos & KI-Bildwelten', 'Layout & generative Gestaltung', 'Filmdreh & KI-Sequenzen'],
            text: 'Reales Bild- und Filmmaterial wird durch KI-generierte Inhalte ergänzt.',
            details: {
                photo: 'Fotograf: Reale Produktaufnahmen lassen sich mit virtuellen Sets, Hintergründen und generierten Bildwelten kombinieren.',
                design: 'Designer: Eigene Bildwelten, Layouts und Animationen entstehen innerhalb eines gemeinsamen Gestaltungsprozesses.',
                video: 'Videograf: Reale Filmaufnahmen werden mit generierten Szenen und digitalen Effekten ergänzt.'
            }
        },
        {
            name: 'KI-gestützt',
            tasks: ['Virtuelle Shootings', 'Integrierte Medienproduktion', 'Generative Filmproduktion'],
            text: 'Die Spezialisten gestalten Bild- und Filmmaterial überwiegend mit KI. Sie prüfen und verfeinern die Ergebnisse.',
            details: {
                photo: 'Fotograf: Kenntnisse über Licht, Perspektive und Komposition werden auf virtuelle Shootings und digitale Produktinszenierungen übertragen.',
                design: 'Designer: Vom visuellen Konzept über eigene Bildwelten bis hin zu Animationen, Werbespots und Trailern.',
                video: 'Videograf: Kameraführung, Bewegung, Dramaturgie und Schnitt werden auch in virtuellen und generativen Filmproduktionen eingesetzt.'
            }
        }
    ];

    function connect(from, to, { color, dashed = false, horizontal = false, role = null }) {
        const first = findNode(from);
        const second = findNode(to);
        const bounds = map.getBoundingClientRect();
        const a = first.getBoundingClientRect();
        const b = second.getBoundingClientRect();

        let d;
        if (horizontal) {
            const x1 = a.right - bounds.left;
            const y1 = a.top + a.height / 2 - bounds.top;
            const x2 = b.left - bounds.left;
            const y2 = b.top + b.height / 2 - bounds.top;
            const mid = (x1 + x2) / 2;
            d = `M ${x1} ${y1} C ${mid} ${y1}, ${mid} ${y2}, ${x2} ${y2}`;
        } else {
            const x1 = a.left + a.width / 2 - bounds.left;
            const y1 = a.bottom - bounds.top;
            const x2 = b.left + b.width / 2 - bounds.left;
            const y2 = b.top - bounds.top;
            const mid = (y1 + y2) / 2;
            d = `M ${x1} ${y1} C ${x1} ${mid}, ${x2} ${mid}, ${x2} ${y2}`;
        }

        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        path.setAttribute('d', d);
        path.setAttribute('fill', 'none');
        path.setAttribute('stroke', color);
        path.setAttribute('stroke-width', selectedRole && role === selectedRole ? '3' : '2');
        path.setAttribute('stroke-linecap', 'round');
        if (dashed) path.setAttribute('stroke-dasharray', '6 5');
        if (selectedRole && role && role !== selectedRole) path.setAttribute('opacity', '0.26');
        svg.appendChild(path);
    }

    function drawConnections() {
        svg.replaceChildren();
        const colors = getComputedStyle(panel);
        const neutral = colors.getPropertyValue('--wf-neutral').trim() || '#d3d6d7';
        const coral = colors.getPropertyValue('--wf-coral').trim() || '#ff7657';
        const horizontal = !window.matchMedia('(max-width: 850px)').matches;

        connect('client', 'direction', { color: neutral });

        professions.forEach(role => {
            connect('direction', role, { color: neutral, horizontal, role });
            connect(role, `task-${role}`, {
                color: stage === 0 ? neutral : coral,
                dashed: stage === 1,
                horizontal,
                role
            });
            connect(`task-${role}`, 'result', { color: neutral, horizontal, role });
        });
    }

    function scheduleDraw() {
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(drawConnections);
    }

    function updateWorkflow() {
        const model = stages[stage];
        panel.dataset.mode = String(stage);
        professions.forEach((role, index) => {
            const task = findNode(`task-${role}`);
            task.textContent = model.tasks[index];
            task.classList.toggle('selected', role === selectedRole);
        });

        stageButtons.forEach(button => {
            const active = Number(button.dataset.stage) === stage;
            button.classList.toggle('active', active);
            button.setAttribute('aria-pressed', String(active));
        });

        roles.forEach(button => {
            const active = button.dataset.node === selectedRole;
            button.classList.toggle('selected', active);
            button.setAttribute('aria-pressed', String(active));
        });

        description.textContent = model.text;
        detail.textContent = selectedRole
            ? model.details[selectedRole]
            : 'Die Art Direction entwickelt das visuelle Konzept und begleitet die Umsetzung in allen drei Modellen.';

        scheduleDraw();
    }

    stageButtons.forEach(button => {
        button.addEventListener('click', () => {
            stage = Number(button.dataset.stage);
            updateWorkflow();
        });
        button.addEventListener('keydown', event => {
            if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
            event.preventDefault();
            const index = Number(button.dataset.stage);
            stage = event.key === 'Home' ? 0 : event.key === 'End' ? 2 :
                (index + (event.key === 'ArrowRight' ? 1 : 2)) % 3;
            stageButtons[stage].focus();
            updateWorkflow();
        });
    });

    roles.forEach(button => {
        button.addEventListener('click', () => {
            selectedRole = selectedRole === button.dataset.node ? null : button.dataset.node;
            updateWorkflow();
        });
    });

    if ('ResizeObserver' in window) {
        new ResizeObserver(scheduleDraw).observe(map);
    }
    window.addEventListener('resize', scheduleDraw);
    if (document.fonts) document.fonts.ready.then(scheduleDraw);

    updateWorkflow();
})();
