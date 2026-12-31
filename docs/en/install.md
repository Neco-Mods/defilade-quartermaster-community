# Installing

Quartermaster runs on DefiladeSE, the mod loader for Defilade.

## What you need

- Defilade
- DefiladeSE 1.1.3 or later, installed and working: <kbd>F9</kbd> opens its menu in the game

## Install

1. Find the folder where DefiladeSE keeps its mods:

| System | Folder |
|---|---|
| macOS | `~/Library/Application Support/Godot/app_userdata/Defilade/mods` |
| Windows | `%APPDATA%\Godot\app_userdata\Defilade\mods`, or `mods` in the game's folder |

2. Put the whole `quartermaster` folder in it. `mod.json` must end up at `mods/quartermaster/mod.json`, not one folder deeper.
3. Start the game.
4. Press <kbd>F8</kbd>, or the **QUARTERMASTER** button in the DefiladeSE Mod Dock. The panel opens.

![The QUARTERMASTER button in the Mod Dock](../img/mod-dock.png)

## If you use other mods

Some features do the job of an older mod. While that mod is on, the feature shows **BLOCKED** and stays off, so nothing is done twice.

| Feature | Blocked by |
|---|---|
| Crew, AT Bullets | Crew Fix |
| Vehicle Convoy | Vehicle Convoy (the separate mod) |
| Steep Shot Guard | Steep Shot Guard (the separate mod) |
| Blow Bridges | Blow Bridges (the separate mod) |
| Photo Mode | Photo Mode (the separate mod) |

To change over, open <kbd>F8</kbd>, go to **Mods** and turn the old mod off. The feature starts at once and takes over the settings it has in common with the old mod.

> **Call to Defilade** also runs vehicle crews in its own way. Quartermaster does not notice this by itself yet: with both on, they give orders to the same men. Switch [Crew](crew.md) off if you want to keep Call to Defilade's crews.

## Update

1. Close the game.
2. Replace the `quartermaster` folder with the new one.

Your settings are kept: they are stored outside that folder.

## Remove

Delete the `quartermaster` folder. To delete your settings too, remove the `quartermaster` folder next to `mods`, in `app_userdata/Defilade`.
