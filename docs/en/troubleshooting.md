# Troubleshooting

## The panel does not open

1. Press <kbd>F9</kbd>. If nothing happens, DefiladeSE is not running: sort that out first.
2. Look for Quartermaster in its list of mods. If it is not there, check the folder: `mods/quartermaster/mod.json`.
3. Another mod may use <kbd>F8</kbd>. Open the panel with the button in the Mod Dock and choose another key in **Host settings**.

## A feature says BLOCKED

Its card says why. Most often an older mod that does the same job is on: turn it off in **Mods** and the feature starts by itself. See [Installing](install.md#if-you-use-other-mods).

## A button does not appear

| Button | It needs |
|---|---|
| FORM CONVOY | Two or more vehicles selected |
| Convoy panel | A convoy selected, and **Convoy panel** on in the settings |
| COVER | Squads selected together with the convoy |
| BOARD AS CREW | Soldiers selected, and an empty crew seat in the vehicle you click |
| CAPTURE AS CREW | Soldiers selected, and an enemy vehicle with nobody in it |
| AT BULLETS | A sniper selected |
| LAND + EXIT | A transport helicopter selected, with soldiers aboard |
| HELI PICKUP | Soldiers selected, and a transport helicopter of yours with room |

## Nobody goes back to my vehicle

- It is still damaged. After a bail-out the crew waits until it can move and shoot.
- You emptied it yourself while it was in good shape: use **BOARD AS CREW**.
- The crewmen nearby have orders, or there are none within 40 m.

## A vehicle drove into the river

With [Copilot](driving.md) on, vehicles cross on bridges, and one sent to a place in the river goes to the nearest bank. Check that Copilot and its setting **Every vehicle drives itself** are on: without them a vehicle ordered alone follows the game's own route, which sometimes crosses where it cannot. If they are on, please [report it](#report-a-problem).

## Strange things after a reload

Reloading mods in a match can remove units of some mods and lets convoys go. Reload from the main menu when you can, and avoid DefiladeSE's own **Reload Mods** during a match: use **RELOAD** on one mod or feature instead.

## Report a problem

1. Write down what you did, what you expected and what happened, with the time on the clock.
2. Add the game's log: `godot.log`, in the `logs` folder next to `mods`. The game starts a new one each time, so copy it before you play again.
3. Say which other mods are on.

Put it in a [bug report](https://github.com/Neco-Mods/defilade-quartermaster-community/issues/new/choose) on the community page: the form asks for each of these. Ideas and questions go to its [Discussions](https://github.com/Neco-Mods/defilade-quartermaster-community/discussions).

The log says which version runs, what each feature did when it started, and every warning and error. In it, look for `[qm/` followed by the name of the feature, such as `[qm/crew]`.
