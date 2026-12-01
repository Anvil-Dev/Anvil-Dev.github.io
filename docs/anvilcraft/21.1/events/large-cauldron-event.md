# LargeCauldronEvent

接管手持物交互时，在 `UseItem` 中写入结果并取消，方块会立即返回这个结果。改混合产物时监听 `MixingOutput`：本体先用副本模拟容量，通过后再发一次并插入。回调需对同一输入产生相同输出，避免在这里扣钱或发奖。服务端 `ServerTick` 在本体火焰伤害、熔岩翻新和修复物品之后发布。

该组事件定义在 [`LargeCauldronEvent.java`](https://github.com/Anvil-Dev/AnvilCraft/blob/72f78afaed4762c1c56ededbdb4d2608281513a3/src/main/java/dev/dubhe/anvilcraft/api/event/LargeCauldronEvent.java)。

| 事件类型 | 创建位置 |
| --- | --- |
| `LargeCauldronEvent` | 此提交中未检出以该名称直接构造的调用点 |
| `LargeCauldronEvent.ServerTick` | [`LargeCauldronBlockEntity:212`](https://github.com/Anvil-Dev/AnvilCraft/blob/72f78afaed4762c1c56ededbdb4d2608281513a3/src/main/java/dev/dubhe/anvilcraft/block/entity/LargeCauldronBlockEntity.java#L212) |
| `LargeCauldronEvent.EntityInside` | [`LargeCauldronBlock:380`](https://github.com/Anvil-Dev/AnvilCraft/blob/72f78afaed4762c1c56ededbdb4d2608281513a3/src/main/java/dev/dubhe/anvilcraft/block/LargeCauldronBlock.java#L380) |
| `LargeCauldronEvent.UseItem` | [`LargeCauldronBlock:277`](https://github.com/Anvil-Dev/AnvilCraft/blob/72f78afaed4762c1c56ededbdb4d2608281513a3/src/main/java/dev/dubhe/anvilcraft/block/LargeCauldronBlock.java#L277) |
| `LargeCauldronEvent.GiantAnvilImpact` | [`LargeCauldronBlockEntity:583`](https://github.com/Anvil-Dev/AnvilCraft/blob/72f78afaed4762c1c56ededbdb4d2608281513a3/src/main/java/dev/dubhe/anvilcraft/block/entity/LargeCauldronBlockEntity.java#L583) |
| `LargeCauldronEvent.FluidDamage` | [`LargeCauldronBlockEntity:1339`](https://github.com/Anvil-Dev/AnvilCraft/blob/72f78afaed4762c1c56ededbdb4d2608281513a3/src/main/java/dev/dubhe/anvilcraft/block/entity/LargeCauldronBlockEntity.java#L1339) |
| `LargeCauldronEvent.MixingOutput` | [`LargeCauldronBlockEntity:813`](https://github.com/Anvil-Dev/AnvilCraft/blob/72f78afaed4762c1c56ededbdb4d2608281513a3/src/main/java/dev/dubhe/anvilcraft/block/entity/LargeCauldronBlockEntity.java#L813)、[`LargeCauldronBlockEntity:833`](https://github.com/Anvil-Dev/AnvilCraft/blob/72f78afaed4762c1c56ededbdb4d2608281513a3/src/main/java/dev/dubhe/anvilcraft/block/entity/LargeCauldronBlockEntity.java#L833) |
