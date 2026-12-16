const projects = [
  {
    "id": "aqua-jam",
    "title": "Aqua Jam",
    "desc": "A boat can only leave when every passenger matches its colour. I made overtaking impossible, so sending the wrong boat can bring the whole river to a stop.",
    "type": "Game",
    "status": "Shipped",
    "year": "2026",
    "tech": [],
    "steps": [
      [
        "Tap a boat",
        "The front boat in a line sets off around the channel."
      ],
      [
        "Swap riders",
        "At each dock, non-matching riders hop off and matching ones board."
      ],
      [
        "Fill and leave",
        "A boat full of one colour exits the loop."
      ],
      [
        "Avoid the jam",
        "Boats can't overtake, so order matters."
      ]
    ],
    "facts": [
      "35 levels across 4 themes",
      "Mystery boats and two-colour docks",
      "Roped boats and locked docks",
      "Next version of Color Water Trip"
    ],
    "stills": [
      "aqua-jam-0.webp",
      "aqua-jam-1.webp"
    ],
    "video": "aqua-jam.mp4",
    "url": "https://krushnachaudhary.github.io/portfolio/ai/aqua-jam",
    "links": []
  },
  {
    "id": "color-block-rush",
    "title": "Color Block Rush",
    "desc": "Each picture comes in two halves. To join them, you have to slide the blocks around a board that barely has room to move.",
    "type": "Game",
    "status": "Prototype",
    "year": "2026",
    "tech": [
      "HTML5",
      "Three.js"
    ],
    "platform": "HTML5",
    "steps": [
      [
        "Read the list",
        "The icons at the top show which pictures to complete."
      ],
      [
        "Slide a block",
        "Blocks move through open cells only."
      ],
      [
        "Join the halves",
        "Bring two matching halves together and the picture is completed."
      ],
      [
        "Clear the list",
        "Complete every picture to finish the level."
      ],
      [
        "Prototype",
        "I built the scene in Three.js, added a level editor and recorded a gameplay ad with Ad Studio."
      ]
    ],
    "facts": [
      "Built on the H5 prototype framework",
      "Own Three.js scene",
      "Level editor included",
      "Gameplay ad made with Ad Studio"
    ],
    "stills": [
      "color-block-rush-0.webp",
      "color-block-rush-1.webp"
    ],
    "video": "color-block-rush.mp4",
    "url": "https://krushnachaudhary.github.io/portfolio/ai/color-block-rush",
    "links": []
  },
  {
    "id": "lift-off",
    "title": "Gift Stack",
    "desc": "Matching parcels jump onto a neighbouring stack. Get ten together and a balloon carries them away, freeing space for the next delivery.",
    "type": "Game",
    "status": "Prototype",
    "year": "2026",
    "tech": [],
    "steps": [
      [
        "Place a stack",
        "Drag a parcel stack onto an empty pallet."
      ],
      [
        "Neighbours hop",
        "Matching neighbours jump on, chaining combos."
      ],
      [
        "Lift off",
        "A balloon lifts ten matching parcels off the board. Each one counts towards that colour’s target."
      ],
      [
        "Fill every quota",
        "Win before the dock fills up."
      ]
    ],
    "facts": [
      "Chain combos",
      "Unique dock shape per level",
      "Taped crates, tarps, conveyor, padlocks",
      "6 levels"
    ],
    "stills": [
      "lift-off-0.webp",
      "lift-off-1.webp"
    ],
    "video": "lift-off.mp4",
    "url": "https://krushnachaudhary.github.io/portfolio/ai/lift-off",
    "links": []
  },
  {
    "id": "pack-it-shut",
    "title": "Pack It Shut!",
    "desc": "I fixed the order of the packing queue. Every item fits, but only if you leave the right gap for the last one.",
    "type": "Game",
    "status": "Prototype",
    "year": "2026",
    "tech": [],
    "steps": [
      [
        "See the queue",
        "Items arrive in a fixed, visible order."
      ],
      [
        "Drag to place",
        "A glow previews where each item will fit."
      ],
      [
        "Plan ahead",
        "Every level packs exactly, so leave room for later items."
      ],
      [
        "Shut the case",
        "Pack everything before an item has nowhere to go."
      ]
    ],
    "facts": [
      "Exact-fit levels",
      "Placement glow preview",
      "Cases from 3×3 to 6×5",
      "Plush 3D illustrated items",
      "6 trips"
    ],
    "stills": [
      "pack-it-shut-0.webp",
      "pack-it-shut-1.webp"
    ],
    "video": "pack-it-shut.mp4",
    "url": "https://krushnachaudhary.github.io/portfolio/ai/pack-it-shut",
    "links": []
  },
  {
    "id": "float-out",
    "title": "Float Out",
    "desc": "I used a particle simulation so the water responds as you pull pins and turn valves. The goal is to float a duck all the way to the exit.",
    "type": "Game",
    "status": "Prototype",
    "year": "2026",
    "tech": [],
    "steps": [
      [
        "Pull pins",
        "Gold pins hold the water back in each glass tank."
      ],
      [
        "Turn valves",
        "Valve wheels route the flow between tanks."
      ],
      [
        "Float the duck",
        "Water lifts the rubber duck up to its door."
      ],
      [
        "Out to the pond",
        "The duck rides a gush of water out into the pond."
      ]
    ],
    "facts": [
      "Real-time particle water",
      "Chutes, U-tubes, drains, sponge, falling crate",
      "Two-duck finale",
      "6 levels"
    ],
    "stills": [
      "float-out-0.webp",
      "float-out-1.webp"
    ],
    "video": "float-out.mp4",
    "url": "https://krushnachaudhary.github.io/portfolio/ai/float-out",
    "links": []
  },
  {
    "id": "paint-by-logic",
    "title": "Paint by Logic",
    "desc": "Every rectangle has to cover as many cells as its number. Each solution reveals a little more of the painting.",
    "type": "Game",
    "status": "Shipped",
    "year": "2026",
    "tech": [],
    "steps": [
      [
        "Read the numbers",
        "Each number is the area its rectangle must cover."
      ],
      [
        "Drag rectangles",
        "Each rectangle holds exactly one number."
      ],
      [
        "Paint the art",
        "Every correct rectangle reveals part of the painting."
      ],
      [
        "Beat the clock",
        "Tap mistakes back out, or use a hint bulb."
      ]
    ],
    "facts": [
      "Painting revealed piece by piece",
      "Hint bulb solves one number",
      "Timed levels",
      "25 levels, Pip the penguin mascot"
    ],
    "stills": [
      "paint-by-logic-0.webp",
      "paint-by-logic-1.webp"
    ],
    "video": "paint-by-logic.mp4",
    "url": "https://krushnachaudhary.github.io/portfolio/ai/paint-by-logic",
    "links": []
  },
  {
    "id": "puzzles-and-cats",
    "title": "Puzzles & Cats",
    "desc": "I built the shop, economy and live event systems for a match-three game about collecting cats.",
    "type": "Game",
    "status": "Shipped",
    "studio": "Kwalee",
    "year": "2024",
    "tech": [
      "Unity",
      "LiveOps",
      "Meta-Systems",
      "Mobile"
    ],
    "platform": "Unity",
    "steps": [
      [
        "",
        "Built the shop, economy and player progression systems"
      ],
      [
        "",
        "Built procedural logic for content generation"
      ],
      [
        "",
        "Created LiveOps pipelines using remote-configurable data"
      ],
      [
        "",
        "Enabled safe, no-build updates for live game changes"
      ],
      [
        "",
        "Reduced deployment risk and accelerated feature iteration"
      ]
    ],
    "facts": [
      "Cat collection & upgrades",
      "Match-3 puzzle gameplay",
      "LiveOps content updates",
      "Economy & shop systems"
    ],
    "stills": [
      "puzzles-and-cats-0.webp"
    ],
    "video": null,
    "url": "https://krushnachaudhary.github.io/portfolio/project/puzzles-and-cats",
    "links": []
  },
  {
    "id": "mix-jam",
    "title": "Mix Jam",
    "desc": "Slide two half tanks together to fill them. Mixing the primary colours lets you make the orange, green and purple tanks the level asks for.",
    "type": "Game",
    "status": "Prototype",
    "year": "2026",
    "tech": [],
    "steps": [
      [
        "Slide tanks",
        "Push half-filled tanks across the board."
      ],
      [
        "Fill or mix",
        "Same colours fill up. Two primaries pour into their mix."
      ],
      [
        "Lid and exit",
        "A full tank is lidded and leaves through its colour's door."
      ],
      [
        "Beat the clock",
        "Clear the board before time runs out, with Freeze and Hammer."
      ]
    ],
    "facts": [
      "Live fluid paint mixing",
      "Orange, green and purple mixes",
      "Freeze and Hammer tools",
      "6 levels"
    ],
    "stills": [
      "mix-jam-0.webp",
      "mix-jam-1.webp"
    ],
    "video": "mix-jam.mp4",
    "url": "https://krushnachaudhary.github.io/portfolio/ai/mix-jam",
    "links": []
  },
  {
    "id": "grid-filler",
    "title": "Grid Filler: Shikaku Tiles",
    "desc": "I built the grid and level tools for a logic puzzle where each clue gives the area of a rectangle.",
    "type": "Game",
    "status": "Shipped",
    "studio": "Kwalee",
    "year": "2024",
    "tech": [
      "Unity",
      "Puzzle",
      "Mobile",
      "Level Tools"
    ],
    "platform": "Unity",
    "steps": [
      [
        "",
        "Owned core gameplay logic and grid-filling mechanics"
      ],
      [
        "",
        "Built level editor tools for the design team"
      ],
      [
        "",
        "Developed meta-systems for progression and rewards"
      ],
      [
        "",
        "Optimized grid performance and visual feedback"
      ],
      [
        "",
        "Implemented spin-the-wheel reward system"
      ]
    ],
    "facts": [
      "1000+ handcrafted levels",
      "Daily puzzle challenges",
      "Competitive leaderboards",
      "Clean, satisfying UX"
    ],
    "stills": [
      "grid-filler-0.webp"
    ],
    "video": null,
    "url": "https://krushnachaudhary.github.io/portfolio/project/grid-filler",
    "links": [
      [
        "App Store",
        "https://apps.apple.com/vn/app/grid-filler-shikaku-tiles/id6756872108"
      ]
    ]
  },
  {
    "id": "dominoes-logic",
    "title": "Dominoes Logic",
    "desc": "I worked on the dynamic grid, level tools and first-time player experience for this domino puzzle.",
    "type": "Game",
    "status": "Shipped",
    "studio": "Kwalee",
    "year": "2024",
    "tech": [
      "Unity",
      "Puzzle",
      "Level Editor",
      "Analytics"
    ],
    "platform": "Unity",
    "steps": [
      [
        "",
        "Developed dynamic grid generation system for puzzle layouts"
      ],
      [
        "",
        "Built custom Level Editor tools for the design team"
      ],
      [
        "",
        "Implemented FTUE (First Time User Experience) flow"
      ],
      [
        "",
        "Owned full UI/UX design and implementation"
      ],
      [
        "",
        "Integrated comprehensive analytics for player behavior tracking"
      ]
    ],
    "facts": [
      "Number-matching puzzles",
      "Domino tile mechanics",
      "Dynamic level generation",
      "Clean, minimal design"
    ],
    "stills": [
      "dominoes-logic-0.webp"
    ],
    "video": null,
    "url": "https://krushnachaudhary.github.io/portfolio/project/dominoes-logic",
    "links": [
      [
        "Google Play",
        "https://play.google.com/store/apps/details?id=com.kwalee.dominodrop"
      ]
    ]
  },
  {
    "id": "pour-art",
    "title": "Pour Art",
    "desc": "Pour paint in the right sequence to get the pattern in the cup. Then watch the colours marble together on the canvas.",
    "type": "Game",
    "status": "Prototype",
    "year": "2026",
    "tech": [],
    "steps": [
      [
        "Read the cup",
        "The cup asks for colours in a set order."
      ],
      [
        "Tap bottles",
        "Correct colours pour. Others wait on a 5-slot rack."
      ],
      [
        "Marble the canvas",
        "Each colour lands as live marbling paint."
      ],
      [
        "Reveal",
        "After the last cup, the marble becomes a hidden picture."
      ]
    ],
    "facts": [
      "Live marbling paint",
      "5-slot holding rack",
      "Hidden-picture reveal",
      "6 levels: heart, tulip, strawberry, sailboat, fish, sunrise"
    ],
    "stills": [
      "pour-art-0.webp"
    ],
    "video": null,
    "url": "https://krushnachaudhary.github.io/portfolio/ai/pour-art",
    "links": []
  },
  {
    "id": "glass-and-light",
    "title": "Glass & Light",
    "desc": "I wanted every piece of the puzzle to change the light. Removing the last rivet drops the glass and lets the sun through.",
    "type": "Game",
    "status": "Prototype",
    "year": "2026",
    "tech": [],
    "steps": [
      [
        "Tap a rivet",
        "Only uncovered rivets can be removed."
      ],
      [
        "Sort by colour",
        "Rivets fly to their lantern, or to one of five holders."
      ],
      [
        "Shatter panes",
        "A pane with no rivets falls and lets sunlight in."
      ],
      [
        "Light restored",
        "Clear every rivet before the holders fill."
      ]
    ],
    "facts": [
      "Shattering glass panes",
      "Light restoration reveal",
      "5 overflow holders",
      "6 levels, Morning Chapel to Great West Window"
    ],
    "stills": [
      "glass-and-light-0.webp",
      "glass-and-light-1.webp"
    ],
    "video": "glass-and-light.mp4",
    "url": "https://krushnachaudhary.github.io/portfolio/ai/glass-and-light",
    "links": []
  },
  {
    "id": "planetation",
    "title": "Planetation",
    "desc": "I built a driving prototype on a tiny planet. The road curves away under the car as it winds through the village.",
    "type": "Game",
    "status": "Prototype",
    "year": "2024",
    "tech": [
      "H5 Game Builder",
      "Level Lab",
      "Three.js"
    ],
    "platform": "H5 Game Builder",
    "steps": [
      [
        "Prompt",
        "H5 Game Builder produced the first drivable tiny planet."
      ],
      [
        "Courses",
        "Level Lab built the course and level progression."
      ],
      [
        "Drive the curve",
        "The car follows the planet's curved 3D surface."
      ],
      [
        "Iterate",
        "Still in active development."
      ]
    ],
    "facts": [
      "Tiny-planet driving mechanic",
      "Curved-surface 3D navigation",
      "Village-road race courses"
    ],
    "stills": [
      "planetation-0.webp"
    ],
    "video": null,
    "url": "https://krushnachaudhary.github.io/portfolio/ai/planetation",
    "links": []
  },
  {
    "id": "paint-paws",
    "title": "Paint Paws",
    "desc": "A toy cat changes colour each time it crosses a paint puddle. The challenge is getting every cat home in the right colour.",
    "type": "Game",
    "status": "Prototype",
    "year": "2026",
    "tech": [],
    "steps": [
      [
        "Tap a cat",
        "It runs straight ahead until something stops it."
      ],
      [
        "Through the paint",
        "Puddles change its colour, and colours mix."
      ],
      [
        "Find the door",
        "Each cat must exit through its exact colour."
      ],
      [
        "Keep your hearts",
        "Walls, collisions and wrong doors cost one of 3 hearts."
      ]
    ],
    "facts": [
      "Colour mixing on the move",
      "Paint climbing the fur",
      "Coloured paw prints",
      "Single-room demo"
    ],
    "stills": [
      "paint-paws-0.webp"
    ],
    "video": null,
    "url": "https://krushnachaudhary.github.io/portfolio/ai/paint-paws",
    "links": []
  },
  {
    "id": "animal-park",
    "title": "Animal Park",
    "desc": "I had a working puzzle in one session with H5 Game Builder and Level Lab. In the finished game, each animal needs a matching train car and the carousel can only hold so many waiting passengers.",
    "type": "Game",
    "status": "Shipped",
    "year": "2024",
    "tech": [
      "H5 Game Builder",
      "Level Lab",
      "HTML5"
    ],
    "platform": "H5 Game Builder",
    "steps": [
      [
        "One-line prompt",
        "H5 Game Builder turned the idea into a playable build in one session."
      ],
      [
        "Tune levels",
        "Level Lab generated and balanced the difficulty curve."
      ],
      [
        "Prove the fun",
        "The prototype was played and validated."
      ],
      [
        "Ship",
        "Taken forward to a full release on Google Play."
      ]
    ],
    "facts": [
      "Live on Google Play",
      "Same-day AI prototype",
      "Colour-matching sort puzzle",
      "Carousel jam-avoidance mechanic"
    ],
    "stills": [
      "animal-park-0.webp",
      "animal-park-1.webp",
      "animal-park-2.webp"
    ],
    "video": null,
    "url": "https://krushnachaudhary.github.io/portfolio/ai/animal-park",
    "links": [
      [
        "Google Play",
        "https://play.google.com/store/apps/details?id=com.pocketspark.animalpark&hl=en"
      ]
    ]
  },
  {
    "id": "number-puzzle-blocks",
    "title": "Number Puzzle Blocks",
    "desc": "I tried the same rectangle puzzle as Paint by Logic with a different reward. The finished picture is made of glossy beads.",
    "type": "Game",
    "status": "Shipped",
    "year": "2026",
    "tech": [],
    "steps": [
      [
        "Read the numbers",
        "Each number is the area its rectangle must cover."
      ],
      [
        "Drag rectangles",
        "Each rectangle holds exactly one number."
      ],
      [
        "Fill with beads",
        "Correct rectangles fill with raised 3D beads."
      ],
      [
        "Bead picture",
        "A solved level becomes a pixel-art bead image."
      ]
    ],
    "facts": [
      "Shiny raised 3D beads",
      "Pixel-art picture reveal",
      "Same rules as Paint by Logic",
      "25 levels"
    ],
    "stills": [
      "number-puzzle-blocks-0.webp"
    ],
    "video": null,
    "url": "https://krushnachaudhary.github.io/portfolio/ai/number-puzzle-blocks",
    "links": []
  },
  {
    "id": "sushi-stampede",
    "title": "Sushi Stampede",
    "desc": "I built a lunch rush prototype in Unity in about two hours, using Codex to work in the editor.",
    "type": "Game",
    "status": "Prototype",
    "year": "2026",
    "tech": [
      "Unity",
      "Unity CLI",
      "Codex",
      "Agent Skills"
    ],
    "platform": "Unity",
    "steps": [
      [
        "Prompt the idea",
        "Codex plans how to carry, balance and serve dishes before the timer runs out."
      ],
      [
        "Drive the Editor",
        "Unity CLI lets the agent build scenes and iterate on the running game."
      ],
      [
        "Design pass",
        "Design skills restyle the home screen, HUD and results."
      ],
      [
        "Cut the trailer",
        "A video-editor skill assembles the hook, pacing and reveal."
      ]
    ],
    "facts": [
      "Built in ~2 hours",
      "Agent-driven Unity Editor",
      "Full UI redesign",
      "Trailer cut in-session",
      "6.2K post impressions"
    ],
    "stills": [
      "sushi-stampede-0.webp"
    ],
    "video": null,
    "url": "https://krushnachaudhary.github.io/portfolio/ai/sushi-stampede",
    "links": []
  },
  {
    "id": "mosslight",
    "title": "Mosslight",
    "desc": "I built the models and animations for this 3D action prototype and explored how to keep them consistent as the game grew.",
    "type": "Game",
    "status": "Prototype",
    "year": "2026",
    "tech": [
      "Unity",
      "Unity CLI",
      "Codex",
      "Taskkeel"
    ],
    "platform": "Unity",
    "steps": [
      [
        "Design doc",
        "Core rules and fantasy written once as project decisions."
      ],
      [
        "Taskkeel memory",
        "Decisions and evidence persist across fresh AI sessions."
      ],
      [
        "Build",
        "Unity CLI + Codex turn the rules into combat and level layout."
      ],
      [
        "Polish",
        "Custom models and animations, then iteration toward a full game."
      ]
    ],
    "facts": [
      "All models & animations from scratch",
      "Single shared-chakram weapon",
      "Design rules persisted across sessions",
      "First playable"
    ],
    "stills": [
      "mosslight-0.webp"
    ],
    "video": null,
    "url": "https://krushnachaudhary.github.io/portfolio/ai/mosslight",
    "links": []
  },
  {
    "id": "sunset-circuit",
    "title": "Sunset Circuit",
    "desc": "I used a coastal arcade racer to test which parts of my Unity workflow I could reuse on the next game.",
    "type": "Game",
    "status": "Prototype",
    "year": "2026",
    "tech": [
      "Unity",
      "Codex"
    ],
    "platform": "Unity",
    "steps": [
      [
        "One prompt",
        "Codex produces a drivable starting point."
      ],
      [
        "Iterate",
        "Coastal track, drift handling and camera tuned in Unity."
      ],
      [
        "Extract",
        "Reusable systems pulled out into the framework."
      ],
      [
        "Next build",
        "The framework is tested again on the next game."
      ]
    ],
    "facts": [
      "Coastal run track",
      "Arcade drift handling",
      "Framework test bed"
    ],
    "stills": [
      "sunset-circuit-0.webp"
    ],
    "video": null,
    "url": "https://krushnachaudhary.github.io/portfolio/ai/sunset-circuit",
    "links": []
  },
  {
    "id": "pressureglass-taskkeel",
    "title": "Pressureglass × Taskkeel",
    "desc": "I built Taskkeel to coordinate three agents on a Unity game. When one changed the checkpoint UI, the tool flagged the earlier check as out of date and identified the file that had changed.",
    "type": "Game",
    "status": "Prototype",
    "year": "2026",
    "tech": [
      "Unity",
      "C#",
      "Codex",
      "Claude",
      "Taskkeel CLI"
    ],
    "platform": "Unity",
    "steps": [
      [
        "Shared brief",
        "I put the game rules, decisions and task owners in one place."
      ],
      [
        "Parallel work",
        "Gameplay, art and UI each had their own tasks and dependencies."
      ],
      [
        "Handoff",
        "The next session could see what changed, what was checked and what needed attention."
      ],
      [
        "Recheck",
        "The previous UI result stayed on record, but could no longer count as evidence for the changed build."
      ]
    ],
    "facts": [
      "Built from a single prompt",
      "6 enemies, 2 enemy types",
      "3-hit combos + perfect-dodge counter",
      "STALE detection on changed source",
      "Model-independent workflow"
    ],
    "stills": [
      "pressureglass-taskkeel-0.webp",
      "pressureglass-taskkeel-1.webp",
      "pressureglass-taskkeel-2.webp"
    ],
    "video": null,
    "url": "https://krushnachaudhary.github.io/portfolio/ai/pressureglass-taskkeel",
    "links": []
  },
  {
    "id": "looper",
    "title": "Looper",
    "desc": "I led Looper’s move into hybrid casual games, working on the economy and features that give players reasons to return.",
    "type": "Game",
    "status": "Shipped",
    "studio": "Kwalee",
    "year": "2024",
    "tech": [
      "Unity",
      "Hybrid-Casual",
      "Retention",
      "Economy"
    ],
    "platform": "Unity",
    "steps": [
      [
        "",
        "Led strategic transition from Hyper-casual to Hybrid-casual model"
      ],
      [
        "",
        "Implemented retention features to increase player engagement"
      ],
      [
        "",
        "Created designer-facing economy structures"
      ],
      [
        "",
        "Built meta-progression systems to drive LTV"
      ],
      [
        "",
        "Balanced casual accessibility with meaningful depth"
      ]
    ],
    "facts": [
      "10Cr+ downloads",
      "Musical rhythm gameplay",
      "Timing-based puzzles",
      "Hybrid-casual meta"
    ],
    "stills": [
      "looper-0.webp"
    ],
    "video": null,
    "url": "https://krushnachaudhary.github.io/portfolio/project/looper",
    "links": [
      [
        "Google Play",
        "https://play.google.com/store/apps/details?id=com.kwalee.looper"
      ]
    ]
  },
  {
    "id": "boarding-rush",
    "title": "Boarding Rush",
    "desc": "I built dynamic grids and level tools for a puzzle about getting passengers onto the right boats.",
    "type": "Game",
    "status": "Shipped",
    "studio": "Kwalee",
    "year": "2024",
    "tech": [
      "Unity",
      "Puzzle",
      "Level Editor",
      "Analytics"
    ],
    "platform": "Unity",
    "steps": [
      [
        "",
        "Developed dynamic grid generation system for varied puzzle layouts"
      ],
      [
        "",
        "Built custom Level Editor tools for the design team"
      ],
      [
        "",
        "Implemented FTUE (First Time User Experience) flow"
      ],
      [
        "",
        "Owned full UI/UX design and implementation"
      ],
      [
        "",
        "Integrated comprehensive analytics for player behavior tracking"
      ]
    ],
    "facts": [
      "Hex-grid puzzle mechanics",
      "Color-matching gameplay",
      "Dynamic level generation",
      "Relaxing beach theme"
    ],
    "stills": [
      "boarding-rush-0.webp"
    ],
    "video": null,
    "url": "https://krushnachaudhary.github.io/portfolio/project/boarding-rush",
    "links": [
      [
        "Google Play",
        "https://play.google.com/store/apps/details?id=com.kwalee.boardingrush"
      ]
    ]
  },
  {
    "id": "rann-bhumi",
    "title": "Rann Bhumi",
    "desc": "I worked on the character classes, performance and multiplayer networking for a five-a-side game inspired by Kurukshetra.",
    "type": "Game",
    "status": "Prototype",
    "studio": "Totality Corp",
    "year": "2021–2023",
    "tech": [
      "Unity",
      "Photon PUN 2",
      "Combat",
      "Multiplayer"
    ],
    "platform": "Unity",
    "steps": [
      [
        "",
        "Developed class-based weapons for 5 unique character classes"
      ],
      [
        "",
        "Built killstreak system inspired by Call of Duty using Indian godly weapons"
      ],
      [
        "",
        "Implemented Photon PUN 2 networking with authoritative server logic"
      ],
      [
        "",
        "Handled state synchronization for real-time multiplayer"
      ],
      [
        "",
        "Optimized gameplay to maintain 60 FPS on mid-range devices"
      ]
    ],
    "facts": [
      "5v5 multiplayer combat",
      "Mythological theme & weapons",
      "Class-based fighting styles",
      "Killstreak reward systems",
      "60 FPS mobile performance"
    ],
    "stills": [
      "rann-bhumi-0.webp"
    ],
    "video": null,
    "url": "https://krushnachaudhary.github.io/portfolio/project/rann-bhumi",
    "links": []
  },
  {
    "id": "monster-mayhem",
    "title": "Monster Mayhem",
    "desc": "I worked on a cooperative game where players defend the Taj Mahal against waves of zombies.",
    "type": "Game",
    "status": "Prototype",
    "studio": "Totality Corp",
    "year": "2021–2023",
    "tech": [
      "Unity",
      "Photon PUN 2",
      "AI",
      "Co-op"
    ],
    "platform": "Unity",
    "steps": [
      [
        "",
        "Developed game features, gameplay mechanics, and premise for a new tower defense experience"
      ],
      [
        "",
        "Modelled and wrote the game design document"
      ],
      [
        "",
        "Integrated Photon PUN 2 multiplayer system"
      ],
      [
        "",
        "Developed minions, mini-bosses, and bosses with unique behavior and attack patterns"
      ],
      [
        "",
        "Formulated dynamic wave system that scales with player count"
      ]
    ],
    "facts": [
      "Co-op zombie defense",
      "Dynamic wave scaling",
      "Boss & mini-boss fights",
      "75% FPS optimization"
    ],
    "stills": [
      "monster-mayhem-0.webp"
    ],
    "video": null,
    "url": "https://krushnachaudhary.github.io/portfolio/project/monster-mayhem",
    "links": []
  },
  {
    "id": "rummy-3d",
    "title": "Rummy 3D",
    "desc": "I worked on multiplayer rules and matchmaking for a 3D version of Rummy.",
    "type": "Game",
    "status": "Prototype",
    "studio": "Totality Corp",
    "year": "2021–2023",
    "tech": [
      "Unity",
      "Unity Relay",
      "NFT",
      "Multiplayer"
    ],
    "platform": "Unity",
    "steps": [
      [
        "",
        "Developed the NFT avatar spawning system"
      ],
      [
        "",
        "Ensured compatibility with various NFT standards"
      ],
      [
        "",
        "Designed and implemented core 3D Rummy gameplay mechanics"
      ],
      [
        "",
        "Utilized Unity Relay and Lobby system for reliable multiplayer"
      ],
      [
        "",
        "Implemented matchmaking for friends and random players"
      ]
    ],
    "facts": [
      "NFT avatar integration",
      "Real-time multiplayer",
      "Friend & random matchmaking",
      "Pay-to-earn rewards"
    ],
    "stills": [
      "rummy-3d-0.webp"
    ],
    "video": null,
    "url": "https://krushnachaudhary.github.io/portfolio/project/rummy-3d",
    "links": []
  },
  {
    "id": "mini-golf",
    "title": "Mini Golf",
    "desc": "I built this multiplayer game solo on Roblox, including the ball physics, networking and interface. It reached over 58,000 unique plays.",
    "type": "Game",
    "status": "Shipped",
    "studio": "Totality Corp",
    "year": "2020–2021",
    "tech": [
      "Roblox",
      "Lua",
      "Multiplayer",
      "Physics"
    ],
    "platform": "Roblox Studio",
    "steps": [
      [
        "",
        "Solo-developed the entire game from scratch"
      ],
      [
        "",
        "Built custom physics system for ball movement"
      ],
      [
        "",
        "Implemented multiplayer networking and lobbies"
      ],
      [
        "",
        "Designed and built 5 unique course levels"
      ],
      [
        "",
        "Created all UI and audio integration"
      ]
    ],
    "facts": [
      "58K+ unique plays",
      "5 unique course designs",
      "Multiplayer competition",
      "Stylized visuals"
    ],
    "stills": [
      "mini-golf-0.webp"
    ],
    "video": null,
    "url": "https://krushnachaudhary.github.io/portfolio/project/mini-golf",
    "links": []
  },
  {
    "id": "sweet60",
    "title": "Sweet60",
    "desc": "A game can feel smooth on my desk and stutter on a phone. I built Sweet60 to find the moment it slows down and check whether a code change actually helps.",
    "type": "Tool",
    "status": "Developer tool",
    "year": "2026",
    "platform": "Android · H5",
    "tech": [
      "JavaScript",
      "Node.js",
      "Three.js",
      "Chrome DevTools Protocol",
      "MCP"
    ],
    "steps": [
      [
        "Record.",
        "I play a level on Android and mark the hitch. Sweet60 saves my inputs and tracks frame timing, loading and memory."
      ],
      [
        "Find the cause.",
        "In this example the game draws each marble separately. I can send the evidence to a coding agent and ask it to draw matching marbles together."
      ],
      [
        "Replay.",
        "Sweet60 repeats the same taps on the same phone. The optional fix loop also checks screenshots, game state and new errors before it keeps an improvement."
      ]
    ],
    "facts": [
      "The screenshots show the real interface with illustrative data for a fictional game.",
      "Supports web games running in Android Chrome or a debuggable WebView."
    ],
    "stills": [
      "sweet60-play.webp",
      "sweet60-results.webp",
      "sweet60-agent.webp",
      "sweet60-table.webp"
    ],
    "links": []
  },
  {
    "id": "ad-studio",
    "title": "Ad Studio",
    "desc": "I built Ad Studio to capture real gameplay with precise timing. Once I approve a video, I can turn it into a playable ad in under ten minutes and export it for 11 networks.",
    "type": "Tool",
    "status": "Prototype",
    "year": "2026",
    "tech": [
      "Claude Code",
      "Cursor",
      "Sensor Tower",
      "ComfyUI",
      "Node.js"
    ],
    "platform": "Three.js",
    "steps": [
      [
        "Scout",
        "I look for similar games on Sensor Tower and check which ads keep running. I use impression share and days live to narrow the list."
      ],
      [
        "Measure",
        "I break the ad down by opening move, timing, camera, captions and sound."
      ],
      [
        "Record",
        "Ad Studio plays through several levels off camera. I pick the best take and record it with frame-by-frame timing."
      ],
      [
        "Check",
        "I compare the recording with the reference, then run a separate review before export."
      ]
    ],
    "facts": [
      "Proven ads scouted on Sensor Tower",
      "4 ad kinds: clone, remix, cinematic, bad player",
      "Playable ad from the finished video ad in under 10 minutes",
      "Playable exported for 11 ad networks, each checked against its rules",
      "Frame-exact 1080x1920 capture"
    ],
    "stills": [
      "ad-studio-0.webp",
      "ad-studio-1.webp"
    ],
    "video": "ad-studio.mp4",
    "url": "https://krushnachaudhary.github.io/portfolio/ai/ad-studio",
    "links": [],
    "demo": "ad-studio-reel.mp4"
  },
  {
    "id": "level-decoder",
    "title": "Level Decoder",
    "desc": "I built Level Decoder to see the difficulty curve and the first appearance of each mechanic without playing every level. The demo covers 400 levels in under a minute.",
    "type": "Tool",
    "status": "Prototype",
    "year": "2026",
    "tech": [
      "Claude Code",
      "Cursor",
      "Python",
      "Sensor Tower"
    ],
    "steps": [
      [
        "Choose a build",
        "I can inspect an APK, XAPK or APKS file locally without running the game."
      ],
      [
        "Decode",
        "Level Decoder reads the game data and reconstructs the levels."
      ],
      [
        "Read",
        "I line up the difficulty curve with new mechanics, boosters and ad breaks to see what changed."
      ],
      [
        "Compare",
        "I can put two builds or two level sets side by side and see exactly which levels changed."
      ]
    ],
    "facts": [
      "400 levels decoded in the demo",
      "Sensor Tower revenue and download estimates",
      "Under 1 minute from APK to dashboard",
      "Unity and H5 web-wrapped games",
      "Finds A/B level sets inside one build"
    ],
    "stills": [
      "level-decoder-0.webp"
    ],
    "video": "level-decoder.mp4",
    "url": "https://krushnachaudhary.github.io/portfolio/ai/level-decoder",
    "links": [],
    "demo": "level-decoder-reel.mp4"
  },
  {
    "id": "h5-game-builder",
    "title": "H5 Game Builder",
    "desc": "This version of my game builder takes an idea through a playable HTML5 build and a browser playtest. I give the review agent its own brief so it can spot issues the builder missed.",
    "type": "Tool",
    "status": "Open Source",
    "year": "2026",
    "tech": [
      "Claude Code",
      "Cursor",
      "Copilot CLI",
      "Phaser",
      "Three.js"
    ],
    "platform": "Three.js",
    "steps": [
      [
        "Plan",
        "I decide which tasks depend on each other and what the first playable build needs to prove."
      ],
      [
        "Build",
        "I use the same game brief for the art, level design and asset preparation work."
      ],
      [
        "Check",
        "A browser playtest checks the build. I also use a separate review of the brief and screenshots."
      ],
      [
        "Fix and replay",
        "I check the same moves after a change, then play the build myself to judge the feel."
      ]
    ],
    "facts": [
      "7 specialist agents",
      "Single .html output",
      "Lint gate + browser QA",
      "45-bug fix catalog",
      "Phaser 2D or Three.js 3D"
    ],
    "stills": [
      "h5-game-builder-0.webp",
      "h5-game-builder-1.webp"
    ],
    "video": null,
    "url": "https://krushnachaudhary.github.io/portfolio/ai/h5-game-builder",
    "links": [
      [
        "Website",
        "https://krushnachaudhary.github.io/h5-game-builder-skill/"
      ],
      [
        "GitHub",
        "https://github.com/KrushnaChaudhary/h5-game-builder-skill"
      ],
      [
        "npm",
        "https://www.npmjs.com/package/@krackzzz/h5-game-builder"
      ]
    ]
  },
  {
    "id": "h5-prototype-framework",
    "title": "H5 Prototype Framework",
    "desc": "I kept rebuilding the same menus, save systems and game flow. Now I can plug those into a new prototype and get straight to the mechanic.",
    "type": "Tool",
    "status": "Prototype",
    "year": "2026",
    "tech": [
      "HTML5",
      "Three.js",
      "JavaScript"
    ],
    "platform": "HTML5",
    "steps": [
      [
        "Set up",
        "Pick 2D or 3D, game feel, intensity, UI style and modules. Unused parts are removed."
      ],
      [
        "Build the mechanic",
        "Only the core loop is new. The flow around it already works."
      ],
      [
        "Plug in metas",
        "Boosters, reward bar and event popups are added as modules."
      ],
      [
        "Ship a build",
        "One command packs levels and art into a shareable build."
      ]
    ],
    "facts": [
      "Full game flow out of the box",
      "7 game feels at 3 intensities",
      "Plug-in meta modules and event popups",
      "Ads and analytics hooks",
      "Universal level editor"
    ],
    "stills": [
      "h5-prototype-framework-0.webp"
    ],
    "video": null,
    "url": "https://krushnachaudhary.github.io/portfolio/ai/h5-prototype-framework",
    "links": []
  },
  {
    "id": "device-tiers",
    "title": "Device Tiers",
    "desc": "I built a profiler that adjusts visual quality to suit the phone running the game. I use frame times to check whether the device can sustain a setting.",
    "type": "Tool",
    "status": "Prototype",
    "year": "2026",
    "tech": [
      "JavaScript",
      "WebGL",
      "Three.js"
    ],
    "platform": "Three.js",
    "steps": [
      [
        "Classify",
        "Read the GPU at load and sort the phone into low, mid or high."
      ],
      [
        "Apply",
        "Cap render resolution per tier and pick each effect's value for that tier."
      ],
      [
        "Monitor",
        "Watch frame time during play and step down a tier if it runs slow."
      ],
      [
        "Verify",
        "On-device readout of tier and fps, with a forced tier for testing."
      ]
    ],
    "facts": [
      "3 quality tiers from one build",
      "GPU classification at load",
      "Runtime step-down when the median frame passes 25 ms",
      "Per-tier render resolution caps",
      "On-device tier and fps readout"
    ],
    "stills": [
      "device-tiers-0.webp"
    ],
    "video": null,
    "url": "https://krushnachaudhary.github.io/portfolio/ai/device-tiers",
    "links": []
  },
  {
    "id": "level-lab",
    "title": "Level Lab",
    "desc": "I can generate a set of levels, adjust an individual board and check the result as I edit it.",
    "type": "Tool",
    "status": "Open Source",
    "year": "2026",
    "tech": [
      "Claude Code",
      "Cursor",
      "Copilot CLI",
      "HTML5"
    ],
    "platform": "HTML5",
    "steps": [
      [
        "Level generator",
        "30 levels by default on an Easy/Easy/Medium/Easy/Hard curve, each checked for validity."
      ],
      [
        "Level editor",
        "Open any level, edit the board by hand, get a live validity check, save or revert."
      ],
      [
        "Blocker introduction",
        "Choose which levels introduce each obstacle so difficulty ramps instead of spiking."
      ],
      [
        "Import / export",
        "JSON and ZIP round-trips for every level."
      ]
    ],
    "facts": [
      "30-level default set",
      "Live validity checks",
      "JSON/ZIP import-export",
      "Published on npm"
    ],
    "stills": [
      "level-lab-0.webp"
    ],
    "video": null,
    "url": "https://krushnachaudhary.github.io/portfolio/ai/level-lab",
    "links": [
      [
        "Website",
        "https://krushnachaudhary.github.io/level-lab-skill/"
      ],
      [
        "GitHub",
        "https://github.com/KrushnaChaudhary/level-lab-skill"
      ],
      [
        "npm",
        "https://www.npmjs.com/package/@krackzzz/level-lab"
      ]
    ]
  },
  {
    "id": "game-forge",
    "title": "Game Forge",
    "desc": "I use an approved puzzle concept and a set of visual references to build a mobile browser game.",
    "type": "Tool",
    "status": "Prototype",
    "year": "2026",
    "tech": [
      "Claude Code",
      "Cursor",
      "Three.js",
      "Playwright"
    ],
    "platform": "Three.js",
    "steps": [
      [
        "Style frame",
        "The look is agreed before anything is built."
      ],
      [
        "Rules and greybox",
        "Pure rules with a probe, then a playable greybox to try."
      ],
      [
        "Look kit",
        "Shading, shadows and backdrop measured from the mock and verified."
      ],
      [
        "Finish",
        "Levels, feel, sound, play-through verification and a single-file build."
      ]
    ],
    "facts": [
      "Greybox before art",
      "Look measured from the mock, not eyeballed",
      "Difficulty bands proven per level",
      "Automated play-through verification",
      "Single-file build"
    ],
    "stills": [
      "game-forge-0.webp"
    ],
    "video": "game-forge.mp4",
    "url": "https://krushnachaudhary.github.io/portfolio/ai/game-forge",
    "links": [],
    "demo": "game-forge-reel.mp4"
  },
  {
    "id": "game-ideas",
    "title": "Game Ideas",
    "desc": "I use this to compare puzzle ideas by the move the player makes. It catches different pitches that boil down to the same game.",
    "type": "Tool",
    "status": "Prototype",
    "year": "2026",
    "tech": [
      "Claude Code",
      "Cursor",
      "Node.js"
    ],
    "steps": [
      [
        "Generate",
        "Start with twenty short ideas from five generators."
      ],
      [
        "Filter",
        "Group pitches by the action a player takes, then compare the remaining ideas in pairs."
      ],
      [
        "Simulate",
        "Run the rules to see how the challenge changes as levels get harder."
      ],
      [
        "Pitch",
        "Show each remaining idea with an example of a board a player could encounter."
      ]
    ],
    "facts": [
      "20 concepts per round",
      "Duplicate-core detection",
      "Simulation-proven finalists",
      "Mock painted over a real board",
      "Hands off to Game Forge"
    ],
    "stills": [
      "game-ideas-0.webp"
    ],
    "video": "game-ideas.mp4",
    "url": "https://krushnachaudhary.github.io/portfolio/ai/game-ideas",
    "links": [],
    "demo": "game-ideas-reel.mp4"
  },
  {
    "id": "art-director",
    "title": "Art Director",
    "desc": "I built a tool for checking how well a game’s art holds together across scenes and screens. It records my decisions so I can apply them across the game.",
    "type": "Tool",
    "status": "Prototype",
    "year": "2026",
    "tech": [
      "Claude Code",
      "Cursor",
      "Three.js",
      "CSS"
    ],
    "platform": "Three.js",
    "steps": [
      [
        "Audit",
        "Score the current UI, scene and the seam between them."
      ],
      [
        "Art bible",
        "Every decision chosen from visual options and locked as tokens."
      ],
      [
        "Two artists",
        "A UI artist and a gameplay artist work from the same bible."
      ],
      [
        "Critic",
        "Independent review returns ship, fix or restart with ordered fixes."
      ]
    ],
    "facts": [
      "UI and gameplay art kept on one theme",
      "User picks every decision from visual options",
      "Shared design tokens",
      "Independent art critic",
      "Rules drawn from a cited knowledge base"
    ],
    "stills": [
      "art-director-0.webp"
    ],
    "video": null,
    "url": "https://krushnachaudhary.github.io/portfolio/ai/art-director",
    "links": []
  },
  {
    "id": "break-my-game",
    "title": "Break My Game",
    "desc": "I left an economy bug in a playable demo to see whether an agent could find it through play.",
    "type": "Experiment",
    "status": "Playable Demo",
    "year": "2026",
    "tech": [
      "Three.js",
      "JavaScript",
      "AI Agents",
      "Claude",
      "Codex"
    ],
    "platform": "Three.js",
    "steps": [
      [
        "Instrumented economy",
        "Every buy, sell and equip is logged as a game event."
      ],
      [
        "Agent explores",
        "An AI agent probes the shop's rules for value it shouldn't get."
      ],
      [
        "Deterministic replay",
        "The exact move sequence replays identically, step by step."
      ],
      [
        "Compare against the fix",
        "The same moves run on the patched build to prove the hole is closed."
      ]
    ],
    "facts": [
      "Playable in the browser",
      "Planted economy loophole",
      "Recorded AI agent playtest",
      "Deterministic replays",
      "Before/after comparison"
    ],
    "stills": [
      "break-my-game-0.webp"
    ],
    "video": null,
    "url": "https://krushnachaudhary.github.io/portfolio/ai/break-my-game",
    "links": [
      [
        "Play the demo",
        "https://bhangarh-armory.kvc7171.chatgpt.site/"
      ]
    ]
  },
  {
    "id": "ui-reskin",
    "title": "UI Reskin",
    "desc": "I use this to adapt event screens to a game’s own art and layout while keeping the important controls in place.",
    "type": "Tool",
    "status": "Prototype",
    "year": "2026",
    "tech": [
      "Claude Code",
      "Cursor",
      "HTML5",
      "CSS"
    ],
    "platform": "HTML5",
    "steps": [
      [
        "Read the mockup",
        "Position, size, anchors and text taken from the board."
      ],
      [
        "Art queue",
        "Each part generated in the game's style and approved."
      ],
      [
        "Build",
        "The popup is assembled in the game."
      ],
      [
        "Check",
        "The result is compared against the mockup."
      ]
    ],
    "facts": [
      "6 event popup types",
      "Layout copied exactly from the mockup",
      "Per-game reskin with approved art",
      "Automatic check against the mockup"
    ],
    "stills": [
      "ui-reskin-0.webp"
    ],
    "video": null,
    "url": "https://krushnachaudhary.github.io/portfolio/ai/ui-reskin",
    "links": []
  },
  {
    "id": "h5-kit",
    "title": "H5 Kit",
    "desc": "I collected fixes and reusable systems from shipped HTML5 games so a prototype can start with working parts.",
    "type": "Tool",
    "status": "Prototype",
    "year": "2026",
    "tech": [
      "Claude Code",
      "Cursor",
      "Three.js",
      "Node.js"
    ],
    "platform": "Three.js",
    "steps": [
      [
        "Audit",
        "Scan a game for known bugs."
      ],
      [
        "Apply",
        "Drop in the proven fix or subsystem."
      ],
      [
        "Harvest",
        "Lift a working solution out of one game."
      ],
      [
        "Converge",
        "Find techniques shared across several games."
      ]
    ],
    "facts": [
      "Audit for known bugs",
      "Fixes for frame pacing, saves, haptics and GPU leaks",
      "Blob shadows, pooling and tweening",
      "Solutions harvested from shipped games"
    ],
    "stills": [
      "h5-kit-0.webp"
    ],
    "video": null,
    "url": "https://krushnachaudhary.github.io/portfolio/ai/h5-kit",
    "links": []
  },
  {
    "id": "ue-metahuman-crowd",
    "title": "UE 5.8 Crowd Cinematic",
    "desc": "I used prompts to stage a crowd in the rain in Unreal Engine and documented how I put the scene together.",
    "type": "Experiment",
    "status": "Write-up",
    "year": "2026",
    "tech": [
      "Unreal Engine 5.8",
      "MCP",
      "MetaHuman",
      "Claude Code",
      "Sequencer"
    ],
    "steps": [
      [
        "Hidden toolsets",
        "MCP connects but exposes 1 toolset. Enabling the Experimental \"All Toolsets\" plugin took it to 52."
      ],
      [
        "An empty crowd",
        "Zero agents, zero errors, and a decoy actor that mimics a valid navmesh."
      ],
      [
        "A fixed wander radius",
        "The wander radius is compiled into a behaviour-tree asset with no API to change it."
      ],
      [
        "Result",
        "A documented, repeatable agent-driven cinematic workflow."
      ]
    ],
    "facts": [
      "MetaHuman Crowd",
      "Sequencer camera move via prompts",
      "1 → 52 MCP toolsets",
      "Open write-up with fixes"
    ],
    "stills": [
      "ue-metahuman-crowd-0.webp"
    ],
    "video": null,
    "url": "https://krushnachaudhary.github.io/portfolio/ai/ue-metahuman-crowd",
    "links": [
      [
        "Read the write-up",
        "https://github.com/KrushnaChaudhary/unreal-mcp-crowd-gotchas"
      ]
    ]
  },
  {
    "id": "driftbrief",
    "title": "DriftBrief",
    "desc": "I built DriftBrief to give an agent a current map of a Unity project, including scripts, scenes, prefabs and assets.",
    "type": "Tool",
    "status": "Open Source",
    "year": "2026",
    "tech": [
      "Node.js",
      "MCP",
      "Unity",
      "Unreal",
      "Phaser"
    ],
    "platform": "Unity",
    "steps": [
      [
        "Install once",
        "One Node script builds the first index and wires up Codex, Claude Code and Cursor."
      ],
      [
        "Index",
        "Engine adapters read GUIDs, modules, imports and asset paths."
      ],
      [
        "map()",
        "Request a project overview or follow up to two links from an asset."
      ],
      [
        "Stay fresh",
        "Every request reconciles changed files. A worker refreshes in the background."
      ]
    ],
    "facts": [
      "Unity, Unreal, HTML5, Cocos",
      "One MCP tool",
      "4 KB default map",
      "Local & read-only",
      "Open source (MIT)"
    ],
    "stills": [
      "driftbrief-0.webp",
      "driftbrief-1.webp"
    ],
    "video": null,
    "url": "https://krushnachaudhary.github.io/portfolio/ai/driftbrief",
    "links": [
      [
        "Interactive demo",
        "https://krushnachaudhary.github.io/driftbrief/"
      ],
      [
        "GitHub",
        "https://github.com/KrushnaChaudhary/driftbrief"
      ]
    ]
  },
  {
    "id": "color-water-trip",
    "title": "Color Water Trip",
    "desc": "This earlier version of Aqua Jam started with a winding river. I used H5 Game Builder and Level Lab to try out matching boats and docks.",
    "type": "Game",
    "status": "In Development",
    "studio": "Kwalee",
    "year": "2024",
    "tech": [
      "H5 Game Builder",
      "Level Lab",
      "Prototype",
      "Puzzle",
      "In Development"
    ],
    "platform": "H5 / Web",
    "steps": [
      [
        "",
        "Rapid-prototyped the game using my own H5 Game Builder and Level Lab agent skills"
      ],
      [
        "",
        "Authored the level set and difficulty ramp using Level Lab's generator"
      ],
      [
        "",
        "Took it from concept to a playable build quickly"
      ],
      [
        "",
        "Currently in active development"
      ]
    ],
    "facts": [
      "Winding river sorting puzzle",
      "Color-matched boat docking",
      "Extra Dock power-up",
      "Built with H5 Game Builder"
    ],
    "stills": [
      "color-water-trip-0.webp"
    ],
    "video": null,
    "url": "https://krushnachaudhary.github.io/portfolio/project/color-water-trip",
    "links": []
  }
];
