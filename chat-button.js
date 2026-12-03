/* Phone layout for the shared Ask Microglia button. See chat-button.css. */
(function () {
    if (window.__chatButtonFit) return;
    window.__chatButtonFit = true;

    var mq = window.matchMedia("(max-width: 640px)");
    var scrolling = false;
    var timer = 0;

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
            left: left + width - size,
            top: top + height - size,
            right: left + width,
            bottom: top + height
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

    window.addEventListener("resize", apply);
    if (window.visualViewport) window.visualViewport.addEventListener("resize", apply);
    if (mq.addEventListener) mq.addEventListener("change", apply);
    else if (mq.addListener) mq.addListener(apply);

    document.addEventListener("play", apply, true);
    document.addEventListener("pause", apply, true);
    document.addEventListener("ended", apply, true);

    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", apply);
    else apply();
    window.addEventListener("load", apply);
})();
