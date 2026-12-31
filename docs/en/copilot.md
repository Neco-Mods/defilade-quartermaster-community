# Copilot

A driver for every ground vehicle, on both sides. Order a vehicle somewhere as always: he knows how wide and how long it is, picks a way it fits through, and finds another one when that is blocked. There is nothing to switch on.

![Shut in by parked lorries, the tank backs out by itself](../img/copilot-pocket.png)

In a convoy he also follows the vehicle before him along the same way, keeps his distance and waits for whoever falls behind, see [Vehicle Convoy](convoy.md).

To watch the drivers at work in the sandbox, see [Driver Tests](driver-tests.md).

## Good to know

- Each driver judges by the size of his own vehicle and looks for 1 m free on each side. If there is no such way he passes slowly where he fits, and if he fits nowhere he looks for another route. Where the first one got through and he does not, he goes round and comes back behind the others.
- The first one takes the streets rather than gardens and woods where a road leads there, and drives through all the places you marked in one go, with wide bends. He passes near the places on the way (up to 30 m from one at the end of a blind street) and stops only at the last one.
- If he is stuck, he backs until he finds a way, and those behind him back too to make room.
- If there is no way at all, he stops before the obstacle and keeps looking.
- Where two ways cross, one waits before the crossing. Two that meet head on each keep to their right.
- A long truck stuck at the corner of a house works its way out, forward and back.
- Drivers go round mines and roadside bombs your side has **found**, and stop where there is no way round. Those nobody has found yet they cannot know: send men ahead.
- A passage he did not get through he does not try again until something there has changed. If every way is shut he stops, **keeps his order**, and goes on when one opens.
- He does not push parked vehicles aside. Tanks still drive down what they can.
- Places you marked on the way are passed without a stop.
- A vehicle sent by itself to a place in a river goes to the bank nearest to it. A bridge carries one direction at a time: who has to wait stands beside the road before it.
- One with a trailer that you call back while it is on a bridge drives over it, turns round in a loop on the other bank and comes back.
- An excavator digging a trench drives itself, as in the game: the driver takes it over again only when you send it somewhere else.
- To have single vehicles drive as the game has it, switch off *Every vehicle drives itself*.

## Settings

<!-- settings:copilot -->
| Setting | Default | Range | What it does |
|---|---|---|---|
| **Every vehicle drives itself** | on |  | Each vehicle on the ground, of both sides, gets a driver of its own as soon as it is sent somewhere: he knows its size, keeps clear of walls and found mines, and takes another way where he does not fit. Off: only convoys and batteries have drivers. |
| **Distance in a row (m)** | 10 | 6 to 40 | From the nose of one vehicle to the tail of the one before it. The game itself keeps about 9 m at full speed. |
| **Write the driving to the log** | on |  | A line for each vehicle of a row every two seconds, to find out what went wrong. |
<!-- /settings -->
