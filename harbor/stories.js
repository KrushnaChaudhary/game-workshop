// Cue times are seconds in the supplied recordings. The three pieces of
// writing answer what the player does, what I owned and where to see it.
const stories={
 'aqua-jam':[
  'Sorting puzzle','35 levels · 4 themes',
  'Tap a boat to collect passengers of its colour. A full boat leaves the river. Send the wrong one first and the traffic behind it has nowhere to go.',
  'I took the river layout from Color Water Trip and built the puzzle around a rule you can see at a glance. Boats can’t pass each other. Later levels add roped boats, mystery boats and locked docks.',
  [[0,'Follow the river','The camera pulls back from the docks to show the whole route.'],[3.1,'Pick a queue','Only the first boat in a line can go. That choice also opens the slot behind it.'],[7.4,'Watch the docks','Riders swap at the stops. Watch the passenger colours change as the boat travels.'],[18.4,'Read the traffic','Check the occupied spaces before launching another boat. One slow boat can hold up the whole line.']],
  'color-water-trip'],
 'color-block-rush':[
  'Sliding puzzle','Three.js · Level editor',
  'Slide two halves of a picture together. Every match clears space, so a move that looks like a detour can be the fastest way to the next pair.',
  'I built the Three.js board and a level editor on my HTML5 framework. The matching rule stayed simple. I could change the challenge by moving the gaps. I also used Ad Studio to capture the same puzzle for an ad.',
  [[0,'Check the targets','The strip above the board tells you which pictures still need a match.'],[2.6,'Make a path','Find the two green tiles along the left edge. Slide the top half down to meet the handle.'],[4.7,'Match the magnifying glass','The halves meet on the left. Watch the check mark appear on the last target in the top row.'],[9.15,'Use the new space','The left column is open. Watch how the burger and tomato move into the space the match created.']],
  'h5-prototype-framework'],
 'lift-off':[
  'Stacking puzzle','6 levels · 10 parcels per lift',
  'Place a stack on an empty pallet. Neighbouring parcels of the same colour jump across. Collect ten and a balloon carries them away.',
  'I used the shape of the dock to control which stacks can reach each other. The same move can start a chain or use up your last empty pallet. Tarps, padlocks and conveyors change that decision across six levels.',
  [[0,'See the payoff','A full stack rises off the dock. The empty pallet becomes part of the next move.'],[3.15,'Choose the landing spot','Watch the yellow parcels. Where the stack lands determines which neighbours can join it.'],[6.4,'Follow the chain','The count jumps as adjacent parcels move onto the same pallet.'],[15.45,'Clear a stack','Watch the green stack grow on the left. Ten matching parcels earn a lift and count towards the target.']],
  'ad-studio'],
 'pack-it-shut':[
  'Spatial puzzle','6 trips · 3×3 to 6×5 grids',
  'Pack a suitcase in the order shown. A shirt can fit in several places now, but only some of them leave room for the last item.',
  'I designed exact-fit layouts and a placement preview. The glow answers “Can I put this here?” The queue leaves the more interesting question to the player, “What will still fit afterwards?”',
  [[0,'Read the queue','The lower tray shows the fixed packing order. You can plan ahead before committing a piece.'],[3.2,'Check the footprint','The placement preview shows which squares the next object needs.'],[14.4,'Plan the last gap','A second case has a different shape. Look at the space around the long item along the bottom.'],[26,'Finish the trip','The final pieces use up the remaining space and the suitcase closes.']],
  'lift-off'],
 'float-out':[
  'Physics puzzle','6 levels · Particle water',
  'Route water through glass tanks until the rubber duck floats up to the exit. Pins hold water back and valves redirect it.',
  'I used a particle simulation so the water reacts to the order of the moves. Later layouts introduce drains, a crate that plugs a hole and two ducks that need separate exits.',
  [[0,'Open a tank','Pull a gold pin to let water find a route through the connected chambers.'],[6.35,'Follow the waterline','The duck rises with the water. Opening the other side changes the level in both chambers.'],[14.3,'Plug the drain','A falling crate can block an opening. Timing the drop changes how much water stays in the tank.'],[21.6,'Split the flow','The final layout has two ducks, two doors and valves that redirect the same water.']],
  'glass-and-light'],
 'paint-by-logic':[
  'Logic puzzle','25 levels · Timed boards',
  'Each number belongs inside one rectangle. A 6 needs six squares, but will a long strip or a two-by-three block leave room for the next clue?',
  'I paired a number puzzle with a gradual picture reveal. Every correct answer colours part of the image, giving the player feedback even before they finish. I also tried a raised bead finish in Number Puzzle Blocks.',
  [[0,'Start with a clue','Each rectangle must contain exactly one number. The number tells you its area.'],[7.8,'Trace the outline','Watch the tall rectangle next to the flower. A valid placement reveals the paint underneath.'],[17.6,'See the whole picture','Once every square belongs to a rectangle, the grid gives way to the cactus.'],[23.2,'Read a harder board','The red panda takes shape one solution at a time. Small gaps narrow the choices for the remaining clues.']],
  'number-puzzle-blocks'],
 'puzzles-and-cats':[
  'Match three · Live operations','Shop · Economy · Events',
  'Players collect and upgrade cats between match-three puzzles. I worked on what players can earn and spend, and how daily goals bring them back.',
  'I connected the shop, progression and procedural content systems to remote configuration. The team could adjust live content without asking players to install a new build.',
  [['Daily goals','The screenshot shows a short list of tasks with a reward next to each one.'],['Economy','I built the shop and reward systems that connect puzzle progress to the cat collection.'],['Live changes','I put content settings under remote control so the team could update the game between releases.']],
  'looper'],
 'mix-jam':[
  'Colour puzzle','6 levels · Fluid mixing',
  'Slide two half-filled tanks together. Matching colours fill a tank. Two primary colours make a third colour that needs its own exit.',
  'I tied the fluid animation to the result of each move. A player can watch the new colour form, see the lid close and follow the finished tank to its door.',
  [[0,'Match the exits','Identify the coloured doors before deciding which tanks to combine.'],[7.6,'Fill a tank','Watch the yellow tanks meet. Filling one opens up the space it occupied.'],[13.1,'Mix a new colour','The next layout asks for secondary colours. Think about which two halves make the colour on the door.'],[30,'Race the clock','The last few tanks must clear before the timer runs out. Freeze and Hammer give the player a way out.']],
  'pour-art'],
 'grid-filler':[
  'Logic puzzle','1,000+ handcrafted levels',
  'Divide the entire grid into rectangles. Each rectangle contains one clue and must cover exactly that many squares.',
  'I owned the grid logic and feedback, built the editor the design team used and connected the puzzle to rewards. The game has over a thousand handcrafted levels.',
  [['The board','A clue fixes the area. The space left for surrounding clues decides which shape can fit.'],['The editor','I gave designers a tool to build new layouts without changing the grid code.'],['Between rounds','I built progression and a reward wheel alongside daily puzzles and leaderboards.']],
  'paint-by-logic'],
 'dominoes-logic':[
  'Number puzzle','Unity · Level editor',
  'Fit dominoes onto the grid to match the numbers and clear the board. A placement has to leave space for the remaining tiles.',
  'I built the dynamic grid and the designers’ level editor, then owned the interface and first-time player flow. I integrated analytics so the team could follow how people played.',
  [['Teach the move','I designed the opening experience around reading a tile and placing it correctly.'],['Change the board','The editor gives designers control of the puzzle layout. The grid adapts to the result.'],['Follow the player','I connected player actions to analytics so the team could investigate where people struggled.']],
  'boarding-rush'],
 'pour-art':[
  'Sequence puzzle','5 waiting slots · 6 pictures',
  'Pour colours into the cup in the requested order. A bottle you pick too early waits on the rack, and the rack only has five spaces.',
  'I connected the ordering puzzle to live marbling. The palette you are sorting becomes the paint on the canvas. Each of the six levels ends with a different picture.',
  [[0,'Read the cup','The coloured stripes tell you which bottle the cup needs next.'],[3.25,'Watch the rack','Bottles picked out of order wait below. Save space for the next colour.'],[8.9,'Follow the pour','The paint lands on the canvas and curls through the previous colours.'],[19.8,'Reveal the picture','The swirls settle into a sailboat. The next level uses a different palette to paint a sunrise.']],
  'mix-jam'],
 'glass-and-light':[
  'Sorting puzzle','6 windows · 5 holders',
  'Remove the exposed rivets from a stained-glass window. A rivet needs a matching lantern or one of five spare holders.',
  'I made the glass carry the puzzle state. When the last rivet comes out, the pane falls, exposes another layer and lets more of the scene shine through.',
  [[0,'Find an exposed rivet','Start with the glass on top. A covered rivet has to wait.'],[3.1,'Free a pane','When the last rivet is gone the pane drops and light comes through the opening.'],[12.4,'Manage the holders','The larger window adds more layers. Look below it for the spare slots and current lantern colours.'],[27.7,'Restore the light','Removing the last panes opens the view outside.']],
  'float-out'],
 'planetation':[
  'Driving prototype','Tiny planet · Curved roads',
  'Drive through a village wrapped around a small planet. The road bends out of sight as the car moves over the surface.',
  'I used H5 Game Builder to get the first drive working and Level Lab for the courses. The first test was whether a road on a sphere still felt readable from behind the car.',
  [['First drive','The starting build put a controllable car on the curved surface.'],['Course layout','Buildings and turns provide landmarks as the far side disappears over the horizon.'],['Progression','I used Level Lab to work on the route and the order of courses.']],
  'sunset-circuit'],
 'paint-paws':[
  'Routing puzzle','One room · 3 hearts',
  'Tap a toy cat and it runs in a straight line. Crossing paint changes its fur. Get each cat to the door that matches its final colour.',
  'I used one small room to test the whole idea. Paint climbs the fur and the paw prints record the path, so the player can read a colour change while the cat is moving.',
  [[0,'Trace a route','Follow the line from each cat to a door. A wall, collision or wrong exit costs a heart.'],[2.4,'Cross a puddle','Watch the cat change colour on the way to the matching door.'],[7.8,'Clear the last path','A route that was blocked at the start opens as other cats leave.']],
  'mix-jam'],
 'animal-park':[
  'Sorting puzzle','One-session prototype · Google Play',
  'Load animals into matching train cars. A carousel holds the ones that have to wait. If every seat fills up, the queue stops moving.',
  'I got the first working puzzle running in one session with H5 Game Builder and Level Lab. I used the playable build to check the queue, then took the game through to a Google Play release.',
  [['Start with one rule','Match the animal to its train car. Waiting animals compete for the same carousel seats.'],['Tune the queue','I generated layouts and adjusted the difficulty curve in Level Lab.'],['Take it to release','The one-session milestone was the first playable puzzle. The full release followed on Google Play.']],
  'h5-game-builder'],
 'number-puzzle-blocks':[
  'Logic puzzle','25 levels · Bead art',
  'Use number clues to divide the board into rectangles. Each correct shape fills with raised beads until a piece of pixel art appears.',
  'I kept the rectangle rules from Paint by Logic and changed the material of the reward. The highlights on the individual beads make solved cells stand out from the empty grid.',
  [[0,'Check the area','The number determines how many squares belong inside the rectangle.'],[6.1,'Fill the shape','Look for the highlights on the beads that replace each solved patch.'],[18.2,'Recognise the image','The first board resolves into a cactus. Later, a much larger arrangement becomes a butterfly.']],
  'paint-by-logic'],
 'sushi-stampede':[
  'Arcade prototype','About 2 hours · Unity',
  'Guide a panda waiter down a busy aisle without tipping the sushi off the tray. I wanted to see how far I could take a playable Unity idea in one sitting.',
  'I used Codex and Unity CLI to work directly in the editor. The session covered the playable loop, a second pass on the interface and a short trailer.',
  [['Balance the order','The tray and timer put two demands on the player. Move quickly while keeping the order together.'],['Work in the editor','I used the running game to review each change to the scene.'],['Show the result','I revised the home screen, play HUD and results before assembling the trailer.']],
  'pressureglass-taskkeel'],
 'mosslight':[
  '3D action prototype','Original models and animation',
  'The action revolves around a single shared disc. The player needs to follow its path while moving through the courtyard.',
  'I made the models and animations from scratch. I saved the game rules and visual decisions in Taskkeel so a new coding session could continue from the same design.',
  [[0,'Read the arena','The overhead angle keeps the character and the open space around them visible.'],[7.6,'Follow the motion','Watch the character animation and the movement of the disc across the courtyard.'],[16.3,'Approach the flower','The camera moves close enough to see the model and the unfolding petals.'],[22.4,'Carry the work forward','The final shot explains how I stored project decisions across sessions.']],
  'pressureglass-taskkeel'],
 'sunset-circuit':[
  'Arcade racing','Unity · Prototype framework',
  'A coastal circuit gave me a quick way to test drift handling and the chase camera together.',
  'I started with a drivable Unity scene, tuned it on the coastal track and pulled out the systems I could use again on the next prototype.',
  [['Get moving','The first build needed a car, a road and enough control to drive a lap.'],['Tune the camera','I worked on the way the camera follows the car as it slides through a bend.'],['Extract the useful parts','I separated reusable systems from the track and tested the framework on the next game.']],
  'planetation'],
 'pressureglass-taskkeel':[
  'Unity · AI agents','3 agents · 1 shared build',
  'Pressureglass is a deep-sea action game. I built Taskkeel to keep its gameplay, art and interface agents working from the same decisions, even when a new session took over.',
  'I tested a handoff by changing the checkpoint notification. Taskkeel named the file that changed and marked the earlier review as stale. The old result stayed in the history, and the new interface needed a fresh check.',
  [[0,'Enter Pressureglass','The game started from one prompt. Connected routes, six enemies and two enemy types gave the team a shared build to work on.'],[5.1,'Watch the timing','The character can chain three hits. The animation and feedback have to agree on when a hit lands.'],[10.2,'Read the encounter','The environment, character and HUD come from separate tracks of work. All three have to stay legible during play.'],[21.7,'Follow the handoff','Open the handoff view to see how the next agent inherits the brief and finds checks that need repeating.']],
  'driftbrief'],
 'looper':[
  'Rhythm puzzle','100M+ game downloads · Hybrid casual',
  'Tap to release a beat onto a looping track. The challenge is timing the beats so they can keep moving without colliding.',
  'At Kwalee I led Looper’s move into hybrid casual. I built the progression between puzzles and gave designers a way to tune the rewards.',
  [['One tap','The timing puzzle keeps the first interaction simple.'],['Between levels','I built progression outside the individual track so a completed puzzle could contribute to longer goals.'],['Designer controls','I set up the economy structures the design team could use to tune that progression.']],
  'puzzles-and-cats'],
 'boarding-rush':[
  'Hex-grid puzzle','Unity · Design tools',
  'Tap passengers to board boats of the matching colour. A new hexagonal layout changes which passengers are easy to reach.',
  'I owned the interface, built a dynamic grid and made the editor the design team used to create boards. I also worked on the first-time experience and player analytics.',
  [['Read the dock','The coloured boats give the player targets before the first tap.'],['Build a layout','My editor lets designers change how passengers are arranged on the hex grid.'],['Review the first session','I linked the tutorial flow to gameplay analytics so the team could examine the opening experience.']],
  'aqua-jam'],
 'rann-bhumi':[
  'Multiplayer · Unity','5v5 · 5 character classes',
  'Two teams of five compete in a mobile arena inspired by Kurukshetra. Each character class plays differently.',
  'I worked on the class systems and the networking that keeps ten players in sync. I also tuned the mobile build to run at 60 FPS on mid-range devices.',
  [['Define the classes','I implemented distinct behaviours for the five character classes.'],['Share the match state','I used Photon PUN 2 to synchronise player actions and match state.'],['Check performance','I optimised the running game against a 60 FPS target on mid-range phones.']],
  'monster-mayhem'],
 'monster-mayhem':[
  'Cooperative defence','Unity · Dynamic waves',
  'Players defend the Taj Mahal together. The waves change with the size of the group, so the same level has to work for different teams.',
  'I wrote the game design document and implemented the player-count scaling, enemy behaviours and Photon networking.',
  [['Design the round','I defined the premise and progression from small encounters to boss rounds.'],['Scale the waves','The wave system responds to how many people are playing.'],['Bring players together','I connected the cooperative session through Photon PUN 2.']],
  'rann-bhumi'],
 'rummy-3d':[
  'Card game · Multiplayer','Unity Lobby and Relay',
  'Join friends or find other players, sit at a shared 3D table and play a hand of Rummy.',
  'I implemented the rules and the path from matchmaking to a live table. I also handled avatar spawning across supported NFT standards.',
  [['Find a table','Friends can group up or enter matchmaking with other players.'],['Play the hand','I designed and implemented the core Rummy rules for the 3D table.'],['Connect the seats','Unity Lobby handles the group and Relay connects the multiplayer session.']],
  'mini-golf'],
 'mini-golf':[
  'Roblox · Multiplayer','58,000+ unique plays · 5 courses',
  'Aim a shot, judge the bounce and finish the course in as few strokes as possible. I built this multiplayer game on my own.',
  'I wrote the ball physics and networking, designed five courses, and built the lobbies, interface and audio. It reached over 58,000 unique plays.',
  [['Tune the bounce','A narrow bend like this one puts the wall response and the ball’s speed on display.'],['Build five courses','I shaped different routes around the same movement rules.'],['Play together','I built the lobby and multiplayer systems so players could compete on the courses.']],
  'float-out'],
 'sweet60':[
  'Android · HTML5','Device profiling · Agent replay',
  'I built Sweet60 to answer two questions. What made the game stutter on the phone? Did the fix actually help?',
  'I record a level once and replay its inputs after a change. The optional fix loop lets an agent edit the code, rebuild and repeat the test. It checks timing, screenshots, game state and new console errors before keeping an improvement.',
  [],'device-tiers'],
 'ad-studio':[
  'Playable ads','11 networks · Frame-by-frame capture',
  'I built Ad Studio to record real gameplay and turn an approved video into a playable ad in under ten minutes. The handoff has to feel like the same move continuing.',
  'I built the capture and export workflow. Ad Studio plays candidate levels off camera. I choose a take, record at 1080 × 1920 and compare the opening, timing and camera with the reference before export.',
  [[0,'Line up both boards','The left side is a video. The right side shows the playable version at the same point in the puzzle.'],[1.23,'Follow the green 7','Watch the opening move and compare the position of the surrounding blocks.'],[2.84,'Hand over the orange 6','The playable continues on the board established by the opening. The first action should already make sense to the player.']],
  'color-block-rush'],
 'level-decoder':[
  'Level design · Analysis','400 levels · Under 1 minute in the demo',
  'I built Level Decoder to see how a puzzle game teaches its rules and changes difficulty. One package revealed three different sets of 400 levels.',
  'I read the level data locally without running the game. I can line up difficulty with new mechanics, boosters and ad breaks, or compare two level sets and see where the order changes.',
  [[0,'Read the whole curve','Each position represents a level. The opening climb is visible before you inspect a single board.'],[4.33,'Find the first appearance','The coloured markers show where a mechanic first appears. Check whether the curve jumps at the same point.'],[8.68,'Look past the average','The spread exposes outliers that the smooth trend line hides. The A/B comparison shows how the mix can change.']],
  'level-lab'],
 'h5-game-builder':[
  'HTML5 · AI agents','7 specialist agents · One HTML file',
  'I built a workflow that takes an idea through art, level design, implementation and a browser playtest. The output is a playable HTML file.',
  'I give the reviewer a separate brief and screenshots so it can catch things the builder missed. After a change, I repeat the same moves, then play the game myself to judge how it feels.',
  [['Define the first playable','I decide which move the prototype needs to prove and which tasks depend on it.'],['Share the design','The art, asset preparation and level work all start from the same game brief.'],['Check the result','A browser playtest checks the build. A separate review looks at the original requirements and what appeared on screen.']],
  'animal-park'],
 'h5-prototype-framework':[
  'HTML5 · Reusable game systems','2D and 3D · Level editor',
  'I wanted to test the first move of a new game without rebuilding the menus, saves and result screens every time.',
  'I packaged the surrounding flow into modules. I can choose the feel and intensity, add boosters or an event, then pack the levels and art into a shareable build.',
  [[0,'Start a session','The home screen and first tutorial are already connected.'],[2.88,'Plug in a mechanic','The board runs inside a working play and win flow. This is where I spend time on the new rule.'],[5.62,'Finish the loop','Settings, failure and a way back into play are part of the same framework.']],
  'color-block-rush'],
 'device-tiers':[
  'WebGL · Performance','3 quality tiers · One build',
  'A phone that can draw the opening scene may still struggle later. I built a quality controller that keeps checking frame times as the game runs.',
  'The GPU gives me an initial setting. I cap resolution and tune effects per tier, then step down when the median frame takes more than 25 ms. I can force a tier on the phone to check the result.',
  [['Start with the GPU','The device starts on a low, medium or high preset.'],['Watch frame time','I use the median so a single unusual frame does not decide the quality of the session.'],['Test a setting','Force a tier, watch the FPS readout and compare the same scene on the actual device.']],
  'sweet60'],
 'level-lab':[
  'Level design · Editor','30 levels by default · Live checks',
  'I built Level Lab so I can generate a set of puzzles, open any one and adjust the board by hand.',
  'I choose when each obstacle first appears. The editor checks validity as I work, so I can change a level, see whether the layout still works and save or revert it.',
  [['Generate a set','The default rhythm is easy, easy, medium, easy, hard. Each board goes through a validity check.'],['Edit one board','I can adjust a layout or change where a blocker enters the sequence.'],['Move levels between builds','JSON and ZIP import and export let me take the edited levels back into the game.']],
  'animal-park'],
 'game-forge':[
  'HTML5 · Game production','Playable greybox · Verified levels',
  'I use Game Forge to take an approved concept from its first playable rules to a finished browser build.',
  'I check the rules on a plain board first. Then I compare the lighting, shadows and background with the approved look and run a playthrough before packaging the game.',
  [[0,'Compare materials','The numbers and positions are identical. Candy glass and segmented toy are two treatments of the same board.'],[3.92,'Check the solved board','Once the gaps disappear the edges still have to be easy to read.'],[6.32,'Judge the finish','Look at the seams between neighbouring pieces. This is where a style decision can affect play.']],
  'game-ideas'],
 'game-ideas':[
  'Concept development','20 pitches · 5 generators',
  'Two pitches can sound different and still ask the player to make exactly the same move. I built a tool that spots those overlaps before I prototype.',
  'I group ideas by the action the player takes, compare the remaining pairs and simulate the rules. The strongest pitches get a mockup painted over a board that the rules can actually produce.',
  [[0,'Hold the layout still','The blockout and finished concept use the same positions. That makes the rule easier to judge.'],[3.3,'Read the first move','The pitch needs to show what a player could do on this board.'],[6.81,'Compare the finalists','I can compare different concepts before choosing one to take into Game Forge.']],
  'game-forge'],
 'art-director':[
  'Visual development','UI and gameplay · Independent review',
  'I built Art Director to help two artists work on the same game without the interface and the world drifting apart.',
  'I choose from visual options and save the decisions as shared values. The UI and gameplay passes use those choices. A separate critic compares the result and orders the fixes.',
  [[0,'Choose the direction','Compare the first mockup with the approved look. Pay attention to the title, colour and silhouette.'],[2.84,'Carry it into the menu','The next comparison shows how the direction changes the opening screen.'],[5.66,'Check the playable board','The final pair tests whether the same choices leave the numbers and pieces legible.']],
  'ui-reskin'],
 'break-my-game':[
  'AI playtest · Browser demo','Recorded actions · Repeatable replay',
  'I planted a loophole in a game shop to see whether an agent could find it through play. The interesting part was proving the fix.',
  'The game records purchases, sales and equipment changes. I replay the exact same actions against the corrected version and compare what the player ends up with.',
  [['Record the shop','Each transaction becomes a game event.'],['Follow the agent','The agent explores the economy while the game records the sequence.'],['Repeat on the fix','The recording gives me a repeatable test for the corrected build.']],
  'sweet60'],
 'ui-reskin':[
  'Game UI · Events','6 popup types · Layout checks',
  'I built a workflow for taking an event screen into another game’s art style while preserving the layout players already understand.',
  'I read the positions, sizes and anchors from the mockup, approve the art for each part and assemble it in the game. The final check compares the result with the original layout.',
  [['Measure the layout','I separate the frame, reward, text and controls into parts with known positions.'],['Approve the art','I choose the treatment for each part using the game’s visual language.'],['Check the result','Compare the rebuilt screen with the mockup. The action should stay where players expect it.']],
  'art-director'],
 'h5-kit':[
  'HTML5 · Engineering','Reusable fixes from shipped games',
  'I kept seeing the same problems in new browser games. H5 Kit collects solutions I have already used and helps me find where to apply them.',
  'I audit the project for known issues, bring in a relevant subsystem and take useful solutions back into the kit. That includes frame pacing, saves, haptics and graphics memory.',
  [['Find repeat problems','I check the game for failure patterns I have seen before.'],['Reuse a working part','Pooling, shadows and tweens are examples of systems I can bring into a prototype.'],['Feed the next project','When a solution survives real use I extract it and compare it with what worked in other games.']],
  'h5-prototype-framework'],
 'ue-metahuman-crowd':[
  'Unreal Engine · Cinematic','Sequencer · MetaHuman crowd',
  'I used prompts to stage a moving crowd on a rainy street. The camera had to read both the scale of the city and the movement of individual people.',
  'I documented the setup problems as I went, including an editor connection exposing only one toolset and a crowd that stayed empty without reporting an error.',
  [[0,'Establish the street','The wide view sets up the rain, signs and lighting.'],[4.11,'Move into the crowd','The Sequencer camera comes down towards the people moving through the street.'],[8.2,'Check the paths','The higher angle shows where the crowd can move and how the routes read together.']],
  'driftbrief'],
 'driftbrief':[
  'AI developer tools','Local index · 4 KB default map',
  'I built DriftBrief so an agent can find the scripts, scenes and assets behind a feature without reading the entire project first.',
  'A local index connects engine identifiers, imports and asset paths. The agent can start with a compact overview or follow two links from an asset. The index updates as files change.',
  [['Index the project','The engine adapter reads the references already stored in the project.'],['Follow a connection','An agent can ask for an overview, then narrow the map to a specific asset and its neighbours.'],['Keep it current','A background worker refreshes the index. Each request checks for changes before it answers.']],
  'pressureglass-taskkeel'],
 'color-water-trip':[
  'Early prototype · HTML5','First river layout',
  'This is the earlier version of Aqua Jam. The first question was whether sending coloured boats around a winding river made a readable puzzle.',
  'I used H5 Game Builder to get the river working and Level Lab to create the first level set. In Aqua Jam I developed the idea into a traffic puzzle with queues and no overtaking.',
  [['Test the route','Follow a boat around the bends and look ahead to its matching dock.'],['Try a level set','I used the generator to adjust the difficulty progression.'],['Follow the next version','Aqua Jam shows how the river and matching rules grew into the shipped game.']],
  'aqua-jam']
}

// Key, navigation label, visible evidence, what that means for production.
const sweetViews={
 'Playtest':[
  ['play','Live test','A stutter during a win','I mark the moment while I play on Android. The meter reads 44 FPS right now, below the 60 FPS goal. Sweet60 records the timing of my taps for a replay.'],
  ['start','Setup','Pick the build and starting state','I can install an APK or build from the game folder. I choose whether to keep progress. I use the same starting conditions for the comparison.'],
  ['devices','Devices','Check the phone and the game','The connected device and its running game appear together. I can use USB or wireless debugging, and calibrate the phone before testing.'],
  ['overview','Overview','Choose the first thing to inspect','The overview brings together frame rate, pauses, graphics memory and draw calls. In this run, the three pauses point to rendering.'],
  ['results','Report','Turn a symptom into a test','The whole run averaged 48 FPS. The report flags repeated drawing and suggests grouping identical objects. The team summary and the technical prompt serve different readers.']
 ],
 'Assets':[
  ['textures','Images','0.4 MB on disk, 16 MB in memory','The orchard texture is only about 0.4 MB to download. At 2048 × 2048, its decoded pixels occupy about 16 MB of graphics memory. I can sort by cost and see which image deserves attention.'],
  ['texture','Texture detail','Check the actual picture','The preview ties the size, format, compression and upload time to one asset. I can check how large the orchard really appears in the game before changing it.'],
  ['meshes','3D models','One shape, 48 separate draws','Sweet60 lists model files and the shapes the GPU draws, even for geometry built in code. The first row is drawn 48 times. The last row shows how several copies can share a draw call.'],
  ['model','Wireframe','Find the repeated shape','The 3D preview identifies the marble. I can spin the mesh, zoom in and inspect its wireframe. I would first try batching the copies while keeping the same silhouette.'],
  ['audio','Audio','A small file can decode into a large sound','The music is about 0.7 MB to download and 12.4 MB in memory. Duration, play counts and decode time help me decide what to stream and which short effects to keep ready.']
 ],
 'Performance':[
  ['frames','Frame rate','Line up the spike with the work','At 60 FPS each frame has about 16.7 ms. I read frame time, code, drawing and memory on the same timeline to see what changed during a pause.'],
  ['pauses','Stutters','A single frame took 112 ms','The game missed about six refreshes. I can group similar pauses or inspect them in order. Here the code finished quickly but drawing took too long.'],
  ['loading','Loading','First frame and ready to play','The first picture appears after 1.2 seconds. The game reports that it is ready at 1.6 seconds. The file timeline shows what was still downloading in between.'],
  ['memory','Memory','Which objects stayed alive?','I compare snapshots taken on the same screen before and after a round. This separate example flags 48 marble trails. I follow what holds them and repeat the test before calling it a leak.']
 ],
 'Diagnostics':[
  ['analytics','Game events','Did every win send an event?','Three starts and three completions appear in the event list. I can inspect payloads and timestamps, or use the automatic check to catch missing events.'],
  ['log','Console','Review messages from the phone','I can filter messages, warnings and errors from the running game. The level sequence gives me a way to match the logs to a reported problem.'],
  ['issues','Issues','Keep a finding across tests','I can open a finding, copy its fix prompt and track it across builds. A problem that comes back gets its own status.']
 ],
 'Fix & replay':[
  ['agent','Fix loop','Give a coding agent a repeatable test','With a replayable run, a Git project and a signed-in agent, I can limit the attempts. Sweet60 measures two reference replays, then rebuilds and retests each change.'],
  ['agents','AI integrations','Connect a developer’s editor','An MCP client such as Cursor or Claude Code can request a report and supporting measurements. A developer can also copy a prompt and apply a change manually.'],
  ['table','Compare','Same phone, same taps','In this example the average rises from 48 to 59 FPS and pauses drop from three to zero. First-frame time stays at 1.2 seconds. The goal is still 60 FPS.'],
  ['build','Build & install','Run the next build on the phone','I can select a web game folder, package it for Android and install it. Test history lets me replay the same recording instead of trying to remember how I played.']
 ]
}
const extraMovies={
 'pressureglass-taskkeel':'taskkeel-v2','h5-prototype-framework':'h5-framework',
 'number-puzzle-blocks':'number-puzzle-blocks','paint-paws':'paint-paws','pour-art':'pour-art',
 'art-director':'art-director','mosslight':'mosslight','ue-metahuman-crowd':'ue-crowd'
}
const adCuts={'color-block-rush':'color-block-rush','paint-by-logic':'paint-by-logic','lift-off':'gift-stack'}
const stillLabels={
 'pressureglass-taskkeel':['Unity scene','Agent roles','Handoff'],
 'driftbrief':['Project map','Setup'],
 'h5-game-builder':['Agent roles','Build process'],
 'animal-park':['Board','Queue','Train cars']
}

// Two frames from each gameplay recording, chosen to show a move and its consequence.
const gameplayFrames={
 'aqua-jam':[
  ["At the dock","The riders on the bank match the blue boat. Watch how the colour of the boat tells you who can board."],
  ["At capacity","The counter reads 10/10. The boats waiting below need a space on the river before another can leave."]],
 'color-block-rush':[
  ["Before the match","The two pieces of the magnifying glass sit on the left. One empty square gives them room to meet."],
  ["The clear","Both pieces come off the board together. The player gets a clear view of the space that just opened up."]],
 'lift-off':[
  ["Chain bonus","The yellow parcels move together. The +2 shows how many joined the stack in that step."],
  ["Balloon lift","The green stack on the left has reached ten. The balloon removes the parcels and frees a pallet."]],
 'pack-it-shut':[
  ["The queue","The duck is next. The camera and book have already taken two of the corners."],
  ["Packed case","The larger bags leave narrow spaces. Those gaps matter because the small pieces have to fit too."]],
 'float-out':[
  ["Plug the gap","The lower chamber has a drain. The crate on the right can change how much water stays in the tank."],
  ["Two exits","Each duck needs water on its own side. Both valves draw from the same supply."]],
 'paint-by-logic':[
  ["Flower outline","The numbered spaces still belong to the puzzle. The solved area already reads as a flower."],
  ["Red panda","The red panda uses a denser grid. The unsolved cells at the lower right leave fewer choices for that last 6."]],
 'mix-jam':[
  ["Full tank","The green tank has reached its exit. Matching each full tank to its door creates space for the next pair."],
  ["Colour mixing","On the right, red meets yellow beside the orange door. Planning the mix also means leaving a route to the exit."]],
 'pour-art':[
  ["Waiting rack","Four bottles are waiting under the cup, with just one place left for an out-of-order pick."],
  ["Sunrise at Sea","The finished pour resolves into a landscape. The palette next to the canvas is the sequence the player just solved."]],
 'glass-and-light':[
  ["Layered glass","The coloured rivets hold overlapping panes together. The lanterns and five spare holders limit what can come off next."],
  ["Exposed layers","The lower panes have fallen away. The bright opening shows exactly how much of the window is clear."]],
 'paint-paws':[
  ["First routes","A cat can leave through the door of its own colour. Check the paint between each cat and the edge."],
  ["Last route","One cat remains. The blue door is just below it, with a different colour of paint to its right."]],
 'number-puzzle-blocks':[
  ["Number clues","Each number gives the area of one rectangle. Solved cells have a raised edge and a small highlight."],
  ["Butterfly","Level 23 ends with the complete image. Individual beads still catch the light after the grid disappears."]],
 'mosslight':[
  ["Courtyard","The wide view keeps the player and the path of the disc visible together."],
  ["Flower animation","The close camera shows the way the petals open around the centre of the flower."]]
}

// Secondary recordings have their own editorial track. Keys match the local media paths.
const additionalCues={
 'assets/comparison.mp4':[
  [0,'Find the live set','The first line is the sequence players see in the live game. It gives both test sets a baseline.'],
  [2.05,'Compare the A/B variants','Control differs from live at 6% of positions. Reorder changes 52%. All three sets were in the same package.'],
  [6.5,'Locate the changes','Each bar compares difficulty at the same point in the sequence. Red is harder and green is easier.'],
  [10.5,'Check what moved','The portal arrives at level 25 instead of 18. The number of hard levels falls from 74 to 58.']
 ],
 'assets/analysis.mp4':[
  [0,'Start from the manual test','Playing one level at a time gives a detailed view of the opening and very little information about the end.'],
  [17.9,'Map 400 levels','The full curve makes the early climb visible. The next overlay marks each new mechanic.'],
  [33.7,'Inspect the first 15 levels','Check the hidden bus at level 5, the first booster at 6 and the home screen at 15.'],
  [43.1,'Find the ad rules','The first ten levels have no ads. After that, a win can trigger an ad, with timing and retry rules.'],
  [50.5,'Identify the A/B test','Three level sets ship together. Comparing matching positions shows where the reorder changes the challenge.'],
  [65.5,'Check build support','The same workflow covers Unity builds and web games packaged for Android.']
 ],
 '../art/ad-studio-reel.mp4':[
  [0,'Compare the first move','Jelly Stretch uses the same board for the recording and the playable. Follow the green piece.'],
  [3.06,'Continue the puzzle','The orange piece is still in reach when the player takes control.'],
  [6.18,'Change games','In Aqua Jam, the route through the river replaces the sliding puzzle. Watch the blue boat.'],
  [9.4,'Keep the river running','The boat positions carry through the handoff so the player can send the next one.']
 ],
 '../art/ad-studio.mp4':[
  [0,'Approve the video','Jelly Stretch starts with a recorded move. The playable needs to begin with the same puzzle.'],
  [7.2,'Check a second opening','Aqua Jam opens with the river and the boats. Compare the first few seconds with its playable version.'],
  [18.8,'Compare the two pieces of work','The games have different controls and goals. The capture and approval steps stay the same.'],
  [25.1,'Choose networks','I select the networks and check the packaging rules for each one.'],
  [32.2,'Review the exports','This example took about six minutes from the approved video to the exported files.']
 ],
 'stories/ad-studio-ad-color-block-rush.mp4':[
  [0,'Teach the drag','The hand and first line of copy point at a pair of matching pieces.'],
  [7.6,'Leave a problem open','A few quick matches create space. The ad then asks how to free the ice cream.'],
  [17.7,'End on a choice','The end card keeps the unfinished board in view so the invitation to play has context.']
 ],
 'stories/ad-studio-ad-gift-stack.mp4':[
  [0,'Place a stack','A hand picks a landing spot. The matching parcels move across before the next tap.'],
  [6.1,'Build a chain','Successive placements bring the stacks together. The counter shows how many parcels move each time.'],
  [17.1,'Show the reward','The green balloon carries away a completed stack. The space underneath becomes useful again.']
 ],
 'stories/ad-studio-ad-paint-by-logic.mp4':[
  [0,'Follow the hand','The pointer traces a rectangle. Watch how the area fills in around the clue.'],
  [8.5,'Read the silhouette','The remaining gaps make the viewer guess the picture before the puzzle ends.'],
  [19.5,'Reveal the parrot','The numbers disappear and the coloured squares become the final picture.']
 ],
 '../art/game-forge.mp4':[
  [0,'Compare one unsolved board','The same numbers and positions make the surface treatment easy to compare.'],
  [3.6,'Check a solved board','When every gap is filled, the edges between pieces still need to read clearly.'],
  [5.6,'Try another game','Three treatments use the same layout. I can compare the art without changing the puzzle.'],
  [9.3,'See the result in play','The last shot shows the chosen treatment in the running game.']
 ],
 '../art/game-ideas.mp4':[
  [0,'Match the concept to the rules','The mockup keeps the positions from the playable blockout on the left.'],
  [3.75,'Compare the pitches','I read each idea by its first action and the choices left after it.'],
  [8.8,'Judge the final layout','The last example shows the board, pieces and available actions in a single portrait view.']
 ]
}
