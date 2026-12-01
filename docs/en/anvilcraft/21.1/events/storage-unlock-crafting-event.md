# StorageUnlockCraftingEvent

After storage locates the crafting table and stonecutter, it adds both slots to the event before deducting unlock materials. Add-on mods can append additional slots from which one item will be consumed via `addRecipeBaseSlot(int)` or `addRecipeBaseSlot(BaseStorage<?> source, int slot)`, and `getSources()` returns a read-only list of `SourceSlot(BaseStorage<?> storage, int slot)` records. If the event is canceled, or if any appended slot is out of bounds or empty, unlocking fails and materials are preserved. [Storage Interfaces](../storage/)

This event group is defined in [`StorageUnlockCraftingEvent.java`](https://github.com/Anvil-Dev/AnvilCraft/blob/72f78afaed4762c1c56ededbdb4d2608281513a3/src/main/java/dev/dubhe/anvilcraft/api/event/StorageUnlockCraftingEvent.java).

| Event Type | Construction Site |
| --- | --- |
| `StorageUnlockCraftingEvent` | [`BaseStorage:109`](https://github.com/Anvil-Dev/AnvilCraft/blob/72f78afaed4762c1c56ededbdb4d2608281513a3/src/main/java/dev/dubhe/anvilcraft/saved/storage/BaseStorage.java#L109) |
