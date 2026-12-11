/* Small puzzle icons for Brain Puzzle. The Brain Tour scenes are painted
   layers in images/games/synaptic/, not these shapes. */
(function () {
    const INK = "#1c140f";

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


    window.BrainArt = { icon: icon, INK: INK };
})();
