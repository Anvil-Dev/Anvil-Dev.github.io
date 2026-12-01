# BlockEntityEvent

When caching capabilities or network nodes for a position, build indexes in `ServerLoad` and remove by instance in `ServerUnload`. Chunk code broadcasts load only after confirming the instance is actually registered at that position. Unload has multiple entrypoints, so listeners should tolerate repeated cleanup; when a new instance appears at the same coordinates, avoid removing the newcomer.

This event group is defined in [`BlockEntityEvent.java`](https://github.com/Anvil-Dev/AnvilCraft/blob/72f78afaed4762c1c56ededbdb4d2608281513a3/src/main/java/dev/dubhe/anvilcraft/api/event/BlockEntityEvent.java).

| Event Type | Construction Site |
| --- | --- |
| `BlockEntityEvent` | No direct construction call site under this name in this commit |
| `BlockEntityEvent.ServerLoad` | [`LevelChunkMixin:71`](https://github.com/Anvil-Dev/AnvilCraft/blob/72f78afaed4762c1c56ededbdb4d2608281513a3/src/main/java/dev/dubhe/anvilcraft/mixin/LevelChunkMixin.java#L71) |
| `BlockEntityEvent.ServerUnload` | [`LevelChunkMixin:84`](https://github.com/Anvil-Dev/AnvilCraft/blob/72f78afaed4762c1c56ededbdb4d2608281513a3/src/main/java/dev/dubhe/anvilcraft/mixin/LevelChunkMixin.java#L84), [`LevelChunkMixin:103`](https://github.com/Anvil-Dev/AnvilCraft/blob/72f78afaed4762c1c56ededbdb4d2608281513a3/src/main/java/dev/dubhe/anvilcraft/mixin/LevelChunkMixin.java#L103), [`LevelChunkMixin:116`](https://github.com/Anvil-Dev/AnvilCraft/blob/72f78afaed4762c1c56ededbdb4d2608281513a3/src/main/java/dev/dubhe/anvilcraft/mixin/LevelChunkMixin.java#L116) |
