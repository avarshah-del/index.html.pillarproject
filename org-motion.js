/* Subtle org-page motion. Content stays visible if this file never runs. */
(function () {
    var reduceMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    var phoneMq = window.matchMedia("(max-width: 699px)");
    var reduceMotion = reduceMq.matches;
    var root = document.documentElement;

    function ready(fn) {
        if (document.readyState === "loading") {
            document.addEventListener("DOMContentLoaded", fn);
        } else {
            fn();
        }
    }

    function wrapHeroLines(h1) {
        var pieces = [];
        function collect(node, plum) {
            Array.prototype.forEach.call(node.childNodes, function (child) {
                if (child.nodeType === 3) {
                    child.textContent.split(/(\s+)/).forEach(function (part) {
                        if (!part) return;
                        pieces.push({
                            space: /^\s+$/.test(part),
                            text: part,
                            plum: plum
                        });
                    });
                } else if (child.nodeType === 1) {
                    collect(child, plum || child.classList.contains("plum-word"));
                }
            });
        }
        collect(h1, false);
        var spoken = h1.textContent.replace(/\s+/g, " ").trim();
        h1.setAttribute("aria-label", spoken);
        h1.textContent = "";
        var words = [];
        pieces.forEach(function (piece) {
            if (piece.space) {
                h1.appendChild(document.createTextNode(piece.text));
                return;
            }
            var span = document.createElement("span");
            span.className = piece.plum ? "hero-word plum-word" : "hero-word";
            span.textContent = piece.text;
            h1.appendChild(span);
            words.push(span);
        });
        var lines = [];
        var current = [];
        var top = null;
        words.forEach(function (word) {
            var y = word.offsetTop;
            if (top === null) top = y;
            if (Math.abs(y - top) > 4) {
                lines.push(current);
                current = [];
                top = y;
            }
            current.push(word);
        });
        if (current.length) lines.push(current);

        var rebuilt = document.createDocumentFragment();
        lines.forEach(function (lineWords, index) {
            var line = document.createElement("span");
            line.className = "hero-line";
            var inner = document.createElement("span");
            inner.className = "hero-line-inner";
            inner.style.transitionDelay = (index * 0.12) + "s";
            lineWords.forEach(function (word, wordIndex) {
                inner.appendChild(word);
                if (wordIndex < lineWords.length - 1) {
                    inner.appendChild(document.createTextNode(" "));
                }
            });
            line.appendChild(inner);
            rebuilt.appendChild(line);
        });
        h1.textContent = "";
        h1.appendChild(rebuilt);
        return lines.length;
    }

    function playHero() {
        var hero = document.querySelector(".home-hero");
        if (!hero) return;
        var h1 = hero.querySelector("h1");
        var lead = hero.querySelector(".hero-lead");
        var actions = hero.querySelector(".hero-actions");
        if (!h1) return;
        var lineCount = 1;
        var original = h1.innerHTML;
        try {
            lineCount = wrapHeroLines(h1) || 1;
        } catch (err) {
            h1.innerHTML = original;
            h1.classList.add("hero-fallback");
        }
        var afterLines = Math.max(0.18, lineCount * 0.12 + 0.18);
        if (lead) lead.style.transitionDelay = afterLines + "s";
        if (actions) actions.style.transitionDelay = (afterLines + 0.12) + "s";
        wrapCaptionLetters(hero.querySelector(".hand-caption"), afterLines + 0.28);
        requestAnimationFrame(function () {
            root.classList.add("hero-ready");
            root.classList.add("motion-breathe");
        });
    }

    function wrapCaptionLetters(caption, startDelay) {
        if (!caption || caption.querySelector(".caption-letter")) return;
        var text = caption.textContent;
        caption.setAttribute("aria-label", text);
        caption.textContent = "";
        Array.prototype.forEach.call(text, function (ch, index) {
            var span = document.createElement("span");
            span.className = "caption-letter";
            span.setAttribute("aria-hidden", "true");
            span.textContent = ch === " " ? "\u00a0" : ch;
            span.style.transitionDelay = (startDelay + index * 0.032) + "s";
            caption.appendChild(span);
        });
    }

    function setupTitles() {
        var titles = document.querySelectorAll("body.org main h2");
        if (!titles.length || !("IntersectionObserver" in window)) {
            return;
        }
        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) return;
                entry.target.classList.add("is-in");
                observer.unobserve(entry.target);
            });
        }, { threshold: 0.28, rootMargin: "0px 0px -8% 0px" });

        Array.prototype.forEach.call(titles, function (title) {
            if (title.closest(".site-footer") || title.closest("#pillar-chat-window")) return;
            if (title.querySelector(".title-mask-inner")) return;
            var mask = document.createElement("span");
            mask.className = "title-mask";
            var inner = document.createElement("span");
            inner.className = "title-mask-inner";
            while (title.firstChild) inner.appendChild(title.firstChild);
            mask.appendChild(inner);
            title.appendChild(mask);
            observer.observe(mask);
        });
    }

    function setupParallax() {
        if (reduceMotion || phoneMq.matches || !document.body.classList.contains("home")) return;
        root.classList.add("motion-photos");
        var photos = [];
        var heroFrame = document.querySelector(".hero-frame");
        var book = document.querySelector("body.home .book-cover");
        if (heroFrame) {
            heroFrame.classList.add("photo-drift");
            photos.push(heroFrame);
        }
        if (book) {
            book.classList.add("photo-drift");
            photos.push(book);
        }
        Array.prototype.forEach.call(document.querySelectorAll("#recent-visits img"), function (img) {
            img.classList.add("photo-drift");
            photos.push(img);
        });
        if (!photos.length) return;

        var ticking = false;
        function update() {
            ticking = false;
            if (phoneMq.matches || reduceMq.matches) {
                photos.forEach(function (photo) { photo.style.transform = ""; });
                return;
            }
            var vh = window.innerHeight || 1;
            photos.forEach(function (photo) {
                var rect = photo.getBoundingClientRect();
                var mid = rect.top + rect.height / 2;
                var drift = ((mid - vh / 2) / vh) * 18;
                if (drift > 14) drift = 14;
                if (drift < -14) drift = -14;
                photo.style.transform = "translate3d(0," + drift.toFixed(2) + "px,0)";
            });
        }
        function onScroll() {
            if (ticking) return;
            ticking = true;
            requestAnimationFrame(update);
        }
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onScroll);
        update();
    }

    function setupSlideshow() {
        var section = document.getElementById("recent-visits");
        if (!section || reduceMotion) return;
        var wrap = section.querySelector(".wrap");
        var wide = section.querySelector(".visits-wide");
        var row = section.querySelector(".visits-row");
        if (!wrap || !wide || !row) return;

        var figures = [wide].concat(Array.prototype.slice.call(row.querySelectorAll("figure")));
        if (figures.length < 2) return;

        var slideshow = document.createElement("div");
        slideshow.className = "visits-slideshow";
        slideshow.setAttribute("role", "region");
        slideshow.setAttribute("aria-roledescription", "carousel");
        slideshow.setAttribute("aria-label", "Recent visits");

        var stage = document.createElement("div");
        stage.className = "visits-stage";
        stage.setAttribute("aria-live", "polite");

        figures.forEach(function (figure, index) {
            figure.classList.add("visit-slide");
            figure.setAttribute("aria-hidden", index === 0 ? "false" : "true");
            if (index === 0) figure.classList.add("is-active");
            stage.appendChild(figure);
        });

        var controls = document.createElement("div");
        controls.className = "visits-controls";

        var prev = document.createElement("button");
        prev.type = "button";
        prev.className = "visits-nav visits-prev";
        prev.setAttribute("aria-label", "Previous visit photo");
        prev.textContent = "‹";

        var next = document.createElement("button");
        next.type = "button";
        next.className = "visits-nav visits-next";
        next.setAttribute("aria-label", "Next visit photo");
        next.textContent = "›";

        var dots = document.createElement("div");
        dots.className = "visits-dots";
        dots.setAttribute("role", "tablist");
        dots.setAttribute("aria-label", "Visit photos");

        figures.forEach(function (figure, index) {
            var img = figure.querySelector("img");
            var dot = document.createElement("button");
            dot.type = "button";
            dot.className = "visits-dot";
            dot.setAttribute("aria-label", img ? img.alt : "Visit photo " + (index + 1));
            dot.setAttribute("aria-current", index === 0 ? "true" : "false");
            dots.appendChild(dot);
        });

        controls.appendChild(prev);
        controls.appendChild(dots);
        controls.appendChild(next);
        slideshow.appendChild(stage);
        slideshow.appendChild(controls);
        wrap.appendChild(slideshow);
        if (row.parentNode) row.parentNode.removeChild(row);
        section.classList.add("visits-bleed");

        var index = 0;
        var timer = null;
        var paused = false;
        var delay = phoneMq.matches ? 7200 : 6400;

        function show(nextIndex) {
            index = (nextIndex + figures.length) % figures.length;
            figures.forEach(function (figure, i) {
                var active = i === index;
                figure.classList.toggle("is-active", active);
                figure.setAttribute("aria-hidden", active ? "false" : "true");
            });
            Array.prototype.forEach.call(dots.children, function (dot, i) {
                dot.setAttribute("aria-current", i === index ? "true" : "false");
            });
        }

        function stop() {
            if (timer) {
                clearInterval(timer);
                timer = null;
            }
        }

        function start() {
            stop();
            if (paused || reduceMq.matches || document.hidden) return;
            timer = setInterval(function () { show(index + 1); }, delay);
        }

        prev.addEventListener("click", function () { show(index - 1); start(); });
        next.addEventListener("click", function () { show(index + 1); start(); });
        Array.prototype.forEach.call(dots.children, function (dot, i) {
            dot.addEventListener("click", function () { show(i); start(); });
        });

        slideshow.addEventListener("mouseenter", function () { paused = true; stop(); });
        slideshow.addEventListener("mouseleave", function () { paused = false; start(); });
        slideshow.addEventListener("focusin", function () { paused = true; stop(); });
        slideshow.addEventListener("focusout", function (event) {
            if (!slideshow.contains(event.relatedTarget)) {
                paused = false;
                start();
            }
        });
        slideshow.addEventListener("keydown", function (event) {
            if (event.key === "ArrowLeft") { show(index - 1); start(); }
            if (event.key === "ArrowRight") { show(index + 1); start(); }
        });

        var touchX = null;
        stage.addEventListener("touchstart", function (event) {
            if (!event.changedTouches.length) return;
            touchX = event.changedTouches[0].clientX;
            paused = true;
            stop();
        }, { passive: true });
        stage.addEventListener("touchend", function (event) {
            if (touchX === null || !event.changedTouches.length) return;
            var dx = event.changedTouches[0].clientX - touchX;
            touchX = null;
            if (Math.abs(dx) > 36) show(index + (dx < 0 ? 1 : -1));
            paused = false;
            start();
        });

        document.addEventListener("visibilitychange", function () {
            if (document.hidden) stop();
            else start();
        });

        start();
    }

    ready(function () {
        if (!document.body.classList.contains("org")) return;
        if (reduceMotion) return;

        root.classList.add("js-motion");
        var fontsReady = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
        fontsReady.then(function () {
            playHero();
            setupTitles();
            setupParallax();
            setupSlideshow();
        }).catch(function () {
            playHero();
            setupTitles();
            setupParallax();
            setupSlideshow();
        });
    });
})();
