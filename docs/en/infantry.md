# Infantry

More for your squads, from their card: snipers with anti-tank rounds, engineers who blow bridges. Each part has its own switch in the panel.

## AT Bullets

Gives snipers a few anti-tank rounds. They do not destroy a vehicle, but they can kill its driver and leave it standing.

![Green brackets round an enemy vehicle in range](../img/at-bullets-aim.png)

### Take the shot

1. Select one or more snipers. **AT BULLETS** appears on their card, with the rounds left.
2. Press it.
3. Point at an enemy ground vehicle and look at the brackets round it:
   - **Green**: a selected sniper can take the shot. The distance is shown.
   - **Red**: nobody can, and the reason is shown: too far, no clear line of fire, no rounds left.
4. Click the vehicle. The nearest sniper who can fires.

Right click, <kbd>Esc</kbd> or a click on empty ground cancels.

### What a hit does

Each hit has a chance to kill the driver, 20% by default. Without a driver the vehicle stops. Once nobody else is in it, you can [capture it](crew.md#capture-a-vehicle).

### Settings

<!-- settings:at_bullets -->
| Setting | Default | Range | What it does |
|---|---|---|---|
| **Chance to kill the driver (%)** | 20 | 0 to 100 | Chance of each hit to kill the driver. |
| **Rounds per sniper** | 14 | 1 to 100 | How many anti-tank rounds a sniper carries. They are not refilled. |
<!-- /settings -->

### Good to know

- Rounds belong to each man and are not refilled.
- The range is the sniper's own sight range.
- It does not work on helicopters.

## Blow Bridges

Your engineers blow up a bridge: they put a charge on every span, fall back, and you choose when it goes up.

![Engineers placing charges on a bridge](../img/blow-bridges.png)

### Use it

1. Select a squad with engineers.
2. Press **BLOW BRIDGE** on the card of the squad and click a bridge. `Esc` or the right button gives up.
3. The engineers share the spans between them and work on one charge each. The other men of the selection stand guard at both ends of the bridge.
4. When every charge is in place they all fall back about 45 m, to the side they came from.

The squares over the bridge show each charge: empty, filling, in place.

### Set it off

Right-click the plate over the bridge, **READY TO BLOW**. Its menu speaks of that bridge alone, and you need nobody selected:

| Button | What it does |
|---|---|
| **DETONATE** | Sets off the charges now. If your own men or vehicles are on the bridge or beside a charge, it asks you to press again. |
| **START TIMER** | The charges go off when the time runs out; the countdown stands over the bridge. Press again to stop it. |
| **FUSE** | The length of this bridge's timer: 10 s, 30 s, 1, 2 or 5 minutes. |

You can arm several bridges and blow each one when you want.

You do not have to wait for the last charge: the menu opens on **CHARGES 2/4** too, and brings down the two spans that are ready.

> The timer does not ask before it goes off. Whoever is on the bridge goes with it.

### Good to know

- Charges in place stay there even if the engineers die.
- Give one of the men another order and he leaves the work.
- There is no way back: a fallen span stays down until the match ends.

### Settings

<!-- settings:blow_bridges -->
| Setting | Default | Range | What it does |
|---|---|---|---|
| **Time to place a charge (s)** | 10 | 2 to 60 | For one engineer and one span. A bridge has a charge on every span; several engineers share them. |
| **Fuse of the timer (s)** | 30 | 5 to 600 | What a bridge starts with; its menu has a FUSE button for that bridge alone. |
<!-- /settings -->
