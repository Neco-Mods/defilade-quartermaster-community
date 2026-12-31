# AI commander

The sides the computer runs use Quartermaster too: they buy its vehicles, fire its missiles and artillery, set up batteries and fetch their wrecks.

![Vehicles of the garage the computer has bought, by its base](../img/ai-commander-army.png)

> **New.** Seen at work in a few matches, not balanced yet.

## What they do

- **Buy** tanks, troop carriers, artillery, air defence, helicopters and a recovery vehicle, at their own factories and helipads and with their own supply. The game's commander keeps most of the income for its own purchases.
- **Fire missiles** at vehicles they have seen, also on the move.
- **Fire artillery** at groups they have seen, never next to their own men.
- **Set up** a NASAMS, Patriot or S-400 near one of their bases, and move it if that base falls.
- **Blow a bridge** only to stop an attack they cannot hold: engineers place the charges, and it goes up when the enemy arrives. Two in a match at most, never the last one, and never with their own men on the other side.
- **Fetch wrecks** with the M88A1 and repair them by a base.

They know only what their side has seen, and pay the same prices as you.

## Which side gets what

A BLUFOR commander, against you or beside you, buys the American vehicles; a REDFOR one buys the Russian ones. **None ever has a vehicle of the other side.** Either can also have an airfield and the aircraft of its side, when **The enemy has aircraft too** is on: see [Air support](air-support.md).

An allied commander must have supply of its own. It never spends yours and never moves your units.

## Settings

<!-- settings:ai_commander -->
| Setting | Default | Range | What it does |
|---|---|---|---|
| **The enemy uses them** | on |  | Sides against you that the computer runs. |
| **Allies use them** | on |  | Commanders of the computer on your side. They spend their own supply, never yours, and leave your units alone. |
| **How much they buy (% of income)** | 30 | 0 to 100 | The part of the supply that comes in which may go to Quartermaster's vehicles. The rest stays with the game's own commander. 0: they buy nothing and use what they have. |
| **Tanks and troop carriers** | on |  | They may buy them. |
| **Missiles on vehicles** | on |  | Vehicles with a launcher are told to fire at vehicles their side has seen, also while they drive. |
| **Artillery** | on |  | They may buy howitzers and HIMARS, and fire them at groups their side has seen, away from their own men. |
| **Air defence** | on |  | They may buy air defence, and set batteries up by their bases. |
| **Helicopters** | on |  | They may buy helicopters when a helipad is free. The game's commander flies them. |
| **Recovery** | on |  | They may buy a recovery vehicle, and fetch their wrecks to be repaired by a base. |
| **Bridges** | on |  | Engineers may mine a bridge to stop an attack their side cannot hold, and blow it when the enemy reaches it. At most two in a match, never the last one. |
<!-- /settings -->

## Good to know

- What they have bought stays when you switch this off.
- It does nothing in the campaign or in the sandbox.
