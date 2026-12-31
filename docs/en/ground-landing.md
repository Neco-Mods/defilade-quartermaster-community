# Ground Landing

Transport helicopters, such as the UH-60, land on open ground to let soldiers out and in, and rope them down onto a roof.

![The helicopter's card with LAND ON GROUND and LAND + EXIT](../img/landing-card.png)

## Land

1. Select the helicopter.
2. Press **LAND ON GROUND** on its card. Press **LAND + EXIT** to let the soldiers out as well; the number is how many are aboard.
3. Click the ground.

A circle as big as the rotor follows the mouse. Green means it fits. Red means it does not, and says why: no room, the ground is not level, water, or a vehicle in the way. The nearest place that fits is then shown by a green circle, and the helicopter uses that one.

Right click or <kbd>Esc</kbd> cancels.

![The landing circle: green where it fits, red where it does not](../img/landing-circle.png)

## Get soldiers aboard

**The helicopter is on the ground.** Select the soldiers and right click any part of its body: the boarding pointer shows from nose to tail. It stays where it is, and they come to it, however far. If there is not room for all of them, a notice says how many stay behind.

**The helicopter is somewhere else.** Select the soldiers and press **HELI PICKUP** on their card. The nearest transport helicopter with room lands beside them and they climb in.

**Getting in and out.** On the ground each soldier goes to the nearest door, walks in and sits near it; leaving, he steps out through the door or, on the Chinook, down the ramp. They go one behind the other and wait until the ramp is down. Leaving, they stay low until they are clear of the doors, move off to the sides and form a ring round the helicopter, each looking outwards. An order of yours counts at once.

## Drop soldiers on a roof

1. With the helicopter in the air and soldiers aboard, press the game's **DISMOUNT** on its card.
2. Point at the ground or at a building. Over a building, the circle goes up to the roof and says ROOF.
3. Click. The men go down the rope there.

The **Chinook** has no ropes: DISMOUNT in the air asks where to land, and the men walk out there.

On the ground, DISMOUNT works as always: they walk out.

![The rope circle on the roof of a building](../img/landing-roof.png)

## How long it waits

On open ground the helicopter stays until you order it. After 30 seconds with nothing to do it flies back to its helipad. Men getting in, getting out or on their way start the count again.

## Settings

<!-- settings:heli_landing -->
| Setting | Default | Range | What it does |
|---|---|---|---|
| **After unloading** | stay | stay, take off, go back | stay on the ground, take off and hover there, or fly back to where the order was given. |
| **After picking up** | stay | stay, take off, go back | The same choice, after collecting soldiers. |
| **Back to the helipad after (s)** | 30 | 0 to 600 | On open ground without anything to do this long, it flies back to its helipad. 0 = never. |
| **Land this far from the soldiers (m)** | 18 | 12 to 60 | Where it sets down when it comes to collect men, measured from the middle of the group. |
| **Look for flat ground within (m)** | 25 | 0 to 80 | If the chosen place is too tight, the nearest one that fits is used. |
| **Give up on boarders after (s)** | 45 | 10 to 180 | Counted from the last time any of them came closer: it waits as long as they are coming. |
| **Land** | none | any key | Same as the LAND ON GROUND button. |
| **Land and unload** | none | any key | Same as the LAND + EXIT button. |
<!-- /settings -->

## Good to know

- It flies home after the wait even with soldiers aboard. Set the time to 0 if you want it to stay for good.
- While it is on such a trip, a [convoy](convoy.md) it supports leaves it alone. Afterwards the convoy may call it back.
- If the game has a key for DISMOUNT, the key drops the men at once, without asking where.
