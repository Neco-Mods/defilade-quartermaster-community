# Crew

Vehicle crews that behave like people: they get out of a wreck, stay near, get it repaired and go back to their seats. You decide who boards and what gets captured.

![A crew in cover behind its disabled tank while an engineer repairs it](../img/crew-recovery.png)

## When a vehicle is disabled

1. **They get out** when the vehicle can neither move nor shoot.
2. **They hide** on the far side of it, or in a trench nearby, out of the line of fire.
3. **Somebody repairs it**: the nearest engineer or support man, or else one of the crew or a rifleman.
4. **They climb back in** once it can move and shoot again.

You do not have to order any of this. An order of yours comes first: men who are on their way somewhere, building or fighting are left alone.

If the vehicle is destroyed, the survivors look for another one of your side with an empty crew seat.

> A vehicle in good shape that everybody leaves without being under fire counts as left on purpose. Nobody is called back to it until somebody boards it again.

## Who takes a seat

| Seat | Who may take it |
|---|---|
| Driver, gunner | Crewmen, or any soldier you send |
| Machine gun: on the roof, or the gunner of a light vehicle | The same, and riflemen |

When several men could take it, this is the order: the vehicle's own crew, then other crewmen, then the other men you send, then riflemen. Among equals the highest rank goes first, then the nearest.

## Put men in a vehicle

1. Select soldiers.
2. Click a vehicle of yours with an empty crew seat.
3. Choose **BOARD AS CREW**.

![BOARD AS CREW in the vehicle's menu](../img/crew-board.png)

**NEEDS REPAIR** means that nobody is in the vehicle and it is damaged. Repair it first.

## Capture a vehicle

Only an empty vehicle can be captured: no crew in any seat.

- **You send men**: select soldiers, click the enemy vehicle and choose **CAPTURE AS CREW**. It becomes yours when the first man climbs in.
- **By itself**: an idle soldier next to an empty enemy vehicle takes it. This works for both sides, so do not leave yours empty near the enemy.

## Buy a replacement

Park a vehicle with an empty crew seat next to one of your working buildings: a factory, barracks, medic tent, FOB or outpost. If no crewman nearby can take the seat and nobody is shooting at it, a new one comes out of the building. He costs supply and 1 manpower. The enemy can do the same.

## Grey marker

A vehicle without a driver shows a grey marker over it, whichever side it is on.

## Settings

<!-- settings:crew -->
| Setting | Default | Range | What it does |
|---|---|---|---|
| **Bail out of a wrecked vehicle** | on |  | The crew gets out of a vehicle that can neither move nor shoot (away from the threat). |
| **Bail out when badly damaged under fire** | off |  | Also get out when hit points drop below the limit below while being shot at. |
| **Badly damaged below (% hp)** | 25 | 5 to 60 | Used by the option above. |
| **Crew recovery** | on |  | After a bail-out the crew stays close instead of walking home, takes cover, gets the vehicle repaired and climbs back in. |
| **Take cover behind the vehicle** | on |  | Bailed-out crews hide on the far side of the vehicle (or in a trench) out of the threat's line of fire. |
| **Nearby engineers repair** | on |  | Engineers, support and riflemen next to a damaged vehicle that is standing still repair it. |
| **Repair helpers within (m)** | 30 | 10 to 80 | How far from the vehicle engineers, support and riflemen are called to repair it. |
| **Crewmen called from within (m)** | 40 | 10 to 120 | Crewmen on foot this close may take an empty seat. |
| **Own crew returns from within (m)** | 36 | 10 to 120 | How far from the vehicle its own crew may be and still be called back. |
| **Crews of destroyed vehicles find another** | on |  | Crewmen whose vehicle was destroyed walk to the nearest vehicle of their side with an empty crew seat. |
| **Look for a vehicle within (m)** | 250 | 30 to 1000 | How far a crewman without a vehicle looks for another one. |
| **Riflemen man machine-gun seats** | on |  | Riflemen may take the roof machine gun and the gunner seat of machine-gun vehicles (after crewmen). Other seats: crewmen and the men you send only. |
| **Machine-gun vehicles** | `TECHNICAL`, `MRAP`, `4X4`, `UTILITY` |  | Vehicle kinds whose gunner seat is a machine gun (matched against the kind name). |
| **Only crewmen in crew seats** | on |  | The game's own search for a replacement may not put other soldiers in a crew seat (machine-gun seats: riflemen are fine). |
| **Seated men leave their squad** | on |  | A man who takes a crew seat joins the crew's squad (or a squad of his own). |
| **Replacement crewmen** | on |  | A vehicle standing quietly by one of your working buildings (factory, barracks, medic tent, FOB, outpost) gets a new crewman for a crew seat nobody nearby can fill. Costs supply and 1 manpower, for both sides. |
| **Replacement price (supply)** | 10 | 0 to 200 | Supply paid for each replacement crewman. |
| **Building within (m)** | 35 | 10 to 150 | How close to the building the vehicle must stand. |
| **Seconds between two replacements** | 4 | 1 to 120 | Shortest time between two replacements for the same vehicle. |
| **BOARD AS CREW** | on |  | With men selected, clicking a vehicle with an empty crew seat offers BOARD AS CREW. |
| **CAPTURE AS CREW** | on |  | Men you send can capture an EMPTY enemy vehicle. |
| **Empty vehicles get captured** | on |  | An idle soldier of any side next to an empty enemy vehicle climbs in and takes it. |
| **Cabin men move up after repair** | off |  | Men already riding in the cabin take empty crew seats once the vehicle is fully repaired. |
| **Grey marker without a driver** | on |  | A vehicle with no driver shows a grey unit marker. |
<!-- /settings -->

## Good to know

- Helicopter crews are left to the game.
- Call to Defilade runs crews too. Use one or the other: see [Installing](install.md#if-you-use-other-mods).
