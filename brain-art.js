/* Original cartoon drawings in the Case Alzheimer's picture-book style:
   thick ink outlines, dusty sky, olive weeds, cream paper, flat color. */
(function () {
    const INK = "#1c140f";

    function place(inner, x, y, scale) {
        return `<g transform="translate(${x} ${y}) scale(${scale || 1})">${inner}</g>`;
    }

    function sprite(file, w, h, label, shadow) {
        const style = shadow ? ' style="filter:drop-shadow(0 5px 3px rgba(28,20,15,0.4))"' : "";
        return `<image href="images/games/${file}" width="${w}" height="${h}" aria-label="${label}"${style}/>`;
    }

    const HM = `
        <g>
            <circle cx="28" cy="30" r="14" fill="#f7f4ee" stroke="${INK}" stroke-width="3"/>
            <circle cx="72" cy="28" r="15" fill="#f7f4ee" stroke="${INK}" stroke-width="3"/>
            <circle cx="50" cy="18" r="13" fill="#f7f4ee" stroke="${INK}" stroke-width="3"/>
            <circle cx="48" cy="36" r="12" fill="#f7f4ee" stroke="${INK}" stroke-width="3"/>
            <ellipse cx="50" cy="52" rx="20" ry="22" fill="#f3c7a4" stroke="${INK}" stroke-width="3"/>
            <circle cx="42" cy="52" r="2.2" fill="${INK}"/>
            <circle cx="58" cy="52" r="2.2" fill="${INK}"/>
            <path d="M43 62 Q50 67 57 62" fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>
            <circle cx="36" cy="58" r="3" fill="#e08a7a"/>
            <circle cx="64" cy="58" r="3" fill="#e08a7a"/>
            <path d="M30 74 L22 128 L42 128 L50 86 L58 128 L78 128 L70 74 Q50 86 30 74Z" fill="#f7f4ee" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
            <path d="M50 78 L50 120" stroke="${INK}" stroke-width="2"/>
            <circle cx="40" cy="96" r="2.4" fill="${INK}"/>
            <circle cx="40" cy="110" r="2.4" fill="${INK}"/>
            <circle cx="60" cy="96" r="2.4" fill="${INK}"/>
            <circle cx="60" cy="110" r="2.4" fill="${INK}"/>
            <path d="M28 128 L26 156 L42 156 L44 128" fill="${INK}"/>
            <path d="M56 128 L58 156 L74 156 L72 128" fill="${INK}"/>
        </g>`;

    const MANAGER = `
        <g>
            <circle cx="46" cy="22" r="12" fill="#2a211c" stroke="${INK}" stroke-width="3"/>
            <ellipse cx="46" cy="46" rx="16" ry="18" fill="#6b3e2e" stroke="${INK}" stroke-width="3"/>
            <path d="M32 44 H60" stroke="${INK}" stroke-width="3"/>
            <circle cx="38" cy="44" r="6" fill="#1a1a1a" stroke="${INK}" stroke-width="2"/>
            <circle cx="54" cy="44" r="6" fill="#1a1a1a" stroke="${INK}" stroke-width="2"/>
            <path d="M40 56 Q46 59 52 56" fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>
            <path d="M28 66 L18 150 L40 150 L46 78 L52 150 L74 150 L64 66 Z" fill="#161616" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
            <path d="M40 66 L46 96 L52 66" fill="#f7f4ee" stroke="${INK}" stroke-width="2"/>
            <path d="M44 66 L46 90 L48 66" fill="#1a1a1a"/>
            <path d="M24 150 L22 176 L38 176 L40 150" fill="${INK}"/>
            <path d="M52 150 L54 176 L70 176 L68 150" fill="${INK}"/>
        </g>`;

    const BOSS = `
        <g>
            <path d="M28 36 Q50 8 78 34 Q74 18 50 16 Q32 18 28 36Z" fill="#d9dde2" stroke="${INK}" stroke-width="3"/>
            <ellipse cx="52" cy="48" rx="22" ry="24" fill="#e7b48f" stroke="${INK}" stroke-width="3"/>
            <path d="M36 46 Q40 42 46 46" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>
            <path d="M58 46 Q64 42 70 46" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>
            <circle cx="44" cy="50" r="2.2" fill="${INK}"/>
            <circle cx="62" cy="50" r="2.2" fill="${INK}"/>
            <path d="M44 64 H62" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>
            <path d="M24 74 L16 148 L46 148 L52 90 L60 148 L92 148 L82 74 Q52 88 24 74Z" fill="#243044" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
            <circle cx="52" cy="104" r="8" fill="#e2b33a" stroke="${INK}" stroke-width="2"/>
            <path d="M52 98 L54 104 L52 110 L50 104 Z" fill="#243044"/>
            <path d="M22 148 L18 176 L40 176 L44 148" fill="${INK}"/>
            <path d="M62 148 L66 176 L88 176 L84 148" fill="${INK}"/>
        </g>`;

    const LIBRARIAN = `
        <g>
            <circle cx="50" cy="20" r="11" fill="#c8ccd1" stroke="${INK}" stroke-width="3"/>
            <ellipse cx="50" cy="46" rx="18" ry="20" fill="#f0c7a6" stroke="${INK}" stroke-width="3"/>
            <path d="M36 46 H64" stroke="${INK}" stroke-width="2.5"/>
            <circle cx="42" cy="46" r="5" fill="none" stroke="${INK}" stroke-width="2"/>
            <circle cx="58" cy="46" r="5" fill="none" stroke="${INK}" stroke-width="2"/>
            <circle cx="42" cy="46" r="1.6" fill="${INK}"/>
            <circle cx="58" cy="46" r="1.6" fill="${INK}"/>
            <path d="M44 58 Q50 62 56 58" fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>
            <path d="M30 70 L22 132 L78 132 L70 70 Q50 82 30 70Z" fill="#6e8f62" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
            <path d="M46 70 L50 96 L54 70" fill="#f7f4ee" stroke="${INK}" stroke-width="2"/>
            <rect x="58" y="88" width="22" height="16" rx="2" fill="#f4e7c2" stroke="${INK}" stroke-width="2"/>
            <path d="M28 132 L26 160 L42 160 L44 132" fill="#243044"/>
            <path d="M56 132 L58 160 L74 160 L72 132" fill="#243044"/>
        </g>`;

    function worker(skin) {
        return `
        <g>
            <circle cx="28" cy="16" r="10" fill="${skin}" stroke="${INK}" stroke-width="3"/>
            <path d="M16 14 H40" stroke="#3d4a28" stroke-width="4" stroke-linecap="round"/>
            <circle cx="24" cy="16" r="1.5" fill="${INK}"/>
            <circle cx="32" cy="16" r="1.5" fill="${INK}"/>
            <path d="M14 28 L8 78 L22 78 L28 40 L34 78 L48 78 L42 28 Z" fill="#3d5168" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
            <path d="M10 78 L8 98 L22 98 L24 78" fill="${INK}"/>
            <path d="M32 78 L34 98 L48 98 L46 78" fill="${INK}"/>
        </g>`;
    }

    function creature(color) {
        return `
        <g>
            <path d="M16 8 L22 20 L10 20 Z" fill="#e2b33a" stroke="${INK}" stroke-width="2"/>
            <ellipse cx="16" cy="30" rx="14" ry="12" fill="${color}" stroke="${INK}" stroke-width="3"/>
            <circle cx="11" cy="28" r="1.6" fill="${INK}"/>
            <circle cx="21" cy="28" r="1.6" fill="${INK}"/>
            <path d="M12 34 Q16 37 20 34" fill="none" stroke="${INK}" stroke-width="1.6" stroke-linecap="round"/>
        </g>`;
    }

    const TRAIN = `
        <g>
            <rect x="8" y="28" width="150" height="46" rx="22" fill="#f7f4ee" stroke="${INK}" stroke-width="4"/>
            <rect x="150" y="40" width="36" height="28" rx="8" fill="#f7f4ee" stroke="${INK}" stroke-width="4"/>
            <circle cx="40" cy="78" r="10" fill="#243044" stroke="${INK}" stroke-width="3"/>
            <circle cx="110" cy="78" r="10" fill="#243044" stroke="${INK}" stroke-width="3"/>
            <rect x="28" y="40" width="28" height="16" rx="3" fill="#9fd7e6" stroke="${INK}" stroke-width="2"/>
            <rect x="64" y="40" width="28" height="16" rx="3" fill="#9fd7e6" stroke="${INK}" stroke-width="2"/>
            <rect x="100" y="40" width="28" height="16" rx="3" fill="#9fd7e6" stroke="${INK}" stroke-width="2"/>
            <circle cx="168" cy="54" r="5" fill="#e2b33a" stroke="${INK}" stroke-width="2"/>
        </g>`;

    const SCOOTER = `
        <g>
            <path d="M18 36 H150 Q168 36 168 48 Q168 62 150 62 H30 Q12 62 12 48 Q12 36 18 36Z" fill="#5c6168" stroke="${INK}" stroke-width="4"/>
            <rect x="36" y="14" width="8" height="28" rx="2" fill="#2a2e33" stroke="${INK}" stroke-width="2"/>
            <rect x="24" y="10" width="28" height="8" rx="3" fill="#2a2e33" stroke="${INK}" stroke-width="2"/>
            <circle cx="48" cy="64" r="8" fill="#1c140f"/>
            <circle cx="130" cy="64" r="8" fill="#1c140f"/>
        </g>`;

    const JUG = `
        <g>
            <path d="M18 16 H42 L46 58 H14 Z" fill="#d7f27a" stroke="${INK}" stroke-width="3"/>
            <rect x="16" y="8" width="28" height="10" rx="2" fill="#f7f4ee" stroke="${INK}" stroke-width="3"/>
            <path d="M42 24 H52" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
            <circle cx="30" cy="36" r="4" fill="#fff7b0" stroke="${INK}" stroke-width="2"/>
        </g>`;

    const DRIVE = `
        <g>
            <rect x="8" y="16" width="64" height="40" rx="6" fill="#e2b33a" stroke="${INK}" stroke-width="3"/>
            <rect x="18" y="26" width="28" height="16" rx="2" fill="#243044"/>
            <circle cx="56" cy="36" r="5" fill="#f7f4ee" stroke="${INK}" stroke-width="2"/>
        </g>`;

    const DART = `
        <g>
            <path d="M20 70 C8 40 18 24 40 8 C28 30 34 48 48 70" fill="none" stroke="#6e8f62" stroke-width="6" stroke-linecap="round"/>
            <path d="M40 8 C52 20 58 18 70 6" fill="none" stroke="#6e8f62" stroke-width="5" stroke-linecap="round"/>
            <path d="M34 28 C20 26 16 40 22 48" fill="none" stroke="#6e8f62" stroke-width="5" stroke-linecap="round"/>
            <path d="M48 70 L64 78 L52 60" fill="#c23b3b" stroke="${INK}" stroke-width="2"/>
        </g>`;

    const CLIPBOARD = `
        <g>
            <rect x="8" y="10" width="40" height="52" rx="3" fill="#f4e7c2" stroke="${INK}" stroke-width="3"/>
            <rect x="18" y="4" width="20" height="10" rx="2" fill="#5c6168" stroke="${INK}" stroke-width="2"/>
            <path d="M16 28 H40 M16 36 H40 M16 44 H32" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>
        </g>`;

    function icon(name) {
        const common = `stroke="${INK}" stroke-width="3" stroke-linejoin="round"`;
        const icons = {
            hq: `<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="8" y="18" width="48" height="36" rx="6" fill="#243044" ${common}/><path d="M8 28 H56" stroke="#e2b33a" stroke-width="4"/><circle cx="20" cy="40" r="4" fill="#66FCF1"/></svg>`,
            broca: `<svg viewBox="0 0 64 64" aria-hidden="true"><ellipse cx="28" cy="30" rx="18" ry="14" fill="#f4e7c2" ${common}/><path d="M40 38 L52 50" stroke="${INK}" stroke-width="3"/><text x="28" y="35" text-anchor="middle" font-size="14" font-family="Fredoka, sans-serif" fill="${INK}">Hi</text></svg>`,
            wernicke: `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M12 16 H40 L52 28 V52 H12 Z" fill="#9fd7e6" ${common}/><path d="M40 16 V28 H52" fill="none" stroke="${INK}" stroke-width="3"/><path d="M20 36 H40 M20 44 H34" stroke="${INK}" stroke-width="2"/></svg>`,
            amygdala: `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 52 C16 40 10 28 18 18 C24 28 28 28 32 20 C36 28 40 28 46 18 C54 28 48 40 32 52Z" fill="#e07a8a" ${common}/></svg>`,
            hippocampus: `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M14 40 C14 22 30 14 40 22 C52 32 48 48 32 48 C24 48 22 42 28 40" fill="none" stroke="#6e8f62" stroke-width="6" stroke-linecap="round"/><circle cx="16" cy="40" r="6" fill="#6e8f62" stroke="${INK}" stroke-width="3"/></svg>`,
            dendrite: `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M40 56 C20 40 16 20 8 8 M28 36 C16 28 14 16 20 6 M34 40 C48 28 58 30 60 16" fill="none" stroke="#6e8f62" stroke-width="5" stroke-linecap="round"/></svg>`,
            soma: `<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="18" fill="#f3c7a4" ${common}/><circle cx="32" cy="32" r="7" fill="#e2b33a" stroke="${INK}" stroke-width="2"/></svg>`,
            axon: `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M6 32 H58" stroke="#f3c7a4" stroke-width="12" stroke-linecap="round"/><path d="M6 32 H58" stroke="${INK}" stroke-width="3" stroke-linecap="round"/></svg>`,
            myelin: `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M8 32 H56" stroke="#f3c7a4" stroke-width="8" stroke-linecap="round"/><rect x="14" y="22" width="10" height="20" rx="4" fill="#e2b33a" ${common}/><rect x="30" y="22" width="10" height="20" rx="4" fill="#e2b33a" ${common}/><rect x="46" y="22" width="8" height="20" rx="4" fill="#e2b33a" ${common}/></svg>`,
            terminal: `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M8 32 H36" stroke="#f3c7a4" stroke-width="8" stroke-linecap="round"/><circle cx="46" cy="32" r="12" fill="#9fd7e6" ${common}/></svg>`,
            tangle: `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M10 46 C20 20 28 50 36 24 C44 10 50 40 58 18" fill="none" stroke="#5d6b28" stroke-width="6" stroke-linecap="round"/></svg>`,
            plaque: `<svg viewBox="0 0 64 64" aria-hidden="true"><ellipse cx="32" cy="34" rx="18" ry="14" fill="#e2b33a" ${common}/><ellipse cx="24" cy="30" rx="6" ry="4" fill="#f4e7a8"/></svg>`,
            gap: `<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="18" cy="32" r="8" fill="#9fd7e6" ${common}/><circle cx="34" cy="22" r="7" fill="#e07ab0" ${common}/><circle cx="46" cy="38" r="8" fill="#f0d15a" ${common}/></svg>`
        };
        return icons[name] || icons.hq;
    }

    window.BrainArt = {
        place: place,
        HM: sprite("synaptic-express-hm.webp", 56, 214, "Agent H.M.", true),
        MANAGER: sprite("synaptic-express-manager.webp", 97, 214, "The Word Warehouse manager", true),
        BOSS: sprite("synaptic-express-boss.webp", 70, 214, "Big Boss", true),
        LIBRARIAN: sprite("synaptic-express-librarian.webp", 55, 214, "The Data Library librarian", true),
        worker: worker,
        creature: creature,
        TRAIN: sprite("synaptic-express-train.webp", 220, 39, "The Synaptic Express train", false),
        SCOOTER: sprite("synaptic-express-scooter.webp", 140, 107, "The Signal Scooter", false),
        JUG: JUG,
        DRIVE: sprite("synaptic-express-drive.webp", 96, 89, "The golden drive", false),
        DART: DART,
        CLIPBOARD: CLIPBOARD,
        icon: icon,
        INK: INK
    };
})();
