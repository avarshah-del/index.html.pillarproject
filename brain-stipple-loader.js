/* Lazy-load the stippled brain only on Case Alzheimer's, and only near the hero. */
(function () {
    var mount = document.getElementById("brain-stipple");
    if (!mount) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    var loaded = false;
    function loadBrain() {
        if (loaded) return;
        loaded = true;
        var script = document.createElement("script");
        script.src = "brain-stipple.js";
        script.async = true;
        document.body.appendChild(script);
    }

    if (!("IntersectionObserver" in window)) {
        loadBrain();
        return;
    }

    var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            observer.disconnect();
            loadBrain();
        });
    }, { rootMargin: "120px 0px" });
    observer.observe(mount.closest(".brain-scanner") || mount);
})();
