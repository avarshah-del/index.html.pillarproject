/* Brain Tour. Book order from Case Alzheimer's:
   Brain HQ, Synaptic Express, Word Warehouse, Signal Scooter (the big jump),
   Emotion-Land, Data Library, then the return to Brain HQ. */
(function () {
    const A = window.BrainArt;
    const P = window.HQProgress;
    const XP = 10;
    const INK = "#1c140f";

    function card(story, brain, alz) {
        return { story: story, brain: brain, alz: alz };
    }

    const REGIONS = [
        {
            id: "hq",
            name: "Brain HQ",
            real: "Prefrontal cortex",
            kicker: "Stop 1",
            lead: "Big Boss calls Agent H.M. in. The brain is glitching, machines are broken, and the double-chocolate-chunk cookie recipe is gone.",
            next: "the Synaptic Express",
            hotspots: [
                { id: "hq-boss", name: "Big Boss", x: 16, y: 50, card: card(
                    "Big Boss runs Brain HQ. He sends Agent H.M. on Case Alzheimer's before the pancakes disappear too.",
                    "Brain HQ is the prefrontal cortex, just behind your forehead. It helps you make plans and big decisions, working with many other brain parts.",
                    "Alzheimer's is the condition in this case. Later on it can reach the cortex, so planning and decisions get harder. The person is still the person."
                ) },
                { id: "hq-hm", name: "Agent H.M.", x: 36, y: 58, card: card(
                    "Agent H.M. is the spy on the case. She grabs the mission and runs for the train.",
                    "Following a plan uses the prefrontal cortex: remember the goal, pick the next step, and keep going.",
                    "When this part is affected, a person may need more time for plans. Kindness and a simple next step help more than rushing them."
                ) },
                { id: "hq-cookie", name: "Cookie recipe", x: 30, y: 34, card: card(
                    "The double-chocolate-chunk cookie recipe is the missing file. H.M. cannot believe the cookies are gone.",
                    "A recipe is a plan with steps. The prefrontal cortex helps you hold those steps in mind and do them in order.",
                    "Alzheimer's can make multi-step tasks slippery. The missing recipe is the story's picture of a plan that will not stay put. Cookies do not cause or cure the disease."
                ) },
                { id: "hq-machines", name: "Glitching machines", x: 74, y: 32, card: card(
                    "Files have disappeared and the HQ machines are broken. The whole office is glitching.",
                    "Those machines stand for the networks that carry plans and ideas through the front of the brain.",
                    "As Alzheimer's damages brain cells, signals get less reliable. That is the glitch. It is not the person being careless."
                ) },
                { id: "hq-tangles", name: "Tangles", x: 78, y: 58, card: card(
                    "Mysterious tangles are taking over. In the pictures they look like weeds choking the equipment.",
                    "Tangles are twisted proteins inside neurons, the brain's messenger cells. They clog the cell's inner tracks.",
                    "The book calls them weeds. They are a real change in Alzheimer's. This tour cannot make them disappear, and neither can the agents in the story."
                ) },
                { id: "hq-sleepy", name: "Sleepy Cells", x: 22, y: 78, card: card(
                    "On the way to the train, H.M. jumps a flock of Sleepy Cells. They are droopy and not joining the mission.",
                    "Sleepy Cells are a story picture, not a medical name. The real messengers are neurons. Healthy neurons pass signals along.",
                    "When Alzheimer's damages neurons, they can stop sending clear messages. The cells are sick, not lazy, and not in trouble."
                ) }
            ],
            quiz: [
                { id: "hq-1", q: "Where is Brain HQ, the prefrontal cortex?", options: ["Right behind your forehead", "In your left shoe", "In your stomach"], answer: 0 },
                { id: "hq-2", q: "What is Brain HQ's main job?", options: ["Pumping blood", "Making big decisions and solving puzzles", "Growing hair"], answer: 1 },
                { id: "hq-3", q: "What is the condition causing the tangles and glitches?", options: ["A scraped knee", "A tummy ache", "Alzheimer's"], answer: 2 }
            ]
        },
        {
            id: "express",
            name: "Synaptic Express",
            real: "Action potential and myelin",
            kicker: "Stop 2",
            lead: "H.M. smacks the rail and the white train blasts off, zooming through myelin speed boosters until the brakes scream.",
            next: "the Word Warehouse",
            hotspots: [
                { id: "ex-train", name: "The Express", x: 48, y: 48, card: card(
                    "The Synaptic Express is the white train that carries Agent H.M. through the brain. She jumps on as it blasts away.",
                    "The ride is a picture of an action potential: a fast electrical zap that shoots a message down a neuron.",
                    "Tangles and damaged cells can interrupt those zaps, so messages arrive late, fuzzy, or not at all."
                ) },
                { id: "ex-myelin", name: "Myelin boosters", x: 16, y: 62, card: card(
                    "Gold speed boosters wrap the track. The express zooms where the boosters are.",
                    "Myelin is a real wrapping around many axons. It helps the electrical message travel fast.",
                    "The book does not show Alzheimer's peeling the myelin off. In this case the weeds clog other tracks. Myelin's job is still the speed wrap on a healthy message."
                ) },
                { id: "ex-hm", name: "Agent H.M.", x: 40, y: 28, card: card(
                    "H.M. settles into her seat, then the train stops with a huge SCREECH. She holds on.",
                    "You notice a sudden stop because your brain is built to catch changes. That noticing is part of paying attention.",
                    "Attention can get harder when the brain is injured by Alzheimer's. A calm repeat helps more than anger."
                ) },
                { id: "ex-zap", name: "Action potential", x: 72, y: 28, card: card(
                    "Speed lines and sparks mean the train is going faster than a thought. The book calls that rush a high-speed action potential.",
                    "An action potential is the electrical spike that runs from a neuron's cell body, down the axon, toward the next cell.",
                    "If the cell is damaged, the spike can fail. The story shows that failure as glitches, stalls, and weeds."
                ) },
                { id: "ex-brake", name: "The brakes", x: 64, y: 62, card: card(
                    "SCREEEECH. The train stops dead at the next station. Something in the brain has interrupted the ride.",
                    "Real neurons can stop firing when they are damaged or when the signal is blocked.",
                    "A stop in the story is not a punishment. It is the case: Alzheimer's is interfering with the usual route."
                ) },
                { id: "ex-rail", name: "Axon rail", x: 36, y: 84, card: card(
                    "The rail under the train is the track the message rides.",
                    "That track is the axon, the long arm of a neuron. The message runs along it to the axon terminal, the launch pad.",
                    "Tangles inside the cell clog transport along that arm. The book draws the clog as weeds on the tracks."
                ) }
            ],
            quiz: [
                { id: "ex-1", q: "What is an action potential?", options: ["A fast electrical zap down a brain cell", "A kind of cookie", "A nap"], answer: 0 },
                { id: "ex-2", q: "What does myelin do?", options: ["It stores old songs", "It chews food", "It wraps the message so it can zoom"], answer: 2 },
                { id: "ex-3", q: "The Synaptic Express is a picture of what?", options: ["A school bus", "A message racing along a brain cell", "A library shelf"], answer: 1 }
            ]
        },
        {
            id: "warehouse",
            name: "Word Warehouse",
            real: "Broca's and Wernicke's areas",
            kicker: "Stop 3",
            lead: "The warehouse is a giant mess. Tangles strangle the glowing word-orbs, and a huge voice turns out to be the manager.",
            next: "the Signal Scooter",
            hotspots: [
                { id: "wh-manager", name: "The Manager", x: 22, y: 60, card: card(
                    "A huge voice yells for attention. H.M. expects a giant beast and finds the Word Warehouse manager, who says there is a class 8 aphasia.",
                    "The manager stands for the language areas doing their bossy everyday job: getting words ready to say.",
                    "When those areas are disrupted, the 'boss voice' of speech can glitch. The person is not refusing to talk."
                ) },
                { id: "wh-hm", name: "Agent H.M.", x: 40, y: 64, card: card(
                    "H.M. asks what this place is. She needs to find where the tangles start, and she has a hunch about the hippocampus.",
                    "Asking and listening use the language areas together with the front of the brain, which holds the goal of the question.",
                    "If someone cannot answer, the question can wait. The Training Zone teaches patience, not a pop quiz."
                ) },
                { id: "wh-orbs", name: "Word-orbs", x: 70, y: 30, card: card(
                    "Glowing orbs are the words this warehouse builds so the human can speak.",
                    "Broca's area helps produce speech. Wernicke's area helps understand words. The book calls them the language factories.",
                    "Alzheimer's can make the right word hard to find. That trouble with words is called aphasia when speaking or understanding breaks down."
                ) },
                { id: "wh-tangles", name: "Tangles on the orbs", x: 78, y: 48, card: card(
                    "Green vines wrap the word-orbs. The manager says the vines are driving the place wild.",
                    "Those vines are the book's tangles: twisted proteins that block the cell's work, here the work of language.",
                    "Word-finding trouble is common as Alzheimer's affects language areas. Meet a missed word with kindness. Do not shame the person."
                ) },
                { id: "wh-clip", name: "Clipboard", x: 28, y: 80, card: card(
                    "The manager drops her clipboard when she hears it is a top-secret mission, then offers the Signal Scooter.",
                    "A clipboard is the story's list of jobs. Lists live easily in a healthy language-and-planning team.",
                    "Written notes can help a person who is losing words. A note is a tool, not a test."
                ) },
                { id: "wh-aphasia", name: "Class 8 aphasia", x: 52, y: 18, card: card(
                    "The manager calls the emergency a class 8 aphasia and tells everyone to get to work.",
                    "Aphasia means trouble using or understanding words. The book's 'class 8' is story drama, not a real medical grade.",
                    "Alzheimer's can cause aphasia-like trouble. It is a brain change, not a trick. Give time. Offer the word only if they want it."
                ) }
            ],
            quiz: [
                { id: "wh-1", q: "What do Broca's and Wernicke's areas help us do?", options: ["Lift weights", "Build words and talk with each other", "Digest cookies"], answer: 1 },
                { id: "wh-2", q: "What is aphasia?", options: ["Trouble finding or speaking words", "A type of train", "A roller coaster"], answer: 0 },
                { id: "wh-3", q: "If a loved one loses a word, what should you do?", options: ["Get angry", "Walk away and slam the door", "Be kind and patient"], answer: 2 }
            ]
        },
        {
            id: "scooter",
            name: "Signal Scooter",
            real: "Axon terminal, synapse, and ATP",
            kicker: "Stop 4 · the big jump",
            lead: "ZOOM! The scooter flies off an axon terminal, over the synaptic gap, beside bubbly neurotransmitters, until the ATP fuel runs out.",
            next: "Emotion-Land",
            hotspots: [
                { id: "sc-manager", name: "The Manager", x: 30, y: 42, card: card(
                    "The manager drives. She knows the jump from the warehouse to the next part of the brain.",
                    "The launch side of a neuron is the axon terminal. Messages leave from that edge.",
                    "Damage along the way can stop a message before the jump. The stall later in this scene is the story's tired system, not a repair guide."
                ) },
                { id: "sc-hm", name: "Agent H.M.", x: 44, y: 40, card: card(
                    "H.M. rides along and yells to go full action potential when they have power again.",
                    "The electrical zap has to reach this edge before the chemical jump can happen.",
                    "If the zap fails, the next cell never gets the news. That is one way thinking and memory signals drop out."
                ) },
                { id: "sc-scooter", name: "Signal Scooter", x: 38, y: 62, card: card(
                    "The Signal Scooter is the manager's ride. It is fast, then it sputters: BEEP! SPUTTER... PFFFT!",
                    "The scooter is a story machine. The real 'ride' is the message moving off the axon terminal.",
                    "Alzheimer's does not hand anyone a scooter. The breakdown in the story means a worn-out messaging system."
                ) },
                { id: "sc-axon", name: "Axon terminal", x: 18, y: 68, card: card(
                    "They fly off the edge of an axon terminal, the cliff at the end of the track.",
                    "The axon terminal is the launch pad. Dendrites on the next cell are the catchers. Neurons do not touch.",
                    "Tangles can clog the neuron before the message ever reaches this pad."
                ) },
                { id: "sc-gap", name: "Synaptic gap", x: 74, y: 36, card: card(
                    "The gap is a sparkling jump. Bright bubbles, the neurotransmitters, race them to the other side.",
                    "The synaptic gap is the tiny space between cells. Neurotransmitters are chemicals that carry the message across.",
                    "In Alzheimer's, synapses are lost over time, so fewer jumps succeed. The bubbles in the book are the messengers, not a medicine."
                ) },
                { id: "sc-atp", name: "ATP fuel", x: 60, y: 74, card: card(
                    "The tank is empty. CLUNK. The manager says there is no more ATP fuel, and the scooter dies.",
                    "ATP is the energy chemical that powers cells, including neurons that send messages.",
                    "The empty tank is a picture of a tired system. It is not a set of instructions for fixing someone's body, and it is not a claim that a drink of fuel cures Alzheimer's."
                ) }
            ],
            quiz: [
                { id: "sc-1", q: "What is the synaptic gap?", options: ["A hole in a sock", "The tiny space a message must jump", "A shelf in the library"], answer: 1 },
                { id: "sc-2", q: "What do neurotransmitters do?", options: ["Carry messages across the gap", "Paint the warehouse", "Guard the cookie jar"], answer: 0 },
                { id: "sc-3", q: "What is ATP?", options: ["A weed", "A roller coaster", "Energy that powers cells"], answer: 2 }
            ]
        },
        {
            id: "emotion",
            name: "Emotion-Land",
            real: "Amygdala",
            kicker: "Stop 5",
            lead: "The sign buzzes on: Emotion-Land, home of the amygdala, the park's alarm system. The park is full, and nobody is having fun.",
            next: "the Data Library",
            hotspots: [
                { id: "em-sign", name: "Emotion-Land sign", x: 62, y: 22, card: card(
                    "A giant sign lights up and H.M. sounds it out: Emo-tiooo-n laaa-nd. She knows this is the amygdala.",
                    "The amygdala is the brain's alarm system. It spots danger and sets off quick body reactions. Feelings like fear, joy, anger, and surprise come from many brain parts working together. The book turns that whole team into an amusement park.",
                    "Alzheimer's can make feelings come out bigger or more sudden. The feeling is still real even when the reason is hard to explain."
                ) },
                { id: "em-hm", name: "Agent H.M.", x: 36, y: 60, card: card(
                    "H.M. frowns. The rides are out of whack. She wants to know where the tangles come from.",
                    "Noticing that someone feels off is empathy. The amygdala helps brains notice what matters or might be dangerous, then other parts build the feeling.",
                    "If a person with Alzheimer's seems scared or angry, repeat some of their words to show you understand their feelings. A hug can startle someone living with brain change. A loud whistle does not help."
                ) },
                { id: "em-manager", name: "The Manager", x: 18, y: 52, card: card(
                    "The manager hopes they can charge the scooter inside the park. She is stuck without ATP.",
                    "Feelings and energy are different systems that show up together in the story because the agents are stranded here.",
                    "Comfort can lower fear. It does not refill a medical fuel tank, and it does not erase the disease."
                ) },
                { id: "em-coaster", name: "Weedy coaster", x: 76, y: 38, card: card(
                    "Roller coasters should be the fun of feelings. Thick green weeds are wrapped around the tracks.",
                    "The coaster is the book's picture of emotions that usually move and then settle. Weeds are tangles getting in the way.",
                    "Mood and fear can shift when the brain is changing. You did not cause it. Calm company helps the ride slow down."
                ) },
                { id: "em-workers", name: "Workers with saws", x: 54, y: 46, card: card(
                    "Workers go scritch-scratch, sawing weeds off the coasters. The park is not fixed yet.",
                    "The workers are the story's clean-up crew. Real brains have helper cells that try to clear junk.",
                    "In Alzheimer's the junk can pile up faster than cleanup can finish. Sawing every weed is not how the disease leaves. The book never gives them a total win."
                ) },
                { id: "em-atp", name: "ATP jug", x: 26, y: 80, card: card(
                    "H.M. grabs a glowing jug of ATP and they pour it into the scooter. POP! PSSH! Then they power up.",
                    "Cells need energy to work. The jug is a story prop for that fact.",
                    "A glowing jug is not a treatment. Do not invent home remedies from it. The agents still have to face the tangles at the library."
                ) }
            ],
            quiz: [
                { id: "em-1", q: "What is one important job of the amygdala?", options: ["Spotting danger and sounding the body's alarm", "Only your toenails", "Digesting lunch"], answer: 0 },
                { id: "em-2", q: "Someone with Alzheimer's feels scared. What helps?", options: ["A loud whistle", "A calm voice and comfort", "Running away"], answer: 1 },
                { id: "em-3", q: "If memories slip, are feelings still real?", options: ["Yes. Love and fear can still be felt.", "No. Feelings turn off.", "Only on Tuesdays"], answer: 0 }
            ]
        },
        {
            id: "library",
            name: "Data Library",
            real: "Hippocampus",
            kicker: "Stop 6",
            lead: "The library is covered in weeds. H.M. zips to the New Data Section with her dendrite dart. New memories cannot get in. Old ones wait below.",
            next: "Brain HQ, with the archives",
            hotspots: [
                { id: "lib-librarian", name: "The Librarian", x: 30, y: 58, card: card(
                    "The librarian sighs. The tangles block new memories from getting inside. The supercomputer cannot save anything new. Then the librarian hands over a heavy glowing hard drive of old memories.",
                    "The hippocampus is the memory saver. It helps make and store new memories. It is shaped a bit like a tiny seahorse.",
                    "Alzheimer's often affects this area early. Recent things are usually the first to slip. That is not the person 'not trying.'"
                ) },
                { id: "lib-weeds", name: "Tangle weeds", x: 64, y: 28, card: card(
                    "Weeds cover the building from top to bottom. Workers hammer at the mess blocking the controls. Thud, thud, thud.",
                    "Those weeds are tangles, twisted proteins that block the cell's tracks, here the tracks that should file new memories.",
                    "Clearing a few vines in a picture is not a cure. The workers never finish the job in the book."
                ) },
                { id: "lib-new", name: "New Data Section", x: 48, y: 42, card: card(
                    "H.M. calls it: the tangles are blocking the new data section. That is the glitch.",
                    "Forming a new memory usually needs the hippocampus. If that save fails, today's visit may not stick, even if the moment felt clear.",
                    "A new memory that might not stick is something that just happened. Quizzing the person harder does not fix the file system."
                ) },
                { id: "lib-dart", name: "Dendrite dart", x: 18, y: 26, card: card(
                    "H.M.'s handy-dandy dendrite dart zips them up to the top floor.",
                    "Dendrites are the catchers, the branches that receive messages. The dart is a story gadget shaped like those branches, not a real tool in the brain.",
                    "When neurons and their connections are lost, fewer catchers are listening. The dart cannot replace them."
                ) },
                { id: "lib-drive", name: "Deep archives", x: 42, y: 78, card: card(
                    "The old memories are safe in the deep archives. The librarian trusts Big Boss with the glowing drive.",
                    "The deep archives are the book's name for long-term memory, older favorites that can remain when new filing breaks.",
                    "The story does not promise every old memory stays forever. Photos and old songs are a way to visit favorites together. They are not a cure."
                ) },
                { id: "lib-proteasome", name: "Proteasome", x: 78, y: 68, card: card(
                    "On the way here the agents hear that the proteasome unit is backed up all over the brain.",
                    "The proteasome is a tiny protein disposal inside cells (not Microglia). It breaks down proteins the cell does not need.",
                    "When cleanup falls behind, junk such as tangled proteins is harder to clear. The book does not let the crew erase the disease."
                ) }
            ],
            quiz: [
                { id: "lib-1", q: "Why is the Hippocampus important?", options: ["It helps make and store new memories.", "It controls breathing.", "It lets you see colors.", "It moves your muscles."], answer: 0 },
                { id: "lib-2", q: "What usually gets hard to save first?", options: ["New things that just happened", "How to breathe", "A childhood name, always, before anything else"], answer: 0 },
                { id: "lib-3", q: "Where does the book keep old favorite memories?", options: ["In the scooter's tank", "They are erased on purpose", "In the deep archives"], answer: 2 }
            ]
        },
        {
            id: "ending",
            name: "Back at Brain HQ",
            real: "Old memories, and tangles that stay",
            kicker: "Stop 7 · ending",
            lead: "H.M. brings the golden drive home. A gold signal plays happy old memories on screens across the brain. The weeds are still there.",
            next: "",
            hotspots: [
                { id: "end-boss", name: "Big Boss", x: 22, y: 50, card: card(
                    "H.M. tells Big Boss the case looked impossible, then hands him the drive. He plugs it in. They press the new button together: 1... 2... 3!",
                    "Deciding to try comfort, not a fake fix, is a prefrontal-cortex kind of choice: a plan aimed at care.",
                    "Families make that choice too. You cannot order the tangles to leave. You can choose kindness."
                ) },
                { id: "end-hm", name: "Agent H.M.", x: 40, y: 56, card: card(
                    "H.M. smiles. They cannot fix the tangles. The old memories are still something the brain can hold for comfort.",
                    "She is the story's agent, not a doctor. Her win is understanding, not a cure.",
                    "Understanding lowers fear. It does not claim anyone's brain will get better on a schedule."
                ) },
                { id: "end-drive", name: "Golden drive", x: 32, y: 74, card: card(
                    "The drive is heavy and glowing. It holds the deep archives, the old favorites.",
                    "Long-term memories can be stored across the brain after the hippocampus files them. That is why older memories sometimes outlast brand-new ones.",
                    "Some old memories fade too. The drive is hope in the story, not a guarantee about one real person."
                ) },
                { id: "end-button", name: "The big button", x: 56, y: 64, card: card(
                    "A giant button pops out of the dashboard. The gold signal fires from the HQ radio tower.",
                    "The button is story magic. Real brains do not have a single switch that replays every happy day.",
                    "What you can do is offer a real cue: a photo, a song, a familiar joke. Sometimes a memory visits. Sometimes it does not. Stay kind either way."
                ) },
                { id: "end-screens", name: "Memory screens", x: 74, y: 30, card: card(
                    "Giant screens play happy videos of old favorite memories. The brain fills with joy.",
                    "Sights and songs can cue memories because those memories were linked to senses when they were saved.",
                    "Joy on the screen does not mean the disease left. It means comfort is still possible. Looking back can feel good even while the weeds remain."
                ) },
                { id: "end-weeds", name: "Weeds that stay", x: 82, y: 74, card: card(
                    "Big Boss asks why the tangles did not disappear. H.M. says they cannot fix the tangles.",
                    "That matches the science in this story: tangles are not swept away by remembering an old song.",
                    "Alzheimer's is not solved at the end of the book. The mission that remains is care. The person you love is still there."
                ) }
            ],
            quiz: [
                { id: "end-1", q: "Did the tangles disappear at the end?", options: ["Yes, every weed vanished", "No. The tangles were still there.", "They turned into cookies"], answer: 1 },
                { id: "end-2", q: "What did the gold signal share?", options: ["Old favorite memories", "A brand-new math test", "Nothing at all"], answer: 0 },
                { id: "end-3", q: "How can you visit old favorites with someone?", options: ["Give them a hard quiz", "Ignore them", "Look at photos and listen to old songs together"], answer: 2 }
            ]
        }
    ];

    function svgWrap(inner, label) {
        return `<svg viewBox="0 0 900 540" role="img" aria-label="${label}">${inner}<rect width="900" height="540" filter="url(#page-grain)" opacity="0.18" style="mix-blend-mode:multiply" pointer-events="none"/></svg>`;
    }

    function sky() {
        return `<rect width="900" height="540" fill="#efe6d4"/>
            <rect width="900" height="280" fill="#8ea4b5"/>
            <ellipse cx="160" cy="70" rx="130" ry="34" fill="#d7cbb8"/>
            <ellipse cx="720" cy="54" rx="170" ry="40" fill="#6d7f90"/>
            <ellipse cx="460" cy="90" rx="90" ry="26" fill="#c9bba8" opacity="0.8"/>
            <path d="M0 280 C180 250 380 330 900 270 L900 540 L0 540Z" fill="#c4a06a"/>
            <path d="M0 360 C220 330 480 400 900 340 L900 540 L0 540Z" fill="#a67c45" opacity="0.55"/>`;
    }

    function vines(d, w) {
        return `<path d="${d}" fill="none" stroke="#3e4c1e" stroke-width="${w || 10}" stroke-linecap="round"/>
            <path d="${d}" fill="none" stroke="#7d8f3a" stroke-width="${(w || 10) - 4}" stroke-linecap="round"/>`;
    }

    function sign(x, y, w, h, line1, line2) {
        return `<g>
            <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="#6e7c88" stroke="${INK}" stroke-width="4"/>
            <text x="${x + w / 2}" y="${y + (line2 ? 32 : 42)}" text-anchor="middle" fill="#f7f4ee" font-family="Fredoka, sans-serif" font-size="26" font-weight="700">${line1}</text>
            ${line2 ? `<text x="${x + w / 2}" y="${y + 64}" text-anchor="middle" fill="#f7f4ee" font-family="Fredoka, sans-serif" font-size="26" font-weight="700">${line2}</text>` : ""}
        </g>`;
    }

    const scenes = {
        hq: function () {
            return svgWrap(sky() + `
                <rect x="70" y="120" width="760" height="250" rx="12" fill="#243044" stroke="${INK}" stroke-width="4"/>
                <path d="M110 250 C200 180 280 190 340 250 C400 180 500 170 620 240" fill="none" stroke="#9fd7e6" stroke-width="8"/>
                <rect x="40" y="300" width="820" height="30" fill="#5c4630" stroke="${INK}" stroke-width="3"/>
                <rect x="120" y="330" width="280" height="18" fill="#6b5134" stroke="${INK}" stroke-width="3"/>
                <rect x="150" y="250" width="70" height="80" rx="4" fill="#f4e7c2" stroke="${INK}" stroke-width="3"/>
                <circle cx="185" cy="285" r="16" fill="#c23b3b" stroke="${INK}" stroke-width="3"/>
                <circle cx="178" cy="280" r="4" fill="#f7f4ee"/>
                <circle cx="194" cy="292" r="4" fill="#f7f4ee"/>
                <text x="185" y="246" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="16" fill="${INK}">RECIPE?</text>
                <rect x="560" y="150" width="200" height="120" rx="8" fill="#101820" stroke="${INK}" stroke-width="4"/>
                <path d="M580 190 H740 M580 214 H700" stroke="#66FCF1" stroke-width="3"/>
                <circle cx="700" cy="230" r="8" fill="#FF007F"/>
                ${vines("M600 150 C640 210 700 160 760 240", 12)}
                ${vines("M540 300 C620 260 700 340 820 280", 8)}
                ${A.place(A.BOSS, 80, 150, 1)}
                ${A.place(A.HM, 300, 210, 0.85)}
                <g>
                    <ellipse cx="150" cy="430" rx="22" ry="18" fill="#9fd7e6" stroke="${INK}" stroke-width="3"/>
                    <path d="M140 428 Q146 432 152 428" stroke="${INK}" stroke-width="2" fill="none"/>
                    <text x="150" y="418" text-anchor="middle" font-size="12" font-family="Fredoka, sans-serif">z</text>
                    <ellipse cx="200" cy="448" rx="20" ry="16" fill="#f3c7a4" stroke="${INK}" stroke-width="3"/>
                    <path d="M190 446 Q196 450 202 446" stroke="${INK}" stroke-width="2" fill="none"/>
                    <ellipse cx="120" cy="460" rx="18" ry="14" fill="#e7b48f" stroke="${INK}" stroke-width="3"/>
                </g>
                ${sign(360, 24, 200, 70, "BRAIN HQ", "")}
            `, "Brain HQ office with Big Boss, Agent H.M., a missing cookie recipe, glitching screens, tangles, and sleepy cells");
        },
        express: function () {
            return svgWrap(`
                <rect width="900" height="540" fill="#8ea4b5"/>
                <ellipse cx="200" cy="80" rx="140" ry="36" fill="#d7cbb8"/>
                <ellipse cx="680" cy="70" rx="160" ry="40" fill="#6d7f90"/>
                <path d="M0 360 H900" stroke="#5c4630" stroke-width="28" stroke-linecap="round"/>
                <path d="M0 360 H900" stroke="${INK}" stroke-width="6"/>
                <g fill="#e2b33a" stroke="${INK}" stroke-width="3">
                    <rect x="40" y="336" width="46" height="48" rx="10"/>
                    <rect x="120" y="336" width="46" height="48" rx="10"/>
                    <rect x="200" y="336" width="46" height="48" rx="10"/>
                    <rect x="620" y="336" width="46" height="48" rx="10"/>
                    <rect x="710" y="336" width="46" height="48" rx="10"/>
                    <rect x="800" y="336" width="46" height="48" rx="10"/>
                </g>
                ${A.place(A.TRAIN, 250, 300, 1.2)}
                ${A.place(A.HM, 360, 150, 0.7)}
                <path d="M620 120 L700 80 L680 140 L760 90" fill="none" stroke="#f4e7a8" stroke-width="6" stroke-linecap="round"/>
                <path d="M640 160 L730 150" stroke="#f4e7a8" stroke-width="4"/>
                <text x="700" y="70" font-family="Fredoka, sans-serif" font-size="28" fill="${INK}" font-weight="700">ZAP</text>
                <text x="560" y="250" font-family="Fredoka, sans-serif" font-size="22" fill="${INK}">SCREECH</text>
                <path d="M520 300 Q560 270 590 310" fill="none" stroke="#c23b3b" stroke-width="6"/>
                ${sign(300, 24, 300, 64, "SYNAPTIC EXPRESS", "")}
            `, "White train on a myelin-wrapped rail with Agent H.M., sparks, and brakes");
        },
        warehouse: function () {
            return svgWrap(sky() + `
                <rect x="80" y="70" width="740" height="300" fill="#6b5134" stroke="${INK}" stroke-width="4"/>
                <rect x="110" y="100" width="180" height="220" fill="#8d6b3e" stroke="${INK}" stroke-width="3"/>
                <rect x="320" y="100" width="180" height="220" fill="#8d6b3e" stroke="${INK}" stroke-width="3"/>
                <rect x="530" y="100" width="250" height="220" fill="#8d6b3e" stroke="${INK}" stroke-width="3"/>
                <g>
                    <circle cx="600" cy="160" r="28" fill="#f4e7a8" stroke="${INK}" stroke-width="3"/>
                    <text x="600" y="168" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="20">Hi</text>
                    <circle cx="680" cy="200" r="26" fill="#9fd7e6" stroke="${INK}" stroke-width="3"/>
                    <text x="680" y="208" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="20">C</text>
                    <circle cx="640" cy="270" r="24" fill="#e7b48f" stroke="${INK}" stroke-width="3"/>
                    <text x="640" y="278" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="20">A</text>
                </g>
                ${vines("M560 140 C620 180 650 150 720 210 C740 250 700 280 640 290", 12)}
                ${A.place(A.MANAGER, 120, 250, 0.85)}
                ${A.place(A.HM, 250, 270, 0.8)}
                ${A.place(A.CLIPBOARD, 180, 430, 1)}
                ${A.place(A.worker("#e0b090"), 430, 300, 0.7)}
                ${A.place(A.worker("#8a5a3a"), 480, 320, 0.65)}
                ${sign(250, 16, 280, 78, "WORD", "WAREHOUSE")}
                <rect x="400" y="78" width="150" height="36" rx="6" fill="#c23b3b" stroke="${INK}" stroke-width="3"/>
                <text x="475" y="102" text-anchor="middle" fill="#f7f4ee" font-family="Fredoka, sans-serif" font-size="16">CLASS 8</text>
            `, "Messy word warehouse with glowing word orbs, tangles, the manager, and Agent H.M.");
        },
        scooter: function () {
            return svgWrap(`
                <rect width="900" height="540" fill="#9eb4c4"/>
                <ellipse cx="140" cy="70" rx="100" ry="28" fill="#efe6d4"/>
                <path d="M0 300 L260 300 L300 250 L300 540 L0 540Z" fill="#8d6b3e" stroke="${INK}" stroke-width="4"/>
                <path d="M620 280 L900 240 L900 540 L620 540Z" fill="#6e8f62" stroke="${INK}" stroke-width="4"/>
                <path d="M300 360 C420 420 520 300 620 360" fill="none" stroke="#f4e7a8" stroke-width="6" stroke-dasharray="8 10"/>
                <image href="images/games/synaptic-express-bubble-large.webp" x="400" y="168" width="56" height="56" aria-label="Large neurotransmitter bubble"/>
                <image href="images/games/synaptic-express-bubble-medium.webp" x="470" y="140" width="40" height="40" aria-label="Medium neurotransmitter bubble"/>
                <image href="images/games/synaptic-express-bubble-small.webp" x="540" y="190" width="28" height="28" aria-label="Small neurotransmitter bubble"/>
                <image href="images/games/synaptic-express-bubble-medium.webp" x="458" y="220" width="36" height="36" aria-label="Medium neurotransmitter bubble"/>
                <text x="640" y="80" font-family="Fredoka, sans-serif" font-size="48" font-weight="700" fill="${INK}">ZOOM!</text>
                ${A.place(A.SCOOTER, 220, 300, 1.1)}
                ${A.place(A.MANAGER, 200, 160, 0.75)}
                ${A.place(A.HM, 300, 180, 0.7)}
                <g transform="translate(520 390)">
                    <rect x="0" y="10" width="36" height="48" rx="6" fill="#d9dde2" stroke="${INK}" stroke-width="3"/>
                    <rect x="6" y="0" width="24" height="14" fill="#c23b3b" stroke="${INK}" stroke-width="2"/>
                    <text x="18" y="40" text-anchor="middle" font-size="12" font-family="Fredoka, sans-serif" fill="${INK}">0</text>
                </g>
                <text x="120" y="340" font-family="Fredoka, sans-serif" font-size="18" fill="${INK}">AXON</text>
            `, "Signal scooter jumping a synaptic gap beside neurotransmitter bubbles");
        },
        emotion: function () {
            return svgWrap(`
                <rect width="900" height="540" fill="#c4a06a"/>
                <rect width="900" height="250" fill="#7f8fa0"/>
                <ellipse cx="200" cy="80" rx="160" ry="40" fill="#d5c4ae"/>
                <ellipse cx="620" cy="60" rx="180" ry="46" fill="#5e6e7e"/>
                <path d="M0 250 C200 230 400 290 900 230 L900 540 L0 540Z" fill="#b08958"/>
                ${vines("M0 400 C120 360 180 460 300 420 C420 380 480 480 620 430 C740 390 800 470 900 430", 14)}
                ${vines("M40 180 C160 220 200 140 300 190", 8)}
                <path d="M430 210 C520 120 640 140 760 200" fill="none" stroke="#4a4038" stroke-width="6"/>
                <path d="M480 210 L500 150 M620 160 L630 120 M730 190 L750 140" stroke="#4a4038" stroke-width="4"/>
                <rect x="700" y="230" width="70" height="50" fill="#f7f4ee" stroke="${INK}" stroke-width="3"/>
                <path d="M700 230 L735 200 L770 230" fill="#c23b3b" stroke="${INK}" stroke-width="3"/>
                <path d="M708 240 H762 M708 252 H762 M708 264 H762" stroke="#c23b3b" stroke-width="4"/>
                <rect x="500" y="250" width="80" height="70" fill="#f7f4ee" stroke="${INK}" stroke-width="3"/>
                <path d="M500 250 L540 214 L580 250" fill="#c23b3b" stroke="${INK}" stroke-width="3"/>
                <g>
                    <rect x="470" y="70" width="250" height="110" rx="6" fill="#6e7c88" stroke="${INK}" stroke-width="4"/>
                    ${[0,1,2,3,4,5,6,7].map(function (i) {
                        return `<circle cx="${488 + i * 30}" cy="86" r="7" fill="#f4e7a8" stroke="${INK}" stroke-width="2"/>`;
                    }).join("")}
                    <text x="595" y="124" text-anchor="middle" fill="#f7f4ee" font-family="Fredoka, sans-serif" font-size="28" font-weight="700">EMOTION</text>
                    <text x="595" y="156" text-anchor="middle" fill="#f7f4ee" font-family="Fredoka, sans-serif" font-size="28" font-weight="700">LAND</text>
                </g>
                ${A.place(A.SCOOTER, 180, 300, 1)}
                ${A.place(A.HM, 230, 230, 0.72)}
                ${A.place(A.MANAGER, 70, 200, 0.9)}
                ${A.place(A.worker("#c48a62"), 430, 200, 0.7)}
                ${A.place(A.worker("#5c3317"), 490, 210, 0.62)}
                ${A.place(A.JUG, 150, 400, 1.1)}
                ${A.place(A.creature("#c23b3b"), 760, 430, 1)}
                ${A.place(A.creature("#3d7ea6"), 810, 440, 1)}
            `, "Emotion-Land park with the marquee, a stalled scooter, weeds, workers, and an ATP jug");
        },
        library: function () {
            return svgWrap(sky() + `
                <rect x="360" y="80" width="260" height="300" fill="#d7cbb8" stroke="${INK}" stroke-width="4"/>
                <rect x="390" y="110" width="50" height="40" fill="#9fd7e6" stroke="${INK}" stroke-width="3"/>
                <rect x="470" y="110" width="50" height="40" fill="#9fd7e6" stroke="${INK}" stroke-width="3"/>
                <rect x="550" y="110" width="40" height="40" fill="#9fd7e6" stroke="${INK}" stroke-width="3"/>
                <rect x="390" y="180" width="200" height="70" fill="#101820" stroke="${INK}" stroke-width="3"/>
                <text x="490" y="220" text-anchor="middle" fill="#FF007F" font-family="Fredoka, sans-serif" font-size="20">NEW DATA</text>
                <path d="M430 300 H560 V390 H430 Z" fill="#243044" stroke="${INK}" stroke-width="4"/>
                <circle cx="540" cy="345" r="6" fill="#e2b33a"/>
                <text x="490" y="420" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="16" fill="${INK}">DEEP ARCHIVES</text>
                ${vines("M360 100 C420 160 480 80 560 150 C600 190 620 120 680 160", 12)}
                ${vines("M380 240 C460 200 520 280 640 230", 10)}
                ${A.place(A.DART, 80, 70, 1.2)}
                ${A.place(A.LIBRARIAN, 160, 240, 0.95)}
                ${A.place(A.worker("#e0b090"), 560, 200, 0.6)}
                ${A.place(A.DRIVE, 300, 400, 1)}
                <g transform="translate(680 360)">
                    <rect x="0" y="20" width="70" height="50" rx="8" fill="#5c6168" stroke="${INK}" stroke-width="3"/>
                    <circle cx="24" cy="44" r="12" fill="#7d8f3a" stroke="${INK}" stroke-width="3"/>
                    <circle cx="48" cy="44" r="12" fill="#7d8f3a" stroke="${INK}" stroke-width="3"/>
                    <text x="35" y="16" text-anchor="middle" font-size="12" font-family="Fredoka, sans-serif" fill="${INK}">CLEAN UP</text>
                </g>
                ${sign(40, 20, 240, 64, "DATA LIBRARY", "")}
            `, "Data Library covered in weeds, with the librarian, new-data screen, dendrite dart, archives, and proteasome");
        },
        ending: function () {
            return svgWrap(`
                <rect width="900" height="540" fill="#1d2a28"/>
                <rect width="900" height="540" fill="#e2b33a" opacity="0.18"/>
                <rect x="520" y="40" width="300" height="170" rx="8" fill="#101820" stroke="#e2b33a" stroke-width="4"/>
                <circle cx="600" cy="110" r="26" fill="#f4e7c2" stroke="${INK}" stroke-width="3"/>
                <path d="M700 130 C720 90 760 90 770 130" fill="none" stroke="#f7f4ee" stroke-width="4"/>
                <circle cx="760" cy="150" r="16" fill="#9fd7e6" stroke="${INK}" stroke-width="3"/>
                <rect x="80" y="300" width="740" height="24" fill="#5c4630"/>
                <rect x="460" y="250" width="90" height="50" rx="8" fill="#c23b3b" stroke="${INK}" stroke-width="4"/>
                <circle cx="505" cy="275" r="16" fill="#e2b33a" stroke="${INK}" stroke-width="3"/>
                <path d="M700 40 L760 0" stroke="#e2b33a" stroke-width="8"/>
                <circle cx="770" cy="16" r="10" fill="#f4e7a8" stroke="${INK}" stroke-width="2"/>
                ${vines("M760 360 C800 400 820 450 860 480", 10)}
                ${A.place(A.BOSS, 80, 160, 1)}
                ${A.place(A.HM, 250, 190, 0.85)}
                ${A.place(A.DRIVE, 230, 390, 1.1)}
                <text x="450" y="40" font-family="Fredoka, sans-serif" font-size="28" fill="#f4e7a8" font-weight="700">GOLD SIGNAL</text>
            `, "Brain HQ glowing gold, with memory screens, a big button, the archive drive, and weeds that remain");
        }
    };

    const thumbs = {
        hq: "#243044",
        express: "#f7f4ee",
        warehouse: "#8d6b3e",
        scooter: "#9fd7e6",
        emotion: "#c23b3b",
        library: "#6e8f62",
        ending: "#e2b33a"
    };

    let sessionBag = {};
    let region = null;
    let quizIndex = 0;
    let quizLocked = false;
    let rideTimer = 0;
    let lastFocus = null;

    const mapView = document.getElementById("map-view");
    const sceneView = document.getElementById("scene-view");
    const quizView = document.getElementById("quiz-view");
    const finishView = document.getElementById("finish-view");
    const cardDialog = document.getElementById("fact-card");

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

    function previewQuery() {
        return P.isPreview() ? "?preview=1" : "";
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

    function show(which) {
        document.getElementById("ride").hidden = true;
        mapView.hidden = which !== "map";
        sceneView.hidden = which !== "scene";
        quizView.hidden = which !== "quiz";
        finishView.hidden = which !== "finish";
        paintStatus();
    }

    function hero() {
        document.getElementById("map-hero").innerHTML = `
            <svg viewBox="0 0 900 200" role="img" aria-label="Synaptic Express map header, a white train on gold myelin rings">
                <rect width="900" height="200" rx="16" fill="#8ea4b5"/>
                <ellipse cx="140" cy="40" rx="90" ry="22" fill="#d7cbb8"/>
                <ellipse cx="700" cy="36" rx="120" ry="26" fill="#6d7f90"/>
                <path d="M40 130 H860" stroke="#5c4630" stroke-width="18" stroke-linecap="round"/>
                <g fill="#e2b33a" stroke="#1c140f" stroke-width="3">
                    <rect x="60" y="112" width="34" height="36" rx="8"/>
                    <rect x="140" y="112" width="34" height="36" rx="8"/>
                    <rect x="230" y="112" width="34" height="36" rx="8"/>
                    <rect x="620" y="112" width="34" height="36" rx="8"/>
                    <rect x="720" y="112" width="34" height="36" rx="8"/>
                    <rect x="810" y="112" width="34" height="36" rx="8"/>
                </g>
                <image href="images/games/synaptic-express-train.webp" x="300" y="78" width="260" height="46" aria-label="The Synaptic Express train"/>
                <text x="450" y="48" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="28" font-weight="700" fill="#1c140f">SYNAPTIC EXPRESS</text>
            </svg>`;
    }

    function renderMap() {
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
            thumb.style.background = thumbs[item.id];
            thumb.setAttribute("aria-hidden", "true");
            const text = document.createElement("span");
            const title = document.createElement("strong");
            title.textContent = (index + 1) + ". " + item.name;
            const real = document.createElement("em");
            real.textContent = item.real;
            const meta = document.createElement("span");
            meta.className = "meta";
            meta.textContent = open
                ? (foundCount(item) + "/" + item.hotspots.length + " found")
                : "Locked until the pins before this stop are found";
            text.appendChild(title);
            text.appendChild(real);
            text.appendChild(meta);
            btn.appendChild(thumb);
            btn.appendChild(text);
            btn.addEventListener("click", function () { go(item.id); });
            li.appendChild(btn);
            list.appendChild(li);
        });
        show("map");
    }

    function renderScene() {
        document.getElementById("scene-kicker").textContent = region.kicker + " · " + region.real;
        document.getElementById("scene-title").textContent = region.name;
        document.getElementById("scene-lead").textContent = region.lead;
        document.getElementById("scene-art").innerHTML = scenes[region.id]();
        const pins = document.getElementById("scene-pins");
        pins.innerHTML = "";
        region.hotspots.forEach(function (hot) {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "hotspot" + (has("found:" + hot.id) ? " is-found" : "");
            btn.style.setProperty("--x", hot.x + "%");
            btn.style.setProperty("--y", hot.y + "%");
            btn.setAttribute("aria-label", hot.name + (has("found:" + hot.id) ? ", discovered" : ", fact card"));
            btn.setAttribute("aria-expanded", "false");
            const pin = document.createElement("span");
            pin.className = "pin";
            pin.setAttribute("aria-hidden", "true");
            const name = document.createElement("span");
            name.className = "hot-name";
            name.textContent = hot.name;
            btn.appendChild(pin);
            btn.appendChild(name);
            btn.addEventListener("click", function () { openCard(hot, btn); });
            pins.appendChild(btn);
        });
        const ready = foundAll(region);
        const quizBtn = document.getElementById("quiz-btn");
        quizBtn.disabled = !ready;
        quizBtn.textContent = ready ? "Security check" : "Security check locked";
        const nextBtn = document.getElementById("next-btn");
        const index = indexOf(region.id);
        if (index >= REGIONS.length - 1) {
            nextBtn.textContent = "Mission report";
            nextBtn.disabled = !region.quiz.every(function (q) { return has("quiz:" + q.id); });
        } else {
            nextBtn.textContent = "Board the express";
            nextBtn.disabled = !ready;
        }
        show("scene");
    }

    function go(id) {
        const item = REGIONS[indexOf(id)];
        if (!unlocked(item)) return;
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const ride = document.getElementById("ride");
        document.getElementById("ride-text").textContent = "The Synaptic Express is heading to " + item.name + ".";
        mapView.hidden = true;
        sceneView.hidden = true;
        quizView.hidden = true;
        finishView.hidden = true;
        ride.hidden = false;
        window.clearTimeout(rideTimer);
        rideTimer = window.setTimeout(function () {
            ride.hidden = true;
            region = item;
            remember("visit:" + item.id, 0);
            renderScene();
            say(item.name + ". " + item.lead);
        }, reduce ? 0 : 900);
    }

    function xpNote(result, amount) {
        if (result.preview) return "Preview saves nothing.";
        if (result.signedOut || !result.ok) return "Sign in at the Training Zone to keep XP.";
        if (result.fresh) return "+" + amount + " XP.";
        return "Already saved.";
    }

    function openCard(hot, btn) {
        lastFocus = btn;
        document.querySelectorAll(".hotspot").forEach(function (el) { el.setAttribute("aria-expanded", "false"); });
        btn.setAttribute("aria-expanded", "true");
        const result = remember("found:" + hot.id, XP);
        document.getElementById("card-tag").textContent = region.name;
        document.getElementById("card-title").textContent = hot.name;
        document.getElementById("card-story").textContent = hot.card.story;
        document.getElementById("card-brain").textContent = hot.card.brain;
        document.getElementById("card-alz").textContent = hot.card.alz;
        if (!cardDialog.open) cardDialog.showModal();
        document.getElementById("card-close").focus();
        btn.classList.add("is-found");
        btn.setAttribute("aria-label", hot.name + ", discovered");
        say(hot.name + ". " + xpNote(result, XP));
        paintStatus();
    }

    function closeCard() {
        if (cardDialog.open) cardDialog.close();
        if (lastFocus) {
            lastFocus.setAttribute("aria-expanded", "false");
            lastFocus.focus();
        }
        if (region && foundAll(region)) {
            document.getElementById("quiz-btn").disabled = false;
            document.getElementById("quiz-btn").textContent = "Security check";
            if (indexOf(region.id) < REGIONS.length - 1) document.getElementById("next-btn").disabled = false;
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
        feedback.textContent = "Correct. Signals unglitched. " + xpNote(result, XP);
        document.querySelectorAll(".option").forEach(function (el) { el.disabled = true; });
        const next = document.getElementById("quiz-next");
        next.hidden = false;
        next.textContent = quizIndex < region.quiz.length - 1 ? "Next transmission" : (region.id === "ending" ? "Mission report" : "Back to the picture");
        next.focus();
    }

    function finish() {
        const totalQ = REGIONS.reduce(function (sum, item) { return sum + item.quiz.length; }, 0);
        document.getElementById("finish-copy").textContent =
            "You rode every stop. Pins found: " + discoveredCount() + " of " + hotspotTotal() +
            ". Security checks correct and saved once: " + quizDoneCount() + " of " + totalQ +
            ". The tangles do not vanish. Old favorites can still be visited with photos and songs. That visit is comfort, not a cure. The person you love is still there.";
        show("finish");
        say("Mission accomplished.");
    }

    document.getElementById("card-close").addEventListener("click", closeCard);
    cardDialog.addEventListener("close", function () {
        document.querySelectorAll(".hotspot").forEach(function (el) { el.setAttribute("aria-expanded", "false"); });
        if (!region || !foundAll(region)) return;
        document.getElementById("quiz-btn").disabled = false;
        document.getElementById("quiz-btn").textContent = "Security check";
        if (indexOf(region.id) < REGIONS.length - 1) document.getElementById("next-btn").disabled = false;
    });
    document.getElementById("map-btn").addEventListener("click", renderMap);
    document.getElementById("quiz-btn").addEventListener("click", function () {
        if (!region || !foundAll(region)) return;
        quizIndex = 0;
        renderQuiz();
    });
    document.getElementById("quiz-back").addEventListener("click", renderScene);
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
        const index = indexOf(region.id);
        if (index >= REGIONS.length - 1) {
            if (region.quiz.every(function (q) { return has("quiz:" + q.id); })) finish();
            return;
        }
        if (!foundAll(region)) return;
        go(REGIONS[index + 1].id);
    });
    document.getElementById("finish-map").addEventListener("click", renderMap);

    if (P.isPreview()) {
        document.getElementById("preview-banner").hidden = false;
        document.getElementById("back-zone").href = "training-zone.html?preview=1";
        document.getElementById("finish-zone").href = "training-zone.html?preview=1";
        document.getElementById("footer-zone").href = "training-zone.html?preview=1";
    }
    renderMap();
    window.BRAIN_TOUR_REGIONS = REGIONS;
})();
