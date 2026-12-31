/* Lightweight stippled brain for the Case Alzheimer's hero.
   Loaded only on that page, and only when the mount is near view.
   The point cloud is sampled from the existing brain-map.png. */
(function () {
    var mount = document.getElementById("brain-stipple");
    if (!mount) return;

    var canvas = mount.querySelector("canvas");
    var fallback = mount.querySelector(".brain-stipple-still");
    if (!canvas) return;

    var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var phoneMq = window.matchMedia("(max-width: 900px)");
    var ctx = canvas.getContext("2d");
    if (!ctx) return;

    var points = [];
    var yaw = 0.18;
    var pitch = -0.06;
    var targetYaw = yaw;
    var targetPitch = pitch;
    var running = false;
    var raf = 0;
    var tiltYaw = 0;
    var tiltPitch = 0;
    var ready = false;

    function hash(n) {
        var x = Math.sin(n * 127.1) * 43758.5453;
        return x - Math.floor(x);
    }

    function sampleMap(img) {
        var off = document.createElement("canvas");
        var maxSide = phoneMq.matches ? 160 : 220;
        var scale = maxSide / Math.max(img.width, img.height);
        off.width = Math.max(1, Math.round(img.width * scale));
        off.height = Math.max(1, Math.round(img.height * scale));
        var octx = off.getContext("2d");
        octx.drawImage(img, 0, 0, off.width, off.height);
        var data = octx.getImageData(0, 0, off.width, off.height).data;
        var pts = [];
        var step = phoneMq.matches ? 2 : 2;
        var i = 0;
        for (var y = 0; y < off.height; y += step) {
            for (var x = 0; x < off.width; x += step) {
                var idx = (y * off.width + x) * 4;
                var r = data[idx];
                var g = data[idx + 1];
                var b = data[idx + 2];
                var a = data[idx + 3];
                if (a < 40) continue;
                if (r < 28 && g < 28 && b < 28) continue;
                if (b < 80 || b < r) continue;
                i += 1;
                if (hash(i + 2.2) > 0.72) continue;
                var nx = (x / (off.width - 1) - 0.5) * 2.05;
                var ny = (0.5 - y / (off.height - 1)) * 1.85;
                var dome = Math.max(0, 1 - nx * nx * 0.55 - ny * ny * 0.7);
                var z = (Math.sqrt(dome) * 0.42) * (hash(i + 8.1) > 0.5 ? 1 : -1);
                z += (hash(i + 3.7) - 0.5) * 0.08;
                var gold = hash(i + 21.4) > 0.9;
                pts.push({
                    x: nx,
                    y: ny,
                    z: z,
                    gold: gold,
                    size: gold ? 1.55 : 1.18
                });
            }
        }
        return pts;
    }

    function resize() {
        var rect = mount.getBoundingClientRect();
        var w = Math.max(140, Math.round(rect.width || 220));
        var h = Math.max(140, Math.round(rect.height || 220));
        var dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
        canvas.style.width = w + "px";
        canvas.style.height = h + "px";
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        draw();
    }

    function project(p, cy, sy, cp, sp, scale, cx, cy0) {
        var x1 = p.x * cy - p.z * sy;
        var z1 = p.x * sy + p.z * cy;
        var y2 = p.y * cp - z1 * sp;
        var z2 = p.y * sp + z1 * cp;
        var depth = 2.8 + z2;
        var persp = scale / depth;
        return {
            x: cx + x1 * persp,
            y: cy0 - y2 * persp,
            z: z2,
            persp: persp
        };
    }

    function draw() {
        if (!ready) return;
        var w = canvas.clientWidth || 220;
        var h = canvas.clientHeight || 220;
        ctx.clearRect(0, 0, w, h);

        var glow = ctx.createRadialGradient(w * 0.5, h * 0.48, 8, w * 0.5, h * 0.5, w * 0.48);
        glow.addColorStop(0, "rgba(102, 252, 241, 0.16)");
        glow.addColorStop(0.55, "rgba(255, 215, 0, 0.05)");
        glow.addColorStop(1, "rgba(5, 11, 20, 0)");
        ctx.fillStyle = glow;
        ctx.fillRect(0, 0, w, h);

        var cy = Math.cos(yaw);
        var sy = Math.sin(yaw);
        var cp = Math.cos(pitch);
        var sp = Math.sin(pitch);
        var scale = Math.min(w, h) * 1.28;
        var cx = w * 0.5;
        var cy0 = h * 0.5;
        var drawn = [];
        var i;
        for (i = 0; i < points.length; i++) {
            drawn.push({ src: points[i], view: project(points[i], cy, sy, cp, sp, scale, cx, cy0) });
        }
        drawn.sort(function (a, b) { return a.view.z - b.view.z; });

        for (i = 0; i < drawn.length; i++) {
            var item = drawn[i];
            var depth = (item.view.z + 1.2) / 2.4;
            var alpha = 0.34 + depth * 0.62;
            var radius = item.src.size * (0.62 + item.view.persp * 0.01);
            ctx.beginPath();
            ctx.fillStyle = item.src.gold
                ? "rgba(255, 215, 0," + alpha.toFixed(3) + ")"
                : "rgba(102, 252, 241," + alpha.toFixed(3) + ")";
            ctx.arc(item.view.x, item.view.y, radius, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    function tick() {
        if (!running) return;
        yaw += (targetYaw - yaw) * 0.045;
        pitch += (targetPitch - pitch) * 0.045;
        if (phoneMq.matches && Math.abs(tiltYaw) < 0.001 && Math.abs(tiltPitch) < 0.001) {
            targetYaw += 0.0045;
        }
        draw();
        raf = requestAnimationFrame(tick);
    }

    function start() {
        if (!ready) return;
        if (running || reduceMotion) {
            draw();
            return;
        }
        running = true;
        tick();
    }

    function stop() {
        running = false;
        if (raf) cancelAnimationFrame(raf);
        raf = 0;
    }

    function onPointer(event) {
        if (reduceMotion || phoneMq.matches) return;
        var track = mount.closest(".brain-scanner") || mount;
        var rect = track.getBoundingClientRect();
        var nx = ((event.clientX - rect.left) / Math.max(rect.width, 1) - 0.5) * 2;
        var ny = ((event.clientY - rect.top) / Math.max(rect.height, 1) - 0.5) * 2;
        targetYaw = 0.18 + nx * 0.78;
        targetPitch = -0.06 + ny * 0.4;
    }

    function onTilt(event) {
        if (reduceMotion || !phoneMq.matches) return;
        var gamma = event.gamma || 0;
        var beta = event.beta || 0;
        tiltYaw = Math.max(-1, Math.min(1, gamma / 28));
        tiltPitch = Math.max(-1, Math.min(1, (beta - 45) / 36));
        targetYaw = 0.18 + tiltYaw * 0.5;
        targetPitch = -0.06 + tiltPitch * 0.28;
    }

    function goLive() {
        ready = true;
        mount.classList.add("is-live");
        if (fallback) fallback.hidden = true;
        canvas.hidden = false;
        canvas.setAttribute("role", "img");
        canvas.setAttribute("aria-label", "A glowing dotted brain that turns slowly");
        resize();
        window.addEventListener("resize", resize);

        if (reduceMotion) {
            yaw = 0.18;
            pitch = -0.06;
            draw();
            return;
        }

        window.addEventListener("pointermove", onPointer, { passive: true });
        if (phoneMq.matches && window.DeviceOrientationEvent) {
            window.addEventListener("deviceorientation", onTilt, { passive: true });
        }

        if ("IntersectionObserver" in window) {
            var vis = new IntersectionObserver(function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) start();
                    else stop();
                });
            }, { threshold: 0.15 });
            vis.observe(mount);
        } else {
            start();
        }
    }

    var img = new Image();
    img.onload = function () {
        points = sampleMap(img);
        if (!points.length) return;
        goLive();
    };
    img.onerror = function () {
        /* Keep the still fallback if the map cannot be sampled. */
    };
    img.src = "brain-map.png";
})();
