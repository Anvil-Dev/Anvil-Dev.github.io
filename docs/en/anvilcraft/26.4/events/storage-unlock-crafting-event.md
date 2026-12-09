# StorageUnlockCraftingEvent

When add-on storage needs to consume an extra workstation to unlock crafting, add the slot containing the required material via `addRecipeBaseSlot(slot)` or `addRecipeBaseSlot(source, slot)`. The event is posted only after existing supply finds both a crafting table and a stonecutter, whose source entries are already added before posting; `getSources()` returns a read-only list of `SourceSlot(BaseStorage<?> storage, int slot)`, and `getRecipeBaseSlots()` returns a view of slots consumed from the opened storage.

Canceling returns failure directly. Otherwise the server starts a transaction and extracts one item from each slot in list order; an invalid index, empty slot, or insufficient count rolls back the entire extraction. Appending the same slot twice means extracting one more item, as the method does not deduplicate. All material stacks are saved as recipe bases only after the transaction commits. [Transaction & unlock flow](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/main/java/dev/dubhe/anvilcraft/saved/storage/BaseStorage.java)

| Event Type | Construction Site |
| --- | --- |
| `StorageUnlockCraftingEvent` | [`BaseStorage:130`](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/main/java/dev/dubhe/anvilcraft/saved/storage/BaseStorage.java#L130) |
