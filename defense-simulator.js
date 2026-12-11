/* Defense Simulator. Eight word puzzles. +50 XP once, on the last level, via defenseClaimed.
   ?preview=1 keeps stars in memory only. */
(function () {
    var P = window.HQProgress || {
        isPreview: function () { return false; },
        agentName: function () { return ""; },
        readBag: function () { return {}; },
        readXp: function () { return 0; },
        claimFlag: function () { return { signedOut: true, fresh: false, gained: 0, xp: 0, preview: false }; },
        saveBest: function () { return { signedOut: true }; },
        count: function () {}
    };

    var LEVELS = [
        {
            n: 1, kind: "search", title: "Signal scan", size: 8,
            prompt: "Find each word in a straight line. Across or down.",
            words: ["NEURON", "AXON", "MYELIN"],
            fact: "Dendrites catch a message. The axon carries the zap. Myelin speeds that zap."
        },
        {
            n: 2, kind: "search", title: "Deeper scan", size: 10,
            prompt: "Find each word in a straight line. Across or down.",
            words: ["AMYGDALA", "SYNAPSE", "DENDRITE"],
            fact: "The amygdala is Emotion Land's alarm system. It spots danger and sets off quick body reactions, like a pounding heart."
        },
        {
            n: 3, kind: "unscramble", title: "One scrambled word",
            prompt: "Tap the letters in order. This is Emotion Land's alarm system.",
            words: ["AMYGDALA"],
            fact: "The amygdala spots danger and sets off the body's quick reactions. Feelings come from many brain parts working together."
        },
        {
            n: 4, kind: "unscramble", title: "Three scrambled words",
            prompt: "Unscramble each word. Neuron, synapse, then myelin.",
            words: ["NEURON", "SYNAPSE", "MYELIN"],
            fact: "The axon terminal launches the zap across the synaptic gap. Neurotransmitters carry it."
        },
        {
            n: 5, kind: "match", title: "Match the job",
            prompt: "Tap a place, then tap the job it does.",
            pairs: [
                ["Brain HQ, the prefrontal cortex", "Plans and big decisions with other brain parts"],
                ["Word Warehouse, Broca's and Wernicke's", "Build words and talk"],
                ["Amygdala, Emotion Land", "The brain's alarm system"],
                ["Hippocampus, the Data Library", "Helps make and store new memories"]
            ],
            fact: "Brain HQ sits right behind your forehead. The hippocampus files new memories. New things are usually forgotten first."
        },
        {
            n: 6, kind: "match", title: "The neuron ride",
            prompt: "Tap a part, then tap what it does.",
            pairs: [
                ["Dendrites", "Catch a message"],
                ["Cell body", "Gathers the message"],
                ["Axon", "Carries the zap"],
                ["Myelin", "Speeds that zap"]
            ],
            fact: "The book's express, boosters, and scooter jump are pictures of this ride. Myelin is the speed booster."
        },
        {
            n: 7, kind: "decode", title: "Decode the message",
            prompt: "Tap a numbered blank, then tap the word that fits.",
            bits: [
                { text: "The amygdala is the brain's " },
                { blank: "alarm", bank: ["alarm", "cookie", "forehead"] },
                { text: " system. Brain HQ sits right behind your " },
                { blank: "forehead", bank: ["forehead", "toes", "stomach"] },
                { text: ". The hippocampus helps make and store new " },
                { blank: "memories", bank: ["memories", "colors", "muscles"] },
                { text: "." }
            ],
            fact: "Photos and old songs are comfort, not a cure. Feelings stay real even when memories slip."
        },
        {
            n: 8, kind: "decode", title: "Longer code",
            prompt: "Fill the blanks. The words are from the training zones.",
            bits: [
                { text: "Broca's area helps build words you " },
                { blank: "say", bank: ["say", "run", "sleep"] },
                { text: ". Wernicke's area helps you " },
                { blank: "understand", bank: ["understand", "digest", "swim"] },
                { text: " words. Microglia are the brain's immune clean-up cells. Photos and old songs are comfort, not a " },
                { blank: "cure", bank: ["cure", "race", "password"] },
                { text: "." }
            ],
            fact: "A proteasome is not Microglia. Microglia clear debris and damaged cells. This puzzle is not a cure."
        }
    ];

    var session = {};
    var level = null;
    var misses = 0;
    var hinted = false;
    var wordIndex = 0;
    var built = [];
    var pool = [];
    var grid = [];
    var found = {};
    var anchor = null;
    var pickedLeft = null;
    var lockedPairs = {};
    var picks = {};
    var activeBlank = null;

    var selectView = document.getElementById("select-view");
    var playView = document.getElementById("play-view");
    var levelsEl = document.getElementById("levels");
    var board = document.getElementById("board");
    var feedback = document.getElementById("feedback");
    var live = document.getElementById("live");
    var checkBtn = document.getElementById("check");
    var hintBtn = document.getElementById("hint");
    var card = document.getElementById("win-card");

    function say(text) {
        feedback.textContent = text;
        live.textContent = "";
        window.setTimeout(function () { live.textContent = text; }, 30);
    }

    function levelId(n) { return "L" + n; }

    function stored(id) {
        var bag = P.readBag("defenseStars") || {};
        var mem = session[id] || {};
        var stars = Math.max(Number(bag[id]) || 0, Number(mem.stars) || 0);
        return { stars: stars, done: stars >= 1 || mem.done === true || (Number(bag[id]) || 0) >= 1 };
    }

    function unlocked(index) {
        if (index === 0) return true;
        return stored(levelId(LEVELS[index - 1].n)).done;
    }

    function starWord(n) {
        if (!n) return "No stars yet";
        return n === 1 ? "1 star" : n + " stars";
    }

    function starsFor() {
        var stars = misses === 0 && !hinted ? 3 : (misses <= 2 || hinted ? 2 : 1);
        if (hinted && misses === 0) stars = 2;
        if (misses > 2) stars = 1;
        return stars;
    }

    function paintStatus() {
        var cleared = 0;
        LEVELS.forEach(function (item) {
            if (stored(levelId(item.n)).done) cleared += 1;
        });
        document.getElementById("clear-line").textContent = "Cleared " + cleared + "/8";
        var xp = document.getElementById("xp-line");
        if (P.isPreview()) xp.textContent = "Preview · nothing saved";
        else if (!P.agentName()) xp.textContent = "Sign in at the Training Zone to save XP";
        else xp.textContent = P.readXp() + " XP";
    }

    function renderSelect() {
        playView.hidden = true;
        selectView.hidden = false;
        levelsEl.innerHTML = "";
        LEVELS.forEach(function (item, index) {
            var open = unlocked(index);
            var state = stored(levelId(item.n));
            var btn = document.createElement("button");
            btn.type = "button";
            btn.className = "level kid";
            if (!open) btn.disabled = true;
            if (state.stars) btn.classList.add("is-cleared");
            var badge = document.createElement("img");
            badge.className = "level-badge";
            badge.width = 400;
            badge.height = 400;
            badge.loading = "lazy";
            if (item.n === LEVELS.length) {
                badge.src = "images/games/defense-sim-badge-boss.webp";
                badge.alt = "Final level badge, a gold shield and a guard";
            } else if (item.kind === "search") {
                badge.src = "images/games/defense-sim-badge-wordsearch.webp";
                badge.alt = "Word search badge, a magnifying glass over a letter grid";
            } else if (item.kind === "unscramble") {
                badge.src = "images/games/defense-sim-badge-unscramble.webp";
                badge.alt = "Unscramble badge, tumbling letter tiles";
            } else {
                badge.src = "images/games/defense-sim-badge-matchup.webp";
                badge.alt = "Match badge, a brain card joined to a key";
            }
            var num = document.createElement("span");
            num.className = "spy";
            num.textContent = "Level " + item.n;
            var title = document.createElement("strong");
            title.textContent = item.title;
            var meta = document.createElement("span");
            meta.textContent = open ? starWord(state.stars) : "Locked. Finish the level before this one.";
            btn.appendChild(badge);
            btn.appendChild(num);
            btn.appendChild(title);
            btn.appendChild(meta);
            btn.addEventListener("click", function () { startLevel(item); });
            levelsEl.appendChild(btn);
        });
        paintStatus();
    }

    function shuffle(list) {
        var next = list.slice();
        for (var i = next.length - 1; i > 0; i--) {
            var j = Math.floor(Math.random() * (i + 1));
            var tmp = next[i];
            next[i] = next[j];
            next[j] = tmp;
        }
        return next;
    }

    function buildGrid(words, size) {
        var attempt;
        if (size > 14) size = 14;
        for (attempt = 0; attempt < 40; attempt++) {
            var cells = [];
            var r;
            var c;
            for (r = 0; r < size; r++) {
                cells[r] = [];
                for (c = 0; c < size; c++) cells[r][c] = "";
            }
            var ok = words.every(function (word) { return placeWord(cells, word, size); });
            if (!ok) continue;
            var alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
            for (r = 0; r < size; r++) {
                for (c = 0; c < size; c++) {
                    if (!cells[r][c]) cells[r][c] = alphabet[Math.floor(Math.random() * alphabet.length)];
                }
            }
            return cells;
        }
        if (size >= 14) {
            var fallback = [];
            var r;
            var c;
            for (r = 0; r < size; r++) {
                fallback[r] = [];
                for (c = 0; c < size; c++) fallback[r][c] = "A";
            }
            words.forEach(function (word, index) {
                for (c = 0; c < word.length && c < size; c++) fallback[index][c] = word[c];
            });
            return fallback;
        }
        return buildGrid(words, size + 1);
    }

    function placeWord(cells, word, size) {
        var dirs = [[0, 1], [1, 0]];
        var i;
        for (i = 0; i < 60; i++) {
            var dir = dirs[Math.floor(Math.random() * dirs.length)];
            var row = Math.floor(Math.random() * size);
            var col = Math.floor(Math.random() * size);
            var endR = row + dir[0] * (word.length - 1);
            var endC = col + dir[1] * (word.length - 1);
            if (endR < 0 || endC < 0 || endR >= size || endC >= size) continue;
            var fits = true;
            var k;
            for (k = 0; k < word.length; k++) {
                var rr = row + dir[0] * k;
                var cc = col + dir[1] * k;
                if (cells[rr][cc] && cells[rr][cc] !== word[k]) fits = false;
            }
            if (!fits) continue;
            for (k = 0; k < word.length; k++) cells[row + dir[0] * k][col + dir[1] * k] = word[k];
            return true;
        }
        return false;
    }

    function lineBetween(a, b) {
        if (a.r !== b.r && a.c !== b.c) return null;
        var cells = [];
        var r = a.r;
        var c = a.c;
        var dr = a.r === b.r ? 0 : (b.r > a.r ? 1 : -1);
        var dc = a.c === b.c ? 0 : (b.c > a.c ? 1 : -1);
        while (true) {
            cells.push({ r: r, c: c });
            if (r === b.r && c === b.c) break;
            r += dr;
            c += dc;
        }
        return cells;
    }

    function renderSearch() {
        board.innerHTML = "";
        var list = document.createElement("ul");
        list.className = "word-list";
        level.words.forEach(function (word) {
            var item = document.createElement("li");
            item.className = "kid";
            item.dataset.word = word;
            item.textContent = word;
            if (found[word]) item.classList.add("is-found");
            list.appendChild(item);
        });
        var gridEl = document.createElement("div");
        gridEl.className = "search";
        gridEl.style.gridTemplateColumns = "repeat(" + grid.length + ", minmax(0, 1fr))";
        gridEl.setAttribute("role", "grid");
        gridEl.setAttribute("aria-label", "Letter grid");
        grid.forEach(function (row, r) {
            row.forEach(function (letter, c) {
                var btn = document.createElement("button");
                btn.type = "button";
                btn.className = "cell";
                btn.dataset.r = String(r);
                btn.dataset.c = String(c);
                btn.textContent = letter;
                btn.setAttribute("aria-label", "Row " + (r + 1) + ", column " + (c + 1) + ", " + letter);
                if (anchor && anchor.r === r && anchor.c === c) btn.classList.add("is-on");
                if (cellFound(r, c)) btn.classList.add("is-found");
                btn.addEventListener("click", function () { pickCell(r, c); });
                gridEl.appendChild(btn);
            });
        });
        board.appendChild(list);
        board.appendChild(gridEl);
        var help = document.createElement("p");
        help.className = "kid help";
        help.textContent = "Tap the first letter, then the last. Arrow keys move. Enter picks a letter.";
        board.appendChild(help);
    }

    function cellFound(r, c) {
        return Object.keys(found).some(function (word) {
            return found[word].some(function (spot) { return spot.r === r && spot.c === c; });
        });
    }

    function pickCell(r, c) {
        if (!anchor) {
            anchor = { r: r, c: c };
            renderSearch();
            return;
        }
        var line = lineBetween(anchor, { r: r, c: c });
        anchor = null;
        if (!line) {
            say("Pick two letters in the same row or column.");
            renderSearch();
            return;
        }
        var text = line.map(function (spot) { return grid[spot.r][spot.c]; }).join("");
        var reverse = text.split("").reverse().join("");
        var hit = level.words.filter(function (word) { return !found[word] && (word === text || word === reverse); })[0];
        if (!hit) {
            misses += 1;
            say("Close! That line isn't on the list.");
            renderSearch();
            return;
        }
        found[hit] = line;
        say(hit + " found.");
        if (level.words.every(function (word) { return found[word]; })) finish();
        else renderSearch();
    }

    function scramble(word) {
        var letters = word.split("");
        var mixed = letters.slice();
        var guard = 0;
        while (mixed.join("") === word && guard < 8) {
            mixed = shuffle(letters);
            guard += 1;
        }
        if (mixed.join("") === word) {
            var swap = mixed[0];
            mixed[0] = mixed[1];
            mixed[1] = swap;
        }
        return mixed;
    }

    function renderUnscramble() {
        var word = level.words[wordIndex];
        board.innerHTML = "";
        var label = document.createElement("p");
        label.className = "kid help";
        label.textContent = "Word " + (wordIndex + 1) + " of " + level.words.length + ".";
        var answer = document.createElement("div");
        answer.className = "built";
        answer.setAttribute("aria-label", "Your letters");
        built.forEach(function (item, index) {
            var btn = document.createElement("button");
            btn.type = "button";
            btn.className = "letter";
            btn.textContent = item.letter;
            btn.addEventListener("click", function () {
                pool.push(item);
                built.splice(index, 1);
                renderUnscramble();
            });
            answer.appendChild(btn);
        });
        var tray = document.createElement("div");
        tray.className = "tiles";
        pool.forEach(function (item) {
            var btn = document.createElement("button");
            btn.type = "button";
            btn.className = "letter";
            btn.textContent = item.letter;
            btn.setAttribute("aria-label", item.letter);
            btn.addEventListener("click", function () {
                built.push(item);
                pool = pool.filter(function (other) { return other !== item; });
                renderUnscramble();
            });
            tray.appendChild(btn);
        });
        board.appendChild(label);
        board.appendChild(answer);
        board.appendChild(tray);
        checkBtn.hidden = false;
        hintBtn.hidden = false;
        hintBtn.textContent = hinted ? "HINT used" : "HINT";
        hintBtn.disabled = hinted;
        checkBtn.disabled = built.length !== word.length;
        checkBtn.onclick = checkUnscramble;
    }

    function checkUnscramble() {
        var word = level.words[wordIndex];
        var guess = built.map(function (item) { return item.letter; }).join("");
        if (guess !== word) {
            misses += 1;
            say("Close! Those letters can go back.");
            board.classList.add("bad");
            window.setTimeout(function () { board.classList.remove("bad"); }, 360);
            return;
        }
        wordIndex += 1;
        if (wordIndex >= level.words.length) {
            finish();
            return;
        }
        built = [];
        pool = scramble(level.words[wordIndex]).map(function (letter, index) { return { letter: letter, id: index }; });
        say("Nice. Next word.");
        renderUnscramble();
    }

    function showHint() {
        if (hinted || level.kind !== "unscramble") return;
        hinted = true;
        var word = level.words[wordIndex];
        say("It starts with " + word[0] + ".");
        renderUnscramble();
    }

    function renderMatch() {
        board.innerHTML = "";
        var wrap = document.createElement("div");
        wrap.className = "pairs";
        var left = document.createElement("div");
        left.className = "pair-col";
        var right = document.createElement("div");
        right.className = "pair-col";
        level.pairs.forEach(function (pair, index) {
            var a = document.createElement("button");
            a.type = "button";
            a.className = "choice kid";
            a.textContent = (index + 1) + ". " + pair[0];
            if (pickedLeft === index) a.classList.add("is-picked");
            if (lockedPairs[index]) a.classList.add("is-locked");
            a.disabled = !!lockedPairs[index];
            a.addEventListener("click", function () { pickLeft(index); });
            left.appendChild(a);
        });
        var order = level.rightOrder;
        order.forEach(function (pairIndex) {
            var b = document.createElement("button");
            b.type = "button";
            b.className = "choice kid";
            b.textContent = level.pairs[pairIndex][1];
            if (lockedPairs[pairIndex]) b.classList.add("is-locked");
            b.disabled = !!lockedPairs[pairIndex];
            b.addEventListener("click", function () { pickRight(pairIndex); });
            right.appendChild(b);
        });
        wrap.appendChild(left);
        wrap.appendChild(right);
        board.appendChild(wrap);
        var help = document.createElement("p");
        help.className = "kid help";
        help.textContent = "The number is the place. The words on the right are the jobs.";
        board.appendChild(help);
    }

    function pickLeft(index) {
        if (lockedPairs[index]) return;
        pickedLeft = index;
        renderMatch();
    }

    function pickRight(index) {
        if (pickedLeft === null || lockedPairs[index]) return;
        if (pickedLeft === index) {
            lockedPairs[index] = true;
            pickedLeft = null;
            say("That pair holds.");
            if (level.pairs.every(function (pair, i) { return lockedPairs[i]; })) finish();
            else renderMatch();
            return;
        }
        misses += 1;
        pickedLeft = null;
        say("Close! That pair can go back.");
        renderMatch();
    }

    function blanks() {
        return level.bits.filter(function (bit) { return bit.blank; });
    }

    function renderDecode() {
        board.innerHTML = "";
        var sentence = document.createElement("p");
        sentence.className = "kid sentence";
        var blankNumber = 0;
        level.bits.forEach(function (bit) {
            if (bit.text) sentence.appendChild(document.createTextNode(bit.text));
            if (!bit.blank) return;
            blankNumber += 1;
            var btn = document.createElement("button");
            btn.type = "button";
            btn.className = "blank";
            var chosen = picks[bit.blank];
            btn.textContent = chosen ? chosen : String(blankNumber);
            btn.setAttribute("aria-label", "Blank " + blankNumber + (chosen ? ", " + chosen : ", empty"));
            if (activeBlank === bit.blank) btn.classList.add("is-picked");
            if (bit.locked) btn.classList.add("is-locked");
            btn.disabled = !!bit.locked;
            btn.addEventListener("click", function () {
                activeBlank = bit.blank;
                renderDecode();
            });
            sentence.appendChild(btn);
        });
        var bank = document.createElement("div");
        bank.className = "bank";
        var words = [];
        blanks().forEach(function (bit) {
            bit.bank.forEach(function (word) {
                if (words.indexOf(word) < 0) words.push(word);
            });
        });
        words.forEach(function (word) {
            var btn = document.createElement("button");
            btn.type = "button";
            btn.className = "word-chip";
            btn.textContent = word;
            btn.addEventListener("click", function () {
                if (!activeBlank) {
                    say("Tap a numbered blank first.");
                    return;
                }
                picks[activeBlank] = word;
                say(word + " is in the blank.");
                renderDecode();
            });
            bank.appendChild(btn);
        });
        board.appendChild(sentence);
        board.appendChild(bank);
        checkBtn.hidden = false;
        checkBtn.disabled = blanks().some(function (bit) { return !bit.locked && !picks[bit.blank]; });
        checkBtn.onclick = checkDecode;
        hintBtn.hidden = true;
    }

    function checkDecode() {
        var wrong = false;
        blanks().forEach(function (bit) {
            if (bit.locked) return;
            if (picks[bit.blank] === bit.blank) bit.locked = true;
            else {
                wrong = true;
                delete picks[bit.blank];
            }
        });
        if (wrong) {
            misses += 1;
            say("Close! The green-check ones are right. Try the rest.");
            renderDecode();
            return;
        }
        finish();
    }

    function startLevel(item) {
        if (card.open) card.close();
        level = item;
        misses = 0;
        hinted = false;
        wordIndex = 0;
        built = [];
        found = {};
        anchor = null;
        pickedLeft = null;
        lockedPairs = {};
        picks = {};
        activeBlank = null;
        selectView.hidden = true;
        playView.hidden = false;
        document.getElementById("kicker").textContent = "Level " + item.n;
        document.getElementById("level-title").textContent = item.title;
        document.getElementById("prompt").textContent = item.prompt;
        feedback.textContent = "";
        checkBtn.hidden = true;
        hintBtn.hidden = true;
        if (item.kind === "search") {
            grid = buildGrid(item.words, item.size);
            renderSearch();
        } else if (item.kind === "unscramble") {
            pool = scramble(item.words[0]).map(function (letter, index) { return { letter: letter, id: index }; });
            renderUnscramble();
        } else if (item.kind === "match") {
            item.rightOrder = shuffle(item.pairs.map(function (pair, index) { return index; }));
            renderMatch();
        } else {
            item.bits.forEach(function (bit) { if (bit.blank) bit.locked = false; });
            renderDecode();
        }
    }

    function finish() {
        var stars = starsFor();
        var id = levelId(level.n);
        var prev = stored(id);
        session[id] = { stars: Math.max(prev.stars, stars), done: true };
        if (P.saveBest) P.saveBest("defenseStars", id, stars);
        if (P.count) P.count("game_level_complete", "defense");
        var xpLine = "Stars saved for this level.";
        if (level.n === LEVELS.length && P.claimFlag) {
            var result = P.claimFlag("defenseClaimed", 50);
            if (P.isPreview() || result.preview) xpLine = "Preview saves nothing.";
            else if (!P.agentName() || result.signedOut) xpLine = "Sign in at the Training Zone to keep the 50 XP.";
            else if (result.fresh) xpLine = "+50 XP saved. You have " + result.xp + " XP.";
            else xpLine = "Stars saved. The 50 XP for this simulator was already saved.";
        }
        document.getElementById("win-heading").textContent = "Level " + level.n + " clear";
        document.getElementById("win-stars").textContent = starWord(stars) + ".";
        document.getElementById("win-xp").textContent = xpLine;
        document.getElementById("win-fact").textContent = level.fact;
        var next = document.getElementById("win-next");
        next.hidden = level.n >= LEVELS.length;
        card.showModal();
        (next.hidden ? document.getElementById("win-select") : next).focus();
        paintStatus();
        say("Level " + level.n + " clear. " + starWord(stars) + ". " + xpLine);
        try {
            if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches && window.confetti) {
                window.confetti({ particleCount: 70, spread: 60, origin: { y: 0.6 } });
            }
        } catch (err) {}
    }

    document.getElementById("hint").addEventListener("click", showHint);
    document.getElementById("quit").addEventListener("click", renderSelect);
    document.getElementById("win-select").addEventListener("click", function () {
        card.close();
        renderSelect();
    });
    document.getElementById("win-next").addEventListener("click", function () {
        card.close();
        var next = null;
        LEVELS.forEach(function (item) {
            if (item.n === level.n + 1) next = item;
        });
        if (next) startLevel(next);
        else renderSelect();
    });
    card.addEventListener("cancel", function (event) { event.preventDefault(); });

    document.addEventListener("keydown", function (event) {
        var cell = document.activeElement && document.activeElement.classList.contains("cell") ? document.activeElement : null;
        if (!cell || level.kind !== "search") return;
        var r = Number(cell.dataset.r);
        var c = Number(cell.dataset.c);
        var next = null;
        if (event.key === "ArrowLeft") next = [r, c - 1];
        if (event.key === "ArrowRight") next = [r, c + 1];
        if (event.key === "ArrowUp") next = [r - 1, c];
        if (event.key === "ArrowDown") next = [r + 1, c];
        if (next) {
            event.preventDefault();
            var target = board.querySelector('.cell[data-r="' + next[0] + '"][data-c="' + next[1] + '"]');
            if (target) target.focus();
            return;
        }
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            pickCell(r, c);
        }
    });

    if (P.isPreview()) {
        document.getElementById("preview-banner").hidden = false;
        ["back-top", "back-zone", "footer-zone"].forEach(function (id) {
            var link = document.getElementById(id);
            if (link) link.href = "training-zone.html?preview=1";
        });
        var puzzle = document.getElementById("link-brain-puzzle");
        if (puzzle) puzzle.href = "brain-puzzle.html?preview=1";
    }
    renderSelect();
})();
