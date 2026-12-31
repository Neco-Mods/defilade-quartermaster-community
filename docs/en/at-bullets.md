# AT Bullets

Gives snipers a few anti-tank rounds. They do not destroy a vehicle, but they can kill its driver and leave it standing.

![Green brackets round an enemy vehicle in range](../img/at-bullets-aim.png)

## Take the shot

1. Select one or more snipers. **AT BULLETS** appears on their card, with the rounds left.
2. Press it.
3. Point at an enemy ground vehicle and look at the brackets round it:
   - **Green**: a selected sniper can take the shot. The distance is shown.
   - **Red**: nobody can, and the reason is shown: too far, no clear line of fire, no rounds left.
4. Click the vehicle. The nearest sniper who can fires.

Right click, <kbd>Esc</kbd> or a click on empty ground cancels.

## What a hit does

Each hit has a chance to kill the driver, 20% by default. Without a driver the vehicle stops. Once nobody else is in it, you can [capture it](crew.md#capture-a-vehicle).

## Settings

<!-- settings:at_bullets -->
| Setting | Default | Range | What it does |
|---|---|---|---|
| **Chance to kill the driver (%)** | 20 | 0 to 100 | Chance of each hit to kill the driver. |
| **Rounds per sniper** | 14 | 1 to 100 | How many anti-tank rounds a sniper carries. They are not refilled. |
<!-- /settings -->

## Good to know

- Rounds belong to each man and are not refilled.
- The range is the sniper's own sight range.
- It does not work on helicopters.
