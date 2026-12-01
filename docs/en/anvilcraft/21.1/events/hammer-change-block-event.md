# HammerChangeBlockEvent

When the hammer requests a block state change, `getOldState()` gives the original state and the inherited `getState()` gives the target state. Listeners can update the `verified` flag based on player and position. `invoke` passes the final boolean to the caller, so restricting replacement should operate on this flag.

This event group is defined in [`HammerChangeBlockEvent.java`](https://github.com/Anvil-Dev/AnvilCraft/blob/72f78afaed4762c1c56ededbdb4d2608281513a3/src/main/java/dev/dubhe/anvilcraft/api/event/HammerChangeBlockEvent.java).

| Event Type | Construction Site |
| --- | --- |
| `HammerChangeBlockEvent` | [`HammerChangeBlockEvent:43`](https://github.com/Anvil-Dev/AnvilCraft/blob/72f78afaed4762c1c56ededbdb4d2608281513a3/src/main/java/dev/dubhe/anvilcraft/api/event/HammerChangeBlockEvent.java#L43) |
