# EntityThroughPortalEvent

Decide whether to allow traversal by `getType()` or entity identity before the entity actually executes a dimension transfer. On cancellation, the call site returns the original entity directly. When the portal processor cannot be recognized as the corresponding accessor, vanilla logic runs instead, so do not treat this event as a universal entrypoint for all dimension transfers.

This event group is defined in [`EntityThroughPortalEvent.java`](https://github.com/Anvil-Dev/AnvilCraft/blob/72f78afaed4762c1c56ededbdb4d2608281513a3/src/main/java/dev/dubhe/anvilcraft/api/event/EntityThroughPortalEvent.java).

| Event Type | Construction Site |
| --- | --- |
| `EntityThroughPortalEvent` | [`EntityMixin:377`](https://github.com/Anvil-Dev/AnvilCraft/blob/72f78afaed4762c1c56ededbdb4d2608281513a3/src/main/java/dev/dubhe/anvilcraft/mixin/EntityMixin.java#L377) |
