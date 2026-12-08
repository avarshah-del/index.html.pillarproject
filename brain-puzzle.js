/* Brain Puzzle. Ten levels. +20 XP once per level via HQProgress.
   ?preview=1 keeps stars in memory only. */
(function () {
    const ART = window.BrainArt;
    const P = window.HQProgress;
    const XP = 20;
    const INK = "#1c140f";

    const PIECES = {
        pfc: { name: "Brain HQ", sub: "Prefrontal cortex", icon: "hq" },
        broca: { name: "Word Warehouse, speak", sub: "Broca's area", icon: "broca" },
        wernicke: { name: "Word Warehouse, understand", sub: "Wernicke's area", icon: "wernicke" },
        amygdala: { name: "Emotion-Land", sub: "Amygdala", icon: "amygdala" },
        hippocampus: { name: "Data Library", sub: "Hippocampus", icon: "hippocampus" },
        words: { name: "Word Warehouse", sub: "Broca's and Wernicke's", icon: "broca" },
        dendrite: { name: "Dendrites", sub: "Catchers", icon: "dendrite" },
        soma: { name: "Cell body", sub: "The neuron's center", icon: "soma" },
        axon: { name: "Axon", sub: "The long track", icon: "axon" },
        myelin: { name: "Myelin", sub: "Speed boosters", icon: "myelin" },
        terminal: { name: "Axon terminal", sub: "Launch pad", icon: "terminal" },
        gap: { name: "Synaptic gap", sub: "The big jump", icon: "gap" }
    };

    function fact(text) { return text; }

    const LEVELS = [
        {
            id: "1", title: "Brain HQ home", timer: 0,
            goal: "Put Brain HQ on the front of the brain, behind the forehead.",
            kind: "place", layout: "brain", labels: "full",
            slots: [{ id: "pfc", accept: "pfc", label: "Behind the forehead", x: 24, y: 34 }],
            pieces: ["pfc"],
            fact: fact("Brain HQ is the prefrontal cortex. It sits behind your forehead and helps you make plans and big decisions. Alzheimer's can make those plans harder later, when the cortex is affected.")
        },
        {
            id: "2", title: "Word builders", timer: 0,
            goal: "Park the two language factories. One helps you speak. One helps you understand.",
            kind: "place", layout: "brain", labels: "full",
            slots: [
                { id: "broca", accept: "broca", label: "Broca's · speak", x: 28, y: 62 },
                { id: "wernicke", accept: "wernicke", label: "Wernicke's · understand", x: 62, y: 58 }
            ],
            pieces: ["broca", "wernicke"],
            fact: fact("Broca's area helps build words you say. Wernicke's area helps you understand words. The book calls them the Word Warehouse. Alzheimer's can make the right word hard to find. Patience helps.")
        },
        {
            id: "3", title: "Feelings and memory", timer: 0,
            goal: "Add Emotion-Land and the Data Library.",
            kind: "place", layout: "brain", labels: "full",
            slots: [
                { id: "amygdala", accept: "amygdala", label: "Emotion-Land", x: 42, y: 48 },
                { id: "hippocampus", accept: "hippocampus", label: "Data Library", x: 54, y: 70 }
            ],
            pieces: ["amygdala", "hippocampus"],
            fact: fact("The amygdala is the brain's alarm system: it spots danger and sets off quick body reactions. Feelings are built by many parts working together. The hippocampus helps make and store new memories. It's shaped a bit like a seahorse. New memories often slip first in Alzheimer's. Feelings can still be real.")
        },
        {
            id: "4", title: "The whole map", timer: 0,
            goal: "Place all five parts. The spots show a small icon, not a sentence.",
            kind: "place", layout: "brain", labels: "ghost",
            slots: [
                { id: "pfc", accept: "pfc", label: "Brain HQ", x: 22, y: 30 },
                { id: "broca", accept: "broca", label: "Broca's", x: 26, y: 64 },
                { id: "wernicke", accept: "wernicke", label: "Wernicke's", x: 64, y: 56 },
                { id: "amygdala", accept: "amygdala", label: "Amygdala", x: 44, y: 46 },
                { id: "hippocampus", accept: "hippocampus", label: "Hippocampus", x: 52, y: 72 }
            ],
            pieces: ["pfc", "broca", "wernicke", "amygdala", "hippocampus"],
            fact: fact("These five are the tour's main map: prefrontal cortex, Broca's area, Wernicke's area, amygdala, and hippocampus. They work together. Alzheimer's does not switch them all off at once.")
        },
        {
            id: "5", title: "Match the job", timer: 0,
            goal: "Match each book place to the job it does.",
            kind: "match",
            pairs: [
                { id: "hq", left: "Brain HQ · prefrontal cortex", right: "Makes big decisions and solves puzzles" },
                { id: "words", left: "Word Warehouse · Broca's and Wernicke's", right: "Builds words and helps people talk" },
                { id: "feel", left: "Emotion-Land · amygdala", right: "Spots danger and sounds the alarm" },
                { id: "lib", left: "Data Library · hippocampus", right: "Files new memories" }
            ],
            fact: fact("The jobs match the Training Zone and Agent H.M.'s glossary. Decisions up front, words in the language areas, the alarm system in the amygdala, new memories in the hippocampus.")
        },
        {
            id: "6", title: "Rebuild a neuron", timer: 0,
            goal: "Put the neuron parts in order, from the catchers to the big jump.",
            kind: "place", layout: "row", labels: "full",
            slots: [
                { id: "dendrite", accept: "dendrite", label: "1 · Dendrites" },
                { id: "soma", accept: "soma", label: "2 · Cell body" },
                { id: "axon", accept: "axon", label: "3 · Axon" },
                { id: "myelin", accept: "myelin", label: "4 · Myelin" },
                { id: "terminal", accept: "terminal", label: "5 · Axon terminal" },
                { id: "gap", accept: "gap", label: "6 · Synaptic gap" }
            ],
            pieces: ["gap", "myelin", "dendrite", "terminal", "soma", "axon"],
            fact: fact("Dendrites catch a message. The cell body gathers it. The axon carries the zap. Myelin speeds that zap. The axon terminal launches it across the synaptic gap, carried by neurotransmitters. The book's express, boosters, and scooter jump are pictures of this ride.")
        },
        {
            id: "7", title: "Clear the tracks", timer: 0,
            goal: "Tap every tangle and every plaque so the signal can cross.",
            kind: "clear",
            weeds: [
                { id: "t1", kind: "tangle", x: 22, y: 48 },
                { id: "t2", kind: "tangle", x: 35, y: 42 },
                { id: "t3", kind: "tangle", x: 48, y: 50 },
                { id: "t4", kind: "tangle", x: 63, y: 44 },
                { id: "t5", kind: "tangle", x: 78, y: 50 },
                { id: "p1", kind: "plaque", x: 40, y: 66 },
                { id: "p2", kind: "plaque", x: 70, y: 66 }
            ],
            fact: fact("Tangles are twisted proteins inside cells. The book draws them as weeds. Plaques are a second, well-known change: sticky protein clumps between cells. The story's pages show the weeds, not a plaque monster. Clearing them here is a puzzle. In the book, the tangles do not disappear, and this game is not a cure.")
        },
        {
            id: "8", title: "Quiet map", timer: 75000,
            goal: "Place all five parts on blank spots. Star time is a bonus, not a fail.",
            kind: "place", layout: "brain", labels: "none",
            slots: [
                { id: "pfc", accept: "pfc", label: "Brain HQ, behind the forehead", x: 22, y: 30 },
                { id: "broca", accept: "broca", label: "Broca's area", x: 28, y: 64 },
                { id: "wernicke", accept: "wernicke", label: "Wernicke's area", x: 66, y: 54 },
                { id: "amygdala", accept: "amygdala", label: "Amygdala", x: 46, y: 44 },
                { id: "hippocampus", accept: "hippocampus", label: "Hippocampus", x: 54, y: 72 }
            ],
            pieces: ["hippocampus", "pfc", "wernicke", "amygdala", "broca"],
            fact: fact("You rebuilt the map with fewer picture hints. The places did not move: front for plans, language areas for words, amygdala for the alarm system, hippocampus for new memories.")
        },
        {
            id: "9", title: "Express line", timer: 0,
            goal: "Put the four brain stops in book order on the track.",
            kind: "place", layout: "row", labels: "full",
            slots: [
                { id: "s1", accept: "pfc", label: "1st stop" },
                { id: "s2", accept: "words", label: "2nd stop" },
                { id: "s3", accept: "amygdala", label: "3rd stop" },
                { id: "s4", accept: "hippocampus", label: "4th stop" }
            ],
            pieces: ["hippocampus", "amygdala", "pfc", "words"],
            fact: fact("H.M.'s brain stops run Brain HQ, then the Word Warehouse, then Emotion-Land, then the Data Library. The Synaptic Express and the Signal Scooter are the rides between them, not extra brain towns.")
        },
        {
            id: "10", title: "Master case", timer: 120000,
            goal: "Two stages. First the five brain parts on blank spots. Then a neuron, also blank.",
            kind: "stages",
            stages: [
                {
                    kind: "place", layout: "brain", labels: "none",
                    slots: [
                        { id: "pfc", accept: "pfc", label: "Brain HQ", x: 22, y: 30 },
                        { id: "broca", accept: "broca", label: "Broca's", x: 27, y: 64 },
                        { id: "wernicke", accept: "wernicke", label: "Wernicke's", x: 66, y: 54 },
                        { id: "amygdala", accept: "amygdala", label: "Amygdala", x: 45, y: 44 },
                        { id: "hippocampus", accept: "hippocampus", label: "Hippocampus", x: 54, y: 72 }
                    ],
                    pieces: ["amygdala", "broca", "hippocampus", "wernicke", "pfc"]
                },
                {
                    kind: "place", layout: "row", labels: "none",
                    slots: [
                        { id: "dendrite", accept: "dendrite", label: "Dendrites" },
                        { id: "soma", accept: "soma", label: "Cell body" },
                        { id: "axon", accept: "axon", label: "Axon" },
                        { id: "myelin", accept: "myelin", label: "Myelin" },
                        { id: "terminal", accept: "terminal", label: "Axon terminal" }
                    ],
                    pieces: ["axon", "terminal", "dendrite", "myelin", "soma"]
                }
            ],
            fact: fact("Master case mixes the map and the neuron. Messages still need dendrites, a cell body, an axon, myelin, and a terminal. Alzheimer's can damage those cells and their connections. Care, photos, and songs remain, and they are not a cure.")
        }
    ];

    let sessionPuzzle = {};
    let active = null;
    let stageIndex = 0;
    let stage = null;
    let mistakes = 0;
    let started = 0;
    let timerId = 0;
    let pick = null;
    let drag = null;
    let leftPick = null;

    const selectView = document.getElementById("puzzle-select");
    const playView = document.getElementById("puzzle-play");
    const card = document.getElementById("level-card");

    function say(text) { document.getElementById("live").textContent = text; }

    function stored(id) {
        const disk = P.isPreview() ? {} : (P.readPuzzle()[id] || {});
        const mem = sessionPuzzle[id] || {};
        return {
            stars: Math.max(Number(disk.stars) || 0, Number(mem.stars) || 0),
            xp: !!(disk.xp || mem.xp)
        };
    }

    function unlocked(index) {
        if (index === 0) return true;
        return stored(LEVELS[index - 1].id).stars >= 1;
    }

    function paintStatus() {
        const cleared = LEVELS.filter(function (level) { return stored(level.id).stars >= 1; }).length;
        document.getElementById("clear-line").textContent = "Cleared " + cleared + "/10";
        const xp = document.getElementById("xp-line");
        if (P.isPreview()) xp.textContent = "Preview · nothing saved";
        else if (!P.agentName()) xp.textContent = "Sign in at the Training Zone to save XP";
        else xp.textContent = P.readXp() + " XP";
    }

    function starWord(n) {
        if (!n) return "Not cleared";
        return n === 1 ? "1 star" : n + " stars";
    }

    function renderSelect() {
        playView.hidden = true;
        selectView.hidden = false;
        selectView.innerHTML = "";
        const grid = document.createElement("div");
        grid.className = "levels";
        LEVELS.forEach(function (level, index) {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "level kid";
            const open = unlocked(index);
            const state = stored(level.id);
            if (!open) btn.disabled = true;
            if (state.stars) btn.classList.add("is-cleared");
            const num = document.createElement("span");
            num.className = "spy";
            num.textContent = "Level " + level.id;
            const title = document.createElement("strong");
            title.textContent = level.title;
            const meta = document.createElement("span");
            meta.textContent = open ? starWord(state.stars) : "Locked. Finish the level before this one.";
            btn.appendChild(num);
            btn.appendChild(title);
            btn.appendChild(meta);
            btn.addEventListener("click", function () { startLevel(level); });
            grid.appendChild(btn);
        });
        selectView.appendChild(grid);
        paintStatus();
    }

    function helpText(kind) {
        if (kind === "match") return "Tap a place, then tap its job. Keyboard: Enter on a place, then Enter on a job. Escape puts the pick down.";
        if (kind === "clear") return "Tap each weed and each sticky clump. Keyboard: Tab to one and press Enter.";
        return "Drag a piece onto its spot. Or tap a piece, then tap the spot. Keyboard: Enter to pick up a piece, Enter on the spot to place it. Escape puts it down.";
    }

    function brainSvg() {
        return `<svg viewBox="0 0 640 480" aria-hidden="true">
            <rect width="640" height="480" fill="#8ea4b5" rx="16"/>
            <path d="M150 250 C90 120 210 40 330 60 C470 20 580 130 550 250 C590 330 520 420 400 430 C280 470 150 400 150 250Z" fill="#f3c7a4" stroke="${INK}" stroke-width="6"/>
            <path d="M180 150 C250 170 270 110 340 140" fill="none" stroke="${INK}" stroke-width="3" opacity="0.4"/>
            <path d="M190 230 C280 200 320 260 410 230" fill="none" stroke="${INK}" stroke-width="3" opacity="0.4"/>
            <path d="M400 390 C450 450 530 440 540 370" fill="#e7b48f" stroke="${INK}" stroke-width="4"/>
            <path d="M300 430 L290 468 L350 468 L340 424" fill="#e7b48f" stroke="${INK}" stroke-width="4"/>
        </svg>`;
    }

    function neuronSvg() {
        return `<svg viewBox="0 0 640 280" aria-hidden="true">
            <rect width="640" height="280" fill="#efe6d4"/>
            <path d="M40 150 C80 80 100 90 130 150" fill="none" stroke="#6e8f62" stroke-width="6" stroke-linecap="round"/>
            <path d="M50 170 C90 210 120 200 140 160" fill="none" stroke="#6e8f62" stroke-width="6" stroke-linecap="round"/>
            <circle cx="170" cy="150" r="28" fill="#f3c7a4" stroke="${INK}" stroke-width="4"/>
            <path d="M198 150 H300" stroke="#f3c7a4" stroke-width="16" stroke-linecap="round"/>
            <rect x="220" y="132" width="28" height="36" rx="8" fill="#e2b33a" stroke="${INK}" stroke-width="3"/>
            <path d="M300 150 H420" stroke="#f3c7a4" stroke-width="16"/>
            <circle cx="450" cy="150" r="22" fill="#9fd7e6" stroke="${INK}" stroke-width="4"/>
            <circle cx="520" cy="120" r="16" fill="#e07ab0" stroke="${INK}" stroke-width="3"/>
            <circle cx="540" cy="170" r="14" fill="#f0d15a" stroke="${INK}" stroke-width="3"/>
            <path d="M80 150 C140 40 200 40 250 90" fill="none" stroke="#5d6b28" stroke-width="8" stroke-linecap="round"/>
            <ellipse cx="360" cy="190" rx="28" ry="16" fill="#e2b33a" stroke="${INK}" stroke-width="3"/>
        </svg>`;
    }

    function startLevel(level) {
        active = level;
        stageIndex = 0;
        mistakes = 0;
        pick = null;
        leftPick = null;
        started = performance.now();
        window.clearInterval(timerId);
        selectView.hidden = true;
        playView.hidden = false;
        document.getElementById("level-kicker").textContent = "Level " + level.id;
        document.getElementById("level-title").textContent = level.title;
        document.getElementById("level-goal").textContent = level.goal;
        mountStage();
        const timeEl = document.getElementById("star-time");
        if (level.timer) {
            timeEl.hidden = false;
            timerId = window.setInterval(paintTimer, 250);
            paintTimer();
        } else {
            timeEl.hidden = true;
        }
        say(level.title + ". " + level.goal);
    }

    function currentStage() {
        if (active.kind === "stages") return active.stages[stageIndex];
        return active;
    }

    function paintTimer() {
        const el = document.getElementById("star-time");
        const left = Math.max(0, active.timer - (performance.now() - started));
        if (left <= 0) {
            el.textContent = "Star time is over. You can still finish.";
            return;
        }
        const sec = Math.ceil(left / 1000);
        el.textContent = "Star time " + Math.floor(sec / 60) + ":" + String(sec % 60).padStart(2, "0");
    }

    function mountStage() {
        stage = currentStage();
        const kind = stage.kind || active.kind;
        document.getElementById("level-help").textContent = helpText(kind);
        const board = document.getElementById("board");
        const tray = document.getElementById("tray");
        board.innerHTML = "";
        tray.innerHTML = "";
        pick = null;
        leftPick = null;
        if (kind === "match") mountMatch(board);
        else if (kind === "clear") mountClear(board);
        else mountPlace(board, tray);
    }

    function mountPlace(board, tray) {
        const wrap = document.createElement("div");
        wrap.className = stage.layout === "row" ? "row-board" : "board-wrap";
        if (stage.layout !== "row") wrap.innerHTML = brainSvg();
        stage.slots.forEach(function (slot) {
            slot.filled = false;
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "slot";
            btn.dataset.slot = slot.id;
            btn.dataset.accept = slot.accept;
            if (stage.layout !== "row") {
                btn.style.left = slot.x + "%";
                btn.style.top = slot.y + "%";
            }
            fillSlotFace(btn, slot, false);
            btn.addEventListener("keydown", function (event) {
                if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    if (pick) tryPlace(pick, slot.id);
                }
            });
            wrap.appendChild(btn);
        });
        board.appendChild(wrap);
        stage.pieces.forEach(function (id) { tray.appendChild(makePiece(id)); });
    }

    function fillSlotFace(btn, slot, filled) {
        btn.innerHTML = "";
        const showText = stage.labels === "full" || filled;
        const showIcon = stage.labels === "ghost" || filled;
        if (showIcon) {
            const holder = document.createElement("span");
            holder.innerHTML = ART.icon(PIECES[slot.accept].icon);
            btn.appendChild(holder.firstChild);
        }
        if (showText) {
            const label = document.createElement("span");
            label.textContent = filled ? PIECES[slot.accept].name : slot.label;
            btn.appendChild(label);
        }
        const spoken = filled
            ? (PIECES[slot.accept].name + " placed")
            : (stage.labels === "none" ? "Empty spot" : ("Spot for " + slot.label));
        btn.setAttribute("aria-label", spoken);
    }

    function makePiece(id) {
        const info = PIECES[id];
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "piece";
        btn.dataset.piece = id;
        btn.innerHTML = ART.icon(info.icon);
        const text = document.createElement("span");
        const strong = document.createElement("strong");
        strong.textContent = info.name;
        strong.style.display = "block";
        const sub = document.createElement("span");
        sub.textContent = info.sub;
        text.appendChild(strong);
        text.appendChild(sub);
        btn.appendChild(text);
        btn.addEventListener("keydown", function (event) {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                togglePick(id);
            }
        });
        btn.addEventListener("pointerdown", onDown);
        return btn;
    }

    function mountMatch(board) {
        const grid = document.createElement("div");
        grid.className = "match-grid";
        const left = document.createElement("div");
        left.className = "match-col";
        const right = document.createElement("div");
        right.className = "match-col";
        const rights = active.pairs.map(function (pair) { return pair; });
        shuffle(rights);
        const lefts = active.pairs.map(function (pair) { return pair; });
        shuffle(lefts);
        lefts.forEach(function (pair) { left.appendChild(matchBtn(pair.left, pair.id, "left")); });
        rights.forEach(function (pair) { right.appendChild(matchBtn(pair.right, pair.id, "right")); });
        grid.appendChild(left);
        grid.appendChild(right);
        board.appendChild(grid);
    }

    function matchBtn(label, id, side) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "match-btn";
        btn.dataset.match = id;
        btn.dataset.side = side;
        btn.textContent = label;
        btn.addEventListener("click", function () { onMatch(btn); });
        return btn;
    }

    function onMatch(btn) {
        if (btn.classList.contains("is-locked")) return;
        if (btn.dataset.side === "left") {
            document.querySelectorAll('[data-side="left"]').forEach(function (el) { el.classList.remove("is-picked"); });
            leftPick = btn.dataset.match;
            btn.classList.add("is-picked");
            say("Picked " + btn.textContent + ". Now choose the job.");
            return;
        }
        if (!leftPick) {
            say("Choose a brain place first.");
            return;
        }
        if (leftPick !== btn.dataset.match) {
            mistakes += 1;
            say("Those do not match. Try again.");
            document.querySelectorAll(".match-btn").forEach(function (el) { el.classList.remove("is-picked"); });
            leftPick = null;
            return;
        }
        document.querySelectorAll('[data-match="' + leftPick + '"]').forEach(function (el) {
            el.classList.add("is-locked");
            el.classList.remove("is-picked");
            el.disabled = true;
        });
        leftPick = null;
        const leftOpen = document.querySelectorAll('[data-side="left"]:not(.is-locked)').length;
        if (leftOpen === 0) finishLevel();
    }

    function mountClear(board) {
        const wrap = document.createElement("div");
        wrap.className = "board-wrap";
        wrap.innerHTML = neuronSvg();
        active.weeds.forEach(function (weed) {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "weed";
            btn.dataset.weed = weed.id;
            btn.style.left = weed.x + "%";
            btn.style.top = weed.y + "%";
            btn.innerHTML = ART.icon(weed.kind === "plaque" ? "plaque" : "tangle");
            btn.setAttribute("aria-label", weed.kind === "plaque" ? "Plaque clump. Tap to clear." : "Tangle weed. Tap to clear.");
            btn.addEventListener("click", function () { clearWeed(btn); });
            wrap.appendChild(btn);
        });
        board.appendChild(wrap);
    }

    function clearWeed(btn) {
        if (btn.dataset.cleared) return;
        btn.dataset.cleared = "1";
        btn.classList.add("is-gone");
        btn.disabled = true;
        const left = document.querySelectorAll(".weed:not([data-cleared])").length;
        say(left ? left + " blockers left." : "Tracks clear.");
        if (left === 0) {
            finishLevel();
        }
    }

    function shuffle(list) {
        for (let i = list.length - 1; i > 0; i -= 1) {
            const j = Math.floor(Math.random() * (i + 1));
            const tmp = list[i];
            list[i] = list[j];
            list[j] = tmp;
        }
        return list;
    }

    function onDown(event) {
        const piece = event.currentTarget;
        if (piece.dataset.locked) return;
        if (event.button !== undefined && event.button !== 0) return;
        drag = {
            id: piece.dataset.piece,
            pointerId: event.pointerId,
            startX: event.clientX,
            startY: event.clientY,
            moved: false,
            el: piece,
            ghost: null
        };
        try { piece.setPointerCapture(event.pointerId); } catch (err) { /* pointer already released */ }
    }

    function onMove(event) {
        if (!drag || event.pointerId !== drag.pointerId) return;
        const dx = event.clientX - drag.startX;
        const dy = event.clientY - drag.startY;
        if (!drag.moved && Math.hypot(dx, dy) < 8) return;
        if (!drag.moved) {
            drag.moved = true;
            const ghost = drag.el.cloneNode(true);
            ghost.classList.remove("is-source-hidden");
            ghost.classList.add("drag-ghost");
            ghost.style.visibility = "visible";
            ghost.removeAttribute("id");
            document.body.appendChild(ghost);
            drag.ghost = ghost;
            drag.el.classList.add("is-source-hidden");
            document.body.classList.add("is-dragging");
        }
        if (event.cancelable) event.preventDefault();
        drag.ghost.style.left = (event.clientX - 80) + "px";
        drag.ghost.style.top = (event.clientY - 32) + "px";
    }

    function onUp(event) {
        if (!drag || event.pointerId !== drag.pointerId) {
            const slot = event.target.closest && event.target.closest("[data-slot]");
            if (slot && pick && !drag) tryPlace(pick, slot.dataset.slot);
            return;
        }
        const id = drag.id;
        const moved = drag.moved;
        const x = event.clientX;
        const y = event.clientY;
        endDrag();
        if (moved) {
            const slot = slotAt(x, y);
            if (slot) tryPlace(id, slot.dataset.slot);
            return;
        }
        togglePick(id);
    }

    function endDrag() {
        if (!drag) return;
        if (drag.ghost) drag.ghost.remove();
        drag.el.classList.remove("is-source-hidden");
        document.body.classList.remove("is-dragging");
        drag = null;
    }

    function slotAt(x, y) {
        const hit = document.elementFromPoint(x, y);
        const direct = hit && hit.closest ? hit.closest("[data-slot]") : null;
        if (direct && !direct.dataset.filled) return direct;
        let best = null;
        document.querySelectorAll("[data-slot]").forEach(function (el) {
            if (el.dataset.filled) return;
            const rect = el.getBoundingClientRect();
            if (x >= rect.left - 20 && x <= rect.right + 20 && y >= rect.top - 20 && y <= rect.bottom + 20) best = el;
        });
        return best;
    }

    function togglePick(id) {
        pick = pick === id ? null : id;
        document.querySelectorAll(".piece").forEach(function (el) {
            el.classList.toggle("is-picked", el.dataset.piece === pick && !el.dataset.locked);
        });
        if (pick) say("Picked up " + PIECES[pick].name + ". Choose its spot.");
        else say("Put down.");
    }

    function tryPlace(pieceId, slotId) {
        const slot = stage.slots.find(function (item) { return item.id === slotId; });
        const slotEl = document.querySelector('[data-slot="' + slotId + '"]');
        if (!slot || slot.filled) return;
        if (slot.accept !== pieceId) {
            mistakes += 1;
            slotEl.classList.add("bad");
            window.setTimeout(function () { slotEl.classList.remove("bad"); }, 350);
            say(PIECES[pieceId].name + " does not belong on that spot.");
            return;
        }
        slot.filled = true;
        slotEl.dataset.filled = "1";
        slotEl.classList.add("is-filled");
        fillSlotFace(slotEl, slot, true);
        const piece = document.querySelector('.piece[data-piece="' + pieceId + '"]');
        if (piece) {
            piece.dataset.locked = "1";
            piece.hidden = true;
            piece.disabled = true;
        }
        pick = null;
        say(PIECES[pieceId].name + " locked in.");
        const done = stage.slots.every(function (item) { return item.filled; });
        if (!done) return;
        if (active.kind === "stages" && stageIndex < active.stages.length - 1) {
            stageIndex += 1;
            say("Stage clear. Next part of the master case.");
            mountStage();
            return;
        }
        finishLevel();
    }

    function starsFor() {
        let stars = mistakes === 0 ? 3 : mistakes <= 2 ? 2 : 1;
        if (active.timer && (performance.now() - started) > active.timer) {
            stars = Math.min(stars, mistakes === 0 ? 2 : 1);
        }
        return stars;
    }

    function finishLevel() {
        window.clearInterval(timerId);
        const stars = starsFor();
        const prev = stored(active.id);
        const result = P.savePuzzleLevel(active.id, stars, XP);
        sessionPuzzle[active.id] = {
            stars: Math.max(prev.stars, stars),
            xp: true
        };
        document.getElementById("card-heading").textContent = "Level " + active.id + " clear";
        document.getElementById("card-stars").textContent = starWord(stars) + (stars === 3 ? ". Clean run." : ".");
        let xpLine;
        if (P.isPreview()) xpLine = "Preview mode saves nothing.";
        else if (!P.agentName() || result.signedOut) xpLine = "Sign in at the Training Zone to keep the " + XP + " XP.";
        else if (result.fresh) xpLine = "+" + XP + " XP saved. You have " + result.xp + " XP.";
        else xpLine = "XP for this level was already saved.";
        document.getElementById("card-xp").textContent = xpLine;
        document.getElementById("card-fact").textContent = active.fact;
        const next = document.getElementById("card-next");
        const index = LEVELS.findIndex(function (level) { return level.id === active.id; });
        next.hidden = index >= LEVELS.length - 1;
        next.textContent = "Next level";
        card.showModal();
        (next.hidden ? document.getElementById("card-select") : next).focus();
        paintStatus();
        say("Level " + active.id + " clear. " + starWord(stars) + ". " + xpLine);
    }

    document.getElementById("puzzle-play").addEventListener("pointermove", onMove, { passive: false });
    document.getElementById("puzzle-play").addEventListener("pointerup", onUp);
    document.getElementById("puzzle-play").addEventListener("pointercancel", function (event) {
        if (drag && event.pointerId === drag.pointerId) endDrag();
    });
    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            pick = null;
            leftPick = null;
            document.querySelectorAll(".is-picked").forEach(function (el) { el.classList.remove("is-picked"); });
        }
    });
    document.getElementById("back-select").addEventListener("click", function () {
        window.clearInterval(timerId);
        endDrag();
        renderSelect();
    });
    document.getElementById("card-select").addEventListener("click", function () {
        card.close();
        renderSelect();
    });
    document.getElementById("card-next").addEventListener("click", function () {
        card.close();
        const index = LEVELS.findIndex(function (level) { return level.id === active.id; });
        startLevel(LEVELS[index + 1]);
    });

    if (P.isPreview()) {
        document.getElementById("preview-banner").hidden = false;
        document.getElementById("back-defense").href = "training-zone.html?preview=1";
        document.getElementById("footer-zone").href = "training-zone.html?preview=1";
    }
    renderSelect();
    window.BRAIN_PUZZLE_LEVELS = LEVELS;
})();
