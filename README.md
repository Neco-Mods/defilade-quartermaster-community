# Quartermaster for Defilade: the community page

*[Português](README.pt.md) · 中文：[wiki](https://neco-mods.github.io/defilade-quartermaster-community/#zh/home)*

| | |
|---|---|
| **Download** | [Nexus Mods](https://www.nexusmods.com/defilade/mods/393) or the [Releases](https://github.com/Neco-Mods/defilade-quartermaster-community/releases) here, each with what changed |
| **Wiki** | [online](https://neco-mods.github.io/defilade-quartermaster-community/), or the pages in [docs/en](docs/en/home.md) |
| **A bug** | [report it](https://github.com/Neco-Mods/defilade-quartermaster-community/issues/new/choose): the form asks for what we need, the game's log above all |
| **An idea, a question** | [Discussions](https://github.com/Neco-Mods/defilade-quartermaster-community/discussions) |

The mod's code is not developed here: this page is for its players.

---

## Quartermaster 0.3.0

Vehicles that move as one unit, crews that save their tanks, aircraft with their own airfield, a Chinook that carries vehicles, and 63 vehicles, 31 American and 32 Russian: the garage's 54 to build your own way, the Patriot battery's five kinds of truck and four jets. Every feature can be switched off, and its settings changed, while you play.

> Single player. It has not been tried in multiplayer.

### What is in it

| What | In one line |
|---|---|
| **Vehicles** | |
| Garage | 63 vehicles, 31 American and 32 Russian (the Patriot's and the four jets included): build versions module by module, keep them and buy them. |
| Tanks and troop carriers | From the Humvee, Bradley and Abrams to the BMPs and the T-90M, with extra armour, Trophy and a mine plough among the modules. |
| Anti-tank missiles | Javelin, TOW, Hellfire, Kornet and more, fired by themselves or on your order. |
| Artillery | Fire missions for the M109s, HIMARS, Msta-S, Grad, Smerch and Iskander, and a mortar on the M113. |
| Air defence | Patriot, NASAMS and S-400 batteries that drive in file and set up; Pantsir, Tor, Buk, Avenger and LAV-AD. |
| Helicopters | Apache, Little Bird, Black Hawk, Chinook, Ka-52, Mi-28N, Mi-35M and Mi-8, their pylons armed one by one. |
| Chinook carries vehicles | Light vehicles drive up its ramp into the hold; its hook also lifts MRAPs and towed artillery. |
| Recovery | The M88A1 repairs vehicles and tows wrecks to safety, where its engineers rebuild them. |
| Supply and ammo trucks | American and Russian supply trucks, and ammunition trucks that reload missiles. |
| **Close air support** | |
| Aircraft | An A-10C, F-16C, Su-25SM3 or Su-35 of your own: it patrols, attacks, defends itself and comes home to rearm. |
| Airfield | You place and build it; it can be bombed, cratered and mended, and a shot-down pilot walks back to it. |
| Loadouts | Choose what hangs on every station, or take a ready-made load, and save your own. |
| Air orders | Attack with a chosen weapon, drag a line for a column pass, or pick a mission: armour, supply, infantry, buildings. |
| CALL CAS | Your troops call an aircraft over to attack what threatens them. |
| **Convoys and drivers** | |
| Vehicle Convoy | Press Ctrl+G and vehicles move, fight and wait as one, in formations, crossing rivers by bridge. |
| Tactics and contact | Flank, pincer or bounding moves; when hit, the convoy pushes on, fights or pulls back. |
| Infantry and support | Squads walk in the vehicles' cover or ride in them, and a helicopter escorts or strikes. |
| Copilot | A driver for every ground vehicle: he finds a way it fits through and backs out when stuck. |
| Driver Tests | Three sandbox buttons to watch the drivers at work. |
| **Soldiers and the battle** | |
| Crew | Crews leave a wrecked vehicle, hide, get it repaired and climb back in. |
| Boarding and capture | You choose who boards, capture empty vehicles and get replacement crewmen. |
| Ground Landing | Transport helicopters land on open ground to drop and collect soldiers, or rope them onto roofs. |
| AT Bullets | Snipers get an anti-tank shot that may kill a vehicle's driver. |
| Blow Bridges | Engineers put charges on a bridge and blow it up, by hand or by a timer. |
| Supply route | You draw the road the supply trucks take to your base. |
| AI commander | The computer's sides buy and use Quartermaster's vehicles too. |
| **The game and your mods** | |
| The panel | F8: switch each feature on or off and change its settings and keys, during the match. |
| Mod Manager | Reload one mod alone, switch mods on and off, load new ones without restarting. |
| Performance | Times the frames of your battle and offers ways to make them shorter. |
| Photo Mode | One key hides everything on the screen but the battle. |
| Steep Shot Guard | Stops a rare shot whose blast hits the whole map. |

### Installing

Quartermaster runs on DefiladeSE, the mod loader for Defilade.

#### What you need

- Defilade
- DefiladeSE 1.1.3 or later, installed and working: **F9** opens its menu in the game

#### Install

1. Find the folder where DefiladeSE keeps its mods:

| System | Folder |
|---|---|
| macOS | `~/Library/Application Support/Godot/app_userdata/Defilade/mods` |
| Windows | `%APPDATA%\Godot\app_userdata\Defilade\mods`, or `mods` in the game's folder |

2. Put the whole `quartermaster` folder in it. `mod.json` must end up at `mods/quartermaster/mod.json`, not one folder deeper.
3. Start the game.
4. Press **F8**, or the **QUARTERMASTER** button in the DefiladeSE Mod Dock. The panel opens.

#### If you use other mods

Some features do the job of an older mod. While that mod is on, the feature shows **BLOCKED** and stays off, so nothing is done twice.

| Feature | Blocked by |
|---|---|
| Crew, AT Bullets | Crew Fix |
| Vehicle Convoy | Vehicle Convoy (the separate mod) |
| Steep Shot Guard | Steep Shot Guard (the separate mod) |
| Blow Bridges | Blow Bridges (the separate mod) |
| Photo Mode | Photo Mode (the separate mod) |

To change over, open **F8**, go to **Mods** and turn the old mod off. The feature starts at once and takes over the settings it has in common with the old mod.

> **Call to Defilade** also runs vehicle crews in its own way. Quartermaster does not notice this by itself yet: with both on, they give orders to the same men. Switch Crew off if you want to keep Call to Defilade's crews.

#### Update

1. Close the game.
2. Replace the `quartermaster` folder with the new one.

Your settings are kept: they are stored outside that folder.

#### Remove

Delete the `quartermaster` folder. To delete your settings too, remove the `quartermaster` folder next to `mods`, in `app_userdata/Defilade`.

### First steps

1. Press **F8** in the game: the Quartermaster panel. Each feature has a switch, and **MORE** shows its settings.
2. On the vehicles tab of the purchase bar, the first card opens the **garage**.
3. Select two or more vehicles and press **Ctrl+G**: they are a convoy now.
4. Open `wiki/index.html`, inside the mod's folder, in a browser: every feature explained, in English and Portuguese, without the internet.

### Changing keys

Keys are settings too. Click the key, then press the new combination. **Esc** cancels.

| Key | Does | Where to change it |
|---|---|---|
| **F8** | Opens this panel | Host settings |
| **Ctrl+G** | Forms a convoy | Vehicle Convoy |
| **Ctrl+U** | Breaks a convoy up | Vehicle Convoy |
| **Ctrl+H** | Hides or shows the interface | Photo Mode |
| none | Lands a helicopter, with or without unloading | Ground Landing |

### The panel does not open

1. Press **F9**. If nothing happens, DefiladeSE is not running: sort that out first.
2. Look for Quartermaster in its list of mods. If it is not there, check the folder: `mods/quartermaster/mod.json`.
3. Another mod may use **F8**. Open the panel with the button in the Mod Dock and choose another key in **Host settings**.

### A feature says BLOCKED

Its card says why. Most often an older mod that does the same job is on: turn it off in **Mods** and the feature starts by itself. See Installing.

### Strange things after a reload

Reloading mods in a match can remove units of some mods and lets convoys go. Reload from the main menu when you can, and avoid DefiladeSE's own **Reload Mods** during a match: use **RELOAD** on one mod or feature instead.

### Report a problem

1. Write down what you did, what you expected and what happened, with the time on the clock.
2. Add the game's log: `godot.log`, in the `logs` folder next to `mods`. The game starts a new one each time, so copy it before you play again.
3. Say which other mods are on.

Put it in a [bug report](https://github.com/Neco-Mods/defilade-quartermaster-community/issues/new/choose) on the community page: the form asks for each of these. Ideas and questions go to its [Discussions](https://github.com/Neco-Mods/defilade-quartermaster-community/discussions).

The log says which version runs, what each feature did when it started, and every warning and error. In it, look for `[qm/` followed by the name of the feature, such as `[qm/crew]`.

### Credits

The 3D models are by their authors on Sketchfab, changed for the game. `CREDITS.md` names each model, its author and its licence. Some do not allow commercial use: do not sell this mod or parts of it.
