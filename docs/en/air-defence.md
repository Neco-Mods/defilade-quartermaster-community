# Air defence

Batteries that shoot down what flies. The Patriot is described here; the NASAMS and the S-400 are bought and built in the [garage](garage.md).

## Patriot

An anti-air battery of six trucks for BLUFOR, bought and ordered as one. It guards the ground around it against rockets, bombs, missiles and aircraft.

![A launcher set up, with its canisters raised](../img/patriot-ready.png)

### The six trucks

| Truck | Job |
|---|---|
| Radar | Leads the column and looks ahead |
| Two launchers | Four missiles each |
| Ammunition | Carries eight spare missiles, gone from its bed one by one |
| ECS | The control station |
| Antennas | The link to the other battery |

> **In the making.** The launchers need the ammunition truck, the radar and the control station. Losing the antennas changes nothing yet.

### Get one

1. Have a supplied factory.
2. Open the vehicles tab of the purchase bar and press **Patriot**. It costs 4000 supply.
3. The trucks leave the factory one after the other and gather at its rally point, or in front of the gate.

You can have two batteries at a time, counting the ones on order. Right click on its card in the bar cancels the last order and gives the supply back.

In the sandbox there is also a **PATRIOT** button above the order bar: press it and click the ground. That one is free and has no limit.

![The Patriot in the purchase bar](../img/patriot-buy.png)

### Use it

- **One click takes all six.** <kbd>Alt</kbd>+click takes one alone.
- **The PATRIOT BATTERY card** shows while all of it is selected: its state, what it brought down, launchers ready, missiles, reserve and what each truck is doing. The buttons **SET UP / PACK UP**, **FACE** and **HOLD FIRE** are on it. Click a row to select that truck alone.
- **PATRIOT ENGAGES**: choose on the card which kinds of target the battery fires at (rockets, bombs, ballistic, missiles, helicopters, jets, drones). It counts for its Patriot launchers only, not for the Flakpanzer.
- **A lost truck**: its row gets the button **REPLACE**, with the price. The new one leaves the factory and drives to the place by itself. Click again while it is being built to give it up.
- **Escort**: the battery comes with an **engineer MRAP** (a setting switches that off). The card also sells an **MRAP with seven guards** and a **Flakpanzer**, at the game's own prices. They travel with the battery, but a click on one opens its own card and it can be ordered by itself; the next order to the battery brings it back. A **third launcher** can be bought there too. With the [garage](garage.md) on you can put together batteries of your own, with the extras from the start.
- **Send it** with a right click, like any vehicle. It drives in file, by road wherever there is one, and stops in file, packed. The least is 60 metres.
- **SET UP**: press it on the card. One circle shows the room it needs, a dashed one its range. Press on the ground where its middle shall be, drag towards the front and let go: it turns round that middle, drives there, every truck enters its place and sets itself up. A truck still on its way somewhere else is called in.
- **PACK UP** packs all of it. While it is set up it does not drive: pack first.
- **FACE**: while it is set up, press it and click the ground. The radar packs, turns to look that way and sets up again; the others stay where they are.
- **Selected, it always shows its range** as a dashed circle.
- **A launcher fires by itself** when its card says **READY** and it has a crew, and only once its battery's radar and control station are set up too: until then it says **WAITS FOR RADAR** or **WAITS FOR CONTROL**, and without them **NO RADAR** or **NO CONTROL**. The missile hunts its target and comes round again if it flies past.
- **HOLD FIRE**: press it on the card. It counts for all batteries. Click again to fire at will.

### What it shoots at

In this order:

1. Rockets, bombs and ballistic missiles that would land near it, the soonest first. Those that fall elsewhere are left alone.
2. Enemy anti-air missiles near it.
3. Helicopters, jets and drones in range. Parked aircraft are ignored.

Each launcher has four missiles and turns its canisters towards the target before it fires. When they are gone, or after 15 quiet seconds, it replaces them one by one from the eight on the ammunition truck, which must stand set up within 110 metres. Once empty, or with fewer than four and all quiet, that truck fetches more from the nearest base by itself and comes back to its place with eight. In the sandbox, without any base, the eight are back after 45 seconds.

### Where to put it

- Behind your front, so that the circle it guards covers what matters.
- On open ground, about 75 by 50 metres. Where there is no room, trucks take the nearest free place.
- They are trucks. Keep enemy infantry and tanks away from them.

### Settings

<!-- settings:patriot -->
| Setting | Default | Range | What it does |
|---|---|---|---|
| **Price (supply)** | 4000 | 0 to 20000 | Paid when you order the battery. It also takes 12 men where the match counts them. |
| **Most batteries you can have** | 2 | 1 to 12 | In the field and on order together. The sandbox button does not count. |
| **Time to build (s)** | 90 | 0 to 300 | How long the factory works on a battery. |
| **Engineers with the battery** | on |  | A new battery comes with an MRAP and an engineer squad in it, for the same price. Off: it can be bought on the battery's card. |
| **Hit points of a launcher** | 240 | 50 to 2000 | How much damage it takes. One blow stronger than the game's anti-air vehicle it stands on can still destroy it. |
| **Guarded circle (m)** | 300 | 80 to 800 | Rockets, bombs and ballistic missiles are shot down when they would land this close to the launcher. |
| **Range against aircraft (m)** | 600 | 150 to 1500 | Helicopters and planes are shot at from this distance. |
| **Shoot at rockets and bombs** | on |  | Rocket artillery, air-dropped bombs and ballistic missiles on their way into the guarded circle. For new batteries; each one's card has its own switches. |
| **Shoot at enemy anti-air missiles** | on |  | Missiles fired at your aircraft near the launcher. For new batteries; each one's card has its own switches. |
| **Shoot at aircraft** | on |  | Enemy helicopters, planes and drones the game counts as air targets. For new batteries; each one's card has its own switches. |
| **Chance to bring down a round (%)** | 90 | 10 to 100 | For rockets, bombs and missiles the missile reaches. |
| **Chance to hit an aircraft (%)** | 80 | 10 to 100 | When the missile reaches a jet, helicopter or drone. |
| **Damage to an aircraft (% of its full health)** | 100 | 10 to 200 | 100 brings down most of them with one hit. |
| **Reload, all four (s)** | 40 | 5 to 180 | Missing missiles are replaced one by one from the battery's ammunition truck, when the launcher is empty or has been quiet for 15 seconds. Each takes a quarter of this. Only while both are set up. |
| **Flight time of a missile (s)** | 14 | 5 to 40 | It hunts its target this long, coming round again when it flies past. |
<!-- /settings -->

### Good to know

- Setting up, the trucks go in one at a time where their ways cross. It can take some two minutes.
- Its ways are chosen for long trucks: roads first, clear of walls, across country only where no road leads.
- The yellow ring of a selected launcher is smaller than the truck.
- To the game the launchers are anti-air vehicles, and the enemy treats them as such.
- An enemy BLUFOR commander can buy it too, with [AI commander](ai-commander.md) on.
- With [Vehicle Convoy](driving.md) switched off, the trucks drive one by one and do not take places.

### Credits

Launcher model: ["MIM-104 Patriot Air Defense System"](https://sketchfab.com/3d-models/mim-104-patriot-air-defense-system-95e1e402426f4ddcb543af7a0455cf05) by MirzaArrafiERV_45, licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) on its page. Changed for the game: cut into moving parts, repainted, put behind another truck, animated.
