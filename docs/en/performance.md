# Performance

Times the frames of your own battle and offers a few ways to make them shorter. Each is off until you switch it on, and says what you lose on screen. One is on from the start: a paused battle you leave alone draws few frames.

![The Performance page: measures, the last stretch timed and COMPARE MY CHOICE](../img/perf-page.png)

## Let it keep the frame rate

Switch on **Keep the frame rate by itself** and choose **How far it may go**. When the battle grows heavy, things are lowered one by one, on the side that weighs more (**proportional**: on both sides in turn), and put back when there is room again.

| Level | From the start | When it grows heavy: the picture | When it grows heavy: the battle |
|---|---|---|---|
| **light** | nothing | simpler models, no shadows from explosions; simpler men far away, no sway, sun shadows at half detail; no smoothing of edges | never touched |
| **proportional** | nothing | both sides in turn, whichever weighs more: simpler models, no shadows from explosions; simpler men far away, no sway, sun shadows at half detail; 3D resolution 75%; no smoothing; 3D resolution 65% | men posed every second step; 25 steps a second; 20 steps a second |
| **balanced** | nothing | what **light** does and no glow; 3D resolution 70%; sun shadows at a quarter; 3D resolution 55% | men posed every second step; 20 steps a second instead of 30 |
| **strong** | simpler models and men far away, no sway, no glow, no smoothing, no shadows from explosions, sun shadows at half detail | sun shadows at a quarter and 3D resolution 65%; 3D resolution 50% | plainer men; 20 steps a second; men posed every third step |
| **maximum** | the same, simpler still, and sun shadows at a quarter | 3D resolution 50%; no sun shadows | plainer men and 20 steps a second; then slow motion |

It aims at 30 fps. In the heaviest battles all of it together may not be enough: then fewer units is what helps. The panel shows what is lowered at the moment. Leave the settings below at their defaults, or they stay lowered all the time.

## Find out what helps you

1. Start a heavy battle and let it run.
2. Open the panel, go to **Features**, then **Performance**, and press **TRY EACH**.
3. Close the panel and play on. Keep the camera still if you can.
4. After about thirteen minutes a message says it is finished. The result of each measure is on the same page. **Fires end in time for the clean-up** is not among them: what it saves shows only after minutes.

Each measure goes on and off every few seconds while this runs. Shadows and movement change on screen: that is the test, not a fault.

| Result | What to do |
|---|---|
| faster | Switch the measure on if you can live with what it costs. |
| no clear difference | Leave it off: you would lose detail for nothing. |
| slower | Leave it off. |
| the battle is too light to tell | The frames are already as short as your screen or the game's limit allows. Try again in a bigger battle. |

**COMPARE MY CHOICE** does the same in about a minute for all the measures you switched on, taken together.

A pause, or leaving the game's window, repeats the few seconds it interrupted. The end of the match stops the comparison.

## Settings

<!-- settings:performance -->
| Setting | Default | Range | What it does |
|---|---|---|---|
| **Keep the frame rate by itself** | off |  | While the battle runs smoothly everything stays as you set it. When it grows heavy, the settings below are lowered one by one until the frame rate is reached, and put back when there is room again. It lowers what weighs more at the moment, the picture or the battle. |
| **How far it may go** | balanced | light, proportional, balanced, strong, maximum | light: only what is hardly seen, never the battle. proportional: the picture and the battle go down together, so the picture loses less. balanced: what weighs more goes down first. strong: the small things are lowered from the start, the rest sooner and further. maximum: of the picture all but the resolution is lowered from the start, and as a last resort the sun casts no shadows and a heavy battle runs in slow motion. |
| **Frame rate to keep** | 30 | 20 to 60 | What the switch above aims at. It is an aim, not a promise: when all is lowered there is nothing more to give. |
| **It may work out the battle 20 times a second** | on |  | Its last resort when the battle itself is too heavy. Off: it only lowers the picture. Single player only. |
| **Fires end in time for the clean-up** | off |  | The game takes a wreck away only when its fire is out, after about 130 s, even if its own clean-up is set to 1 MIN. With this the fire ends in time for what you set there. Nothing happens at 3 MIN and more. You lose: wrecks burn shorter, and their cover is gone earlier. Single player only. |
| **Steps a second in heavy battles** | 30 | 20 to 30 | 30 is the game's own. Fewer means less work. You lose: precision, movement, shots and collisions are worked out in larger steps. Single player only. |
| **Never two steps in a frame** | off |  | Below 30 fps the game works out two steps of the battle in one frame to keep its clock, which makes the frame longer still. With this it works out one: more frames, and every step exactly as before. You lose: in a heavy battle time runs slower than the clock on the wall. Single player only. |
| **Men are posed every N steps** | 1 | 1 to 3 | 1 is the game's own. 2 or 3 works out the bodies of the men on screen half or a third as often. You lose: smoothness, men move in small jerks, most at close zoom. |
| **Plain body motion** | off |  | Leaves out the fine work on the men's bodies: feet that stay where they were put, the give of a body that starts, stops, crouches or leans. You lose: feet slide a little and changes of stance look harder. |
| **Vehicles do not sway** | off |  | Leaves out the rocking of vehicles on rough ground, when they brake and when something explodes beside them. Only the look. |
| **Simpler men below (pixels)** | 0 | 0 to 60 | 0 is the game's own, 15. Men smaller than this on the screen are drawn simpler. You lose: detail on men seen from far. |
| **Simpler models from (pixels)** | 0 | 0 to 8 | 0 is the game's own. Higher lets the engine draw a simpler version of a model as soon as the difference is under this many pixels. You lose: outlines a little rougher, most from 4 up. |
| **3D resolution when zoomed out (%)** | 85 | 50 to 85 | 85 is the game's own. Lower is less work for the graphics chip and a softer picture. Text and panels stay sharp. It works only while the resolution in the game's menu is one that adapts, such as AUTO. |
| **No smoothing of edges** | off |  | Edges look more jagged. |
| **No glow** | off |  | Bright things such as fire and flashes no longer shine beyond their edges. |
| **Explosions cast no shadows** | off |  | The light of an explosion no longer throws shadows. You lose: the short moving shadows round a blast. The light stays. |
| **Detail of the sun's shadows** | full | full, half, quarter | How finely the shadows of the sun are drawn. Below full their edges are softer and small shadows, such as those of men seen from far, lose their shape. |
| **The sun casts no shadows** | off |  | You lose: all shadows of the sun, the picture looks flat and heights are harder to read. Meant above all to find out what the shadows cost on your machine. |
| **Few frames in an untouched pause** | on |  | While the battle is paused and you touch neither mouse nor keyboard, the game draws only a few frames a second; the first touch brings yours back. The game loses a little memory with every frame it draws, and a night in pause filled the computer's memory. You lose: nothing that moves, the battle stands. |
| **Untouched pause after (s)** | 30 | 5 to 300 | How long the pause has to go untouched first. |
| **Frames a second then** | 5 | 1 to 20 | Fewer frames lose less memory. The first touch is answered within one of them. |
<!-- /settings -->

## Good to know

- **A paused battle you leave alone draws few frames.** The game loses a little memory with every frame it draws, whatever it shows: about 1.3 GB an hour, and a night in tactical pause filled the computer's memory. While the battle is paused and you touch neither mouse nor keyboard for 30 s, it draws 5 frames a second; the first touch brings yours back. While you play nothing changes: that part only the game's developers can mend.
- Nothing here changes the rules of the game. These touch the battle: **Steps a second in heavy battles** (it is worked out in larger steps), **Fires end in time for the clean-up** (wrecks go earlier) and **Never two steps in a frame** (a heavy battle runs in slight slow motion).
- Everything goes back to the game's own way when a match ends or the feature is switched off.
- Do not use it together with another mod that changes the same things. Your results would mix the two.
