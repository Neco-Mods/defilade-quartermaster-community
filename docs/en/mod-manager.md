# Mod Manager

Looks after your other DefiladeSE mods, so that you do not have to reload everything or restart the game. Press <kbd>F8</kbd> and open **Mods**.

![The Mods page](../img/mods-page.png)

## What you can do

- **RELOAD** loads one mod again and leaves the others alone.
- **TURN OFF** and **TURN ON** switch a mod. The choice is remembered.
- **SCAN FOR NEW MODS** finds mods you added while the game was running. **LOAD** starts only those.

When a mod fails to start, its card shows the error.

## Mods marked UNSAFE

Some mods break a match when they are reloaded or switched off in the middle of it: their units vanish or turn back into the game's own. They are marked **UNSAFE** and ask for a second click within four seconds during a match. The safest place to reload them is the main menu.

Quartermaster itself is on that list because reloading it lets your [convoys](convoy.md) go.

## Settings

<!-- settings:mod_manager -->
| Setting | Default | Range | What it does |
|---|---|---|---|
| **Unsafe to reload in a match** | `call_to_defilade_lite`, `call_to_defilade`, `air_defence_pack`, `vehicle_convoy`, `quartermaster` |  | Mod ids whose reload or switch-off during a match breaks things (they free or revert units). They need a second click to confirm. |
| **Confirm every reload** | off |  | Ask for the second click for every mod, in a match or not. |
| **List disabled mods** | on |  | Also list the mods that are switched off. |
<!-- /settings -->

Write mod ids separated by commas in the list of unsafe mods. A mod's id shows when you hold the mouse over its name.
