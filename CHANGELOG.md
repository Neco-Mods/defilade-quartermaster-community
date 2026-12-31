# Changelog

What changed for the player, version by version. The newest first.

## 0.3.0 (31 Dec 2026)

### Close air support
- **Four aircraft on one airfield.** The airfield has four bays, two on each side of the runway near one end (the limit *Most aircraft you can have* goes up to 4; it stays 2 until you raise it).
- **No more taxiing.** An aircraft rolls out of its bay straight onto the runway and takes off from beside it; it lands from the other end, stops beside its bay and goes straight in. Too high at the touch point, it goes round again.
- **Bombs and the cannon hit harder.** New setting *Weapon impact* (150%): bombs, cluster bombs and the cannon hit harder and further than their real figures, and their blasts look bigger. 100% is the real figures. The loadout desk shows the radii as they are.

### Helicopters
- **Heavy-lift hook.** The load swings on its rope (four ropes) and slows the helicopter; the hook is brought over the load and lowered until it stands. One order says what and where; **CUT LOAD** lets it go at once, and a fall from high up damages or loses it. Nothing is lifted out of a pit. A line on the card says what the helicopter is doing with its load.
- **Supplies by helicopter.** SUPPLIES on a heavy helicopter's card: a pallet of ammunition is put out by its helipad, the helicopter fetches it on the hook and sets it down where you click; there it becomes the game's ammunition crates, from which soldiers nearby take magazines and grenades. Price and number of crates in the settings.
- **Hook from the ground.** On the ground, a vehicle that does not fit inside (or with the hold full) is lifted on the hook: the helicopter takes off for it, also right by its helipad. A jeep's crew rides along.

### Features grouped
- **Fewer, larger features.** In the panel and the wiki, features of one subject are now one: **Air defence** (the Patriot), **Driving** (Copilot, Vehicle Convoy, Driver Tests), **Infantry** (AT Bullets, Blow Bridges), **Aviation** (Close air support, Ground Landing) and **Toolbox** (Photo Mode, Performance, Mod Manager, Steep Shot Guard). One switch turns a whole group on or off; under **MORE** each part keeps its own switch and settings. Your settings and keys stay as they were.
- **Updating by hand?** Delete the old `quartermaster` folder before you copy the new one. A part's old folder left beside its group is not loaded, and the log says so.

### Languages
- **Simplified Chinese.** When the game's language is 简体中文, Quartermaster's panel, settings, garage, cards and messages are in Chinese too. It follows the game's own choice; no setting.
- **The wiki in Chinese**: every page, with the same words as the panel. A button 中文 beside EN and PT.
- **The wiki has a new look**: one dark page with the menu on the left, as a field manual, and the menu in order of what matters most (vehicles and aircraft first, tools and help last).

### Known
- In tight manoeuvres a vehicle of a convoy may touch one that starts to move beside it. Being mended.
- The slow loss of memory while the game draws is the game's own: only its developers can mend it. *Few frames in an untouched pause* (Performance) spares a long pause.

## 0.2.0 (31 Dec 2026)

### Balance
- **Every vehicle of the garage balanced** against the game's own vehicles and real figures: price, hit points, build time and top speed of all 54, and the price of every module. A vehicle is priced from one of the game's of the same kind, by how much harder it is to kill, how fast it is and what it carries, not by what it costs in dollars.
- **Modules now cost more than supply**, each in a way that fits it. **Weight**: what it weighs slows the vehicle down, takes off acceleration and, on the turret, slows its turn (the game's own formula, the one of its T-90M kit). **Seats**: a turret with a basket, a mortar or reloads stowed inside take places of the troops. **Factory time**: more seconds to build. The tooltip of a module says what it costs ("Weighs 1.8 t: top speed -10%, the turret -36%; 2 seats fewer; +20 s at the factory"), and the garage shows the vehicle's WEIGHT and TOP SPEED.
- **Close air support**: the loadout desk shows the figures of each weapon in its tooltip (harm, reach, how far it hurts men, how it aims). The AGM-65 Maverick and the Kh-29 hurt as far as their real explosive filling says (36 and 116 kg), the same rule as the bombs.

### Models
- The **Su-35** wears a model of its own, and the stores that were drawn or borrowed (APKWS, cluster bombs and others) are real models now. Nothing hung under a wing goes through anything else.

### Fixes
- **Excavators dig their trenches again.** With "Every vehicle drives itself" on, our drivers took them over and the game's digging gave up.
- **A limping man in a convoy's cover gets into a vehicle**: he walked straight at the door and stood against any vehicle in between. He now finds his way round them.
- **Mods page**: a reloaded mod no longer keeps showing the errors of its load before.

### Performance
- **A paused battle you leave alone draws few frames.** The game loses a little memory with every frame it draws (about 1.3 GB an hour, with or without mods); a night in tactical pause filled a computer's memory. Paused and untouched for 30 s, it now draws 5 frames a second; the first touch of mouse or keyboard brings yours back. Settings: *Few frames in an untouched pause*, *Untouched pause after*, *Frames a second then* (Performance).

### Known
- In tight manoeuvres a vehicle of a convoy may touch one that starts to move beside it (heavier vehicles since the balance). Being mended.
- The slow loss of memory while the game draws is the game's own: only its developers can mend it. The measure above only spares a long pause.

## 0.1.0 (28 Dec 2026)
First version on Nexus.
