/* Cone game practice. No scoreboard, no timer, no network calls. */
(function () {
    var practice = document.getElementById("practice");
    var callEl = document.getElementById("call");
    var ball = document.getElementById("ball");
    var feedback = document.getElementById("feedback");
    var countEl = document.getElementById("catch-count");
    var startBtn = document.getElementById("start-round");
    var muteBtn = document.getElementById("mute-btn");
    var speedBtn = document.getElementById("speed-btn");
    var sizeBtn = document.getElementById("size-btn");
    var contrastBtn = document.getElementById("contrast-btn");
    var redBtn = document.getElementById("cone-red");
    var blueBtn = document.getElementById("cone-blue");

    var running = false;
    var phase = "idle";
    var muted = false;
    var catches = 0;
    var roundColor = "";
    var waitId = 0;
    var motion = window.matchMedia("(prefers-reduced-motion: reduce)");

    function motionOk() {
        return !motion.matches;
    }

    function syncMotion() {
        practice.classList.toggle("is-reduced", !motionOk());
    }

    function speak(word) {
        if (muted || !word) return;
        var synth = window.speechSynthesis;
        if (!synth || !window.SpeechSynthesisUtterance) return;
        try {
            synth.cancel();
            var line = new SpeechSynthesisUtterance(word);
            line.rate = 0.92;
            line.lang = "en-US";
            synth.speak(line);
        } catch (err) {
            /* The written call still shows if speech isn't available. */
        }
    }

    function silence() {
        if (window.speechSynthesis) {
            try { window.speechSynthesis.cancel(); } catch (err) { /* already quiet */ }
        }
    }

    function clearMarks() {
        redBtn.classList.remove("is-chosen");
        blueBtn.classList.remove("is-chosen");
    }

    function rollTo(side) {
        var target = side === "red" ? "18%" : "82%";
        ball.hidden = false;
        ball.classList.add("no-move");
        ball.style.left = "50%";
        void ball.offsetWidth;
        if (!motionOk()) {
            ball.style.left = target;
            ball.classList.remove("no-move");
            return;
        }
        ball.classList.remove("no-move");
        window.requestAnimationFrame(function () {
            ball.style.left = target;
        });
    }

    function nextRound() {
        if (!running) return;
        clearMarks();
        roundColor = Math.random() < 0.5 ? "red" : "blue";
        var mismatch = Math.random() < 0.35;
        var rollSide = mismatch ? (roundColor === "red" ? "blue" : "red") : roundColor;
        var label = roundColor === "red" ? "Red" : "Blue";
        callEl.textContent = label;
        callEl.className = "call is-" + roundColor;
        practice.dataset.color = roundColor;
        practice.dataset.roll = rollSide;
        feedback.textContent = "";
        speak(label);
        rollTo(rollSide);
        phase = "live";
    }

    function pace() {
        return practice.classList.contains("is-slow") ? 2000 : 1300;
    }

    function choose(color) {
        if (phase !== "live") {
            if (phase === "idle") feedback.textContent = "Press start, then tap the color you hear.";
            return;
        }
        phase = "hold";
        var button = color === "red" ? redBtn : blueBtn;
        button.classList.add("is-chosen");
        if (color === roundColor) {
            catches += 1;
            countEl.textContent = "Catches: " + catches;
            feedback.textContent = "Nice!";
        } else {
            feedback.textContent = "Good try, that was " + roundColor;
        }
        waitId = window.setTimeout(nextRound, pace());
    }

    function pause() {
        running = false;
        phase = "idle";
        window.clearTimeout(waitId);
        silence();
        startBtn.textContent = "Start";
        feedback.textContent = "Paused. Start again when you want.";
    }

    function start() {
        running = true;
        startBtn.textContent = "Pause";
        feedback.textContent = "";
        nextRound();
    }

    startBtn.addEventListener("click", function () {
        if (running) pause();
        else start();
    });

    muteBtn.addEventListener("click", function () {
        muted = !muted;
        muteBtn.setAttribute("aria-pressed", muted ? "true" : "false");
        muteBtn.textContent = muted ? "Sound off" : "Sound on";
        if (muted) silence();
    });

    speedBtn.addEventListener("click", function () {
        var slow = practice.classList.toggle("is-slow");
        speedBtn.setAttribute("aria-pressed", slow ? "true" : "false");
        speedBtn.textContent = slow ? "Speed: slow" : "Speed: normal";
    });

    sizeBtn.addEventListener("click", function () {
        var big = practice.classList.toggle("is-large");
        sizeBtn.setAttribute("aria-pressed", big ? "true" : "false");
        sizeBtn.textContent = big ? "Bigger taps on" : "Bigger taps";
    });

    contrastBtn.addEventListener("click", function () {
        var on = practice.classList.toggle("is-contrast");
        contrastBtn.setAttribute("aria-pressed", on ? "true" : "false");
        contrastBtn.textContent = on ? "High contrast on" : "High contrast";
    });

    redBtn.addEventListener("click", function () { choose("red"); });
    blueBtn.addEventListener("click", function () { choose("blue"); });

    document.addEventListener("keydown", function (event) {
        var target = event.target;
        if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA")) return;
        var color = null;
        if (event.key === "r" || event.key === "R" || event.key === "ArrowLeft") color = "red";
        if (event.key === "b" || event.key === "B" || event.key === "ArrowRight") color = "blue";
        if (!color || phase !== "live") return;
        event.preventDefault();
        choose(color);
    });

    document.addEventListener("visibilitychange", function () {
        if (document.hidden) silence();
    });

    if (motion.addEventListener) motion.addEventListener("change", syncMotion);
    syncMotion();
})();
