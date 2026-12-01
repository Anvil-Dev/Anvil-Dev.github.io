# LargeCauldronEvent

When taking over handheld item interactions, write the result in `UseItem` and cancel the event; the block returns that result immediately. To alter mixing outputs, listen to `MixingOutput`: AnvilCraft simulates capacity with a copy first, then fires again and inserts on success. Callbacks must produce the same output for the same input—avoid deducting currency or granting rewards here. Server `ServerTick` is posted after fire damage, lava renewal, and item repair.

This event group is defined in [`LargeCauldronEvent.java`](https://github.com/Anvil-Dev/AnvilCraft/blob/72f78afaed4762c1c56ededbdb4d2608281513a3/src/main/java/dev/dubhe/anvilcraft/api/event/LargeCauldronEvent.java).

| Event Type | Construction Site |
| --- | --- |
| `LargeCauldronEvent` | No direct construction call site under this name in this commit |
| `LargeCauldronEvent.ServerTick` | [`LargeCauldronBlockEntity:212`](https://github.com/Anvil-Dev/AnvilCraft/blob/72f78afaed4762c1c56ededbdb4d2608281513a3/src/main/java/dev/dubhe/anvilcraft/block/entity/LargeCauldronBlockEntity.java#L212) |
| `LargeCauldronEvent.EntityInside` | [`LargeCauldronBlock:380`](https://github.com/Anvil-Dev/AnvilCraft/blob/72f78afaed4762c1c56ededbdb4d2608281513a3/src/main/java/dev/dubhe/anvilcraft/block/LargeCauldronBlock.java#L380) |
| `LargeCauldronEvent.UseItem` | [`LargeCauldronBlock:277`](https://github.com/Anvil-Dev/AnvilCraft/blob/72f78afaed4762c1c56ededbdb4d2608281513a3/src/main/java/dev/dubhe/anvilcraft/block/LargeCauldronBlock.java#L277) |
| `LargeCauldronEvent.GiantAnvilImpact` | [`LargeCauldronBlockEntity:583`](https://github.com/Anvil-Dev/AnvilCraft/blob/72f78afaed4762c1c56ededbdb4d2608281513a3/src/main/java/dev/dubhe/anvilcraft/block/entity/LargeCauldronBlockEntity.java#L583) |
| `LargeCauldronEvent.FluidDamage` | [`LargeCauldronBlockEntity:1339`](https://github.com/Anvil-Dev/AnvilCraft/blob/72f78afaed4762c1c56ededbdb4d2608281513a3/src/main/java/dev/dubhe/anvilcraft/block/entity/LargeCauldronBlockEntity.java#L1339) |
| `LargeCauldronEvent.MixingOutput` | [`LargeCauldronBlockEntity:813`](https://github.com/Anvil-Dev/AnvilCraft/blob/72f78afaed4762c1c56ededbdb4d2608281513a3/src/main/java/dev/dubhe/anvilcraft/block/entity/LargeCauldronBlockEntity.java#L813), [`LargeCauldronBlockEntity:833`](https://github.com/Anvil-Dev/AnvilCraft/blob/72f78afaed4762c1c56ededbdb4d2608281513a3/src/main/java/dev/dubhe/anvilcraft/block/entity/LargeCauldronBlockEntity.java#L833) |
