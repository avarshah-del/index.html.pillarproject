/* Synaptic Express stops, in tour order. Card text and Checks come from the three age levels. */
(function () {
    const P = window.HQProgress;
    const XP = 10;

    const LEVEL_META = {
        junior: { id: "junior", label: "Junior Agent", ages: "Ages 6–8", blurb: "Short & simple" },
        field: { id: "field", label: "Field Agent", ages: "Ages 9–12", blurb: "Middle-grade" },
        lead: { id: "lead", label: "Lead Agent", ages: "Ages 13+", blurb: "Deeper science" }
    };

    const TOUR_LEVELS = {
    "levels": {
        "junior": {
            "id": "junior",
            "label": "Junior Agent",
            "ageRange": "Ages 6–8",
            "tagline": "Short, clear cards with everyday words."
        },
        "field": {
            "id": "field",
            "label": "Field Agent",
            "ageRange": "Ages 9–12",
            "tagline": "Crisp explanations with real brain terms."
        },
        "lead": {
            "id": "lead",
            "label": "Lead Agent",
            "ageRange": "Ages 13+",
            "tagline": "Full neuroscience depth without walls of text."
        }
    },
    "stops": [
        {
            "id": "hq",
            "kicker": "Stop 1",
            "name": "Brain HQ: Prefrontal Cortex",
            "levels": {
                "junior": {
                    "slides": [
                        {
                            "id": "hq-1",
                            "title": "The Decision Maker",
                            "body": "Right behind your forehead sits the prefrontal cortex. It helps make plans and big decisions, working with many other brain parts."
                        },
                        {
                            "id": "hq-2",
                            "title": "Four Big Jobs",
                            "body": "It holds a few steps in mind, puts plans in order, helps you wait, and picks what to focus on."
                        },
                        {
                            "id": "hq-3",
                            "title": "A Team Player",
                            "body": "Your prefrontal cortex never works alone. It teams up with the hippocampus, which helps make and store new memories and events, your alarm system for big feelings, and your movement areas before your muscles act."
                        },
                        {
                            "id": "hq-4",
                            "title": "Message Workers",
                            "body": "Neurons are tiny message cells. They catch signals on branches and send them down a long tail."
                        },
                        {
                            "id": "hq-5",
                            "title": "Helper Chemicals",
                            "body": "Neurons use helper chemicals to talk across gaps. Some say go, some say pause."
                        },
                        {
                            "id": "hq-6",
                            "title": "Later in Alzheimer’s",
                            "body": "Alzheimer’s starts in memory spots first, then can reach this planning area later. Extra time and one calm next step help more than rushing."
                        }
                    ],
                    "quiz": [
                        {
                            "id": "hq-check-1",
                            "q": "Where is your prefrontal cortex?",
                            "options": [
                                "In the back of your neck",
                                "Right behind your forehead",
                                "Inside your ear"
                            ],
                            "answer": 1
                        },
                        {
                            "id": "hq-check-2",
                            "q": "What are neurons?",
                            "options": [
                                "Tiny brain cells that carry messages",
                                "Bones that guard your skull",
                                "Muscles that move your hands"
                            ],
                            "answer": 0
                        },
                        {
                            "id": "hq-check-3",
                            "q": "What helps most when planning gets hard for someone with Alzheimer’s?",
                            "options": [
                                "Talking faster so they hurry up",
                                "Giving five big jobs at once",
                                "Giving extra time and one clear next step"
                            ],
                            "answer": 2
                        }
                    ]
                },
                "field": {
                    "slides": [
                        {
                            "id": "hq-1",
                            "title": "The Decision Maker",
                            "body": "The prefrontal cortex sits behind your forehead. It helps make plans and big decisions, working with many other brain parts."
                        },
                        {
                            "id": "hq-2",
                            "title": "Departments It Coordinates",
                            "body": "It helps hold a few details, put steps in order, pause before acting, and pick what to focus on."
                        },
                        {
                            "id": "hq-3",
                            "title": "Partners Across the Brain",
                            "body": "It never works alone. It teams up with the amygdala, the hippocampus, and areas that handle senses and movement."
                        },
                        {
                            "id": "hq-4",
                            "title": "Telecom Workers",
                            "body": "Neurons catch signals on dendrites and send messages down an axon. At a synapse, they release chemical messengers."
                        },
                        {
                            "id": "hq-5",
                            "title": "Dopamine and Other Messengers",
                            "body": "Dopamine helps you hold a goal. Glutamate is a main go signal. GABA is a main pause signal."
                        },
                        {
                            "id": "hq-6",
                            "title": "Later in Alzheimer’s",
                            "body": "Alzheimer’s usually starts in memory areas, then can reach the prefrontal cortex. Extra time and one clear step help more than rushing."
                        }
                    ],
                    "quiz": [
                        {
                            "id": "hq-check-1",
                            "q": "What does the prefrontal cortex help you do?",
                            "options": [
                                "Make plans, focus, and use self-control with other brain parts",
                                "Pump blood and digest lunch",
                                "Control only your sense of smell"
                            ],
                            "answer": 0
                        },
                        {
                            "id": "hq-check-2",
                            "q": "Which part of a neuron catches incoming signals?",
                            "options": [
                                "The myelin wrap",
                                "The dendrites",
                                "The skull"
                            ],
                            "answer": 1
                        },
                        {
                            "id": "hq-check-3",
                            "q": "Which neurotransmitter sends most of the brain’s \"pause\" signals?",
                            "options": [
                                "Glutamate",
                                "Adrenaline",
                                "GABA"
                            ],
                            "answer": 2
                        }
                    ]
                },
                "lead": {
                    "slides": [
                        {
                            "id": "hq-1",
                            "title": "The Decision Maker",
                            "body": "Sitting in the frontal lobe right behind your forehead, the prefrontal cortex helps make plans and big decisions, working with many other brain parts. It drives complex reasoning, self-control, and goal-directed behavior, letting you choose a target and follow through step by step. Other regions contribute to choices too, but this area takes the lead on hard thinking and restraint."
                        },
                        {
                            "id": "hq-2",
                            "title": "Departments It Coordinates",
                            "body": "You can picture the prefrontal cortex coordinating four core functions. Working memory holds a few details online briefly, like the next step in a plan, while planning sequences those steps in order. Impulse control, also called inhibition, gives you a pause before you react, and attention filters what deserves your focus from what you should tune out."
                        },
                        {
                            "id": "hq-3",
                            "title": "Partners Across the Brain",
                            "body": "The prefrontal cortex never operates in isolation. It pairs with the amygdala for emotional regulation so you can choose how to respond to a strong feeling, and it pulls from the hippocampus whenever a plan depends on memory. It also links with the sensory cortex to process sights and sounds, and the motor cortex to map out movements before your muscles fire."
                        },
                        {
                            "id": "hq-4",
                            "title": "Telecom Workers",
                            "body": "Neurons are specialized cells that carry information across the brain like telecom workers. Each neuron receives incoming signals through branching dendrites and fires outgoing messages down a long fiber called an axon. Where one neuron meets the next sits a tiny junction called a synapse, where arriving signals trigger the release of chemical messengers called neurotransmitters."
                        },
                        {
                            "id": "hq-5",
                            "title": "Dopamine and Other Messengers",
                            "body": "Several neurotransmitters keep the prefrontal cortex tuned. Dopamine, largely supplied by a small midbrain area called the ventral tegmental area, helps you hold a goal, update plans, and flag what matters. Glutamate drives most \"go\" signals, GABA delivers \"pause\" signals for impulse control, and norepinephrine and acetylcholine sharpen alertness. When dopamine gets too low or noisy, focus and planning drop fast."
                        },
                        {
                            "id": "hq-6",
                            "title": "Later in Alzheimer’s",
                            "body": "Alzheimer’s typically starts deeper in memory circuits before eventually reaching the outer cortex, including the prefrontal cortex. Once those frontal networks are affected, planning, sustained attention, and everyday decisions become noticeably harder. Even as abilities shift, the person is still the same person, giving them extra time and one clear next step works far better than rushing."
                        }
                    ],
                    "quiz": [
                        {
                            "id": "hq-check-1",
                            "q": "Which midbrain region supplies much of the dopamine used by the prefrontal cortex?",
                            "options": [
                                "The auditory cortex",
                                "The ventral tegmental area",
                                "The pituitary gland"
                            ],
                            "answer": 1
                        },
                        {
                            "id": "hq-check-2",
                            "q": "Which function gives you the pause before you act?",
                            "options": [
                                "Working memory",
                                "Consolidation",
                                "Impulse control (inhibition)"
                            ],
                            "answer": 2
                        },
                        {
                            "id": "hq-check-3",
                            "q": "What happens when the prefrontal cortex teams up with the amygdala?",
                            "options": [
                                "Emotional regulation, choosing your response to a strong feeling",
                                "Building myelin wraps around bare axons",
                                "Turning sound waves directly into words"
                            ],
                            "answer": 0
                        }
                    ]
                }
            }
        },
        {
            "id": "express",
            "kicker": "Stop 2",
            "name": "Synaptic Express: The Electrical Message",
            "levels": {
                "junior": {
                    "slides": [
                        {
                            "id": "ex-1",
                            "title": "The Spike",
                            "body": "A neuron sends a quick spark down its long tail. The spark fires at full strength, or not at all."
                        },
                        {
                            "id": "ex-2",
                            "title": "Charged Particles",
                            "body": "Charged particles called ions power that spark. Sodium rushes in, then potassium flows out to reset the cell."
                        },
                        {
                            "id": "ex-3",
                            "title": "The Speed Wrap",
                            "body": "Many neuron tails wear a fatty coat called myelin. Myelin helps the spark travel faster."
                        },
                        {
                            "id": "ex-4",
                            "title": "The Gaps",
                            "body": "Bare spots sit between myelin wraps. The spark hops from spot to spot and stays electric."
                        },
                        {
                            "id": "ex-5",
                            "title": "Where the Spike Is Headed",
                            "body": "The spark races to the end of the tail. Then the cell can pass a chemical message onward."
                        },
                        {
                            "id": "ex-6",
                            "title": "When the Cell Is Damaged",
                            "body": "A protein called tau keeps supply tracks steady. In Alzheimer’s, tau can twist into tangles. The cell is sick, not lazy."
                        }
                    ],
                    "quiz": [
                        {
                            "id": "ex-check-1",
                            "q": "How does a neuron’s electric spark fire?",
                            "options": [
                                "It starts tiny and slowly grows",
                                "Only when you are asleep",
                                "At full strength or not at all"
                            ],
                            "answer": 2
                        },
                        {
                            "id": "ex-check-2",
                            "q": "What does the fatty myelin coat do?",
                            "options": [
                                "Helps the electric spark travel much faster",
                                "Stores all your old memories",
                                "Pumps blood to your muscles"
                            ],
                            "answer": 0
                        },
                        {
                            "id": "ex-check-3",
                            "q": "What happens to tau proteins in Alzheimer’s?",
                            "options": [
                                "They turn into myelin wraps",
                                "They twist into tangles that block supply tracks",
                                "They make the neuron fire twice as fast"
                            ],
                            "answer": 1
                        }
                    ]
                },
                "field": {
                    "slides": [
                        {
                            "id": "ex-1",
                            "title": "The Spike",
                            "body": "An action potential is a fast electrical spike that races down an axon. It fires at full strength or not at all."
                        },
                        {
                            "id": "ex-2",
                            "title": "Charged Particles",
                            "body": "The spike runs on charged particles called ions. Sodium ions rush in, then potassium ions flow out to reset the cell."
                        },
                        {
                            "id": "ex-3",
                            "title": "The Speed Wrap",
                            "body": "Myelin is a fatty wrap that helps spikes travel faster. Bare axons still work, just more slowly."
                        },
                        {
                            "id": "ex-4",
                            "title": "The Gaps",
                            "body": "Nodes of Ranvier are tiny gaps between myelin sections. The spike leaps from node to node and stays electrical."
                        },
                        {
                            "id": "ex-5",
                            "title": "Where the Spike Is Headed",
                            "body": "The spike reaches the axon terminal. Then the neuron can release neurotransmitters into the synapse."
                        },
                        {
                            "id": "ex-6",
                            "title": "When the Cell Is Damaged",
                            "body": "Tau proteins steady a cell’s inner tracks. In Alzheimer’s, tau can twist into tangles. The main changes are plaques, tangles, and lost synapses."
                        }
                    ],
                    "quiz": [
                        {
                            "id": "ex-check-1",
                            "q": "What is an action potential?",
                            "options": [
                                "A chemical messenger that floats between cells",
                                "A fast electrical spike that races down an axon",
                                "A support cell that cleans up debris"
                            ],
                            "answer": 1
                        },
                        {
                            "id": "ex-check-2",
                            "q": "What are the tiny gaps between sections of myelin called?",
                            "options": [
                                "Nodes of Ranvier",
                                "Dendrites",
                                "Vesicles"
                            ],
                            "answer": 0
                        },
                        {
                            "id": "ex-check-3",
                            "q": "Which statement about Alzheimer’s is true?",
                            "options": [
                                "It works mainly by peeling myelin off axons",
                                "It happens because neurons are lazy",
                                "Its main changes are plaques, tangles, and lost synapses"
                            ],
                            "answer": 2
                        }
                    ]
                },
                "lead": {
                    "slides": [
                        {
                            "id": "ex-1",
                            "title": "The Spike",
                            "body": "An action potential is a rapid electrical spike that begins in a neuron’s cell body and races down its axon. Once incoming signals push the neuron past its threshold, firing is strictly all-or-nothing. The spike either fires at full strength down the entire axon or doesn’t fire at all, there’s no such thing as a half-strength action potential."
                        },
                        {
                            "id": "ex-2",
                            "title": "Charged Particles",
                            "body": "Action potentials are driven by charged particles, like sodium and potassium ions, carrying an electrical charge. First, channels open and sodium ions rush into the neuron, flipping the voltage sharply upward. Right after, potassium ions flow out, pulling the inside of the neuron back to negative so the cell resets and can fire again."
                        },
                        {
                            "id": "ex-3",
                            "title": "The Speed Wrap",
                            "body": "Many axons are insulated in myelin, a fatty wrapping that lets electrical spikes travel dramatically faster. In the brain, myelin is produced by oligodendrocytes, specialized glial cells that support neurons rather than firing spikes themselves. Not every axon is myelinated; bare axons simply conduct their electrical signals at a slower pace."
                        },
                        {
                            "id": "ex-4",
                            "title": "The Gaps",
                            "body": "Between myelin segments sit microscopic bare spots called nodes of Ranvier. Rather than creeping along every point of the axon, the electrical spike jumps rapidly from node to node. Even with those fast hops, the signal stays purely electrical, myelin speeds up conduction rather than carrying a separate chemical message."
                        },
                        {
                            "id": "ex-5",
                            "title": "Where the Spike Is Headed",
                            "body": "The electrical spike speeds all the way to the axon terminal, the far end of the axon. Arriving at that terminal is the trigger that lets the neuron release neurotransmitters into the synapse. That handoff turns the fast electrical signal into the chemical jump you’ll explore at the next stop."
                        },
                        {
                            "id": "ex-6",
                            "title": "When the Cell Is Damaged",
                            "body": "Inside every neuron, tau proteins act like railroad ties that stabilize the cell’s internal transport tracks. In Alzheimer’s, tau twists into tangles, making it hard for the neuron to ship vital supplies, the cell is sick, not lazy. Unlike demyelinating diseases, Alzheimer’s doesn’t work by stripping myelin off axons; its core changes are plaques, tangles, and synapse loss."
                        }
                    ],
                    "quiz": [
                        {
                            "id": "ex-check-1",
                            "q": "Which ions rush into a neuron first to make an action potential shoot upward?",
                            "options": [
                                "Sodium ions",
                                "Potassium ions",
                                "Calcium ions"
                            ],
                            "answer": 0
                        },
                        {
                            "id": "ex-check-2",
                            "q": "Which cells make myelin in the brain?",
                            "options": [
                                "Place cells",
                                "Oligodendrocytes",
                                "Receptor proteins"
                            ],
                            "answer": 1
                        },
                        {
                            "id": "ex-check-3",
                            "q": "How does Alzheimer’s affect a neuron’s inner supply tracks?",
                            "options": [
                                "It strips myelin off the nodes of Ranvier",
                                "It stops sodium ions from existing",
                                "Twisted tau tangles disrupt the tracks that move supplies"
                            ],
                            "answer": 2
                        }
                    ]
                }
            }
        },
        {
            "id": "warehouse",
            "kicker": "Stop 3",
            "name": "Word Warehouse: Language Areas",
            "levels": {
                "junior": {
                    "slides": [
                        {
                            "id": "wh-1",
                            "title": "A Team for Words",
                            "body": "Talking and listening use a team of spots, mostly on the left side of the brain."
                        },
                        {
                            "id": "wh-2",
                            "title": "Building Words",
                            "body": "Broca’s area helps you put words into sentences and move your mouth to speak."
                        },
                        {
                            "id": "wh-3",
                            "title": "Making Sense of Words",
                            "body": "Wernicke’s area sits by your hearing spot and helps you understand what words mean."
                        },
                        {
                            "id": "wh-4",
                            "title": "The Bridge Between Them",
                            "body": "A bundle of brain wires connects the talking spot and the listening spot."
                        },
                        {
                            "id": "wh-5",
                            "title": "When Words Slip",
                            "body": "In Alzheimer’s, the right word can be hard to find. Wait patiently. Offer a word only if they want help."
                        }
                    ],
                    "quiz": [
                        {
                            "id": "wh-check-1",
                            "q": "Which side of the brain usually leads language?",
                            "options": [
                                "The left side",
                                "Only the very back",
                                "Only the bottom"
                            ],
                            "answer": 0
                        },
                        {
                            "id": "wh-check-2",
                            "q": "What does Wernicke’s area help you do?",
                            "options": [
                                "Move your legs to run",
                                "Make sense of what words mean",
                                "Fall asleep at night"
                            ],
                            "answer": 1
                        },
                        {
                            "id": "wh-check-3",
                            "q": "What should you do if someone with Alzheimer’s can’t find a word?",
                            "options": [
                                "Interrupt and finish every sentence fast",
                                "Walk away so they stop trying",
                                "Give them time and offer a word only if they want help"
                            ],
                            "answer": 2
                        }
                    ]
                },
                "field": {
                    "slides": [
                        {
                            "id": "wh-1",
                            "title": "A Network, Not One Spot",
                            "body": "Language uses a network, usually on the left side. Broca’s area and Wernicke’s area are two important hubs."
                        },
                        {
                            "id": "wh-2",
                            "title": "Broca’s Area",
                            "body": "Broca’s area helps you build sentences and plan speech. Language trouble from a brain change is called aphasia."
                        },
                        {
                            "id": "wh-3",
                            "title": "Wernicke’s Area",
                            "body": "Wernicke’s area sits next to the hearing area and helps you make sense of words."
                        },
                        {
                            "id": "wh-4",
                            "title": "The Cable Between Them",
                            "body": "The arcuate fasciculus connects language hubs so you can hear a word and say it back."
                        },
                        {
                            "id": "wh-5",
                            "title": "When Words Slip",
                            "body": "In Alzheimer’s, finding the right word often gets hard first. Give time, and offer help only if they want it."
                        }
                    ],
                    "quiz": [
                        {
                            "id": "wh-check-1",
                            "q": "What does Broca’s area help you do?",
                            "options": [
                                "Sound the brain’s danger alarm",
                                "Build sentences, use grammar, and plan speech movements",
                                "Store brand-new map memories"
                            ],
                            "answer": 1
                        },
                        {
                            "id": "wh-check-2",
                            "q": "What is aphasia?",
                            "options": [
                                "Trouble using or understanding language due to a brain change",
                                "A chemical messenger that calms neurons down",
                                "The fatty wrap around an axon"
                            ],
                            "answer": 0
                        },
                        {
                            "id": "wh-check-3",
                            "q": "What does the arcuate fasciculus connect?",
                            "options": [
                                "The eyes and the stomach",
                                "The kidneys and the spinal cord",
                                "Language areas like Broca’s and Wernicke’s areas"
                            ],
                            "answer": 2
                        }
                    ]
                },
                "lead": {
                    "slides": [
                        {
                            "id": "wh-1",
                            "title": "A Network, Not One Spot",
                            "body": "Producing and understanding language depends on a distributed network, typically centered in the brain’s left hemisphere. Two classic hubs anchor this system: Broca’s area in the frontal lobe and Wernicke’s area in the temporal lobe, the side region near your ear. Rather than one single \"word spot,\" multiple areas constantly trade signals to turn thoughts into speech."
                        },
                        {
                            "id": "wh-2",
                            "title": "Broca’s Area",
                            "body": "Broca’s area helps you construct sentences, apply grammar, and coordinate the precise mouth movements needed to speak. When it’s damaged, speech becomes slow and halting, even though the person can often still follow simple conversation. Difficulty producing or understanding language caused by a brain change is known as aphasia."
                        },
                        {
                            "id": "wh-3",
                            "title": "Wernicke’s Area",
                            "body": "Positioned right beside the auditory cortex (the brain’s hearing hub), Wernicke’s area helps you decode and make sense of spoken words. If this region is damaged, a person may still speak in long, fluent sentences, yet the words can be hard to follow, and understanding what others say becomes much tougher."
                        },
                        {
                            "id": "wh-4",
                            "title": "The Cable Between Them",
                            "body": "The arcuate fasciculus is a thick white-matter bundle of axons linking frontal and temporal language hubs, including Broca’s and Wernicke’s areas. It lets those regions share information rapidly, such as hearing a word and repeating it back, so damage along this cable makes repetition difficult. Language also relies on other circuits, including the prefrontal cortex to choose words that fit your goal."
                        },
                        {
                            "id": "wh-5",
                            "title": "When Words Slip",
                            "body": "In Alzheimer’s, word-finding trouble is often one of the first language changes, and speaking or understanding can become harder as the disease progresses. A missing word reflects a physical brain change, never a refusal to talk. Giving the person unhurried time, offering a word only if they want it, and meeting the moment with patience makes a real difference."
                        }
                    ],
                    "quiz": [
                        {
                            "id": "wh-check-1",
                            "q": "What typically happens if Wernicke’s area is damaged?",
                            "options": [
                                "A person speaks fluently in sentences that are hard to follow and struggles to understand others",
                                "A person loses the ability to hear any sound at all",
                                "A person can only repeat words back without moving their mouth"
                            ],
                            "answer": 0
                        },
                        {
                            "id": "wh-check-2",
                            "q": "Damage to the arcuate fasciculus most directly makes what harder?",
                            "options": [
                                "Regulating body temperature",
                                "Repeating back a word you just heard",
                                "Feeling a pounding heartbeat"
                            ],
                            "answer": 1
                        },
                        {
                            "id": "wh-check-3",
                            "q": "How does the prefrontal cortex pitch in during conversation?",
                            "options": [
                                "It creates myelin for the auditory cortex",
                                "It releases cortisol into the bloodstream",
                                "It helps you choose words that fit your goal"
                            ],
                            "answer": 2
                        }
                    ]
                }
            }
        },
        {
            "id": "scooter",
            "kicker": "Stop 4",
            "name": "The Chemical Jump",
            "levels": {
                "junior": {
                    "slides": [
                        {
                            "id": "sc-1",
                            "title": "The Launch Pad",
                            "body": "The tip of a neuron’s tail is a launch pad. The spark has to reach this tip first."
                        },
                        {
                            "id": "sc-2",
                            "title": "The Gap",
                            "body": "Neurons almost never touch. Messages have to cross a tiny gap between them."
                        },
                        {
                            "id": "sc-3",
                            "title": "Release",
                            "body": "When the spark arrives, tiny bubbles release helper chemicals into the gap. They float across and click into matching locks."
                        },
                        {
                            "id": "sc-4",
                            "title": "Different Messengers",
                            "body": "The brain uses many helper chemicals. Some say go. Some say pause."
                        },
                        {
                            "id": "sc-5",
                            "title": "The Cell’s Energy",
                            "body": "Neurons spend a fuel called ATP to reset and send messages. No snack can cure brain disease."
                        },
                        {
                            "id": "sc-6",
                            "title": "Lost Jumps",
                            "body": "In Alzheimer’s, many of these tiny gaps are lost, so fewer messages make the jump."
                        }
                    ],
                    "quiz": [
                        {
                            "id": "sc-check-1",
                            "q": "Why do messages have to jump between neurons?",
                            "options": [
                                "Because neurons usually don’t touch, there’s a tiny gap between them",
                                "Because neurons live in different parts of the body",
                                "Because myelin blocks every neuron from meeting"
                            ],
                            "answer": 0
                        },
                        {
                            "id": "sc-check-2",
                            "q": "What crosses the tiny gap between two neurons?",
                            "options": [
                                "Red blood cells",
                                "Helper chemicals called neurotransmitters",
                                "Pieces of bone"
                            ],
                            "answer": 1
                        },
                        {
                            "id": "sc-check-3",
                            "q": "What is ATP?",
                            "options": [
                                "A kind of memory map",
                                "A protein that twists into tangles",
                                "The energy fuel cells spend to do their work"
                            ],
                            "answer": 2
                        }
                    ]
                },
                "field": {
                    "slides": [
                        {
                            "id": "sc-1",
                            "title": "The Launch Pad",
                            "body": "The axon terminal is the launch pad. The spike has to land here before the next neuron can get the news."
                        },
                        {
                            "id": "sc-2",
                            "title": "The Gap",
                            "body": "A synapse has a sending terminal, a tiny gap, and a receiving dendrite. Messages have to cross that gap."
                        },
                        {
                            "id": "sc-3",
                            "title": "Release",
                            "body": "When the spike arrives, vesicles release neurotransmitters into the gap. They click into matching receptors on the next neuron."
                        },
                        {
                            "id": "sc-4",
                            "title": "Different Messengers",
                            "body": "Glutamate is the main go messenger. GABA is the main pause messenger. Other messengers help tune mood, sleep, focus, and memory."
                        },
                        {
                            "id": "sc-5",
                            "title": "The Cell’s Energy",
                            "body": "ATP is the energy cells spend to work. Neurons use a lot of it. No snack can cure brain disease."
                        },
                        {
                            "id": "sc-6",
                            "title": "Lost Jumps",
                            "body": "In Alzheimer’s, synapses are lost over time, so fewer chemical jumps succeed. The bubbles in the art stand for natural messengers, not medicine."
                        }
                    ],
                    "quiz": [
                        {
                            "id": "sc-check-1",
                            "q": "What are the tiny packets that hold neurotransmitters before release?",
                            "options": [
                                "Receptors",
                                "Vesicles",
                                "Plaques"
                            ],
                            "answer": 1
                        },
                        {
                            "id": "sc-check-2",
                            "q": "Which messenger is the brain’s main \"go\" signal?",
                            "options": [
                                "Glutamate",
                                "GABA",
                                "Tau"
                            ],
                            "answer": 0
                        },
                        {
                            "id": "sc-check-3",
                            "q": "In Alzheimer’s, what tracks closely with changes in memory and thinking?",
                            "options": [
                                "Drinking too little juice",
                                "Myelin peeling off axons",
                                "The gradual loss of synapses"
                            ],
                            "answer": 2
                        }
                    ]
                },
                "lead": {
                    "slides": [
                        {
                            "id": "sc-1",
                            "title": "The Launch Pad",
                            "body": "At the far tip of an axon sits the axon terminal, acting as the launch pad for chemical signaling. No matter how fast the electrical spike races down the axon, it has to reach this terminal before the next neuron can receive the message. That handoff is where electricity turns into chemistry."
                        },
                        {
                            "id": "sc-2",
                            "title": "The Gap",
                            "body": "Every synapse includes three core parts: the sending axon terminal, the microscopic space called the synaptic gap (or synaptic cleft), and the receiving dendrite on the next neuron. Because most neurons don’t physically touch, signals can’t simply wire straight across, they have to bridge that gap chemically."
                        },
                        {
                            "id": "sc-3",
                            "title": "Release",
                            "body": "When the electrical spike hits the terminal, calcium ions flow in and cue tiny packets called vesicles to release neurotransmitters into the synaptic cleft. Those molecules drift across and bind to receptors, specialized proteins on the next neuron shaped to catch specific messengers. Once the signal lands, neurotransmitters are cleared by recycling, breakdown, or drifting away."
                        },
                        {
                            "id": "sc-4",
                            "title": "Different Messengers",
                            "body": "Glutamate serves as the brain’s primary \"go\" messenger, making the next neuron more likely to fire, while GABA is the main \"pause\" messenger. Dopamine, serotonin, norepinephrine, and acetylcholine fine-tune attention, mood, movement, and memory across distinct circuits. Serotonin, for instance, helps regulate mood, sleep, and impulse control, far more nuanced than a simple \"happy chemical.\""
                        },
                        {
                            "id": "sc-5",
                            "title": "The Cell’s Energy",
                            "body": "ATP (adenosine triphosphate) is the energy currency cells spend to run their machinery. Neurons burn through huge amounts of ATP resetting ions after every spike and releasing neurotransmitters into the gap. When a neuron can’t generate enough ATP, its signaling weakens, and no snack or drink can magically refill this system or cure a brain disease."
                        },
                        {
                            "id": "sc-6",
                            "title": "Lost Jumps",
                            "body": "In Alzheimer’s, synapses break down and disappear gradually over time, leaving fewer places for chemical jumps to succeed. Scientists have found that this synapse loss tracks closely with changes in memory and thinking. (In our artwork, the floating bubbles stand for natural neurotransmitters, not medicine.)"
                        }
                    ],
                    "quiz": [
                        {
                            "id": "sc-check-1",
                            "q": "Which ions enter the axon terminal to trigger neurotransmitter release?",
                            "options": [
                                "Potassium ions",
                                "Sodium ions",
                                "Calcium ions"
                            ],
                            "answer": 2
                        },
                        {
                            "id": "sc-check-2",
                            "q": "What do receptors on the receiving neuron do?",
                            "options": [
                                "Catch specific neurotransmitters that float across the synaptic gap",
                                "Wrap the axon in fatty insulation",
                                "Break down unneeded proteins inside the cell"
                            ],
                            "answer": 0
                        },
                        {
                            "id": "sc-check-3",
                            "q": "Why do neurons burn through so much ATP?",
                            "options": [
                                "To make bones grow stronger",
                                "To reset ions after spikes and release neurotransmitters",
                                "To turn serotonin into myelin"
                            ],
                            "answer": 1
                        }
                    ]
                }
            }
        },
        {
            "id": "emotion",
            "kicker": "Stop 5",
            "name": "Emotion-Land: Alarm, Body, and Inner Feelings",
            "levels": {
                "junior": {
                    "slides": [
                        {
                            "id": "em-1",
                            "title": "The Alarm",
                            "body": "The amygdala is your brain’s alarm system. It watches for danger and can make your heart beat fast."
                        },
                        {
                            "id": "em-2",
                            "title": "Tags on Memories",
                            "body": "The alarm system teams up with the hippocampus to tag big moments with feelings."
                        },
                        {
                            "id": "em-3",
                            "title": "Body Settings",
                            "body": "The hypothalamus tracks hunger, thirst, warmth, and sleep."
                        },
                        {
                            "id": "em-4",
                            "title": "Feelings Inside Your Body",
                            "body": "The insula notices clues inside your body, like a racing heart, and helps you sense how someone else feels."
                        },
                        {
                            "id": "em-5",
                            "title": "Choosing What to Do",
                            "body": "The prefrontal cortex listens to the alarm and helps you pause to pick a safe next step."
                        },
                        {
                            "id": "em-6",
                            "title": "Feelings When Memory Changes",
                            "body": "With Alzheimer’s, big feelings can pop up fast. Use a calm voice, move gently, and ask before hugging."
                        }
                    ],
                    "quiz": [
                        {
                            "id": "em-check-1",
                            "q": "What is the amygdala?",
                            "options": [
                                "Your brain’s alarm system",
                                "The spot that moves your mouth to speak",
                                "The part that makes myelin"
                            ],
                            "answer": 0
                        },
                        {
                            "id": "em-check-2",
                            "q": "Which brain part tracks hunger, thirst, temperature, and sleep?",
                            "options": [
                                "Broca’s area",
                                "The hypothalamus",
                                "The axon terminal"
                            ],
                            "answer": 1
                        },
                        {
                            "id": "em-check-3",
                            "q": "What is a kind way to help when someone with Alzheimer’s feels upset?",
                            "options": [
                                "Surprise them with a sudden loud hug",
                                "Tell them their feeling isn’t real",
                                "Use a calm voice, move gently, and ask first"
                            ],
                            "answer": 2
                        }
                    ]
                },
                "field": {
                    "slides": [
                        {
                            "id": "em-1",
                            "title": "The Alarm",
                            "body": "The amygdala is the brain’s alarm system. It can trigger a racing heart. Many brain parts build fear together."
                        },
                        {
                            "id": "em-2",
                            "title": "Tags on Memories",
                            "body": "The amygdala works with the hippocampus to tag memories with feeling, including joyful ones."
                        },
                        {
                            "id": "em-3",
                            "title": "Body Settings",
                            "body": "The hypothalamus manages hunger, thirst, temperature, and sleep. When the amygdala sounds a loud alarm, the hypothalamus cues the pituitary gland. The pituitary releases ACTH, and ACTH tells the adrenal glands to release cortisol."
                        },
                        {
                            "id": "em-4",
                            "title": "Feelings From Inside the Body",
                            "body": "The insula tracks what’s happening inside your body, like a pounding heart, and helps you notice when someone else is uncomfortable."
                        },
                        {
                            "id": "em-5",
                            "title": "Choosing What to Do",
                            "body": "The prefrontal cortex listens to the alarm and helps you pause. Pausing can feel harder when you’re young because that area is still growing."
                        },
                        {
                            "id": "em-6",
                            "title": "Feelings When Memory Changes",
                            "body": "Alzheimer’s can make feelings rise fast. Use a calm voice, and ask before a hug."
                        }
                    ],
                    "quiz": [
                        {
                            "id": "em-check-1",
                            "q": "What does the insula monitor?",
                            "options": [
                                "Signals from inside your body, like a pounding heart or tight stomach",
                                "Only what you see with your eyes",
                                "How fast myelin wraps an axon"
                            ],
                            "answer": 0
                        },
                        {
                            "id": "em-check-2",
                            "q": "Why can pausing during a big feeling be harder when you’re young?",
                            "options": [
                                "Kids don’t have an amygdala yet",
                                "The prefrontal cortex keeps maturing into early adulthood",
                                "Young brains don’t use neurotransmitters"
                            ],
                            "answer": 1
                        },
                        {
                            "id": "em-check-3",
                            "q": "Which stress hormone can rise when the hypothalamus signals the pituitary gland?",
                            "options": [
                                "Myelin",
                                "Glutamate",
                                "Cortisol"
                            ],
                            "answer": 2
                        }
                    ]
                },
                "lead": {
                    "slides": [
                        {
                            "id": "em-1",
                            "title": "The Alarm",
                            "body": "The amygdala acts as the brain’s alarm system, flagging anything potentially dangerous or important. It can spark rapid body responses, like a racing pulse, via norepinephrine in the brain, while the adrenal glands above your kidneys release adrenaline (epinephrine) into the blood. Even so, the amygdala isn’t a single \"fear center\"; the feeling of fear is built by many regions working together."
                        },
                        {
                            "id": "em-2",
                            "title": "Tags on Memories",
                            "body": "Teaming up with the hippocampus, the amygdala tags experiences with emotional weight. That emotional tag is why an intense moment is often much easier to recall later than an ordinary Tuesday. Emotion goes far beyond fear, joyful, thrilling, and deeply peaceful moments get tagged the same way."
                        },
                        {
                            "id": "em-3",
                            "title": "Body Settings",
                            "body": "The hypothalamus regulates baseline body settings including hunger, thirst, temperature, and sleep. When the amygdala triggers a strong alarm, the hypothalamus signals the pituitary gland. The pituitary releases ACTH, which tells the adrenal glands to release cortisol so your body can respond."
                        },
                        {
                            "id": "em-4",
                            "title": "Feelings From Inside the Body",
                            "body": "Tucked deep inside the side of the brain, the insula tracks internal body states, a sense known as interoception. It registers cues like a pounding heart, a knotted stomach, or a bitter taste, helping shape feelings such as disgust. It also supports empathy by helping you pick up on when someone else is uncomfortable."
                        },
                        {
                            "id": "em-5",
                            "title": "Choosing What to Do",
                            "body": "While multiple networks generate an emotion, the prefrontal cortex listens to the alarm and gives you space to choose your next move, get help, step back, or keep going. Because the prefrontal cortex continues maturing into early adulthood, hitting that pause button can feel harder when you’re younger. That’s normal brain development, and your feelings are still completely real."
                        },
                        {
                            "id": "em-6",
                            "title": "Feelings When Memory Changes",
                            "body": "Alzheimer’s can cause emotions to rise more suddenly or intensely, even when a person can’t put into words why they feel upset. The feeling itself is real. Speaking calmly and echoing back a few of their words shows they’ve been heard, and because loud noises or sudden hugs can startle someone living with brain change, always ask first and move gently."
                        }
                    ],
                    "quiz": [
                        {
                            "id": "em-check-1",
                            "q": "What is interoception?",
                            "options": [
                                "The process of wrapping axons in myelin",
                                "Sensing what is happening inside your own body, monitored by the insula",
                                "The electrical jump across nodes of Ranvier"
                            ],
                            "answer": 1
                        },
                        {
                            "id": "em-check-2",
                            "q": "Which statement about the amygdala is accurate?",
                            "options": [
                                "It starts the alarm, while many brain regions work together to build the feeling of fear",
                                "It is the single fear center that creates fear all by itself",
                                "It only tags scary memories and ignores joyful ones"
                            ],
                            "answer": 0
                        },
                        {
                            "id": "em-check-3",
                            "q": "Where is adrenaline (epinephrine) released from during a fast alarm response?",
                            "options": [
                                "The entorhinal cortex",
                                "The arcuate fasciculus",
                                "The adrenal glands above the kidneys"
                            ],
                            "answer": 2
                        }
                    ]
                }
            }
        },
        {
            "id": "library",
            "kicker": "Stop 6",
            "name": "Data Library: Hippocampus",
            "levels": {
                "junior": {
                    "slides": [
                        {
                            "id": "lib-1",
                            "title": "New Memories",
                            "body": "You have two hippocampi, one on each side. They help make and store new memories of events and places."
                        },
                        {
                            "id": "lib-2",
                            "title": "Saving and Settling",
                            "body": "First the brain saves a new moment. Sleep helps lock it in. Older stories can settle into the outer brain."
                        },
                        {
                            "id": "lib-3",
                            "title": "The Map",
                            "body": "Map cells in the hippocampus help you know where you are."
                        },
                        {
                            "id": "lib-4",
                            "title": "Stronger Connections",
                            "body": "Memories stick better when connections between neurons grow stronger."
                        },
                        {
                            "id": "lib-5",
                            "title": "Memory Partners",
                            "body": "The hippocampus works with a team. The planning area, the alarm system, and the outer brain all help."
                        },
                        {
                            "id": "lib-6",
                            "title": "Cleanup Crew",
                            "body": "Cleanup crews break down old proteins. In Alzheimer’s, damaged proteins pile up faster than cleanup can clear them."
                        },
                        {
                            "id": "lib-7",
                            "title": "What Slips First",
                            "body": "Alzheimer’s often hits this memory spot early, so new memories slip first. Old photos and songs can still bring comfort."
                        }
                    ],
                    "quiz": [
                        {
                            "id": "lib-check-1",
                            "q": "What does the hippocampus help your brain do?",
                            "options": [
                                "Move your mouth to talk",
                                "Make and save new memories of events and places",
                                "Control your heartbeat"
                            ],
                            "answer": 1
                        },
                        {
                            "id": "lib-check-2",
                            "q": "What plays a big role in locking new memories in?",
                            "options": [
                                "Sleep",
                                "Yelling louder",
                                "Skipping meals"
                            ],
                            "answer": 0
                        },
                        {
                            "id": "lib-check-3",
                            "q": "What do microglia do around neurons?",
                            "options": [
                                "Fire fast electric sparks",
                                "Build sentences with grammar",
                                "Act as a cleanup crew sweeping away debris"
                            ],
                            "answer": 2
                        }
                    ]
                },
                "field": {
                    "slides": [
                        {
                            "id": "lib-1",
                            "title": "New Memories",
                            "body": "You have two hippocampi, one on each side. The hippocampus helps make and store new memories of events and places."
                        },
                        {
                            "id": "lib-2",
                            "title": "Saving and Settling",
                            "body": "Encoding turns a moment into a memory. Sleep helps lock it in. Older memories lean more on the outer cortex."
                        },
                        {
                            "id": "lib-3",
                            "title": "The Map",
                            "body": "Place cells in the hippocampus help map where you are. Grid cells next door track distance and direction."
                        },
                        {
                            "id": "lib-4",
                            "title": "How a Connection Gets Stronger",
                            "body": "Memories stick when synapses grow stronger. Acetylcholine helps flag something as new and worth saving."
                        },
                        {
                            "id": "lib-5",
                            "title": "Partners",
                            "body": "The hippocampus works with a team. The prefrontal cortex, amygdala, and outer cortex all help with memory."
                        },
                        {
                            "id": "lib-6",
                            "title": "Cleanup Inside the Cell",
                            "body": "Inside a neuron, the proteasome breaks down unneeded proteins. Microglia sweep debris outside. In Alzheimer’s, damaged proteins pile up faster than cleanup can clear them."
                        },
                        {
                            "id": "lib-7",
                            "title": "What Slips First",
                            "body": "Alzheimer’s often reaches the hippocampus early, so new memories slip first. Quizzing harder can’t fix the save. Photos and songs can bring comfort."
                        }
                    ],
                    "quiz": [
                        {
                            "id": "lib-check-1",
                            "q": "What is consolidation?",
                            "options": [
                                "Stabilizing a new memory so it lasts, with sleep playing a big role",
                                "Sounding the brain’s danger alarm",
                                "Wrapping an axon in myelin"
                            ],
                            "answer": 0
                        },
                        {
                            "id": "lib-check-2",
                            "q": "Where are grid cells that track distance and direction found?",
                            "options": [
                                "Inside the pituitary gland",
                                "In the entorhinal cortex, next door to the hippocampus",
                                "Inside the axon terminal"
                            ],
                            "answer": 1
                        },
                        {
                            "id": "lib-check-3",
                            "q": "Why do brand-new memories usually slip first in Alzheimer’s?",
                            "options": [
                                "Because older memories are never stored in the cortex",
                                "Because the person isn’t trying hard enough",
                                "Because Alzheimer’s often reaches the entorhinal cortex and hippocampus early"
                            ],
                            "answer": 2
                        }
                    ]
                },
                "lead": {
                    "slides": [
                        {
                            "id": "lib-1",
                            "title": "New Memories",
                            "body": "You have two hippocampi, one in each hemisphere, tucked deep within the temporal lobes. The hippocampus helps form and store new memories, especially for daily events (what happened today) and spatial locations. Without it working smoothly, new experiences struggle to save."
                        },
                        {
                            "id": "lib-2",
                            "title": "Saving and Settling",
                            "body": "Encoding converts a fresh experience into a storable memory, and consolidation stabilizes it so it lasts, a step where sleep plays a major role. Over time, many older memories rely more heavily on the outer cortex. That’s why a decades-old story can stay clear while today’s news won’t stick, though some old memories fade too and researchers are still studying the hippocampus’s ongoing role."
                        },
                        {
                            "id": "lib-3",
                            "title": "The Map",
                            "body": "Inside the hippocampus, specialized neurons called place cells fire when you’re in a specific location, helping your brain build an internal map. Right next door sits the entorhinal cortex, a gateway into the hippocampus packed with grid cells that fire in repeating patterns to track distance and direction."
                        },
                        {
                            "id": "lib-4",
                            "title": "How a Connection Gets Stronger",
                            "body": "Memories stick because synapses physically strengthen. One major mechanism is long-term potentiation, in which a synapse responds more strongly after two neurons fire together repeatedly, driven largely by glutamate and its receptors. At the same time, acetylcholine from cells at the base of the brain helps the hippocampus flag an experience as novel and worth saving."
                        },
                        {
                            "id": "lib-5",
                            "title": "Partners",
                            "body": "The hippocampus works inside a wider memory network. The prefrontal cortex retrieves memories when you’re planning a next step, the amygdala tags moments with emotional weight, and the outer cortex stores much of what you learned long ago, including general facts and word meanings."
                        },
                        {
                            "id": "lib-6",
                            "title": "Cleanup Inside the Cell",
                            "body": "Inside each neuron, the proteasome acts as a microscopic disposal unit that breaks down proteins the cell no longer needs. Outside and around neurons, immune cells called microglia patrol and clear away debris. In Alzheimer’s, damaged proteins like tau tangles accumulate faster than these cleanup systems can clear them."
                        },
                        {
                            "id": "lib-7",
                            "title": "What Slips First",
                            "body": "Because Alzheimer’s often affects the entorhinal cortex and hippocampus early, brand-new memories are usually the first to slip. The person is still trying, quizzing them harder can’t repair the memory save. Familiar songs and old photos can bring genuine comfort, though they aren’t a cure."
                        }
                    ],
                    "quiz": [
                        {
                            "id": "lib-check-1",
                            "q": "Which mechanism strengthens a synapse after neurons fire together repeatedly?",
                            "options": [
                                "Interoception",
                                "Long-term potentiation",
                                "Aphasia"
                            ],
                            "answer": 1
                        },
                        {
                            "id": "lib-check-2",
                            "q": "What role does the proteasome play inside a neuron?",
                            "options": [
                                "It breaks down proteins the cell no longer needs",
                                "It releases adrenaline into the bloodstream",
                                "It wraps axons in fatty myelin"
                            ],
                            "answer": 0
                        },
                        {
                            "id": "lib-check-3",
                            "q": "Which neurotransmitter helps the hippocampus flag something as new and worth saving?",
                            "options": [
                                "Cortisol",
                                "Tau",
                                "Acetylcholine"
                            ],
                            "answer": 2
                        }
                    ]
                }
            }
        },
        {
            "id": "ending",
            "kicker": "Stop 7",
            "name": "Back at Brain HQ: Alzheimer’s, and What Care Can Still Do",
            "levels": {
                "junior": {
                    "slides": [
                        {
                            "id": "end-1",
                            "title": "Plaques Between Cells",
                            "body": "Sticky clumps called amyloid plaques build up between neurons and can get in the way of messages."
                        },
                        {
                            "id": "end-2",
                            "title": "Tangles Inside Cells",
                            "body": "Inside neurons, tau can twist into tangles. A song or photo is kind, but it can’t make tangles disappear."
                        },
                        {
                            "id": "end-3",
                            "title": "Fewer Connections",
                            "body": "When connections are lost, messages have fewer places to jump."
                        },
                        {
                            "id": "end-4",
                            "title": "A Weaker Memory Helper",
                            "body": "Some cells that send a memory helper called acetylcholine get hurt. Some medicines ease symptoms for a while. None is a cure."
                        },
                        {
                            "id": "end-5",
                            "title": "What Can Still Visit",
                            "body": "Some older memories can still stick around. A song or photo might invite one back. Stay kind either way."
                        },
                        {
                            "id": "end-6",
                            "title": "The Person Is Still There",
                            "body": "No button, song, or harder quiz can fix Alzheimer’s. The mission that stays is care. The person you love is still there."
                        }
                    ],
                    "quiz": [
                        {
                            "id": "end-check-1",
                            "q": "Where do amyloid plaques build up?",
                            "options": [
                                "Between neurons",
                                "Inside your bones",
                                "Only in your stomach"
                            ],
                            "answer": 0
                        },
                        {
                            "id": "end-check-2",
                            "q": "Can a favorite song or photo cure Alzheimer’s or erase tangles?",
                            "options": [
                                "Yes, if you play it loudly enough",
                                "No, though it can bring comfort and sometimes invite an old memory back",
                                "Yes, if you quiz the person right after"
                            ],
                            "answer": 1
                        },
                        {
                            "id": "end-check-3",
                            "q": "What is the mission that always remains?",
                            "options": [
                                "Giving harder quizzes every day",
                                "Rushing the person to answer faster",
                                "Care, because the person you love is still there"
                            ],
                            "answer": 2
                        }
                    ]
                },
                "field": {
                    "slides": [
                        {
                            "id": "end-1",
                            "title": "Plaques Between Cells",
                            "body": "Amyloid plaques build up between neurons. They are one main hallmark of Alzheimer’s."
                        },
                        {
                            "id": "end-2",
                            "title": "Tangles Inside Cells",
                            "body": "Tau tangles form inside neurons. They make it hard to move supplies. A song or photo can’t make tangles disappear."
                        },
                        {
                            "id": "end-3",
                            "title": "Fewer Connections",
                            "body": "When synapses are lost, messages have fewer places to jump. Alzheimer’s can later reach language and planning areas."
                        },
                        {
                            "id": "end-4",
                            "title": "A Weaker Memory Messenger",
                            "body": "Some acetylcholine cells get damaged. Some medicines ease symptoms for a while. None is a cure. This tour is for learning, not medical advice."
                        },
                        {
                            "id": "end-5",
                            "title": "What Can Still Visit",
                            "body": "Some older memories can stick around. A song or photo might invite one back. Stay kind either way."
                        },
                        {
                            "id": "end-6",
                            "title": "The Person Is Still There",
                            "body": "Alzheimer’s can’t be fixed by a button, a song, or a harder quiz. The mission that remains is care. The person you love is still there."
                        }
                    ],
                    "quiz": [
                        {
                            "id": "end-check-1",
                            "q": "What are the two main protein hallmarks of Alzheimer’s?",
                            "options": [
                                "Myelin wraps and place cells",
                                "Amyloid plaques between neurons and tau tangles inside neurons",
                                "Sodium ions and potassium ions"
                            ],
                            "answer": 1
                        },
                        {
                            "id": "end-check-2",
                            "q": "What is true about current Alzheimer’s medicines?",
                            "options": [
                                "Some ease symptoms or target plaques, but none is a cure",
                                "They instantly erase all tau tangles",
                                "A favorite song works as medicine instead"
                            ],
                            "answer": 0
                        },
                        {
                            "id": "end-check-3",
                            "q": "Why can some older memories still visit even when new ones won’t stick?",
                            "options": [
                                "Because the amygdala stores every old memory forever",
                                "Because old memories are kept in the spinal cord",
                                "Because many older memories settled into the outer cortex over time"
                            ],
                            "answer": 2
                        }
                    ]
                },
                "lead": {
                    "slides": [
                        {
                            "id": "end-1",
                            "title": "Plaques Between Cells",
                            "body": "Amyloid plaques are clumps of beta-amyloid protein that accumulate in the spaces between neurons. They’re one of the two defining hallmarks of Alzheimer’s and can disrupt signaling at synapses. Researchers are still working to map every mechanism by which these plaques harm brain cells."
                        },
                        {
                            "id": "end-2",
                            "title": "Tangles Inside Cells",
                            "body": "Tau tangles, twisted strands of tau protein inside neurons, are the second main hallmark of Alzheimer’s. Because healthy tau stabilizes a neuron’s internal transport tracks, tangles make it hard for the cell to move vital supplies. While a favorite song or photo can bring warmth, it can’t make tangles disappear."
                        },
                        {
                            "id": "end-3",
                            "title": "Fewer Connections",
                            "body": "As synapse loss reduces the connections between neurons, signals have fewer places to jump, and neurons can eventually die. This loss tracks closely with changes in memory and thinking. Typically beginning in the entorhinal cortex and hippocampus, Alzheimer’s can later spread to cortical regions involved in language, reasoning, and decision-making."
                        },
                        {
                            "id": "end-4",
                            "title": "A Weaker Memory Messenger",
                            "body": "In Alzheimer’s, some of the cells that release acetylcholine are damaged, weakening an important attention-and-memory signal. Certain medicines support acetylcholine to ease symptoms for a time, and newer treatments target amyloid plaques. None of them is a cure, and this tour is for learning, not medical advice."
                        },
                        {
                            "id": "end-5",
                            "title": "What Can Still Visit",
                            "body": "Because many older memories settled into the outer cortex over time, some can remain accessible even after encoding new memories becomes difficult, though some older memories fade too. A familiar song, photo, or family joke can sometimes invite an old memory back. Sometimes it visits, and sometimes it doesn’t; stay kind either way."
                        },
                        {
                            "id": "end-6",
                            "title": "The Person Is Still There",
                            "body": "Alzheimer’s can’t be reversed by a button, a playlist, or a harder quiz. Even when memories and words shift, the person living through those changes still deserves patience, dignity, and warmth. The mission that remains is care, and the person you love is still there."
                        }
                    ],
                    "quiz": [
                        {
                            "id": "end-check-1",
                            "q": "Which regions does Alzheimer’s typically reach first before spreading to wider cortex areas?",
                            "options": [
                                "The motor cortex and pituitary gland",
                                "Broca’s area and the insula",
                                "The entorhinal cortex and hippocampus"
                            ],
                            "answer": 2
                        },
                        {
                            "id": "end-check-2",
                            "q": "How do current Alzheimer’s treatments work?",
                            "options": [
                                "Some support acetylcholine to ease symptoms for a while, and newer ones target amyloid plaques, none is a cure",
                                "They replace damaged myelin wraps around every axon",
                                "They permanently cure the disease by dissolving tau tangles"
                            ],
                            "answer": 0
                        },
                        {
                            "id": "end-check-3",
                            "q": "What distinguishes amyloid plaques from tau tangles?",
                            "options": [
                                "Plaques are healthy support cells; tangles are neurotransmitters",
                                "Plaques build up between neurons; tangles form inside neurons",
                                "Plaques form inside neurons; tangles build up in the bloodstream"
                            ],
                            "answer": 1
                        }
                    ]
                }
            }
        }
    ]
};

    const PIN_COORDS = {
        hq: [[46, 30], [70, 38], [28, 48], [22, 78], [12, 42], [86, 72]],
        express: [[78, 32], [20, 34], [42, 52], [86, 44], [84, 62], [50, 86]],
        warehouse: [[22, 38], [30, 76], [58, 34], [78, 42], [34, 86]],
        scooter: [[32, 44], [52, 50], [22, 34], [80, 36], [68, 74], [84, 44]],
        emotion: [[64, 30], [32, 36], [14, 42], [40, 62], [16, 78], [84, 68]],
        library: [[30, 62], [18, 36], [54, 44], [28, 30], [32, 78], [78, 64], [72, 76]],
        ending: [[16, 48], [42, 32], [58, 32], [80, 32], [58, 52], [86, 72]]
    };

    const REGION_META = [
        { id: "hq", kicker: "Stop 1", name: "Brain HQ: Prefrontal Cortex" },
        { id: "express", kicker: "Stop 2", name: "Synaptic Express: The Electrical Message" },
        { id: "warehouse", kicker: "Stop 3", name: "Word Warehouse: Language Areas" },
        { id: "scooter", kicker: "Stop 4", name: "The Chemical Jump" },
        { id: "emotion", kicker: "Stop 5", name: "Emotion-Land: Alarm, Body, and Inner Feelings" },
        { id: "library", kicker: "Stop 6", name: "Data Library: Hippocampus" },
        { id: "ending", kicker: "Stop 7", name: "Back at Brain HQ: Alzheimer’s, and What Care Can Still Do" }
    ];

    const REGIONS = REGION_META.map(function (meta) {
        return {
            id: meta.id,
            kicker: meta.kicker,
            name: meta.name,
            slides: [],
            quiz: [],
            hotspots: [],
            pinCoords: PIN_COORDS[meta.id]
        };
    });

    let currentLevel = "";

    function quizKey(q) {
        return "quiz:" + currentLevel + ":" + q.id;
    }

    function applyLevelCopy(levelId) {
        const stops = TOUR_LEVELS.stops;
        REGIONS.forEach(function (region) {
            let stop = null;
            for (let i = 0; i < stops.length; i++) {
                if (stops[i].id === region.id) stop = stops[i];
            }
            if (!stop || !stop.levels[levelId]) return;
            const level = stop.levels[levelId];
            if (level.slides.length !== region.pinCoords.length) {
                console.error("Synaptic Express pin mismatch", region.id, levelId, level.slides.length, region.pinCoords.length);
            }
            region.kicker = stop.kicker || region.kicker;
            region.name = stop.name || region.name;
            region.slides = level.slides;
            region.quiz = level.quiz;
            region.hotspots = level.slides.map(function (slide, index) {
                const spot = region.pinCoords[index] || [50, 50];
                return {
                    id: slide.id,
                    name: slide.title,
                    x: spot[0],
                    y: spot[1],
                    slide: index
                };
            });
        });
        currentLevel = levelId;
    }

    const ART = "images/games/synaptic/";
    const SPRITE = "images/games/";
    const phoneMq = window.matchMedia("(max-width: 640px)");
    const reduceMq = window.matchMedia("(prefers-reduced-motion: reduce)");

    const SCENE_LABEL = {
        hq: "Painted Brain HQ station with screens and tangled vines",
        express: "Painted train on a wrapped rail, with sparks",
        warehouse: "Painted word warehouse with glowing word orbs",
        scooter: "Painted chemical jump with a ramp, bubbles, and receptors",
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
        hq: [],
        express: [
            { train: true, x: 46, y: 78, w: 42 }
        ],
        warehouse: [],
        scooter: [
            { train: true, x: 28, y: 58, w: 34 }
        ],
        emotion: [],
        library: [],
        ending: []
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
            item.quiz.forEach(function (q) { if (has(quizKey(q))) n += 1; });
        });
        return n;
    }

    function indexOf(id) {
        return REGIONS.findIndex(function (item) { return item.id === id; });
    }

    function quizDone(item) {
        return item.quiz.every(function (q) { return has(quizKey(q)); });
    }

    function unlocked(item) {
        const index = indexOf(item.id);
        if (index <= 0) return true;
        const prev = REGIONS[index - 1];
        return foundAll(prev) && quizDone(prev);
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
                : "Locked until the cards and Check before this stop are done";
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
        const checked = quizDone(region);
        const quizBtn = document.getElementById("quiz-btn");
        quizBtn.disabled = !ready;
        quizBtn.textContent = ready ? "Check" : "Check locked";
        const nextBtn = document.getElementById("next-btn");
        const hint = document.getElementById("board-hint");
        const index = indexOf(region.id);
        if (index >= REGIONS.length - 1) {
            nextBtn.textContent = "Mission report";
            nextBtn.disabled = riding || !checked;
        } else {
            nextBtn.textContent = "Board the Express";
            nextBtn.disabled = riding || !ready || !checked;
        }
        if (hint) {
            hint.hidden = !(ready && !checked);
            hint.textContent = "Answer the Check below to board the Express";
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
        const scooter = false;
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
                onComplete: function () { gsap.set(stage, { clearProps: "opacity, transform" }); }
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
        updateActions();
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
        const result = remember(quizKey(q), XP);
        feedback.style.background = "rgba(57, 255, 20, 0.15)";
        feedback.style.color = "#b7e38b";
        feedback.textContent = "Correct. " + xpNote(result, XP);
        document.querySelectorAll(".option").forEach(function (el) { el.disabled = true; });
        const next = document.getElementById("quiz-next");
        next.hidden = false;
        next.textContent = quizIndex < region.quiz.length - 1 ? "Next transmission" : (region.id === "ending" ? "Mission report" : "Back to the picture");
        next.focus();
    }

    function saveTourBadge() {
        if (P.isPreview() || !P.agentName()) return;
        try {
            const db = JSON.parse(localStorage.getItem("hq_users") || "{}");
            const name = P.agentName();
            if (db[name]) {
                db[name].synapticExpressBadge = true;
                localStorage.setItem("hq_users", JSON.stringify(db));
            }
        } catch (err) {}
        remember("badge:synaptic-express", 0);
    }

    function finish() {
        const totalQ = REGIONS.reduce(function (sum, item) { return sum + item.quiz.length; }, 0);
        document.getElementById("finish-copy").textContent =
            "You rode every stop. Cards read: " + discoveredCount() + " of " + hotspotTotal() +
            ". Checks saved: " + quizDoneCount() + " of " + totalQ +
            ". Alzheimer’s cannot be fixed by a button, a song, or a harder quiz. The mission that remains is care. The person you love is still there.";
        const badge = document.getElementById("finish-badge");
        if (badge) badge.hidden = false;
        saveTourBadge();
        show("finish");
        say("Mission accomplished. Badge earned: I survived the Synaptic Express.");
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
            if (region.quiz.every(function (q) { return has(quizKey(q)); })) finish();
            return;
        }
        if (!foundAll(region) || !quizDone(region)) return;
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

    function savedLevel() {
        try {
            const value = localStorage.getItem("synaptic-level");
            if (LEVEL_META[value]) return value;
        } catch (err) {}
        return "";
    }

    function paintLevelSwitch() {
        const buttons = document.querySelectorAll("#level-switch button");
        for (let i = 0; i < buttons.length; i++) {
            const on = buttons[i].getAttribute("data-level") === currentLevel;
            buttons[i].setAttribute("aria-pressed", on ? "true" : "false");
            buttons[i].classList.toggle("is-selected", on);
        }
    }

    function paintPicker() {
        const saved = savedLevel();
        const buttons = document.querySelectorAll("#level-picker .level-choice");
        for (let i = 0; i < buttons.length; i++) {
            const on = buttons[i].getAttribute("data-level") === saved;
            buttons[i].classList.toggle("is-saved", on);
            buttons[i].setAttribute("aria-pressed", on ? "true" : "false");
        }
        const note = document.getElementById("level-saved-note");
        if (!note) return;
        if (!saved) {
            note.hidden = true;
            return;
        }
        const meta = LEVEL_META[saved];
        note.hidden = false;
        note.textContent = "Last pick: " + meta.ages + " · " + meta.label + ". Cards you already read, and your XP, stay put.";
    }

    function refreshHotspotLabels() {
        if (!region) return;
        region.hotspots.forEach(function (hot, index) {
            const btn = document.querySelector("#scene-pins .hotspot[data-slide=\"" + index + "\"]");
            if (!btn) return;
            const name = btn.querySelector(".hot-name");
            if (name) name.textContent = hot.name;
            const found = has("found:" + hot.id);
            btn.setAttribute("aria-label", hot.name + (found ? ", card read" : ", open card"));
        });
    }

    function enterTour() {
        document.getElementById("level-picker").hidden = true;
        document.getElementById("tour-root").hidden = false;
        document.getElementById("level-switch").hidden = false;
        paintLevelSwitch();
    }

    function onLevelChosen(levelId) {
        if (!LEVEL_META[levelId] || riding) return;
        const picker = document.getElementById("level-picker");
        const entering = !picker.hidden;
        if (!entering && levelId === currentLevel) return;
        const sceneOn = !!(region && !sceneView.hidden);
        const quizOn = !!(region && !quizView.hidden);
        const finishOn = !finishView.hidden;
        const slideAt = slideIndex;
        const quizAt = quizIndex;
        applyLevelCopy(levelId);
        if (!P.isPreview()) {
            try { localStorage.setItem("synaptic-level", levelId); } catch (err) {}
        }
        paintLevelSwitch();
        paintPicker();
        if (entering) {
            enterTour();
            renderMap();
            return;
        }
        if (sceneOn) {
            refreshHotspotLabels();
            showSlide(slideAt);
            return;
        }
        if (quizOn) {
            quizIndex = Math.max(0, Math.min(quizAt, region.quiz.length - 1));
            renderQuiz();
            return;
        }
        if (finishOn) {
            finish();
            return;
        }
        renderMap();
    }

    function openExplore() {
        if (!region || !region.slides[slideIndex]) return;
        const slide = region.slides[slideIndex];
        const input = document.getElementById("pillar-chat-input");
        if (input) input.value = "Tell me more about " + slide.title + ".";
        if (typeof window.openMicrogliaChat === "function") {
            window.openMicrogliaChat();
            if (input) input.focus();
            return;
        }
        const launcher = document.getElementById("pillar-chat-btn");
        if (launcher) launcher.click();
        if (input) input.focus();
    }

    document.getElementById("level-picker").addEventListener("click", function (event) {
        const btn = event.target.closest("button[data-level]");
        if (btn) onLevelChosen(btn.getAttribute("data-level"));
    });
    document.getElementById("level-switch").addEventListener("click", function (event) {
        const btn = event.target.closest("button[data-level]");
        if (btn) onLevelChosen(btn.getAttribute("data-level"));
    });
    const exploreBtn = document.getElementById("explore-microglia");
    if (exploreBtn) exploreBtn.addEventListener("click", openExplore);

    if (P.isPreview()) {
        document.getElementById("preview-banner").hidden = false;
        document.getElementById("back-zone").href = "training-zone.html?preview=1";
        document.getElementById("finish-zone").href = "training-zone.html?preview=1";
        document.getElementById("footer-zone").href = "training-zone.html?preview=1";
    }
    const remembered = savedLevel();
    if (remembered) applyLevelCopy(remembered);
    paintPicker();
    window.BRAIN_TOUR_REGIONS = REGIONS;
})();
