# Vehicle Convoy

Groups vehicles so that one order moves them all. They keep a formation, wait for each other, bring infantry along and look after their wounded.

![A convoy on the road with its panel at the bottom of the screen](../img/convoy-panel.png)

## Form a convoy

1. Select two or more vehicles.
2. Press <kbd>Ctrl+G</kbd>, or **FORM CONVOY** on the card of the selected vehicles.

From then on, clicking one of them selects the whole convoy, and a move order sends them all. The order is drawn as one arrow, the leader's; to see another vehicle's, select that one alone. Each vehicle's card shows its place: 1 leads.

Everyone with a free way sets off **at once**, and the file closes up while it drives. Each driver finds his own way past obstacles and, when he is stuck, backs out while the others make room: see [Copilot](copilot.md). A battery takes its places in turns, one truck after another where their ways cross.

**Attack**: right click an enemy. The convoy attacks as a group: every vehicle that can hurt the target gets its own firing place, side by side as the formation has it and out of the others' line of fire, and they move up together. Those that cannot hurt it stay behind. When the target is gone, the convoy gathers in its formation by itself. A move order ends the attack at once. To send one vehicle only, select it alone (see Order row below).

- **Add vehicles**: select them together with the convoy and form again. Formation, tactic and pace stay as they were.
- **Remove one**: right click it in the ORDER row of the panel.
- **Break up**: <kbd>Ctrl+U</kbd>, or **BREAK CONVOY**.

## The panel

It appears while a convoy is selected.

### Formation

| Formation | Use it for |
|---|---|
| COLUMN | Roads. Single file along the leader's track. |
| STAGGERED | Roads under threat: vehicles offset left and right, so one hit does not stop the next. |
| WEDGE | Moving to contact, with fire to all sides. |
| LINE | The assault, or a firing line: side by side, all guns forward. |
| ECHELON L, ECHELON R | Covering the left or the right flank. |

Where the way gets narrow, such as a bridge or a street, the whole convoy closes into a column by itself before reaching it, in the order the vehicles come to it, and nobody overtakes. The formation comes back in open ground. If the convoy halts in a street, it stays in a column there.

Setting off from a crowded spot, everybody leaves at once. Whoever stands in front but belongs further back pulls out to the side, lets the others through the middle and falls in behind them. If there is no room to form up where they stand, they stay put and take the formation once they drive.

In a street each armed vehicle also watches a side of its own: the first one ahead, the last one behind, the others left and right by turns. Vehicles whose gun reaches the upper floors are spread over both sides. A gun leaves its side as soon as it has somebody to fire at, and comes back to it afterwards.

### Tactic

It counts from your next order.

| Tactic | What the convoy does |
|---|---|
| NORMAL | Goes straight to the point. |
| FLANK L, FLANK R | Swings out and comes at the point from that side, outside the reach of the enemies your side has seen if there is such a way. |
| PINCER | Splits in two halves that take a flank each. The first to get round waits for the other, a minute at the most, and they go in together. |
| BOUND | One half stops where it sees the ground ahead and covers while the other leaps ahead, then they swap. |

The way of a flank is chosen when you give the order: an enemy found later does not change it.

### Contact

What the convoy does by itself when it is hit, or when an enemy your side has seen can reach it.

| Contact | What the convoy does |
|---|---|
| PUSH ON | Drives on to where you sent it, the guns fire on the way. This is how a new convoy is set. |
| FIGHT | Pops smoke, turns into a line, the men get out and take cover, and it attacks whoever can hit it, one after another. Then it goes on to where you sent it. |
| PULL BACK | Pops smoke, drives out of reach of every enemy your side has seen, and halts there. |

Your order always wins: it ends the reaction at once, and the convoy goes and stays where you send it, even under fire. It reacts by itself again once nothing has reached or hit it for 30 seconds. If nobody knows who fired, FIGHT forms a line towards the shot and goes on when it stays quiet.

### Order row

One card per vehicle, the leader first.

- **Click** a card to select that vehicle alone, with its own card and orders.
- **Drag** a card onto another to swap their places.
- **Right click** to take the vehicle out of the convoy.

When a vehicle blocks the way and there is no way round it, it goes first, even in an order you set yourself. The leader never loses its place this way, and your order is back with your next command.

An order given to one vehicle alone detaches it: it acts on its own until your next order to the whole convoy. Right click a detached vehicle to bring it back sooner. <kbd>Alt</kbd>+click on a vehicle on the map also selects it alone.

### Pace and spacing

Two pairs of buttons: slower and faster, closer and wider. The pace is a share of the slowest vehicle's top speed. A vehicle that falls behind drives as fast as it can until it catches up.

## Infantry in cover

1. Select one or more squads together with the convoy.
2. Press **COVER** on the panel.

Each squad picks a vehicle and walks on its safe side, away from the threat. The convoy slows down to their pace. **RELEASE**, or any other order to the squad, ends it: released men stay where they are and the convoy goes on at its own pace.

On the way:

- A man who limps climbs into the nearest convoy vehicle with a free seat.
- When a man goes down, the convoy halts behind smoke and its guns cover him. A vehicle that can carry wounded fetches him; otherwise the convoy waits for a medic who is already coming, and then moves on.

## Squads that ride

1. Select one or more squads together with the convoy.
2. Press **MOUNT** on the panel, beside COVER.

The men climb into the convoy's vehicles. A squad stays together where it fits into one vehicle; otherwise it is spread over as few as possible. Who finds no seat walks in cover, and a notice tells you how many ride and how many walk.

- The convoy **waits** while they board, but not forever: when nobody gets any closer for 20 seconds, or after a minute and a half, it goes on, and whoever is still outside walks in cover. A move order you give meanwhile is carried out once they are in.
- With everybody aboard it drives at its own pace. As soon as somebody walks, it goes at the men's.
- A mortar or drone crew at work finishes and packs up first.
- Places on top of tanks count as seats too, and men sit there in the open.

**DISMOUNT**, on the same button, gets them out again: those in the vehicles you selected, or all. The convoy stops for it, and they walk in the cover of the vehicle they rode in. Men who limp keep their seats, and so does the team a 4x4 comes with.

Any order to the squad itself comes first.

### Men in an attack

When the convoy attacks something that can shoot back, the men do not ride into its fire. Each vehicle that has to go within the target's reach lets them out before that, behind a house or a rise if there is one near the way, and they walk on in its cover. That vehicle goes at their pace; the others drive ahead to their firing places and cover them.

- Against lorries, batteries and buildings the men keep their seats, and so do those whose vehicle stays out of reach.
- Afterwards they stay on foot, in cover. Press **MOUNT** to get them back in.

## When a vehicle breaks down

A vehicle that cannot move stops the convoy.

- While it is being repaired, the convoy waits.
- If nobody is repairing it, the convoy waits two minutes when it is quiet, or 20 seconds under heavy fire. Then the crew gets out and comes along, and the convoy leaves the vehicle behind.
- If it breaks down again in the same place, within 20 seconds of being repaired (in deep water, or still under fire), the convoy does not stop for it a second time: the crew gets out and comes along, and the vehicle is left behind.
- Ordering the convoy on leaves at once.

## Rivers

The convoy does not drive into deep water. It goes round over a standing bridge when there is one, and otherwise stops at the bank and tells you.

## Support helicopter

Select a helicopter together with the convoy and form again. It gets its own row at the top of the panel.

![The AIR SUPPORT row of the convoy panel](../img/convoy-air.png)

| Button | What it does |
|---|---|
| ESCORT | Flies figure-eights over the convoy and goes where it goes. |
| STAND DOWN | Goes back and ignores the convoy's orders. |
| QUICK STRIKE | Comes over, makes fast attack passes for 30 seconds from its arrival, and flies home. |

It attacks vehicles and groups of men near the convoy. It only fires from outside the reach of the anti-air it knows about, compared with its own reach against that target. When it is hit it fires once more if it can, breaks away and avoids that place for a while.

An order you give the helicopter itself frees it from the convoy for a minute.

## Settings

<!-- settings:convoy -->
| Setting | Default | Range | What it does |
|---|---|---|---|
| **Spacing (m)** | 18 | 8 to 60 | Distance between vehicles in the convoy. |
| **Select the whole convoy** | on |  | Clicking one vehicle of a convoy selects all of it, like a squad. |
| **Convoy tags over vehicles** | on |  | A small C1, C1-2... tag over each member. |
| **Convoy panel** | on |  | With a convoy selected, show the panel for its formation and tactic. |
| **Watch all sides in streets** | on |  | In a column through a street each armed vehicle keeps its gun on a side of its own: ahead, left, right, behind. |
| **Form convoy** | `Ctrl+G` | any key | Group the selected vehicles (and a support helicopter) into a convoy, or add them to the selected one. |
| **Break convoy** | `Ctrl+U` | any key | Break up every convoy with a selected vehicle. |
<!-- /settings -->

## Good to know

- Reloading this feature, or all of Quartermaster, during a match lets the convoys go. Form them again.
- Rivers are crossed on a bridge. A formation closes up into a column on the way to it and spreads out again on the other side, so those at the back slow down some way before it.
- A vehicle that breaks down again at once where it was repaired is left behind, and its crew goes on with the convoy.
