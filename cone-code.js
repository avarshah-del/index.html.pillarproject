/* Cone Code. Eight levels. +20 XP once per level via HQProgress.award.
   ?preview=1 keeps stars in memory only. No network calls. */
(function () {
    var P = window.HQProgress || {
        isPreview: function () { return false; },
        agentName: function () { return ""; },
        readBag: function () { return {}; },
        readXp: function () { return 0; },
        award: function () { return { signedOut: true, fresh: false, gained: 0, xp: 0, preview: false }; },
        saveBest: function () { return { signedOut: true, preview: false, stars: 0 }; }
    };

    var XP = 20;
    var LEVELS = [
        { n: 1, cones: 3, study: 6 },
        { n: 2, cones: 3, study: 6 },
        { n: 3, cones: 4, study: 6 },
        { n: 4, cones: 4, study: 6 },
        { n: 5, cones: 5, study: 8 },
        { n: 6, cones: 5, study: 8 },
        { n: 7, cones: 6, study: 10 },
        { n: 8, cones: 6, study: 10 }
    ];
    var PALETTE = [
        { id: "red", letter: "R", fill: "#e23b3b", shade: "#8e1520" },
        { id: "blue", letter: "B", fill: "#2f6fe0", shade: "#143a86" },
        { id: "green", letter: "G", fill: "#1c9e55", shade: "#0c6a38" },
        { id: "yellow", letter: "Y", fill: "#e6b325", shade: "#8a6a10" },
        { id: "purple", letter: "P", fill: "#7b4bb8", shade: "#4c2778" },
        { id: "orange", letter: "O", fill: "#ef7d1a", shade: "#a84b08" }
    ];
    var FACTS = [
        "Holding a few things in your head for a moment is called working memory. The front of your brain, Brain HQ, helps with it.",
        "Saying things out loud helps you remember them. Try it next round!",
        "Grouping helps. 'Blue-red, green-yellow' is easier than four colors one by one.",
        "Your hippocampus, the Data Library, helps turn new things into memories you keep.",
        "In Alzheimer's, the hippocampus is often one of the first places affected. That's why someone might forget something new but still remember old stories.",
        "Try this game in real life with a grandparent, using cups or socks in different colors!"
    ];
    var STUDY = "Study the code. Try saying the colors out loud.";
    var COVER = "EYES CLOSED, AGENT…";
    var REBUILD = "Put the cones back in the same order.";
    var WIN = "Code cracked! Your working memory held it.";
    var CLOSE = "Close! The green-check ones are right. Try the rest.";

    var session = {};
    var phase = "select";
    var level = null;
    var answer = [];
    var tray = [];
    var slots = [];
    var locked = [];
    var picked = null;
    var checks = 0;
    var peeked = false;
    var peeking = false;
    var checking = false;
    var frame = 0;
    var studyTimer = 0;
    var coverTimer = 0;
    var peekTimer = 0;
    var shakeTimer = 0;
    var studyStart = 0;
    var drag = null;
    var suppressClick = false;

    var motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    var dragQuery = window.matchMedia("(min-width: 900px) and (hover: hover) and (pointer: fine)");

    var selectView = document.getElementById("select-view");
    var playView = document.getElementById("play-view");
    var levelsEl = document.getElementById("levels");
    var kicker = document.getElementById("kicker");
    var prompt = document.getElementById("prompt");
    var timer = document.getElementById("timer");
    var timerBar = document.getElementById("timer-bar");
    var timerRead = document.getElementById("timer-read");
    var stage = document.getElementById("stage");
    var peekLabel = document.getElementById("peek-label");
    var peekRow = document.getElementById("peek-row");
    var codeRow = document.getElementById("code-row");
    var trayEl = document.getElementById("tray");
    var cover = document.getElementById("cover");
    var feedback = document.getElementById("feedback");
    var rebuildHelp = document.getElementById("rebuild-help");
    var readyBtn = document.getElementById("ready");
    var peekBtn = document.getElementById("peek");
    var checkBtn = document.getElementById("check");
    var quitBtn = document.getElementById("quit");
    var live = document.getElementById("live");
    var card = document.getElementById("win-card");
    var ghost = document.getElementById("drag-ghost");

    function reduced() {
        return motionQuery.matches;
    }

    function colorOf(id) {
        for (var i = 0; i < PALETTE.length; i++) {
            if (PALETTE[i].id === id) return PALETTE[i];
        }
        return PALETTE[0];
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

    function sameOrder(a, b) {
        if (a.length !== b.length) return false;
        for (var i = 0; i < a.length; i++) {
            if (a[i] !== b[i]) return false;
        }
        return true;
    }

    function shuffleDifferent(list) {
        var next = list.slice();
        if (next.length < 2) return next;
        var guard = 0;
        do {
            next = shuffle(next);
            guard += 1;
        } while (sameOrder(next, list) && guard < 8);
        if (sameOrder(next, list)) {
            var swap = next[0];
            next[0] = next[1];
            next[1] = swap;
        }
        return next;
    }

    function coneSvg(id) {
        var color = colorOf(id);
        return '<svg viewBox="0 0 64 80" aria-hidden="true" focusable="false">' +
            '<polygon points="32,4 58,68 6,68" fill="' + color.fill + '" stroke="#1c140f" stroke-width="3"/>' +
            '<ellipse cx="32" cy="68" rx="28" ry="8" fill="' + color.shade + '" stroke="#1c140f" stroke-width="3"/>' +
            "</svg>";
    }

    function coneFace(id) {
        var color = colorOf(id);
        return coneSvg(id) + '<span class="letter" aria-hidden="true">' + color.letter + "</span>";
    }

    function announce(text, visible) {
        if (visible) feedback.textContent = text;
        live.textContent = "";
        window.setTimeout(function () { live.textContent = text; }, 30);
    }

    function clearTimers() {
        if (frame) window.cancelAnimationFrame(frame);
        frame = 0;
        window.clearInterval(studyTimer);
        window.clearTimeout(coverTimer);
        window.clearTimeout(peekTimer);
        window.clearTimeout(shakeTimer);
        studyTimer = 0;
        coverTimer = 0;
        peekTimer = 0;
        shakeTimer = 0;
    }

    function levelId(n) {
        return "L" + n;
    }

    function stored(id) {
        var starsBag = P.readBag("coneCodeStars") || {};
        var doneBag = P.readBag("coneCode") || {};
        var mem = session[id] || {};
        var stars = Math.max(Number(starsBag[id]) || 0, Number(mem.stars) || 0);
        var done = stars >= 1 || doneBag[id] === true || mem.done === true;
        return { stars: stars, done: done };
    }

    function unlocked(index) {
        if (index === 0) return true;
        return stored(levelId(LEVELS[index - 1].n)).done;
    }

    function starWord(n) {
        if (!n) return "No stars yet";
        return n === 1 ? "1 star" : n + " stars";
    }

    function starsFor(count, usedPeek) {
        if (count === 1 && !usedPeek) return 3;
        if (count === 2 || (count === 1 && usedPeek)) return 2;
        return 1;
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
        clearTimers();
        phase = "select";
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
            var num = document.createElement("span");
            num.className = "spy";
            num.textContent = "Level " + item.n;
            var title = document.createElement("strong");
            title.textContent = item.cones + " cones · " + item.study + " seconds";
            var meta = document.createElement("span");
            meta.textContent = open ? starWord(state.stars) : "Locked. Finish the level before this one.";
            btn.appendChild(num);
            btn.appendChild(title);
            btn.appendChild(meta);
            btn.addEventListener("click", function () { startLevel(item); });
            levelsEl.appendChild(btn);
        });
        paintStatus();
    }

    function names(list) {
        return list.map(function (id) { return colorOf(id).id; }).join(", ");
    }

    function staticCone(id) {
        var wrap = document.createElement("div");
        wrap.className = "cone-static";
        wrap.dataset.color = id;
        wrap.setAttribute("aria-hidden", "true");
        wrap.innerHTML = coneFace(id);
        return wrap;
    }

    function showStudyBoard() {
        codeRow.innerHTML = "";
        codeRow.setAttribute("aria-label", "Code: " + names(answer));
        answer.forEach(function (id) { codeRow.appendChild(staticCone(id)); });
        trayEl.innerHTML = "";
        trayEl.hidden = true;
        peekRow.hidden = true;
        peekLabel.hidden = true;
        cover.hidden = true;
    }

    function fullBoard() {
        return slots.every(function (id) { return !!id; });
    }

    function renderBoard() {
        var focusId = document.activeElement && document.activeElement.id;
        codeRow.innerHTML = "";
        codeRow.setAttribute("aria-label", "Numbered spots");
        slots.forEach(function (id, index) {
            var btn = document.createElement("button");
            btn.type = "button";
            btn.className = "slot";
            btn.id = "slot-" + index;
            btn.dataset.slot = String(index);
            var num = document.createElement("span");
            num.className = "num";
            num.textContent = String(index + 1);
            btn.appendChild(num);
            if (id) {
                btn.classList.add("is-filled");
                btn.dataset.cone = id;
                btn.insertAdjacentHTML("beforeend", coneFace(id));
                if (locked[index]) {
                    btn.classList.add("is-locked");
                    btn.dataset.locked = "1";
                    btn.disabled = true;
                    var mark = document.createElement("span");
                    mark.className = "check";
                    mark.textContent = "✓";
                    btn.appendChild(mark);
                    btn.setAttribute("aria-label", "Spot " + (index + 1) + ", " + id + " cone, correct");
                } else {
                    btn.setAttribute("aria-label", "Spot " + (index + 1) + ", " + id + " cone");
                }
            } else {
                btn.setAttribute("aria-label", "Spot " + (index + 1) + ", empty");
            }
            if (peeking || checking || phase !== "rebuild") btn.disabled = true;
            codeRow.appendChild(btn);
        });

        trayEl.hidden = false;
        trayEl.innerHTML = "";
        tray.forEach(function (id) {
            var btn = document.createElement("button");
            btn.type = "button";
            btn.className = "cone";
            btn.id = "cone-" + id;
            btn.dataset.cone = id;
            btn.setAttribute("aria-label", id + " cone");
            if (picked === id) {
                btn.classList.add("is-picked");
                btn.setAttribute("aria-pressed", "true");
            } else {
                btn.setAttribute("aria-pressed", "false");
            }
            btn.innerHTML = coneFace(id);
            if (peeking || checking || phase !== "rebuild") btn.disabled = true;
            trayEl.appendChild(btn);
        });

        if (peeking) {
            peekLabel.hidden = false;
            peekRow.hidden = false;
            peekRow.innerHTML = "";
            peekRow.setAttribute("aria-label", "Original code: " + names(answer));
            answer.forEach(function (id) { peekRow.appendChild(staticCone(id)); });
        } else {
            peekLabel.hidden = true;
            peekRow.hidden = true;
            peekRow.innerHTML = "";
        }

        var ready = phase === "rebuild" && !peeking && !checking && fullBoard();
        checkBtn.disabled = !ready;
        peekBtn.disabled = peeked || peeking || phase !== "rebuild" || checking;
        peekBtn.textContent = peeked ? "PEEK (0 left)" : "PEEK (1 left)";

        var again = focusId && document.getElementById(focusId);
        if (again) again.focus();
    }

    function setPhaseChrome() {
        var studying = phase === "study";
        var rebuilding = phase === "rebuild";
        var covering = phase === "cover";
        timer.hidden = !studying;
        timerRead.hidden = !studying;
        readyBtn.hidden = !studying;
        peekBtn.hidden = !rebuilding;
        checkBtn.hidden = !rebuilding;
        rebuildHelp.hidden = !rebuilding;
        cover.hidden = !covering;
        prompt.textContent = studying ? STUDY : (covering ? COVER : REBUILD);
    }

    function paintStudy(leftMs, totalMs) {
        var ratio = totalMs ? Math.max(0, leftMs / totalMs) : 0;
        timerBar.style.transform = "scaleX(" + ratio + ")";
        var secs = Math.ceil(leftMs / 1000);
        timerRead.textContent = secs + (secs === 1 ? " second" : " seconds");
        timerBar.setAttribute("aria-valuemax", String(Math.round(totalMs / 1000)));
        timerBar.setAttribute("aria-valuenow", String(secs));
    }

    function beginCover() {
        if (phase !== "study") return;
        clearTimers();
        phase = "cover";
        tray = shuffleDifferent(answer);
        slots = answer.map(function () { return null; });
        locked = answer.map(function () { return false; });
        picked = null;
        checks = 0;
        peeked = false;
        peeking = false;
        checking = false;
        setPhaseChrome();
        renderBoard();
        announce(COVER, false);
        coverTimer = window.setTimeout(beginRebuild, 2000);
    }

    function beginRebuild() {
        phase = "rebuild";
        setPhaseChrome();
        renderBoard();
        announce(REBUILD, false);
        if (readyBtn) readyBtn.hidden = true;
    }

    function startStudyClock() {
        var total = level.study * 1000;
        studyStart = performance.now();
        paintStudy(total, total);
        if (reduced()) {
            studyTimer = window.setInterval(function () {
                var left = Math.max(0, total - (performance.now() - studyStart));
                paintStudy(left, total);
                if (left <= 0) beginCover();
            }, 250);
            return;
        }
        var tick = function (now) {
            var left = Math.max(0, total - (now - studyStart));
            paintStudy(left, total);
            if (left <= 0) {
                beginCover();
                return;
            }
            frame = window.requestAnimationFrame(tick);
        };
        frame = window.requestAnimationFrame(tick);
    }

    function startLevel(item) {
        clearTimers();
        if (card.open) card.close();
        level = item;
        var pool = shuffle(PALETTE.map(function (color) { return color.id; }));
        answer = pool.slice(0, item.cones);
        tray = [];
        slots = [];
        locked = [];
        picked = null;
        checks = 0;
        peeked = false;
        peeking = false;
        checking = false;
        phase = "study";
        selectView.hidden = true;
        playView.hidden = false;
        kicker.textContent = "Level " + item.n;
        feedback.textContent = "";
        setPhaseChrome();
        showStudyBoard();
        announce(STUDY + " " + names(answer) + ".", false);
        startStudyClock();
        readyBtn.focus();
    }

    function placeCone(color, index) {
        if (locked[index]) return;
        var from = slots.indexOf(color);
        if (from === index) return;
        if (from >= 0) {
            if (locked[from]) return;
            slots[from] = null;
        }
        var trayAt = tray.indexOf(color);
        if (trayAt >= 0) tray.splice(trayAt, 1);
        if (slots[index]) tray.push(slots[index]);
        slots[index] = color;
        if (picked === color) picked = null;
    }

    function returnCone(color) {
        var from = slots.indexOf(color);
        if (from < 0 || locked[from]) return;
        slots[from] = null;
        if (tray.indexOf(color) < 0) tray.push(color);
        if (picked === color) picked = null;
    }

    function finish() {
        var stars = starsFor(checks, peeked);
        var id = levelId(level.n);
        var prev = stored(id);
        session[id] = { stars: Math.max(prev.stars, stars), done: true };
        var result = P.award("coneCode", id, XP);
        if (P.saveBest) P.saveBest("coneCodeStars", id, stars);
        document.getElementById("win-heading").textContent = WIN;
        document.getElementById("win-stars").textContent = starWord(stars) + ".";
        var xpLine;
        if (P.isPreview() || result.preview) xpLine = "Preview saves nothing.";
        else if (!P.agentName() || result.signedOut) xpLine = "Sign in at the Training Zone to keep the " + XP + " XP.";
        else if (result.fresh) xpLine = "+" + XP + " XP saved. You have " + result.xp + " XP.";
        else xpLine = "Stars saved. XP for this level was already saved.";
        document.getElementById("win-xp").textContent = xpLine;
        document.getElementById("win-fact").textContent = FACTS[(level.n - 1) % FACTS.length];
        var next = document.getElementById("win-next");
        next.hidden = level.n >= LEVELS.length;
        card.showModal();
        (next.hidden ? document.getElementById("win-select") : next).focus();
        paintStatus();
        announce(WIN + " " + starWord(stars) + ". " + xpLine, false);
        try {
            if (!reduced() && window.confetti) {
                window.confetti({ particleCount: 80, spread: 70, origin: { y: 0.6 } });
            }
        } catch (err) { /* Confetti is a bonus. The win still stands. */ }
    }

    function checkCode() {
        if (checking || phase !== "rebuild" || peeking) return;
        if (!fullBoard()) return;
        checking = true;
        checks += 1;
        picked = null;
        var wrong = [];
        slots.forEach(function (color, index) {
            if (color === answer[index]) locked[index] = true;
            else wrong.push(index);
        });
        renderBoard();
        if (!wrong.length) {
            feedback.textContent = "";
            finish();
            return;
        }
        announce(CLOSE, true);
        wrong.forEach(function (index) {
            var el = document.getElementById("slot-" + index);
            if (el) el.classList.add("bad");
        });
        var release = function () {
            wrong.forEach(function (index) {
                if (slots[index]) tray.push(slots[index]);
                slots[index] = null;
            });
            checking = false;
            renderBoard();
        };
        if (reduced()) release();
        else shakeTimer = window.setTimeout(release, 360);
    }

    function doPeek() {
        if (peeked || peeking || phase !== "rebuild" || checking) return;
        peeked = true;
        peeking = true;
        renderBoard();
        announce("Here's the code. " + names(answer) + ".", false);
        peekTimer = window.setTimeout(function () {
            peeking = false;
            renderBoard();
            announce(REBUILD, false);
        }, 2000);
    }

    stage.addEventListener("click", function (event) {
        if (suppressClick) {
            suppressClick = false;
            event.preventDefault();
            return;
        }
        if (phase !== "rebuild" || peeking || checking) return;
        var slotEl = event.target.closest("[data-slot]");
        if (slotEl) {
            var index = Number(slotEl.dataset.slot);
            if (locked[index]) return;
            if (slots[index]) {
                returnCone(slots[index]);
                renderBoard();
                return;
            }
            if (picked) {
                placeCone(picked, index);
                renderBoard();
            }
            return;
        }
        var coneEl = event.target.closest("#tray [data-cone]");
        if (coneEl) {
            picked = coneEl.dataset.cone;
            renderBoard();
        }
    });

    stage.addEventListener("pointerdown", function (event) {
        if (phase !== "rebuild" || peeking || checking) return;
        if (event.button !== 0) return;
        /* Touch stays tap-only. A mouse can drag on a desktop, even if the browser hides hover. */
        if (event.pointerType === "touch") return;
        if (event.pointerType !== "mouse" && !dragQuery.matches) return;
        var cone = event.target.closest("[data-cone]");
        if (!cone || cone.dataset.locked === "1") return;
        drag = {
            id: cone.dataset.cone,
            x: event.clientX,
            y: event.clientY,
            pointerId: event.pointerId,
            moved: false
        };
    });

    document.addEventListener("pointermove", function (event) {
        if (!drag || event.pointerId !== drag.pointerId) return;
        if (!drag.moved && Math.hypot(event.clientX - drag.x, event.clientY - drag.y) < 8) return;
        if (!drag.moved) {
            drag.moved = true;
            suppressClick = true;
            ghost.innerHTML = coneFace(drag.id);
            ghost.hidden = false;
        }
        ghost.style.left = event.clientX + "px";
        ghost.style.top = event.clientY + "px";
    });

    document.addEventListener("pointerup", function (event) {
        if (!drag || event.pointerId !== drag.pointerId) return;
        var moved = drag.moved;
        var id = drag.id;
        drag = null;
        ghost.hidden = true;
        if (!moved) return;
        var hit = document.elementFromPoint(event.clientX, event.clientY);
        var slotEl = hit && hit.closest("[data-slot]");
        var onTray = hit && hit.closest("#tray");
        if (slotEl && slotEl.dataset.locked !== "1") {
            placeCone(id, Number(slotEl.dataset.slot));
            renderBoard();
        } else if (onTray) {
            returnCone(id);
            renderBoard();
        }
    });

    document.addEventListener("pointercancel", function (event) {
        if (drag && event.pointerId === drag.pointerId) {
            drag = null;
            ghost.hidden = true;
        }
    });

    document.addEventListener("keydown", function (event) {
        if (event.key !== "Escape" || card.open) return;
        if (!picked) return;
        picked = null;
        renderBoard();
    });

    readyBtn.addEventListener("click", beginCover);
    peekBtn.addEventListener("click", doPeek);
    checkBtn.addEventListener("click", checkCode);
    quitBtn.addEventListener("click", function () {
        clearTimers();
        drag = null;
        ghost.hidden = true;
        renderSelect();
    });

    document.getElementById("win-select").addEventListener("click", function () {
        card.close();
        renderSelect();
    });
    document.getElementById("win-next").addEventListener("click", function () {
        card.close();
        var next = null;
        for (var i = 0; i < LEVELS.length; i++) {
            if (LEVELS[i].n === level.n + 1) next = LEVELS[i];
        }
        if (next) startLevel(next);
        else renderSelect();
    });
    card.addEventListener("cancel", function (event) {
        event.preventDefault();
    });

    if (P.isPreview()) {
        document.getElementById("preview-banner").hidden = false;
        ["back-top", "back-zone", "footer-zone"].forEach(function (id) {
            var link = document.getElementById(id);
            if (link) link.href = "training-zone.html?preview=1";
        });
    }

    renderSelect();
})();
