/* Shared HQ Clearance progress for pages outside training-zone.html.
   Writes the same hq_users record the Training Zone already uses.
   ?preview=1 never reads or writes storage. */
(function () {
    function isPreview() {
        try {
            return new URLSearchParams(location.search).get("preview") === "1";
        } catch (e) {
            return false;
        }
    }

    function agentName() {
        if (isPreview()) return "";
        try {
            return sessionStorage.getItem("active_hq_agent") || "";
        } catch (e) {
            return "";
        }
    }

    function loadDb() {
        try {
            const db = JSON.parse(localStorage.getItem("hq_users") || "{}");
            return db && typeof db === "object" ? db : {};
        } catch (e) {
            return null;
        }
    }

    function current() {
        const name = agentName();
        if (!name) return null;
        const db = loadDb();
        if (!db || !db[name] || typeof db[name] !== "object") return null;
        return { name: name, db: db, user: db[name] };
    }

    function persist(rec) {
        delete rec.user.password;
        rec.db[rec.name] = rec.user;
        localStorage.setItem("hq_users", JSON.stringify(rec.db));
    }

    function readBag(field) {
        if (isPreview()) return {};
        const rec = current();
        if (!rec || !rec.user[field] || typeof rec.user[field] !== "object") return {};
        return rec.user[field];
    }

    function readXp() {
        const rec = current();
        return rec ? (Number(rec.user.xp) || 0) : 0;
    }

    /* Anonymous totals only. No name, no id, no cookie. Preview never calls. */
    function countEvent(eventName, id) {
        if (isPreview()) return;
        try {
            var payload = { event: eventName };
            if (id) payload.id = String(id);
            fetch("https://hall-of-fame.avarshah.workers.dev/event", {
                method: "POST",
                mode: "cors",
                keepalive: true,
                credentials: "omit",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload)
            }).catch(function () {});
        } catch (err) {}
    }

    /* Mark itemId inside user[field]. Adds amount XP the first time only. */
    function award(field, itemId, amount) {
        const base = { ok: false, preview: isPreview(), fresh: false, gained: 0, xp: 0, signedOut: false };
        if (isPreview()) return base;
        countEvent("game_level_complete", field);
        const rec = current();
        if (!rec) {
            base.signedOut = true;
            return base;
        }
        const bag = rec.user[field] && typeof rec.user[field] === "object" ? rec.user[field] : {};
        if (bag[itemId]) {
            return { ok: true, preview: false, fresh: false, gained: 0, xp: Number(rec.user.xp) || 0, signedOut: false };
        }
        bag[itemId] = true;
        rec.user[field] = bag;
        const gain = Number(amount) || 0;
        rec.user.xp = (Number(rec.user.xp) || 0) + gain;
        try {
            persist(rec);
        } catch (e) {
            return base;
        }
        return { ok: true, preview: false, fresh: true, gained: gain, xp: rec.user.xp, signedOut: false };
    }

    /* Puzzle levels store stars plus a one-time XP flag. */
    function savePuzzleLevel(levelId, stars, amount) {
        const base = { ok: false, preview: isPreview(), fresh: false, gained: 0, stars: stars, xp: 0, signedOut: false };
        if (isPreview()) return base;
        countEvent("game_level_complete", "brainPuzzle");
        const rec = current();
        if (!rec) {
            base.signedOut = true;
            return base;
        }
        const bag = rec.user.brainPuzzle && typeof rec.user.brainPuzzle === "object" ? rec.user.brainPuzzle : {};
        const prev = bag[levelId] && typeof bag[levelId] === "object" ? bag[levelId] : { stars: 0, xp: false };
        const nextStars = Math.max(Number(prev.stars) || 0, Number(stars) || 0);
        let gained = 0;
        if (!prev.xp) {
            prev.xp = true;
            gained = Number(amount) || 0;
            rec.user.xp = (Number(rec.user.xp) || 0) + gained;
        }
        prev.stars = nextStars;
        bag[levelId] = prev;
        rec.user.brainPuzzle = bag;
        try {
            persist(rec);
        } catch (e) {
            return base;
        }
        return { ok: true, preview: false, fresh: gained > 0, gained: gained, stars: nextStars, xp: rec.user.xp, signedOut: false };
    }

    function readPuzzle() {
        if (isPreview()) return {};
        const rec = current();
        if (!rec || !rec.user.brainPuzzle || typeof rec.user.brainPuzzle !== "object") return {};
        return rec.user.brainPuzzle;
    }

    /* One-time boolean flag, same shape as defenseClaimed. Adds XP the first time only. */
    function claimFlag(field, amount) {
        const base = { ok: false, preview: isPreview(), fresh: false, gained: 0, xp: 0, signedOut: false };
        if (isPreview()) return base;
        const missionId = field === "defenseClaimed" ? "defense" : field;
        const rec = current();
        if (!rec) {
            base.signedOut = true;
            countEvent("mission_complete", missionId);
            return base;
        }
        if (rec.user[field] === true) {
            return { ok: true, preview: false, fresh: false, gained: 0, xp: Number(rec.user.xp) || 0, signedOut: false };
        }
        rec.user[field] = true;
        const gain = Number(amount) || 0;
        rec.user.xp = (Number(rec.user.xp) || 0) + gain;
        try {
            persist(rec);
        } catch (e) {
            return base;
        }
        countEvent("mission_complete", missionId);
        return { ok: true, preview: false, fresh: true, gained: gain, xp: rec.user.xp, signedOut: false };
    }

    /* Keep the best number for itemId. Does not add XP. Preview never writes. */
    function saveBest(field, itemId, stars) {
        const nextStars = Math.max(0, Math.min(3, Number(stars) || 0));
        const base = { ok: false, preview: isPreview(), stars: nextStars, signedOut: false };
        if (isPreview()) return base;
        const rec = current();
        if (!rec) {
            base.signedOut = true;
            return base;
        }
        const bag = rec.user[field] && typeof rec.user[field] === "object" && !Array.isArray(rec.user[field]) ? rec.user[field] : {};
        const best = Math.max(Number(bag[itemId]) || 0, nextStars);
        bag[itemId] = best;
        rec.user[field] = bag;
        try {
            persist(rec);
        } catch (e) {
            return base;
        }
        return { ok: true, preview: false, stars: best, signedOut: false };
    }

    window.HQProgress = {
        isPreview: isPreview,
        agentName: agentName,
        readBag: readBag,
        readXp: readXp,
        award: award,
        claimFlag: claimFlag,
        count: countEvent,
        saveBest: saveBest,
        savePuzzleLevel: savePuzzleLevel,
        readPuzzle: readPuzzle
    };
})();
