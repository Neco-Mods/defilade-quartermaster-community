# The panel

Press <kbd>F8</kbd> to open and close it. The **QUARTERMASTER** button in the Mod Dock does the same. Drag the panel by its title.

![The Features page with one feature unfolded](../img/panel-feature-open.png)

## Features page

Each feature has a card:

- **The switch** turns it on or off at once, in the middle of a match too. Switching one off takes its buttons, keys and effects away.
- **RELOAD** loads the feature again from its files. Useful after changing them.
- **MORE** unfolds its description, its settings and any errors.

| State | Meaning |
|---|---|
| ON | Working. |
| OFF | Loaded, switched off by you. |
| BLOCKED | Something is in the way. The card says what: usually an older mod that does the same job. |
| ERROR, INVALID | It could not start. The card shows the reason. |

The **Units** card is the base of the new vehicles. Switching it off takes the [Garage](garage.md), the [Patriot](patriot.md), [Close air support](air-support.md), the [AI commander](ai-commander.md) and the [Driver Tests](driver-tests.md) with it. In the same way [Vehicle Convoy](convoy.md) and the Driver Tests need [Copilot](copilot.md).

## Changing settings

Press **MORE** on a feature. A change counts at once and is saved by itself. **DEFAULT** puts one setting back. Hold the mouse over a name to read what it does.

## Changing keys

Keys are settings too. Click the key, then press the new combination. <kbd>Esc</kbd> cancels.

| Key | Does | Where to change it |
|---|---|---|
| <kbd>F8</kbd> | Opens this panel | Host settings |
| <kbd>Ctrl+G</kbd> | Forms a convoy | Vehicle Convoy |
| <kbd>Ctrl+U</kbd> | Breaks a convoy up | Vehicle Convoy |
| <kbd>Ctrl+H</kbd> | Hides or shows the interface | Photo Mode |
| none | Lands a helicopter, with or without unloading | Ground Landing |

## Other pages

- **Mods**: your other mods. See [Mod Manager](mod-manager.md).
- **Host settings**: the panel's key, how solid its background is, the Mod Dock button.
- **Diagnostics**: for finding out what went wrong. You do not need it to play.

## Host settings

<!-- settings:host -->
| Setting | Default | Range | What it does |
|---|---|---|---|
| **Panel hotkey** | `F8` | any key | Opens and closes this panel. |
| **Panel opacity** | 0.85 | 0 to 1 | Dark layer under the game-style panel background (0 = the game's own transparency). |
| **Mod Dock button** | on |  | A QUARTERMASTER button in the DefiladeSE Mod Dock. |
| **Log level** | info | debug, info, warn, error | Lowest level written for every feature. |
| **Log level per feature** | none |  | Overrides, e.g. convoy=debug, mod_manager=warn |
| **Watch engine errors** | on |  | Read new script/compile errors from godot.log every 2 s. |
<!-- /settings -->

## Units

<!-- settings:units -->
| Setting | Default | Range | What it does |
|---|---|---|---|
| **Sandbox buttons** | on |  | In the sandbox, a button above the order bar for each new unit: press it and click the ground. |
<!-- /settings -->
