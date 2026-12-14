/* Illustrated agent gear for the Training Zone.
   Layers are SVG, saved inside the existing hq_users avatarLayers record.
   Preview mode never asks this file to write storage. */
(function () {
    function esc(value) {
        return String(value).replace(/[&<>"']/g, function (ch) {
            return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
        });
    }

    function always() { return true; }

    const ITEMS = [
        { id: "scout", slot: "base", name: "Scout", starter: true, rule: "Ready now", unlocked: always },
        { id: "pilot", slot: "base", name: "Pilot", starter: true, rule: "Ready now", unlocked: always },
        { id: "nova", slot: "base", name: "Nova", starter: false, rule: "Earn 150 XP total", unlocked: function (s) { return s.xpEarned >= 150; } },
        { id: "reef", slot: "base", name: "Reef", starter: false, rule: "Finish Emotion Land", unlocked: function (s) { return s.zoneEmotion; } },

        { id: "plain-shirt", slot: "outfit", name: "Plain shirt", starter: true, rule: "Ready now", unlocked: always },
        { id: "hoodie", slot: "outfit", name: "Hoodie", starter: true, rule: "Ready now", unlocked: always },
        { id: "spy-coat", slot: "outfit", name: "Spy coat", starter: false, rule: "Earn 50 XP total", unlocked: function (s) { return s.xpEarned >= 50; } },
        { id: "lab-coat", slot: "outfit", name: "Lab coat", starter: false, rule: "Finish the Word Warehouse", unlocked: function (s) { return s.zoneWarehouse; } },
        { id: "emt-jacket", slot: "outfit", name: "EMT jacket", starter: false, rule: "Finish the Defense Simulator", unlocked: function (s) { return s.defense; } },
        { id: "field-vest", slot: "outfit", name: "Field vest", starter: false, rule: "Earn 250 XP total", unlocked: function (s) { return s.xpEarned >= 250; } },

        { id: "no-pet", slot: "pet", name: "No pet", starter: true, rule: "Ready now", unlocked: always },
        { id: "pip", slot: "pet", name: "Pip the firefly", starter: false, rule: "Earn 50 XP total", unlocked: function (s) { return s.xpEarned >= 50; } },
        { id: "nib", slot: "pet", name: "Nib the mouse", starter: false, rule: "Upload a doodle sheet", unlocked: function (s) { return s.doodle; } },
        { id: "axon", slot: "pet", name: "Axon the neuron pup", starter: false, rule: "Finish all 4 book zones", unlocked: function (s) { return s.allZones; } },
        { id: "bubble", slot: "pet", name: "Bubble", starter: false, rule: "Save progress on the Brain Tour", unlocked: function (s) { return s.brainTour; } },

        { id: "no-hat", slot: "hat", name: "No hat", starter: true, rule: "Ready now", unlocked: always },
        { id: "beanie", slot: "hat", name: "Beanie", starter: false, rule: "Earn 50 XP total", unlocked: function (s) { return s.xpEarned >= 50; } },
        { id: "spy-cap", slot: "hat", name: "Spy cap", starter: false, rule: "Finish Brain HQ", unlocked: function (s) { return s.zoneHq; } },
        { id: "antennae", slot: "hat", name: "Signal antennae", starter: false, rule: "Earn 200 XP total", unlocked: function (s) { return s.xpEarned >= 200; } },
        { id: "patrol-cap", slot: "hat", name: "Patrol cap", starter: false, rule: "Upload a doodle sheet", unlocked: function (s) { return s.doodle; } },

        { id: "no-glasses", slot: "glasses", name: "No glasses", starter: true, rule: "Ready now", unlocked: always },
        { id: "round-glasses", slot: "glasses", name: "Round glasses", starter: true, rule: "Ready now", unlocked: always },
        { id: "goggles", slot: "glasses", name: "Goggles", starter: false, rule: "Earn 100 XP total", unlocked: function (s) { return s.xpEarned >= 100; } },
        { id: "monocle", slot: "glasses", name: "Monocle", starter: false, rule: "Finish the Data Library", unlocked: function (s) { return s.zoneLibrary; } },
        { id: "star-shades", slot: "glasses", name: "Star shades", starter: false, rule: "Finish a Cone Code level", unlocked: function (s) { return s.coneCode; } },

        { id: "no-badge", slot: "badge", name: "No badge", starter: true, rule: "Ready now", unlocked: always },
        { id: "trainee-star", slot: "badge", name: "Trainee star", starter: false, rule: "Earn 50 XP total", unlocked: function (s) { return s.xpEarned >= 50; } },
        { id: "synaptic-spark", slot: "badge", name: "Synaptic spark", starter: false, rule: "Unlock Clearance Level 2", unlocked: function (s) { return s.level2; } },
        { id: "gold-seal", slot: "badge", name: "Gold seal", starter: false, rule: "Unlock Master Agent", unlocked: function (s) { return s.master; } },

        { id: "night-dock", slot: "bg", name: "Night dock", starter: true, rule: "Ready now", unlocked: always },
        { id: "signal-grid", slot: "bg", name: "Signal grid", starter: false, rule: "Earn 100 XP total", unlocked: function (s) { return s.xpEarned >= 100; } },
        { id: "gold-archive", slot: "bg", name: "Gold archive", starter: false, rule: "Finish all 4 book zones", unlocked: function (s) { return s.allZones; } },
        { id: "aurora-lab", slot: "bg", name: "Aurora lab", starter: false, rule: "Earn 400 XP total", unlocked: function (s) { return s.xpEarned >= 400; } }
    ];

    const BY_ID = {};
    ITEMS.forEach(function (item) { BY_ID[item.id] = item; });

    const DEFAULTS = {
        base: "scout",
        outfit: "hoodie",
        hat: "no-hat",
        glasses: "round-glasses",
        badge: "no-badge",
        bg: "night-dock",
        pet: "no-pet"
    };

    const BASES = {
        scout: { skin: "#e0ac69", hair: "#3b2416", style: "short", blush: "#d9896a" },
        pilot: { skin: "#f3d2b5", hair: "#24160f", style: "long", blush: "#e7a898" },
        nova: { skin: "#6f4228", hair: "#140e0c", style: "puff", blush: "#8a5340" },
        reef: { skin: "#c48a5a", hair: "#4a2c12", style: "swoop", blush: "#d9896a" }
    };

    function isIllustrated(layers) {
        return !!(layers && BY_ID[layers.base] && BY_ID[layers.base].slot === "base");
    }

    function isUnlocked(item, state) {
        try { return !!item.unlocked(state || {}); }
        catch (e) { return false; }
    }

    function itemName(id, fallback) {
        return BY_ID[id] ? BY_ID[id].name : fallback;
    }

    function label(layers) {
        const src = isIllustrated(layers) ? layers : DEFAULTS;
        const parts = [itemName(src.base, "Agent")];
        if (src.outfit && src.outfit !== "plain-shirt") parts.push(itemName(src.outfit, ""));
        if (src.hat && src.hat !== "no-hat") parts.push(itemName(src.hat, ""));
        if (src.glasses && src.glasses !== "no-glasses") parts.push(itemName(src.glasses, ""));
        if (src.badge && src.badge !== "no-badge") parts.push(itemName(src.badge, ""));
        if (src.pet && src.pet !== "no-pet") parts.push("with " + itemName(src.pet, "a pet"));
        return parts.filter(Boolean).join(", ");
    }

    function hair(style, color) {
        if (style === "long") {
            return '<path d="M68 78c2-36 62-40 66-4 8 18 10 46 4 70H70c-8-24-8-48-2-66z" fill="' + color + '"/>';
        }
        if (style === "puff") {
            return '<circle cx="100" cy="48" r="28" fill="' + color + '"/><circle cx="74" cy="62" r="16" fill="' + color + '"/><circle cx="126" cy="62" r="16" fill="' + color + '"/>';
        }
        if (style === "swoop") {
            return '<path d="M70 70c0-32 22-46 48-40 18 4 24 22 16 36-14-18-40-16-64 4z" fill="' + color + '"/>';
        }
        return '<path d="M72 74c2-28 54-32 58-2 2 8-4 12-10 10-6-14-32-16-40-2-6 4-10 2-8-6z" fill="' + color + '"/>';
    }

    function outfit(id) {
        if (id === "hoodie") {
            return '<path d="M70 112h60l10 18-14 6-6-12h-40l-6 12-14-6z" fill="#1a8cff"/>' +
                '<path d="M78 118h44v62c0 8-8 12-22 12s-22-4-22-12z" fill="#3ec6ff"/>' +
                '<path d="M96 118h8l4 20h-16z" fill="#e8fbff"/>' +
                '<path d="M86 150h12M118 150h12" stroke="#0b3a66" stroke-width="3" stroke-linecap="round"/>';
        }
        if (id === "spy-coat") {
            return '<path d="M64 114h72l8 70H56z" fill="#243044" stroke="#66FCF1" stroke-width="3"/>' +
                '<path d="M100 114l18 70H82z" fill="#1b2436"/>' +
                '<path d="M100 120v58" stroke="#66FCF1" stroke-width="3"/>' +
                '<circle cx="100" cy="148" r="3" fill="#FFD700"/>' +
                '<path d="M74 114l-16 24 14 6zM126 114l16 24-14 6z" fill="#101624"/>';
        }
        if (id === "lab-coat") {
            return '<path d="M66 112h68v74l-12 8H78l-12-8z" fill="#f7f4ea"/>' +
                '<path d="M100 112v74" stroke="#c9d4de" stroke-width="3"/>' +
                '<rect x="78" y="140" width="14" height="16" rx="2" fill="#d7e4ea" stroke="#66FCF1" stroke-width="2"/>' +
                '<path d="M72 112l-14 22 12 6zM128 112l14 22-12 6z" fill="#efeae0"/>';
        }
        if (id === "emt-jacket") {
            return '<path d="M66 112h68l8 64H58z" fill="#14233f"/>' +
                '<path d="M66 112h68v16H66z" fill="#1d3558"/>' +
                '<path d="M92 136h8v6h6v8h-6v6h-8v-6h-6v-8h6z" fill="#FFD700"/>' +
                '<path d="M74 176h52" stroke="#66FCF1" stroke-width="3" stroke-linecap="round"/>';
        }
        if (id === "field-vest") {
            return '<path d="M76 116h48l6 52H70z" fill="#243044"/>' +
                '<path d="M76 116h48v12H76z" fill="#FFD700"/>' +
                '<rect x="82" y="136" width="16" height="14" rx="2" fill="#101820" stroke="#66FCF1" stroke-width="2"/>' +
                '<rect x="104" y="136" width="16" height="14" rx="2" fill="#101820" stroke="#FFD700" stroke-width="2"/>';
        }
        return '<path d="M78 116h44v58c0 6-8 10-22 10s-22-4-22-10z" fill="#1b2838"/>' +
            '<path d="M86 128h28" stroke="#66FCF1" stroke-width="3" stroke-linecap="round" opacity="0.7"/>';
    }

    function hat(id) {
        if (id === "beanie") {
            return '<path d="M74 70c2-30 50-32 54 0-8-8-44-8-54 0z" fill="#39FF14"/>' +
                '<rect x="74" y="64" width="54" height="10" rx="4" fill="#14961a"/>';
        }
        if (id === "spy-cap") {
            return '<path d="M78 62c6-22 46-22 52 2H78z" fill="#1b2436"/>' +
                '<path d="M64 66h84l-10 10H74z" fill="#101624"/>' +
                '<path d="M96 46h8v10h-8z" fill="#66FCF1"/>';
        }
        if (id === "antennae") {
            return '<path d="M78 66h46" stroke="#66FCF1" stroke-width="4" stroke-linecap="round"/>' +
                '<path d="M88 66l-8-24M116 66l8-24" stroke="#9af7ff" stroke-width="3" stroke-linecap="round"/>' +
                '<circle cx="78" cy="40" r="5" fill="#FFD700"/><circle cx="126" cy="40" r="5" fill="#39FF14"/>';
        }
        if (id === "patrol-cap") {
            return '<path d="M76 64c8-20 42-20 50 0H76z" fill="#243044"/>' +
                '<path d="M108 64h36l-8 12h-28z" fill="#FFD700"/>';
        }
        return "";
    }

    function glasses(id) {
        if (id === "round-glasses") {
            return '<circle cx="88" cy="78" r="9" fill="none" stroke="#e8fbff" stroke-width="3"/>' +
                '<circle cx="112" cy="78" r="9" fill="none" stroke="#e8fbff" stroke-width="3"/>' +
                '<path d="M97 78h6" stroke="#e8fbff" stroke-width="3"/>';
        }
        if (id === "goggles") {
            return '<rect x="74" y="70" width="22" height="16" rx="6" fill="rgba(102,252,241,0.25)" stroke="#66FCF1" stroke-width="3"/>' +
                '<rect x="104" y="70" width="22" height="16" rx="6" fill="rgba(102,252,241,0.25)" stroke="#66FCF1" stroke-width="3"/>' +
                '<path d="M96 78h8" stroke="#66FCF1" stroke-width="3"/>';
        }
        if (id === "monocle") {
            return '<circle cx="112" cy="78" r="10" fill="none" stroke="#FFD700" stroke-width="3"/>' +
                '<path d="M112 88c8 10 8 20 2 28" stroke="#FFD700" stroke-width="2" fill="none"/>';
        }
        if (id === "star-shades") {
            return '<path d="M74 72h22l-4 14H78z" fill="#122033" stroke="#66FCF1" stroke-width="2"/>' +
                '<path d="M104 72h22l-4 14h-14z" fill="#122033" stroke="#66FCF1" stroke-width="2"/>' +
                '<path d="M96 78h8" stroke="#66FCF1" stroke-width="3"/>' +
                '<path d="M118 74l2 3 3 .4-2.4 2 .6 3-2.6-1.6L116.6 83l.6-3-2.4-2 3-.4z" fill="#FFD700"/>';
        }
        return "";
    }

    function badge(id) {
        if (id === "trainee-star") {
            return '<path d="M100 132l3 7 7 .6-5.4 4.4 1.8 7-6.4-4-6.4 4 1.8-7L90 140l7-.6z" fill="#FFD700"/>';
        }
        if (id === "synaptic-spark") {
            return '<path d="M104 130l-10 14h8l-4 12 12-16h-8z" fill="#66FCF1"/>';
        }
        if (id === "gold-seal") {
            return '<circle cx="100" cy="146" r="10" fill="#FFD700"/>' +
                '<circle cx="100" cy="146" r="5" fill="none" stroke="#6a5200" stroke-width="2"/>';
        }
        return "";
    }

    function pet(id) {
        if (id === "pip") {
            return '<g transform="translate(236 148)">' +
                '<ellipse cx="0" cy="22" rx="34" ry="14" fill="rgba(255,215,0,0.28)"/>' +
                '<path d="M-8 2C-48-22-50 20-10 18z" fill="rgba(102,252,241,0.72)"/>' +
                '<path d="M8 2C48-22 50 20 10 18z" fill="rgba(102,252,241,0.72)"/>' +
                '<ellipse cx="0" cy="6" rx="18" ry="16" fill="#ffe56a" stroke="#1b1408" stroke-width="2"/>' +
                '<circle cx="-6" cy="4" r="2.4" fill="#1b1408"/><circle cx="6" cy="4" r="2.4" fill="#1b1408"/>' +
                '<path d="M-5 12h10" stroke="#1b1408" stroke-width="2" stroke-linecap="round"/>' +
                '</g>';
        }
        if (id === "nib") {
            return '<g transform="translate(228 156)">' +
                '<ellipse cx="0" cy="16" rx="28" ry="16" fill="#c5cad6" stroke="#1b1408" stroke-width="2"/>' +
                '<circle cx="16" cy="2" r="12" fill="#d5dbe6" stroke="#1b1408" stroke-width="2"/>' +
                '<circle cx="10" cy="-8" r="6" fill="#f4b6c2"/><circle cx="22" cy="-8" r="6" fill="#f4b6c2"/>' +
                '<circle cx="13" cy="1" r="1.6" fill="#1b1408"/><circle cx="20" cy="1" r="1.6" fill="#1b1408"/>' +
                '<path d="M-24 18c-16 12-22 4-18-6" stroke="#9aa3b5" stroke-width="3" fill="none"/>' +
                '</g>';
        }
        if (id === "axon") {
            return '<g transform="translate(230 150)">' +
                '<path d="M10 20c28 10 36 28 16 36" stroke="#c9b6ff" stroke-width="4" fill="none" stroke-linecap="round"/>' +
                '<circle cx="0" cy="12" r="22" fill="#b9a0ff" stroke="#24183d" stroke-width="2"/>' +
                '<circle cx="-18" cy="2" r="7" fill="#d7c8ff"/><circle cx="18" cy="2" r="7" fill="#d7c8ff"/>' +
                '<circle cx="-7" cy="10" r="2.2" fill="#24183d"/><circle cx="7" cy="10" r="2.2" fill="#24183d"/>' +
                '<path d="M-5 18h10" stroke="#24183d" stroke-width="2" stroke-linecap="round"/>' +
                '<circle cx="28" cy="56" r="5" fill="#66FCF1"/>' +
                '</g>';
        }
        if (id === "bubble") {
            return '<g transform="translate(236 150)">' +
                '<circle cx="-16" cy="22" r="16" fill="rgba(102,252,241,0.5)" stroke="#9af7ff" stroke-width="2"/>' +
                '<circle cx="14" cy="16" r="20" fill="rgba(57,255,20,0.35)" stroke="#b8ff9a" stroke-width="2"/>' +
                '<circle cx="0" cy="-2" r="14" fill="rgba(255,215,0,0.5)" stroke="#ffe56a" stroke-width="2"/>' +
                '<circle cx="-6" cy="-6" r="3" fill="#fff" opacity="0.85"/>' +
                '</g>';
        }
        return "";
    }

    function background(id, uid) {
        const glow = uid + "-glow";
        const grid = uid + "-grid";
        if (id === "signal-grid") {
            return '<defs><pattern id="' + grid + '" width="16" height="16" patternUnits="userSpaceOnUse">' +
                '<path d="M16 0H0V16" fill="none" stroke="rgba(102,252,241,0.35)" stroke-width="1"/></pattern></defs>' +
                '<rect width="300" height="260" fill="#07111f"/>' +
                '<rect width="300" height="260" fill="url(#' + grid + ')"/>';
        }
        if (id === "gold-archive") {
            return '<rect width="300" height="260" fill="#1a1408"/>' +
                '<rect x="18" y="18" width="264" height="224" rx="16" fill="none" stroke="rgba(255,215,0,0.45)" stroke-width="3"/>' +
                '<path d="M40 210h220" stroke="rgba(255,215,0,0.35)" stroke-width="6"/>';
        }
        if (id === "aurora-lab") {
            return '<defs><linearGradient id="' + glow + '" x1="0" y1="0" x2="1" y2="1">' +
                '<stop offset="0" stop-color="#12324a"/><stop offset="0.5" stop-color="#2a1458"/><stop offset="1" stop-color="#0c3b32"/>' +
                '</linearGradient></defs>' +
                '<rect width="300" height="260" fill="url(#' + glow + ')"/>' +
                '<circle cx="48" cy="40" r="28" fill="rgba(102,252,241,0.25)"/>' +
                '<circle cx="230" cy="70" r="36" fill="rgba(57,255,20,0.18)"/>';
        }
        return '<defs><radialGradient id="' + glow + '" cx="40%" cy="30%" r="65%">' +
            '<stop offset="0" stop-color="#16485a"/><stop offset="1" stop-color="#071422"/></radialGradient></defs>' +
            '<rect width="300" height="260" fill="url(#' + glow + ')"/>' +
            '<path d="M0 214h300" stroke="rgba(102,252,241,0.35)" stroke-width="2"/>';
    }

    function figure(layers) {
        const base = BASES[layers.base] || BASES.scout;
        const skin = base.skin;
        return '<ellipse cx="100" cy="232" rx="46" ry="8" fill="rgba(0,0,0,0.35)"/>' +
            '<rect x="78" y="186" width="16" height="42" rx="7" fill="#243044"/>' +
            '<rect x="106" y="186" width="16" height="42" rx="7" fill="#243044"/>' +
            '<rect x="50" y="122" width="18" height="50" rx="8" fill="' + skin + '"/>' +
            '<rect x="132" y="122" width="18" height="50" rx="8" fill="' + skin + '"/>' +
            outfit(layers.outfit) +
            '<circle cx="100" cy="78" r="30" fill="' + skin + '"/>' +
            hair(base.style, base.hair) +
            '<circle cx="88" cy="80" r="2.2" fill="#1b1408"/><circle cx="112" cy="80" r="2.2" fill="#1b1408"/>' +
            '<path d="M94 92c4 4 8 4 12 0" stroke="#1b1408" stroke-width="1.6" fill="none" stroke-linecap="round"/>' +
            '<circle cx="80" cy="88" r="3" fill="' + base.blush + '" opacity="0.55"/>' +
            '<circle cx="120" cy="88" r="3" fill="' + base.blush + '" opacity="0.55"/>' +
            glasses(layers.glasses) +
            hat(layers.hat) +
            badge(layers.badge);
    }

    function render(layers, opts) {
        const src = isIllustrated(layers) ? layers : DEFAULTS;
        const options = opts || {};
        const uid = options.uid || "av";
        const hidden = options.decorative
            ? ' aria-hidden="true" focusable="false"'
            : ' role="img" aria-label="' + esc(options.label || label(src)) + '"';
        return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 260"' + hidden + '>' +
            background(src.bg, uid) +
            '<g transform="translate(6,10) scale(0.84)">' + figure(src) + "</g>" +
            pet(src.pet) + "</svg>";
    }

    function thumb(item) {
        const layers = {
            base: "scout",
            outfit: "hoodie",
            hat: "no-hat",
            glasses: "no-glasses",
            badge: "no-badge",
            bg: "night-dock",
            pet: "no-pet"
        };
        layers[item.slot] = item.id;
        if (item.slot === "base") layers.outfit = "plain-shirt";
        return render(layers, { decorative: true, uid: "th-" + item.id });
    }

    window.AvatarGear = {
        items: ITEMS,
        defaults: DEFAULTS,
        isIllustrated: isIllustrated,
        isUnlocked: isUnlocked,
        label: label,
        render: render,
        thumb: thumb
    };
})();
