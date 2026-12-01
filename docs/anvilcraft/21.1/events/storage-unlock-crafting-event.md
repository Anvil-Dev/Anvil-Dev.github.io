# StorageUnlockCraftingEvent

仓储找到工作台和切石机后，把两者的槽位加入事件，随后才扣除解锁材料。附属模组可通过 `addRecipeBaseSlot(int)` 或 `addRecipeBaseSlot(BaseStorage<?> source, int slot)` 追加要消耗一件物品的槽位，`getSources()` 返回包含 `SourceSlot(BaseStorage<?> storage, int slot)` 的只读列表。若取消事件，或者有任何追加的槽位越界、为空，解锁会失败且保留材料。[仓储接口](../storage/)

该组事件定义在 [`StorageUnlockCraftingEvent.java`](https://github.com/Anvil-Dev/AnvilCraft/blob/72f78afaed4762c1c56ededbdb4d2608281513a3/src/main/java/dev/dubhe/anvilcraft/api/event/StorageUnlockCraftingEvent.java)。

| 事件类型 | 创建位置 |
| --- | --- |
| `StorageUnlockCraftingEvent` | [`BaseStorage:109`](https://github.com/Anvil-Dev/AnvilCraft/blob/72f78afaed4762c1c56ededbdb4d2608281513a3/src/main/java/dev/dubhe/anvilcraft/saved/storage/BaseStorage.java#L109) |
