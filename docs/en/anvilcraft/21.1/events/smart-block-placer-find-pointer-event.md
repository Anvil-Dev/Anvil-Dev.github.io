# SmartBlockPlacerFindPointerEvent

When the placer has no reusable pointer, it passes the operation mode, target mode, execution phase, and nullable target state to listeners. Provide a result via `setPointer`. Canceling the event returns `null` directly, taking precedence over any pointer already set. [Placement & Pointers](../placement/)

This event group is defined in [`SmartBlockPlacerFindPointerEvent.java`](https://github.com/Anvil-Dev/AnvilCraft/blob/72f78afaed4762c1c56ededbdb4d2608281513a3/src/main/java/dev/dubhe/anvilcraft/api/event/SmartBlockPlacerFindPointerEvent.java).

| Event Type | Construction Site |
| --- | --- |
| `SmartBlockPlacerFindPointerEvent` | [`SmartBlockPlacerBlockEntity:286`](https://github.com/Anvil-Dev/AnvilCraft/blob/72f78afaed4762c1c56ededbdb4d2608281513a3/src/main/java/dev/dubhe/anvilcraft/block/entity/SmartBlockPlacerBlockEntity.java#L286) |
