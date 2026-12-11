/* Brain Tour. Book order from Case Alzheimer's:
   Brain HQ, Synaptic Express, Word Warehouse, Signal Scooter (the big jump),
   Emotion-Land, Data Library, then the return to Brain HQ. */
(function () {
    const P = window.HQProgress;
    const XP = 10;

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
                { id: "hq-cookie", name: "Cookie recipe", x: 14, y: 20, card: card(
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
                { id: "ex-brake", name: "The brakes", x: 85, y: 52, card: card(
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
                { id: "wh-clip", name: "Clipboard", x: 22, y: 90, card: card(
                    "The manager drops her clipboard when she hears it is a top-secret mission, then offers the Signal Scooter.",
                    "A clipboard is the story's list of jobs. Lists live easily in a healthy language-and-planning team.",
                    "Written notes can help a person who is losing words. A note is a tool, not a test."
                ) },
                { id: "wh-aphasia", name: "Class 8 aphasia", x: 38, y: 14, card: card(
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
                { id: "em-workers", name: "Workers with saws", x: 62, y: 70, card: card(
                    "Workers go scritch-scratch, sawing weeds off the coasters. The park is not fixed yet.",
                    "The workers are the story's clean-up crew. Real brains have helper cells that try to clear junk.",
                    "In Alzheimer's the junk can pile up faster than cleanup can finish. Sawing every weed is not how the disease leaves. The book never gives them a total win."
                ) },
                { id: "em-atp", name: "ATP jug", x: 15, y: 82, card: card(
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
                    "The hippocampus is the memory saver. It helps make and store new memories.",
                    "Alzheimer's often affects this area early. Recent things are usually the first to slip. That is not the person 'not trying.'"
                ) },
                { id: "lib-weeds", name: "Tangle weeds", x: 64, y: 28, card: card(
                    "Weeds cover the building from top to bottom. Workers hammer at the mess blocking the controls. Thud, thud, thud.",
                    "Those weeds are tangles, twisted proteins that block the cell's tracks, here the tracks that should file new memories.",
                    "Clearing a few vines in a picture is not a cure. The workers never finish the job in the book."
                ) },
                { id: "lib-new", name: "New Data Section", x: 58, y: 42, card: card(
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
                { id: "end-button", name: "The big button", x: 64, y: 38, card: card(
                    "A giant button pops out of the dashboard. The gold signal fires from the HQ radio tower.",
                    "The button is story magic. Real brains do not have a single switch that replays every happy day.",
                    "What you can do is offer a real cue: a photo, a song, a familiar joke. Sometimes a memory visits. Sometimes it does not. Stay kind either way."
                ) },
                { id: "end-screens", name: "Memory screens", x: 60, y: 18, card: card(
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

    const ART = "images/games/synaptic/";
    const SPRITE = "images/games/";
    const phoneMq = window.matchMedia("(max-width: 640px)");
    const reduceMq = window.matchMedia("(prefers-reduced-motion: reduce)");

    const SCENE_LABEL = {
        hq: "Brain HQ office with Big Boss, Agent H.M., a missing cookie recipe, glitching screens, tangles, and sleepy cells",
        express: "White train on a myelin-wrapped rail with Agent H.M., sparks, and brakes",
        warehouse: "Messy word warehouse with glowing word orbs, tangles, the manager, and Agent H.M.",
        scooter: "Signal scooter jumping a synaptic gap beside neurotransmitter bubbles",
        emotion: "Emotion-Land park with the marquee, a stalled scooter, weeds, workers, and an ATP jug",
        library: "Data Library covered in weeds, with the librarian, new-data screen, dendrite dart, archives, and proteasome",
        ending: "Brain HQ glowing gold, with memory screens, a big button, the archive drive, and weeds that remain"
    };

    const WHO = {
        boss: { file: "synaptic-express-boss.webp", blink: "se-boss-blink.webp", label: "Big Boss", w: 191, h: 580 },
        hm: { file: "synaptic-express-hm.webp", label: "Agent H.M.", w: 152, h: 580 },
        manager: { file: "synaptic-express-manager.webp", blink: "se-manager-blink.webp", label: "The Word Warehouse manager", w: 263, h: 580 },
        librarian: { file: "synaptic-express-librarian.webp", blink: "se-librarian-blink.webp", label: "The Data Library librarian", w: 148, h: 580 },
        scooter: { file: "synaptic-express-scooter.webp", label: "The Signal Scooter", w: 500, h: 381 },
        drive: { file: "synaptic-express-drive.webp", label: "The golden drive", w: 300, h: 278 }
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
        quizBtn.textContent = ready ? "Security check" : "Security check locked";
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
        document.getElementById("scene-kicker").textContent = region.kicker + " · " + region.real;
        document.getElementById("scene-title").textContent = region.name;
        document.getElementById("scene-lead").textContent = region.lead;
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
            btn.setAttribute("aria-label", hot.name + (has("found:" + hot.id) ? ", discovered" : ", fact card"));
            btn.setAttribute("aria-expanded", "false");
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
        updateActions();
        show("scene");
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
            say(item.name + ". " + item.lead);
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
            say(item.name + ". " + item.lead);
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

    function openCard(hot, btn) {
        if (riding) return;
        lastFocus = btn;
        document.querySelectorAll(".hotspot").forEach(function (el) { el.setAttribute("aria-expanded", "false"); });
        btn.setAttribute("aria-expanded", "true");
        const first = !has("found:" + hot.id);
        const result = remember("found:" + hot.id, XP);
        document.getElementById("card-tag").textContent = region.name;
        document.getElementById("card-title").textContent = hot.name;
        document.getElementById("card-story").textContent = hot.card.story;
        document.getElementById("card-brain").textContent = hot.card.brain;
        document.getElementById("card-alz").textContent = hot.card.alz;
        if (!cardDialog.open) cardDialog.showModal();
        document.getElementById("card-close").focus();
        btn.setAttribute("aria-label", hot.name + ", discovered");
        popPin(btn, first);
        if (first && hot.id === "sc-scooter") {
            const fx = document.querySelector("#scene-art .se-fx");
            if (fx) loopPuffs(fx, [["36%", "58%"], ["44%", "60%"]]);
        }
        say(hot.name + ". " + xpNote(result, XP));
        paintStatus();
    }

    function unlockStop() {
        if (!region || !foundAll(region)) return;
        document.getElementById("quiz-btn").disabled = false;
        document.getElementById("quiz-btn").textContent = "Security check";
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
