/* Phone layout for the shared Ask Microglia button. See chat-button.css. */
(function () {
    if (window.__chatButtonFit) return;
    window.__chatButtonFit = true;

    var mq = window.matchMedia("(max-width: 640px)");
    var scrolling = false;
    var timer = 0;
    var insetRight = 0;
    var insetBottom = 0;

    function readEnvPx(name) {
        var probe = document.createElement("div");
        probe.style.cssText = "position:fixed;visibility:hidden;pointer-events:none;width:0;height:0;";
        probe.style.width = "env(" + name + ", 0px)";
        document.body.appendChild(probe);
        var px = parseFloat(window.getComputedStyle(probe).width) || 0;
        probe.remove();
        return px;
    }

    function readInsets() {
        insetRight = readEnvPx("safe-area-inset-right");
        insetBottom = readEnvPx("safe-area-inset-bottom");
    }

    function buttons() {
        var list = [];
        var ids = ["pillar-chat-btn", "hq-bot-bubble"];
        for (var i = 0; i < ids.length; i++) {
            var el = document.getElementById(ids[i]);
            if (el) list.push(el);
        }
        return list;
    }

    function phone() {
        return mq.matches;
    }

    function corner() {
        var view = window.visualViewport;
        var width = view ? view.width : window.innerWidth;
        var height = view ? view.height : window.innerHeight;
        var left = view ? view.offsetLeft : 0;
        var top = view ? view.offsetTop : 0;
        var size = 48;
        return {
            left: left + width - insetRight - size,
            top: top + height - insetBottom - size,
            right: left + width - insetRight,
            bottom: top + height - insetBottom
        };
    }

    function hits(a, b) {
        return !(a.right <= b.left || a.left >= b.right || a.bottom <= b.top || a.top >= b.bottom);
    }

    function visibleBox(el) {
        var rect = el.getBoundingClientRect();
        if (rect.width < 8 || rect.height < 8) return null;
        var style = window.getComputedStyle(el);
        if (style.display === "none" || style.visibility === "hidden" || Number(style.opacity) === 0) return null;
        return rect;
    }

    function videoPlaying() {
        var videos = document.querySelectorAll("video");
        for (var i = 0; i < videos.length; i++) {
            var video = videos[i];
            if (!video.paused && !video.ended) return true;
        }
        return false;
    }

    function overlapsCorner() {
        var zone = corner();
        var nodes = document.querySelectorAll("video, iframe, img, a, button, li, .zone-card");
        for (var i = 0; i < nodes.length; i++) {
            var el = nodes[i];
            if (el.id === "pillar-chat-btn" || el.id === "hq-bot-bubble") continue;
            if (el.closest && el.closest("#pillar-chat-btn, #hq-bot-bubble, #pillar-chat-window, #hq-bot-modal")) continue;
            var box = visibleBox(el);
            if (box && hits(zone, box)) return true;
        }
        return false;
    }

    function apply() {
        var list = buttons();
        var tuck = phone() && (scrolling || videoPlaying() || overlapsCorner());
        for (var i = 0; i < list.length; i++) {
            list[i].classList.toggle("is-chat-tab", tuck);
        }
    }

    window.addEventListener("scroll", function () {
        if (!phone()) return;
        scrolling = true;
        apply();
        window.clearTimeout(timer);
        timer = window.setTimeout(function () {
            scrolling = false;
            apply();
        }, 350);
    }, { passive: true, capture: true });

    window.addEventListener("resize", function () {
        readInsets();
        apply();
    });
    if (window.visualViewport) window.visualViewport.addEventListener("resize", apply);
    if (mq.addEventListener) mq.addEventListener("change", apply);
    else if (mq.addListener) mq.addListener(apply);

    document.addEventListener("play", apply, true);
    document.addEventListener("pause", apply, true);
    document.addEventListener("ended", apply, true);

    function boot() {
        readInsets();
        apply();
    }
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
    else boot();
    window.addEventListener("load", boot);
})();
