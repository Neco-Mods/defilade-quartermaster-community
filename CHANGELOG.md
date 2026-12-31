# Changelog

What changed for the player, version by version. The newest first.

## 0.2.0 (31 Dec 2026)

### Balance
- **Every vehicle of the garage balanced** against the game's own vehicles and real figures: price, hit points, build time and top speed of
  all 54, and the price of every module. A vehicle is priced from one of the game's of the same kind, by how much harder it is to kill,
  how fast it is and what it carries, not by what it costs in dollars.
- **Modules now cost more than supply**, each in a way that fits it:
  - **weight**: what it weighs slows the vehicle down, takes off acceleration and, on the turret, slows its turn. The game's own formula, the
    one of its T-90M kit;
  - **seats**: a turret with a basket, a mortar or reloads stowed inside take places of the troops;
  - **factory time**: more seconds to build.
  The tooltip of a module says what it costs ("Weighs 1.8 t: top speed -10%, the turret -36%; 2 seats fewer; +20 s at the factory"), and the
  garage shows the vehicle's WEIGHT and TOP SPEED.
- **Close air support**: the loadout desk shows the figures of each weapon in its tooltip (harm, reach, how far it hurts men, how it aims).
  The AGM-65 Maverick and the Kh-29 hurt as far as their real explosive filling says (36 and 116 kg), the same rule as the bombs.

### Models
- The **Su-35** wears a model of its own, and the stores that were drawn or borrowed (APKWS, cluster bombs and others) are real models now.
  Nothing hung under a wing goes through anything else.

### Fixes
- **Excavators dig their trenches again.** With "Every vehicle drives itself" on, our drivers took them over and the game's digging gave up.
- **A limping man in a convoy's cover gets into a vehicle**: he walked straight at the door and stood against any vehicle in between.
  He now finds his way round them.
- **Mods page**: a reloaded mod no longer keeps showing the errors of its load before.

### Performance
- **A paused battle you leave alone draws few frames.** The game loses a little memory with every frame it draws (about 1.3 GB an hour,
  with or without mods); a night in tactical pause filled a computer's memory. Paused and untouched for 30 s, it now draws 5 frames a
  second; the first touch of mouse or keyboard brings yours back. Settings: *Few frames in an untouched pause*, *Untouched pause after*,
  *Frames a second then* (Performance).

### Known
- In tight manoeuvres a vehicle of a convoy may touch one that starts to move beside it (heavier vehicles since the balance). Being mended.
- The slow loss of memory while the game draws is the game's own: only its developers can mend it. The measure above only spares a long pause.

## 0.1.0 (28 Dec 2026)
First version on Nexus.
