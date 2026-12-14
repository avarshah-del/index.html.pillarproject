/* Synaptic Express stops, in tour order. Card text is the approved wording. */
(function () {
    const P = window.HQProgress;
    const XP = 10;

    function withPins(region, coords) {
        region.hotspots = region.slides.map(function (slide, index) {
            return {
                id: slide.id,
                name: slide.title,
                x: coords[index][0],
                y: coords[index][1],
                slide: index
            };
        });
        return region;
    }

    const REGIONS = [
        withPins({
            id: "hq",
            kicker: "Stop 1",
            name: "Brain HQ — Prefrontal Cortex",
            slides: [
                { id: "hq-1", title: "The Decision Maker", body: "The prefrontal cortex is the brain’s decision maker, sitting in the frontal lobe right behind your forehead. It handles complex thinking, self-control, and goal-directed behavior—meaning you can pick a goal and stick with the steps to reach it. While other brain regions help with choices too, this area leads the way on hard thinking and self-control." },
                { id: "hq-2", title: "Departments It Coordinates", body: "Think of the prefrontal cortex as a headquarters running four key departments: working memory holds a few details in mind for a short time (like the next step in a plan), planning puts those steps in order, impulse control (or inhibition) gives you the pause before you act, and attention helps you choose what to focus on and what to ignore." },
                { id: "hq-3", title: "Partners Across the Brain", body: "The prefrontal cortex never works alone. It teams up with the amygdala for emotional regulation (handling a big feeling so you can choose your response) and with the hippocampus whenever a plan needs a memory. It also connects with the sensory cortex to use what you see, hear, and feel, and the motor cortex to plan movements before your muscles carry them out." },
                { id: "hq-4", title: "Telecom Workers", body: "Neurons are the brain’s telecom workers—specialized cells that carry messages. Each neuron receives signals through branches called dendrites and sends messages down a long fiber called an axon. Where one neuron meets the next, there is a tiny junction called a synapse, where the arriving signal triggers the release of chemical messengers called neurotransmitters." },
                { id: "hq-5", title: "Dopamine and Other Messengers", body: "The prefrontal cortex relies on several neurotransmitters to stay sharp. Dopamine—much of it sent from a small midbrain region called the ventral tegmental area—helps you hold a goal, update a plan, and spot what matters. Glutamate carries most of the \"go\" signals, while GABA provides the \"pause\" signals that support impulse control. Norepinephrine and acetylcholine also boost alertness and attention. When dopamine signals are too low or too noisy, focusing and planning get much harder." },
                { id: "hq-6", title: "Later in Alzheimer’s", body: "Alzheimer’s usually starts deeper in the brain’s memory regions, but over time it can reach the outer cortex, including the prefrontal cortex. When that happens, planning, attention, and decision-making become harder. Even then, the person is still the same person—giving them extra time and one clear next step helps far more than rushing." }
            ],
            quiz: [
                { id: "hq-check", q: "What does the prefrontal cortex handle?", options: ["Hunger, thirst, temperature, and sleep", "Complex thinking, self-control, and goal-directed behavior", "Making and storing new memories"], answer: 1 }
            ]
        }, [[16, 50], [36, 58], [14, 20], [74, 32], [78, 58], [22, 78]]),
        withPins({
            id: "express",
            kicker: "Stop 2",
            name: "Synaptic Express — The Electrical Message",
            slides: [
                { id: "ex-1", title: "The Spike", body: "An action potential is a fast electrical spike that starts in a neuron’s main cell body and races down its axon. Once the neuron gets excited enough to cross its threshold, it is all-or-nothing: the spike either fires at full strength or does not fire at all." },
                { id: "ex-2", title: "Charged Particles", body: "This electrical spike is powered by ions—tiny particles with an electrical charge. First, sodium ions rush into the neuron, causing the electrical spike to shoot upward. Next, potassium ions flow out, resetting the inside of the neuron back to negative so it is ready to fire again." },
                { id: "ex-3", title: "The Speed Wrap", body: "Many axons are wrapped in myelin, a fatty insulation that helps electrical spikes travel much faster. In the brain, myelin is made by oligodendrocytes—a type of glial cell (support cells that help neurons rather than firing spikes themselves). Not every axon has myelin; bare axons simply carry messages more slowly." },
                { id: "ex-4", title: "The Gaps", body: "Between sections of myelin are tiny uncovered gaps called nodes of Ranvier. Instead of crawling down the entire axon, the electrical spike jumps rapidly from node to node. Even with this jump, the message is still purely electrical—myelin speeds up the spike rather than carrying a separate chemical signal." },
                { id: "ex-5", title: "Where the Spike Is Headed", body: "The electrical spike races all the way to the axon terminal, the very end of the axon. Once it arrives there, the neuron can release neurotransmitters into the synapse—setting up the chemical jump you will see at the next stop." },
                { id: "ex-6", title: "When the Cell Is Damaged", body: "Inside every neuron, a protein called tau normally acts like railroad ties, keeping the cell’s inner supply tracks steady. In Alzheimer’s, tau can twist into tangles, making it hard for the neuron to move supplies. The cell is sick, not lazy. Unlike some other brain conditions, Alzheimer’s does not work by peeling myelin off axons; its main changes are plaques, tangles, and lost synapses." }
            ],
            quiz: [
                { id: "ex-check", q: "What is an action potential?", options: ["A fatty insulation called myelin", "The energy molecule cells spend to do their work", "A fast electrical spike that races down an axon"], answer: 2 }
            ]
        }, [[48, 48], [16, 62], [40, 28], [72, 28], [85, 52], [36, 84]]),
        withPins({
            id: "warehouse",
            kicker: "Stop 3",
            name: "Word Warehouse — Language Areas",
            slides: [
                { id: "wh-1", title: "A Network, Not One Spot", body: "Speaking and understanding language takes a whole network of brain regions, usually centered on the left side of the brain. Two of the most famous hubs are Broca’s area in the frontal lobe and Wernicke’s area in the temporal lobe (the side section of the brain near your ear)." },
                { id: "wh-2", title: "Broca’s Area", body: "Broca’s area helps you build sentences, use grammar, and plan the mouth movements needed to speak. If it is damaged, talking becomes slow and effortful, even though the person can often still understand simple speech. Difficulty using or understanding language due to a brain change is called aphasia." },
                { id: "wh-3", title: "Wernicke’s Area", body: "Wernicke’s area sits right next to the auditory cortex (the hearing area) and helps you make sense of words. If it is damaged, a person may speak in long, flowing sentences that are hard to follow, and they may struggle to understand what others are saying." },
                { id: "wh-4", title: "The Cable Between Them", body: "The arcuate fasciculus is a thick bundle of axons that connects language areas in the frontal and temporal lobes, including Broca’s and Wernicke’s areas. It helps them share information—like hearing a word and repeating it back. Damage along this pathway can make repeating words difficult. Language uses other pathways too, including the prefrontal cortex to help choose words that fit your goal." },
                { id: "wh-5", title: "When Words Slip", body: "In Alzheimer’s, finding the right word often gets harder first, and speaking or understanding can become more difficult over time. A missed word is a brain change, not a refusal to talk. Give the person plenty of time, offer a word only if they want help, and meet the moment with patience." }
            ],
            quiz: [
                { id: "wh-check", q: "What does Broca’s area help you do?", options: ["Build sentences, use grammar, and plan the mouth movements needed to speak", "Make sense of words next to the auditory cortex", "Flag anything that might be dangerous or important"], answer: 0 }
            ]
        }, [[22, 60], [40, 64], [70, 30], [78, 48], [22, 90]]),
        withPins({
            id: "scooter",
            kicker: "Stop 4",
            name: "Signal Scooter — The Chemical Jump",
            slides: [
                { id: "sc-1", title: "The Launch Pad", body: "The axon terminal at the end of an axon acts as the launch pad for a chemical message. The electrical spike must reach this launch pad before the next neuron can receive the news." },
                { id: "sc-2", title: "The Gap", body: "A synapse has three main parts: the sending axon terminal, the tiny space between cells called the synaptic gap (or synaptic cleft), and the receiving dendrite on the next neuron. Because neurons usually do not touch, the message has to cross that gap." },
                { id: "sc-3", title: "Release", body: "When the electrical spike arrives, calcium ions enter the terminal and signal tiny packets called vesicles to release neurotransmitters into the gap. Those messengers float across and lock into receptors—specialized proteins on the next neuron that catch specific messengers. Afterward, the messengers are cleared away by being recycled, broken down, or drifting off." },
                { id: "sc-4", title: "Different Messengers", body: "Glutamate is the brain’s main \"go\" messenger (making the next neuron more likely to fire), while GABA is the main \"pause\" messenger (making it less likely to fire). Other messengers—dopamine, serotonin, norepinephrine, and acetylcholine—fine-tune attention, mood, movement, and memory across different circuits. For example, serotonin helps regulate mood, sleep, and impulse control; it is much more complex than a simple \"happy chemical.\"" },
                { id: "sc-5", title: "The Cell’s Energy", body: "ATP (adenosine triphosphate) is the energy molecule cells spend to do their work. Neurons burn through a lot of ATP to reset ions after every spike and to release neurotransmitters. When a cell cannot make enough ATP, its messages grow weaker. (Note: No snack or drink can magically refill this system or cure a brain disease.)" },
                { id: "sc-6", title: "Lost Jumps", body: "In Alzheimer’s, synapses are gradually lost over time, meaning fewer chemical jumps succeed. This synapse loss tracks closely with changes in memory and thinking. (In our art, the bubbles represent natural chemical messengers—not medicine.)" }
            ],
            quiz: [
                { id: "sc-check", q: "What crosses the synaptic gap?", options: ["Myelin, which speeds an electrical spike", "Neurotransmitters, the chemical messengers", "Tau, which keeps a cell’s inner tracks steady"], answer: 1 }
            ]
        }, [[30, 42], [44, 40], [38, 62], [18, 68], [74, 36], [60, 74]]),
        withPins({
            id: "emotion",
            kicker: "Stop 5",
            name: "Emotion-Land — Alarm, Body, and Inner Feelings",
            slides: [
                { id: "em-1", title: "The Alarm", body: "The amygdala is the brain’s alarm system, flagging anything that might be dangerous or important. It can trigger fast body reactions—like a racing heartbeat—using norepinephrine in the brain, while the adrenal glands (above the kidneys) may release the hormone adrenaline (epinephrine) into the blood. The amygdala starts the alarm, but the actual feeling of fear is built by many brain regions working together—it is not a single \"fear center.\"" },
                { id: "em-2", title: "Tags on Memories", body: "Working alongside the hippocampus, the amygdala helps tag memories with emotion. That is why a huge, intense moment is often easier to remember later. Emotion is not just fear—joyful, exciting, or peaceful moments get tagged too." },
                { id: "em-3", title: "Body Settings", body: "The hypothalamus helps manage basic body settings like hunger, thirst, temperature, and sleep. When the amygdala sounds a loud alarm, the hypothalamus can signal the pituitary gland to release hormones (chemical messages that travel through the blood), raising stress hormones like cortisol." },
                { id: "em-4", title: "Feelings From Inside the Body", body: "Folded deep inside the side of the brain, the insula monitors what is happening inside your body—a sense called interoception. It notices signals like a pounding heart, a tight stomach, or a bad taste, and helps turn them into feelings like disgust. It also helps you sense when someone else is uncomfortable." },
                { id: "em-5", title: "Choosing What to Do", body: "While many regions help build a feeling, the prefrontal cortex listens to the alarm and helps you pause to decide what to do—get help, step away, or keep going. Because the prefrontal cortex keeps maturing into early adulthood, pausing can feel harder when you are young. That is normal development, and your feelings are still completely real." },
                { id: "em-6", title: "Feelings When Memory Changes", body: "Alzheimer’s can cause emotions to surface more suddenly or intensely. Even if a person cannot explain why they feel upset, the feeling itself is real. A calm voice helps, and repeating back a few of their words shows you heard them. Because loud noises or sudden hugs can startle someone living with brain change, always ask first and move gently." }
            ],
            quiz: [
                { id: "em-check", q: "What is the amygdala?", options: ["A tiny disposal unit inside each neuron", "The gateway into the hippocampus, with grid cells", "The brain’s alarm system"], answer: 2 }
            ]
        }, [[62, 22], [36, 60], [18, 52], [76, 38], [62, 70], [15, 82]]),
        withPins({
            id: "library",
            kicker: "Stop 6",
            name: "Data Library — Hippocampus",
            slides: [
                { id: "lib-1", title: "New Memories", body: "You have two hippocampi—one on each side, tucked deep in the temporal lobes. The hippocampus helps make and store new memories, especially for daily events (like what happened today) and places." },
                { id: "lib-2", title: "Saving and Settling", body: "Encoding is turning a new experience into a memory that can be saved, and consolidation is stabilizing that memory so it lasts (sleep plays a big role here). Over time, many older memories come to rely more on the outer cortex. That is why a very old story can sometimes stay clear even when a brand-new memory will not stick—though some old memories fade too, and scientists are still studying how much the hippocampus continues to help with them." },
                { id: "lib-3", title: "The Map", body: "Inside the hippocampus, place cells are neurons that light up when you are in a specific spot, helping your brain map where you are. Right next door is the entorhinal cortex, a gateway into the hippocampus filled with grid cells that fire in a repeating pattern to track distance and direction." },
                { id: "lib-4", title: "How a Connection Gets Stronger", body: "Memories stick when synapses grow stronger. One key process is long-term potentiation, where a synapse responds more strongly after neurons fire together repeatedly, powered largely by glutamate and its receptors. Meanwhile, acetylcholine released from cells at the base of the brain helps the hippocampus flag something as new and worth saving." },
                { id: "lib-5", title: "Partners", body: "The hippocampus is part of a memory team. The prefrontal cortex pulls up memories when you make a plan, the amygdala tags them with emotion, and the cortex stores much of what you learned long ago, including word meanings." },
                { id: "lib-6", title: "Cleanup Inside the Cell", body: "Inside each neuron, the proteasome acts like a tiny disposal unit that breaks down proteins the cell no longer needs. Outside and around neurons, immune cells called microglia clear away debris. In Alzheimer’s, damaged proteins like tangles can pile up faster than these cleanup systems can clear them." },
                { id: "lib-7", title: "What Slips First", body: "Alzheimer’s often reaches the entorhinal cortex and hippocampus early, which is why brand-new memories usually slip first. The person is still trying—quizzing them harder cannot repair the save. Old photos and familiar songs can bring real comfort, though they are not a cure." }
            ],
            quiz: [
                { id: "lib-check", q: "What does the hippocampus help do?", options: ["Carry most of the go signals", "Make and store new memories", "Release hormones into the blood"], answer: 1 }
            ]
        }, [[30, 58], [64, 28], [58, 42], [18, 26], [42, 78], [78, 68], [86, 84]]),
        withPins({
            id: "ending",
            kicker: "Stop 7",
            name: "Back at Brain HQ — Alzheimer’s, and What Care Can Still Do",
            slides: [
                { id: "end-1", title: "Plaques Between Cells", body: "Amyloid plaques are clumps of a protein called beta-amyloid that build up between neurons. They are one of the two main hallmarks of Alzheimer’s and can interfere with synapses, though scientists are still studying every way they harm brain cells." },
                { id: "end-2", title: "Tangles Inside Cells", body: "Tau tangles are twisted tau proteins inside neurons—the second main hallmark of Alzheimer’s. Because healthy tau steadies a cell’s inner tracks, tangles make it hard for the neuron to move supplies. A song or a photo cannot make these tangles disappear." },
                { id: "end-3", title: "Fewer Connections", body: "As synapse loss reduces the connections between neurons, messages have fewer places to jump, and neurons can eventually die. This loss tracks closely with changes in memory and thinking. Starting in the entorhinal cortex and hippocampus, the disease can later reach areas of the cortex used for language, reasoning, and decisions." },
                { id: "end-4", title: "A Weaker Memory Messenger", body: "In Alzheimer’s, some of the cells that release acetylcholine are damaged, weakening that attention-and-memory signal. Some medicines support acetylcholine to help ease symptoms for a while, and newer treatments target amyloid plaques. None of them is a cure, and this tour is for learning—not medical advice." },
                { id: "end-5", title: "What Can Still Visit", body: "Because older memories settled into the cortex over time, some of them can remain even after saving new memories becomes hard (though some old memories fade too). A favorite song, a photo, or a familiar joke can invite an old memory back. Sometimes it visits, and sometimes it does not—stay kind either way." },
                { id: "end-6", title: "The Person Is Still There", body: "Alzheimer’s cannot be fixed by a button, a song, or a harder quiz. The mission that remains is care—and the person you love is still there." }
            ],
            quiz: [
                { id: "end-check", q: "What are amyloid plaques?", options: ["Twisted tau proteins inside neurons", "A song or a photo that invites an old memory", "Clumps of beta-amyloid that build up between neurons"], answer: 2 }
            ]
        }, [[22, 50], [40, 56], [32, 74], [64, 38], [60, 18], [82, 74]])
    ];

    const ART = "images/games/synaptic/";
    const SPRITE = "images/games/";
    const phoneMq = window.matchMedia("(max-width: 640px)");
    const reduceMq = window.matchMedia("(prefers-reduced-motion: reduce)");

    const SCENE_LABEL = {
        hq: "Painted Brain HQ station with screens and tangled vines",
        express: "Painted train on a wrapped rail, with sparks",
        warehouse: "Painted word warehouse with glowing word orbs",
        scooter: "Painted scooter jumping a gap beside bubbles",
        emotion: "Painted park with a marquee, rides, and an alarm glow",
        library: "Painted library covered in vines, with shelves and a screen",
        ending: "Painted Brain HQ glowing gold, with memory screens and vines that remain"
    };

    const WHO = {
        boss: { file: "synaptic-express-boss.webp", blink: "se-boss-blink.webp", label: "Painted figure", w: 191, h: 580 },
        hm: { file: "synaptic-express-hm.webp", label: "Painted figure", w: 152, h: 580 },
        manager: { file: "synaptic-express-manager.webp", blink: "se-manager-blink.webp", label: "Painted figure", w: 263, h: 580 },
        librarian: { file: "synaptic-express-librarian.webp", blink: "se-librarian-blink.webp", label: "Painted figure", w: 148, h: 580 },
        scooter: { file: "synaptic-express-scooter.webp", label: "Signal scooter", w: 500, h: 381 },
        drive: { file: "synaptic-express-drive.webp", label: "Glowing drive", w: 300, h: 278 }
    };


    /* Feet sit on the open floor. Pin coordinates stay on the character. */
    const CAST = {
        hq: [
            { who: "boss", x: 20, y: 62, h: 33 },
            { who: "hm", x: 38, y: 64, h: 34, delay: "0.4s" }
        ],
        express: [
            { who: "hm", x: 40, y: 52, h: 27 },
            { train: true, x: 46, y: 58.5, w: 42 }
        ],
        warehouse: [
            { who: "manager", x: 22, y: 64, h: 34 },
            { who: "hm", x: 40, y: 68, h: 34, delay: "0.45s" }
        ],
        scooter: [
            { who: "scooter", x: 42, y: 66, h: 28, anchor: "-94%", hover: true },
            { who: "manager", x: 40, y: 57, h: 20, anchor: "-90%" },
            { who: "hm", x: 33, y: 56, h: 18, anchor: "-90%", delay: "0.25s" }
        ],
        emotion: [
            { who: "manager", x: 18, y: 66, h: 32 },
            { who: "hm", x: 36, y: 78, h: 34, delay: "0.35s" }
        ],
        library: [
            { who: "hm", x: 17, y: 72, h: 32 },
            { who: "librarian", x: 30, y: 68, h: 34, delay: "0.4s" }
        ],
        ending: [
            { who: "boss", x: 22, y: 74, h: 34 },
            { who: "drive", x: 32, y: 78, h: 13, anchor: "-50%" },
            { who: "hm", x: 42, y: 74, h: 32, delay: "0.4s" }
        ]
    };

    let loops = [];
    let riding = false;
    let rideReady = false;
    let stageInView = true;
    let parallaxOff = function () {};
    let orbStop = false;

    function phoneX(x) {
        return Math.min(94, Math.max(6, (x - 12.5) / 0.75));
    }

    function motionOff() {
        return reduceMq.matches || document.documentElement.classList.contains("is-calm");
    }

    function imgEl(src, cls, w, h) {
        const el = document.createElement("img");
        el.src = src;
        el.alt = "";
        el.decoding = "async";
        el.draggable = false;
        if (cls) el.className = cls;
        if (w) el.width = w;
        if (h) el.height = h;
        return el;
    }

    function preload(src) {
        const el = new Image();
        el.decoding = "async";
        el.src = src;
    }

    function clearLoops() {
        orbStop = true;
        loops.forEach(function (id) { window.clearTimeout(id); });
        loops = [];
        parallaxOff();
        parallaxOff = function () {};
    }

    function later(fn, ms) {
        const id = window.setTimeout(fn, ms);
        loops.push(id);
        return id;
    }

    let sessionBag = {};
    let region = null;
    let slideIndex = 0;
    let quizIndex = 0;
    let quizLocked = false;
    let lastFocus = null;
    let waved = {};

    const mapView = document.getElementById("map-view");
    const sceneView = document.getElementById("scene-view");
    const quizView = document.getElementById("quiz-view");
    const finishView = document.getElementById("finish-view");
    const cardDialog = document.getElementById("fact-card");
    const sceneFrame = document.getElementById("scene-frame");

    function has(key) {
        if (sessionBag[key]) return true;
        if (P.isPreview()) return false;
        return !!P.readBag("brainTour")[key];
    }

    function remember(key, amount) {
        if (has(key)) {
            sessionBag[key] = true;
            return { fresh: false, preview: P.isPreview(), signedOut: !P.agentName(), gained: 0, xp: P.readXp() };
        }
        const result = P.award("brainTour", key, amount);
        sessionBag[key] = true;
        return result;
    }

    function hotspotTotal() {
        return REGIONS.reduce(function (sum, item) { return sum + item.hotspots.length; }, 0);
    }

    function foundCount(item) {
        return item.hotspots.filter(function (hot) { return has("found:" + hot.id); }).length;
    }

    function foundAll(item) {
        return foundCount(item) === item.hotspots.length;
    }

    function visitedCount() {
        return REGIONS.filter(function (item) { return has("visit:" + item.id); }).length;
    }

    function discoveredCount() {
        let n = 0;
        REGIONS.forEach(function (item) {
            item.hotspots.forEach(function (hot) { if (has("found:" + hot.id)) n += 1; });
        });
        return n;
    }

    function quizDoneCount() {
        let n = 0;
        REGIONS.forEach(function (item) {
            item.quiz.forEach(function (q) { if (has("quiz:" + q.id)) n += 1; });
        });
        return n;
    }

    function indexOf(id) {
        return REGIONS.findIndex(function (item) { return item.id === id; });
    }

    function unlocked(item) {
        const index = indexOf(item.id);
        if (index <= 0) return true;
        return foundAll(REGIONS[index - 1]);
    }

    function say(text) {
        document.getElementById("live").textContent = text;
    }

    function paintStatus() {
        const total = hotspotTotal();
        document.getElementById("progress-line").textContent =
            "Stops " + visitedCount() + "/" + REGIONS.length + " · Found " + discoveredCount() + "/" + total;
        const xp = document.getElementById("xp-line");
        if (P.isPreview()) xp.textContent = "Preview · nothing saved";
        else if (!P.agentName()) xp.textContent = "Sign in at the Training Zone to save XP";
        else xp.textContent = P.readXp() + " XP";
    }

    function syncPause() {
        const sceneOpen = !sceneView.hidden;
        const pause = document.hidden || (sceneOpen && !stageInView);
        document.documentElement.classList.toggle("is-paused", pause);
        if (!window.gsap) return;
        if (pause) gsap.globalTimeline.pause();
        else gsap.globalTimeline.resume();
    }

    function show(which) {
        mapView.hidden = which !== "map";
        sceneView.hidden = which !== "scene";
        quizView.hidden = which !== "quiz";
        finishView.hidden = which !== "finish";
        paintStatus();
        syncPause();
    }

    function hero() {
        const holder = document.getElementById("map-hero");
        holder.innerHTML = "";
        const wrap = document.createElement("div");
        wrap.className = "se-map-hero";
        wrap.setAttribute("role", "img");
        wrap.setAttribute("aria-label", "Synaptic Express map header, a white train on a myelin tunnel track");
        const strip = document.createElement("div");
        strip.className = "se-map-strip";
        const train = document.createElement("div");
        train.className = "se-map-train";
        train.appendChild(imgEl(ART + "se-train-rear.webp", "rear", 234, 143));
        train.appendChild(imgEl(ART + "se-train-middle.webp", "mid", 229, 143));
        train.appendChild(imgEl(ART + "se-train-front.webp", "front", 337, 143));
        wrap.appendChild(strip);
        wrap.appendChild(train);
        holder.appendChild(wrap);
    }

    function renderMap() {
        if (riding) return;
        clearLoops();
        hero();
        const list = document.getElementById("route");
        list.innerHTML = "";
        REGIONS.forEach(function (item, index) {
            const li = document.createElement("li");
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "stop kid";
            const open = unlocked(item);
            if (!open) btn.disabled = true;
            if (has("visit:" + item.id)) btn.classList.add("is-open");
            const thumb = document.createElement("span");
            thumb.className = "thumb";
            thumb.style.backgroundImage = "url(\"" + ART + "se-" + item.id + "-bg.webp\")";
            thumb.setAttribute("aria-hidden", "true");
            const text = document.createElement("span");
            const title = document.createElement("strong");
            title.textContent = (index + 1) + ". " + item.name;
            const meta = document.createElement("span");
            meta.className = "meta";
            meta.textContent = open
                ? (foundCount(item) + "/" + item.hotspots.length + " cards")
                : "Locked until the cards before this stop are read";
            text.appendChild(title);
            text.appendChild(meta);
            btn.appendChild(thumb);
            btn.appendChild(text);
            btn.addEventListener("click", function () { go(item.id); });
            li.appendChild(btn);
            list.appendChild(li);
        });
        show("map");
    }

    function pictureLayer(stop, kind, cls) {
        const layer = document.createElement("div");
        layer.className = "se-layer " + cls;
        const pic = document.createElement("picture");
        const source = document.createElement("source");
        source.media = "(max-width: 640px)";
        source.srcset = ART + "se-" + stop + "-" + kind + "-phone.webp";
        source.type = "image/webp";
        const image = imgEl(ART + "se-" + stop + "-" + kind + ".webp", "", 1600, 900);
        pic.appendChild(source);
        pic.appendChild(image);
        layer.appendChild(pic);
        return layer;
    }

    function addZap(parent, x, y) {
        const zap = document.createElement("div");
        zap.className = "se-zap";
        zap.style.left = x;
        zap.style.top = y;
        zap.appendChild(imgEl(ART + "se-fx-zap-a.webp", "a", 400, 322));
        zap.appendChild(imgEl(ART + "se-fx-zap-b.webp", "b", 400, 302));
        parent.appendChild(zap);
    }

    function addBubble(parent, file, x, y, size, dur, delay) {
        const wrap = document.createElement("div");
        wrap.className = "se-bubble";
        wrap.style.left = x;
        wrap.style.top = y;
        wrap.style.width = size;
        wrap.style.setProperty("--dur", dur);
        wrap.style.setProperty("--delay", delay);
        wrap.appendChild(imgEl(SPRITE + file));
        parent.appendChild(wrap);
    }

    function addVine(parent, x) {
        const vine = imgEl(ART + "se-prop-vine.webp", "se-vine", 99, 600);
        vine.style.left = x;
        parent.appendChild(vine);
    }

    function spawnPuff(parent, x, y) {
        const puff = document.createElement("span");
        puff.className = "se-puff";
        puff.style.left = x;
        puff.style.top = y;
        for (let f = 1; f <= 4; f += 1) puff.appendChild(imgEl(ART + "se-fx-puff-" + f + ".webp", "f" + f));
        parent.appendChild(puff);
        later(function () { puff.remove(); }, 1200);
    }

    function loopPuffs(parent, spots) {
        let i = 0;
        function tick() {
            if (!parent.isConnected) return;
            later(function () {
                if (!parent.isConnected) return;
                if (!motionOff() && !document.documentElement.classList.contains("is-paused")) {
                    const spot = spots[i % spots.length];
                    spawnPuff(parent, spot[0], spot[1]);
                    i += 1;
                }
                tick();
            }, 1200);
        }
        tick();
    }

    function armBlink(el, blinkFile, openSrc) {
        function tick() {
            if (!el.isConnected) return;
            later(function () {
                if (!el.isConnected) return;
                if (motionOff() || document.documentElement.classList.contains("is-paused")) {
                    tick();
                    return;
                }
                el.src = ART + blinkFile;
                later(function () { if (el.isConnected) el.src = openSrc; }, 120);
                tick();
            }, 3000 + Math.random() * 3000);
        }
        tick();
    }

    function addNeuron(fx) {
        const box = document.createElement("div");
        box.className = "se-neuron";
        const painting = imgEl(ART + "se-neuron.webp", "se-neuron-img", 1200, 492);
        box.appendChild(painting);
        const orb = imgEl(ART + "se-fx-signal-orb.webp", "se-orb", 200, 190);
        box.appendChild(orb);
        for (let i = 0; i < 6; i += 1) {
            const bit = document.createElement("span");
            bit.className = "se-myelin-bit";
            bit.style.left = (36 + i * 9) + "%";
            box.appendChild(bit);
        }
        fx.appendChild(box);
        if (!window.gsap || !window.MotionPathPlugin || motionOff()) return;
        orbStop = false;
        function play() {
            if (orbStop || !box.isConnected) return;
            if (document.documentElement.classList.contains("is-paused") || motionOff()) {
                later(play, 700);
                return;
            }
            const w = painting.clientWidth;
            const h = painting.clientHeight || Math.round(w * 492 / 1200);
            if (!w) {
                later(play, 200);
                return;
            }
            const pt = function (x, y) { return { x: (x / 100) * w, y: (y / 100) * h }; };
            const bits = box.querySelectorAll(".se-myelin-bit");
            gsap.set(orb, { x: pt(20, 53).x, y: pt(20, 53).y, opacity: 1 });
            const tl = gsap.timeline({ onComplete: function () { later(play, 1600); } });
            tl.to(orb, {
                duration: 1.2,
                ease: "none",
                motionPath: { path: [pt(20, 53), pt(35, 52.5), pt(92, 52)], curviness: 0 },
                onUpdate: function () {
                    const p = this.progress();
                    bits.forEach(function (bit, index) {
                        bit.style.opacity = Math.abs(p - (0.22 + index * 0.11)) < 0.07 ? "1" : "0";
                    });
                }
            });
            [pt(97, 31), pt(97, 52), pt(97, 72)].forEach(function (dest) {
                const bit = orb.cloneNode(true);
                bit.className = "se-orb";
                box.appendChild(bit);
                gsap.set(bit, { x: pt(92, 52).x, y: pt(92, 52).y, opacity: 0, scale: 0.65 });
                tl.to(bit, { x: dest.x, y: dest.y, opacity: 1, duration: 0.22, ease: "none" }, 1.05);
                tl.to(bit, { opacity: 0, duration: 0.28, onComplete: function () { bit.remove(); } }, 1.28);
            });
        }
        later(play, 400);
    }

    function addAmbience(stop, fx) {
        if (stop === "hq") {
            addZap(fx, "68%", "4%");
            loopPuffs(fx, [["66%", "8%"], ["72%", "8%"], ["80%", "8%"], ["88%", "8%"]]);
        }
        if (stop === "express") {
            addZap(fx, "66%", "16%");
            addBubble(fx, "synaptic-express-bubble-large.webp", "8%", "18%", "70px", "9s", "0s");
            addBubble(fx, "synaptic-express-bubble-medium.webp", "22%", "8%", "46px", "7.5s", "1.4s");
            addBubble(fx, "synaptic-express-bubble-small.webp", "78%", "62%", "34px", "8s", "0.6s");
            addBubble(fx, "synaptic-express-bubble-medium.webp", "60%", "70%", "40px", "10s", "2s");
            addNeuron(fx);
        }
        if (stop === "warehouse") {
            const alarm = document.createElement("div");
            alarm.className = "se-alarm";
            alarm.style.left = "38%";
            alarm.style.top = "12%";
            fx.appendChild(alarm);
            addVine(fx, "2%");
            addVine(fx, "78%");
        }
        if (stop === "scooter") {
            addBubble(fx, "synaptic-express-bubble-large.webp", "18%", "28%", "64px", "8s", "0s");
            addBubble(fx, "synaptic-express-bubble-medium.webp", "48%", "18%", "42px", "7s", "1.2s");
            addBubble(fx, "synaptic-express-bubble-small.webp", "62%", "40%", "30px", "9s", "0.4s");
            addBubble(fx, "synaptic-express-bubble-medium.webp", "70%", "58%", "36px", "10s", "2.1s");
            addBubble(fx, "synaptic-express-bubble-small.webp", "30%", "62%", "28px", "6.5s", "1.8s");
            addZap(fx, "48%", "30%");
            if (has("found:sc-scooter")) loopPuffs(fx, [["36%", "58%"], ["44%", "60%"]]);
        }
        if (stop === "emotion") {
            [[56, 14], [64, 13], [72, 15], [60, 24], [69, 25], [78, 20]].forEach(function (spot, index) {
                const bulb = document.createElement("span");
                bulb.className = "se-bulb";
                bulb.style.left = spot[0] + "%";
                bulb.style.top = spot[1] + "%";
                bulb.style.animationDelay = (index * 0.28) + "s";
                fx.appendChild(bulb);
            });
        }
        if (stop === "library") {
            const glow = document.createElement("div");
            glow.className = "se-glow";
            glow.style.left = "42%";
            glow.style.top = "82%";
            fx.appendChild(glow);
            addVine(fx, "0%");
            addVine(fx, "70%");
        }
        if (stop === "ending") {
            for (let i = 0; i < 3; i += 1) {
                const ring = document.createElement("span");
                ring.className = "se-ring";
                ring.style.left = "8%";
                ring.style.top = "25%";
                ring.style.animationDelay = (i * 0.8) + "s";
                fx.appendChild(ring);
            }
            [[6, 8], [88, 6], [92, 18], [14, 34], [78, 12]].forEach(function (spot, index) {
                const star = imgEl(ART + "se-fx-sparkle.webp", "se-twinkle", 174, 200);
                star.style.left = spot[0] + "%";
                star.style.top = spot[1] + "%";
                star.style.animationDelay = (index * 0.35) + "s";
                fx.appendChild(star);
            });
        }
    }

    function bindParallax(stage) {
        if (!window.gsap || motionOff() || phoneMq.matches) return;
        const layers = stage.querySelectorAll(":scope > .se-layer");
        const maxOf = { "se-bg": 4, "se-fx": 8, "se-cast": 10, "se-fg": 16 };
        const qx = [];
        const qy = [];
        layers.forEach(function (el) {
            let max = 0;
            Object.keys(maxOf).forEach(function (key) {
                if (el.classList.contains(key)) max = maxOf[key];
            });
            el._max = max;
            qx.push(gsap.quickTo(el, "x", { duration: 0.6, ease: "power3.out" }));
            qy.push(gsap.quickTo(el, "y", { duration: 0.6, ease: "power3.out" }));
        });
        function move(e) {
            const rect = stage.getBoundingClientRect();
            if (!rect.width) return;
            const dx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
            const dy = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
            layers.forEach(function (el, index) {
                qx[index](-dx * el._max);
                qy[index](-dy * el._max * 0.6);
            });
            stage.classList.add("is-parallax");
        }
        function leave() {
            layers.forEach(function (el, index) {
                qx[index](0);
                qy[index](0);
            });
            later(function () { stage.classList.remove("is-parallax"); }, 700);
        }
        stage.addEventListener("pointermove", move);
        stage.addEventListener("pointerleave", leave);
        parallaxOff = function () {
            stage.removeEventListener("pointermove", move);
            stage.removeEventListener("pointerleave", leave);
            stage.classList.remove("is-parallax");
        };
    }

    function markNext() {
        const buttons = document.querySelectorAll("#scene-pins .hotspot");
        let marked = false;
        buttons.forEach(function (btn) {
            const next = !btn.classList.contains("is-found") && !marked;
            btn.classList.toggle("is-next", next);
            if (next) marked = true;
        });
    }

    function updateActions() {
        if (!region) return;
        const ready = foundAll(region);
        const quizBtn = document.getElementById("quiz-btn");
        quizBtn.disabled = !ready;
        quizBtn.textContent = ready ? "Check" : "Check locked";
        const nextBtn = document.getElementById("next-btn");
        const index = indexOf(region.id);
        if (index >= REGIONS.length - 1) {
            nextBtn.textContent = "Mission report";
            nextBtn.disabled = riding || !region.quiz.every(function (q) { return has("quiz:" + q.id); });
        } else {
            nextBtn.textContent = "Board the express";
            nextBtn.disabled = riding || !ready;
        }
    }

    function renderScene() {
        clearLoops();
        orbStop = false;
        document.getElementById("scene-kicker").textContent = region.kicker;
        document.getElementById("scene-title").textContent = region.name;
        const stage = document.getElementById("scene-art");
        stage.innerHTML = "";
        stage.dataset.stop = region.id;
        stage.setAttribute("role", "img");
        stage.setAttribute("aria-label", SCENE_LABEL[region.id]);
        stage.appendChild(pictureLayer(region.id, "bg", "se-bg"));
        const fx = document.createElement("div");
        fx.className = "se-layer se-fx";
        stage.appendChild(fx);
        const cast = document.createElement("div");
        cast.className = "se-layer se-cast";
        (CAST[region.id] || []).forEach(function (member) {
            if (member.train) {
                const train = document.createElement("div");
                train.className = "se-train";
                train.style.cssText = "--x:" + member.x + "%;--y:" + member.y + "%;--w:" + member.w + "%;--xp:" + phoneX(member.x).toFixed(2) + "%;";
                train.appendChild(imgEl(ART + "se-train-rear.webp", "se-car rear", 234, 143));
                train.appendChild(imgEl(ART + "se-train-middle.webp", "se-car mid", 229, 143));
                train.appendChild(imgEl(ART + "se-train-front.webp", "se-car front", 337, 143));
                const light = imgEl(ART + "se-train-headlight.webp", "se-headlight", 160, 156);
                train.appendChild(light);
                cast.appendChild(train);
                return;
            }
            const who = WHO[member.who];
            const actor = imgEl(SPRITE + who.file, "se-actor" + (member.hover ? " is-hover" : " is-person"), who.w, who.h);
            actor.style.cssText = "--x:" + member.x + "%;--y:" + member.y + "%;--xp:" + phoneX(member.x).toFixed(2) + "%;--h:" + member.h + "%;";
            if (member.anchor) actor.style.setProperty("--anchor", member.anchor);
            if (member.delay) actor.style.setProperty("--delay", member.delay);
            actor.setAttribute("alt", who.label);
            cast.appendChild(actor);
            if (who.blink) armBlink(actor, who.blink, SPRITE + who.file);
        });
        stage.appendChild(cast);
        stage.appendChild(pictureLayer(region.id, "fg", "se-fg"));
        addAmbience(region.id, fx);
        const pins = document.getElementById("scene-pins");
        pins.innerHTML = "";
        region.hotspots.forEach(function (hot) {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "hotspot" + (has("found:" + hot.id) ? " is-found" : "");
            if (hot.y > 72) btn.classList.add("flip");
            btn.style.setProperty("--x", hot.x + "%");
            btn.style.setProperty("--y", hot.y + "%");
            btn.style.setProperty("--xp", phoneX(hot.x).toFixed(2) + "%");
            btn.dataset.slide = String(hot.slide);
            btn.setAttribute("aria-label", hot.name + (has("found:" + hot.id) ? ", card read" : ", open card"));
            const halo = document.createElement("span");
            halo.className = "pin-halo";
            halo.setAttribute("aria-hidden", "true");
            const bob = document.createElement("span");
            bob.className = "pin-bob";
            const pin = document.createElement("span");
            pin.className = "pin";
            pin.setAttribute("aria-hidden", "true");
            bob.appendChild(pin);
            const name = document.createElement("span");
            name.className = "hot-name";
            name.textContent = hot.name;
            btn.appendChild(halo);
            btn.appendChild(bob);
            btn.appendChild(name);
            btn.addEventListener("click", function () { openCard(hot, btn); });
            pins.appendChild(btn);
        });
        markNext();
        show("scene");
        showSlide(0);
        bindParallax(stage);
        const next = REGIONS[indexOf(region.id) + 1];
        if (next) {
            const suffix = phoneMq.matches ? "-phone" : "";
            preload(ART + "se-" + next.id + "-bg" + suffix + ".webp");
            preload(ART + "se-" + next.id + "-fg" + suffix + ".webp");
        }
        if (!rideReady) {
            rideReady = true;
            ["se-tunnel-side-loop.webp", "se-tunnel-front.webp", "se-tunnel-front-phone.webp",
                "se-train-rear.webp", "se-train-middle.webp", "se-train-front.webp", "se-train-headlight.webp",
                "se-fx-screech.webp", "se-fx-puff-1.webp", "se-fx-puff-2.webp", "se-fx-puff-3.webp", "se-fx-puff-4.webp"
            ].forEach(function (file) { preload(ART + file); });
            preload(SPRITE + "synaptic-express-scooter.webp");
        }
    }

    function sparkles(btn) {
        const count = 4 + Math.floor(Math.random() * 2);
        for (let i = 0; i < count; i += 1) {
            const star = imgEl(ART + "se-fx-sparkle.webp", "se-spark", 174, 200);
            btn.appendChild(star);
            const angle = (Math.PI * 2 * i) / count + Math.random() * 0.4;
            const dist = 30 + Math.random() * 20;
            gsap.fromTo(star, { x: 0, y: 0, opacity: 1, scale: 0.4 }, {
                x: Math.cos(angle) * dist,
                y: Math.sin(angle) * dist,
                opacity: 0,
                scale: 1,
                duration: 0.45,
                onComplete: function () { star.remove(); }
            });
        }
    }

    function popPin(btn, first) {
        const pin = btn.querySelector(".pin");
        if (!window.gsap || motionOff()) {
            btn.classList.add("is-found");
            markNext();
            return;
        }
        if (first) sparkles(btn);
        gsap.fromTo(pin, { scale: 1 }, {
            keyframes: [
                { scale: 0.88, duration: 0.08 },
                { scale: 1.25, duration: 0.14, ease: "back.out(2)" },
                { scale: 1, duration: 0.13 }
            ],
            onComplete: function () {
                btn.classList.add("is-found");
                gsap.set(pin, { clearProps: "transform" });
                markNext();
            }
        });
    }

    function ensureRide() {
        const ride = document.getElementById("se-ride");
        if (ride.dataset.ready === "1") return ride;
        ride.dataset.ready = "1";
        const scroll = document.createElement("div");
        scroll.className = "se-ride-scroll";
        const strip = document.createElement("div");
        strip.className = "se-ride-strip";
        strip.id = "se-ride-strip";
        strip.style.backgroundImage = "url(\"" + ART + "se-tunnel-side-loop.webp\")";
        scroll.appendChild(strip);
        const front = imgEl(ART + "se-tunnel-front.webp", "se-ride-front", 1600, 900);
        front.id = "se-ride-front";
        const vehicle = document.createElement("div");
        vehicle.className = "se-ride-vehicle";
        vehicle.id = "se-ride-vehicle";
        const screech = imgEl(ART + "se-fx-screech.webp", "se-screech", 500, 300);
        screech.id = "se-screech";
        const caption = document.createElement("p");
        caption.className = "se-ride-caption kid";
        caption.id = "se-ride-caption";
        ride.appendChild(scroll);
        ride.appendChild(front);
        ride.appendChild(screech);
        ride.appendChild(vehicle);
        ride.appendChild(caption);
        return ride;
    }

    function fillVehicle(vehicle, scooter) {
        vehicle.innerHTML = "";
        vehicle.className = "se-ride-vehicle" + (scooter ? " is-scooter" : "");
        if (scooter) {
            vehicle.appendChild(imgEl(SPRITE + "synaptic-express-scooter.webp", "se-scooter-img", 500, 381));
            return;
        }
        vehicle.appendChild(imgEl(ART + "se-train-rear.webp", "se-car rear", 234, 143));
        vehicle.appendChild(imgEl(ART + "se-train-middle.webp", "se-car mid", 229, 143));
        vehicle.appendChild(imgEl(ART + "se-train-front.webp", "se-car front", 337, 143));
        vehicle.appendChild(imgEl(ART + "se-train-headlight.webp", "se-light", 160, 156));
    }

    function crossfade(item) {
        const art = document.getElementById("scene-art");
        const ms = 200;
        const leave = !!region && !sceneView.hidden;
        if (leave) art.classList.add("is-leaving");
        window.setTimeout(function () {
            region = item;
            remember("visit:" + item.id, 0);
            renderScene();
            art.classList.remove("is-leaving");
            art.classList.add("is-arriving");
            window.setTimeout(function () { art.classList.remove("is-arriving"); }, ms + 40);
            riding = false;
            updateActions();
        }, leave ? ms : 0);
    }

    function playRide(item, fromScene) {
        const ride = ensureRide();
        const stage = document.getElementById("scene-art");
        const phone = phoneMq.matches;
        const T = phone ? 1.4 / 2.2 : 1;
        const at = function (sec) { return sec * T; };
        const scooter = item.id === "scooter";
        sceneView.hidden = false;
        mapView.hidden = true;
        quizView.hidden = true;
        finishView.hidden = true;
        finishView.hidden = true;
        sceneFrame.classList.add("is-riding");
        ride.hidden = false;
        document.getElementById("se-ride-caption").textContent = "The Synaptic Express is heading to " + item.name + ".";
        say("The Synaptic Express is heading to " + item.name + ".");
        const strip = document.getElementById("se-ride-strip");
        const front = document.getElementById("se-ride-front");
        const vehicle = document.getElementById("se-ride-vehicle");
        const screech = document.getElementById("se-screech");
        front.src = ART + (phone ? "se-tunnel-front-phone.webp" : "se-tunnel-front.webp");
        fillVehicle(vehicle, scooter);
        const h = stage.clientHeight || Math.round(stage.clientWidth * (phone ? 0.75 : 9 / 16));
        const tile = Math.max(240, Math.round(h * (1440 / 810)));
        strip.style.width = (tile * 2) + "px";
        const width = stage.clientWidth || 800;
        const startX = -width * 0.62;
        const cruiseX = width * (scooter ? 0.08 : 0.18);
        gsap.set(strip, { x: 0 });
        gsap.set(front, { opacity: 0, scale: 1 });
        gsap.set(screech, { opacity: 0, x: -10 });
        gsap.set(vehicle, { x: startX, y: 0, yPercent: scooter ? -62 : -78 });
        gsap.set("#scene-pins", { opacity: fromScene ? 1 : 0 });
        if (!fromScene) gsap.set(stage, { opacity: 0 });
        updateActions();
        const tl = gsap.timeline({
            onComplete: function () {
                riding = false;
                sceneFrame.classList.remove("is-riding");
                updateActions();
                syncPause();
            }
        });
        if (fromScene) {
            tl.to("#scene-pins", { opacity: 0, duration: 0.15 * T }, 0);
            tl.to(stage, { scale: 1.06, opacity: 0, duration: 0.35 * T, ease: "power2.in" }, 0);
        }
        tl.to(strip, { x: -tile, duration: 1.5 * T, ease: "power2.inOut" }, at(0.25));
        tl.to(vehicle, { x: cruiseX, duration: 0.95 * T, ease: "power2.inOut" }, at(0.25));
        vehicle.querySelectorAll(".se-car").forEach(function (car, index) {
            tl.to(car, { y: -1.5, duration: 0.2, yoyo: true, repeat: 4, ease: "sine.inOut" }, at(0.35 + index * 0.08));
        });
        tl.call(function () { spawnPuff(ride, "46%", "50%"); }, null, at(0.7));
        tl.call(function () { spawnPuff(ride, "52%", "48%"); }, null, at(1.15));
        if (!phone) {
            tl.to(front, { opacity: 1, duration: 0.12 }, at(0.95));
            tl.to(front, { scale: 2.4, opacity: 0, duration: 0.55, ease: "power2.in" }, at(1.05));
        }
        if (scooter && window.MotionPathPlugin) {
            const jumpFrom = cruiseX;
            tl.to(vehicle, {
                duration: 0.6 * T,
                ease: "power2.inOut",
                motionPath: {
                    path: [
                        { x: jumpFrom, y: 0 },
                        { x: jumpFrom + width * 0.08, y: -110 },
                        { x: jumpFrom + width * 0.2, y: 18 }
                    ],
                    curviness: 1.25
                }
            }, at(1.2));
        }
        tl.to(screech, { opacity: 1, x: 24, duration: 0.16 }, at(1.75));
        tl.to(screech, { opacity: 0, duration: 0.22 }, at(1.95));
        tl.call(function () {
            riding = false;
            sceneFrame.classList.remove("is-riding");
            gsap.set(stage, { opacity: 0, scale: 1.06 });
            ride.hidden = true;
            region = item;
            remember("visit:" + item.id, 0);
            renderScene();
            gsap.set(stage, { opacity: 0, scale: 1.06 });
            gsap.set("#scene-pins", { opacity: 1 });
            gsap.set("#scene-pins .pin", { scale: 0 });
            gsap.to(stage, {
                opacity: 1, scale: 1, duration: 0.34 * T, ease: "power2.out",
                onComplete: function () { gsap.set(stage, { clearProps: "opacity,transform" }); }
            });
            gsap.to("#scene-pins .pin", {
                scale: 1, duration: 0.32, stagger: 0.06, ease: "back.out(2)",
                onComplete: function () { gsap.set("#scene-pins .pin", { clearProps: "transform" }); }
            });
        }, null, at(1.85));
    }

    function go(id) {
        const item = REGIONS[indexOf(id)];
        if (!item || !unlocked(item) || riding) return;
        riding = true;
        const fromScene = !sceneView.hidden && !!region;
        if (motionOff() || !window.gsap) {
            crossfade(item);
            return;
        }
        try {
            playRide(item, fromScene);
        } catch (err) {
            riding = false;
            crossfade(item);
        }
    }

    function xpNote(result, amount) {
        if (result.preview) return "Preview saves nothing.";
        if (result.signedOut || !result.ok) return "Sign in at the Training Zone to keep XP.";
        if (result.fresh) return "+" + amount + " XP.";
        return "Already saved.";
    }

    function showSlide(index) {
        if (!region) return;
        const slides = region.slides;
        slideIndex = Math.max(0, Math.min(slides.length - 1, index));
        const slide = slides[slideIndex];
        document.getElementById("slide-count").textContent = "Card " + (slideIndex + 1) + " of " + slides.length;
        document.getElementById("slide-title").textContent = slide.title;
        document.getElementById("slide-body").textContent = slide.body;
        document.getElementById("slide-prev").disabled = slideIndex === 0;
        document.getElementById("slide-next").disabled = slideIndex === slides.length - 1;
        const first = !has("found:" + slide.id);
        const result = remember("found:" + slide.id, XP);
        const btn = document.querySelector("#scene-pins .hotspot[data-slide=\"" + slideIndex + "\"]");
        if (btn) {
            btn.setAttribute("aria-label", slide.title + ", card read");
            if (first) popPin(btn, true);
            else btn.classList.add("is-found");
        }
        markNext();
        updateActions();
        paintStatus();
        say(slide.title + (first ? ". " + xpNote(result, XP) : ""));
        if (region && foundAll(region)) unlockStop();
    }

    function openCard(hot) {
        if (riding) return;
        showSlide(hot.slide);
        const panel = document.getElementById("slide-panel");
        if (panel && panel.scrollIntoView) panel.scrollIntoView({ block: "nearest" });
    }

    function unlockStop() {
        if (!region || !foundAll(region)) return;
        document.getElementById("quiz-btn").disabled = false;
        document.getElementById("quiz-btn").textContent = "Check";
        if (indexOf(region.id) < REGIONS.length - 1) document.getElementById("next-btn").disabled = riding;
        if (!waved[region.id] && window.gsap && !motionOff()) {
            waved[region.id] = true;
            gsap.fromTo("#scene-pins .hotspot.is-found .pin", { scale: 1 }, {
                scale: 1.18, duration: 0.16, yoyo: true, repeat: 1, stagger: 0.05, ease: "back.out(2)",
                onComplete: function () { gsap.set("#scene-pins .pin", { clearProps: "transform" }); }
            });
        }
    }

    function closeCard() {
        if (cardDialog.open) cardDialog.close();
        if (lastFocus) {
            lastFocus.setAttribute("aria-expanded", "false");
            lastFocus.focus();
        }
        if (region && foundAll(region)) {
            unlockStop();
            say("All pins found in " + region.name + ". The security check is ready.");
        }
    }

    function renderQuiz() {
        const q = region.quiz[quizIndex];
        quizLocked = false;
        document.getElementById("quiz-title").textContent = region.name + " · question " + (quizIndex + 1) + " of " + region.quiz.length;
        document.getElementById("quiz-q").textContent = q.q;
        const box = document.getElementById("quiz-options");
        box.innerHTML = "";
        const feedback = document.getElementById("quiz-feedback");
        feedback.hidden = true;
        document.getElementById("quiz-next").hidden = true;
        q.options.forEach(function (text, index) {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "option";
            btn.textContent = text;
            btn.addEventListener("click", function () { choose(index, btn); });
            box.appendChild(btn);
        });
        show("quiz");
    }

    function choose(index, btn) {
        if (quizLocked) return;
        const q = region.quiz[quizIndex];
        const feedback = document.getElementById("quiz-feedback");
        feedback.hidden = false;
        if (index !== q.answer) {
            btn.classList.add("wrong");
            feedback.style.background = "rgba(255, 0, 127, 0.15)";
            feedback.style.color = "#ff8abf";
            feedback.textContent = "Not quite. Try another answer.";
            window.setTimeout(function () { btn.classList.remove("wrong"); }, 700);
            return;
        }
        quizLocked = true;
        btn.classList.add("correct");
        const result = remember("quiz:" + q.id, XP);
        feedback.style.background = "rgba(57, 255, 20, 0.15)";
        feedback.style.color = "#b7e38b";
        feedback.textContent = "Correct. " + xpNote(result, XP);
        document.querySelectorAll(".option").forEach(function (el) { el.disabled = true; });
        const next = document.getElementById("quiz-next");
        next.hidden = false;
        next.textContent = quizIndex < region.quiz.length - 1 ? "Next transmission" : (region.id === "ending" ? "Mission report" : "Back to the picture");
        next.focus();
    }

    function finish() {
        const totalQ = REGIONS.reduce(function (sum, item) { return sum + item.quiz.length; }, 0);
        document.getElementById("finish-copy").textContent =
            "You rode every stop. Cards read: " + discoveredCount() + " of " + hotspotTotal() +
            ". Checks saved: " + quizDoneCount() + " of " + totalQ +
            ". Alzheimer’s cannot be fixed by a button, a song, or a harder quiz. The mission that remains is care—and the person you love is still there.";
        show("finish");
        say("Mission accomplished.");
    }

    document.getElementById("slide-prev").addEventListener("click", function () {
        if (region) showSlide(slideIndex - 1);
    });
    document.getElementById("slide-next").addEventListener("click", function () {
        if (region) showSlide(slideIndex + 1);
    });
    document.getElementById("card-close").addEventListener("click", closeCard);
    cardDialog.addEventListener("close", function () {
        document.querySelectorAll(".hotspot").forEach(function (el) { el.setAttribute("aria-expanded", "false"); });
        unlockStop();
    });
    document.getElementById("map-btn").addEventListener("click", renderMap);
    document.getElementById("quiz-btn").addEventListener("click", function () {
        if (!region || !foundAll(region) || riding) return;
        quizIndex = 0;
        renderQuiz();
    });
    document.getElementById("quiz-back").addEventListener("click", function () {
        if (region) renderScene();
    });
    document.getElementById("quiz-next").addEventListener("click", function () {
        if (quizIndex < region.quiz.length - 1) {
            quizIndex += 1;
            renderQuiz();
            return;
        }
        if (region.id === "ending") finish();
        else renderScene();
    });
    document.getElementById("next-btn").addEventListener("click", function () {
        if (riding || !region) return;
        const index = indexOf(region.id);
        if (index >= REGIONS.length - 1) {
            if (region.quiz.every(function (q) { return has("quiz:" + q.id); })) finish();
            return;
        }
        if (!foundAll(region)) return;
        go(REGIONS[index + 1].id);
    });
    document.getElementById("finish-map").addEventListener("click", renderMap);

    const calmBtn = document.getElementById("calm-toggle");
    function paintCalm() {
        const on = document.documentElement.classList.contains("is-calm");
        calmBtn.setAttribute("aria-pressed", on ? "true" : "false");
        calmBtn.textContent = on ? "Calm mode on" : "Calm mode";
    }
    calmBtn.addEventListener("click", function () {
        document.documentElement.classList.toggle("is-calm");
        const on = document.documentElement.classList.contains("is-calm");
        try { localStorage.setItem("synaptic-calm", on ? "1" : "0"); } catch (err) {}
        paintCalm();
        if (on && window.gsap) gsap.globalTimeline.pause();
        else syncPause();
    });
    paintCalm();

    if (window.gsap && window.MotionPathPlugin) gsap.registerPlugin(MotionPathPlugin);

    document.addEventListener("visibilitychange", syncPause);
    if ("IntersectionObserver" in window) {
        const watch = new IntersectionObserver(function (entries) {
            stageInView = entries.some(function (entry) { return entry.isIntersecting; });
            syncPause();
        }, { threshold: 0.08 });
        watch.observe(sceneFrame);
    }
    phoneMq.addEventListener("change", function () {
        if (region && !riding && !sceneView.hidden) bindParallax(document.getElementById("scene-art"));
    });

    if (P.isPreview()) {
        document.getElementById("preview-banner").hidden = false;
        document.getElementById("back-zone").href = "training-zone.html?preview=1";
        document.getElementById("finish-zone").href = "training-zone.html?preview=1";
        document.getElementById("footer-zone").href = "training-zone.html?preview=1";
    }
    renderMap();
    window.BRAIN_TOUR_REGIONS = REGIONS;
})();
