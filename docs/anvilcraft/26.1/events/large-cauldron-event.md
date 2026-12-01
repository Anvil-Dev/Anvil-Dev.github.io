# LargeCauldronEvent

大型炼药锅的交互、伤害和产物有三个不同的结果出口。`UseItem` 在默认手持交互之前发布。接管时设置 `setResult(...)` 并取消，发布者才直接返回它。缺省结果是 `TRY_WITH_EMPTY_HAND`。`FluidDamage` 可以改写燃烧液体的接触伤害，`MixingOutput` 接收基础产物的副本，发布者用处理后的 `getResult()` 继续出料。

`ServerTick`、`EntityInside` 适合观察锅与实体。巨砧命中时的 `GiantAnvilImpact` 可替换 `landedAnvilState`，结果仍需通过巨砧部件与主方块位置检查。同实体同游戏刻还有去重。设置一个无关状态会使该巨砧加工路径提前返回。[交互返回值](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/block/LargeCauldronBlock.java) · [命中、伤害与产物](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/block/entity/LargeCauldronBlockEntity.java)

| 事件类型 | 创建位置 |
| --- | --- |
| `LargeCauldronEvent` | 此提交中未检出以该名称直接构造的调用点 |
| `LargeCauldronEvent.ServerTick` | [`LargeCauldronBlockEntity:213`](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/block/entity/LargeCauldronBlockEntity.java#L213) |
| `LargeCauldronEvent.EntityInside` | [`LargeCauldronBlock:382`](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/block/LargeCauldronBlock.java#L382) |
| `LargeCauldronEvent.UseItem` | [`LargeCauldronBlock:281`](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/block/LargeCauldronBlock.java#L281) |
| `LargeCauldronEvent.GiantAnvilImpact` | [`LargeCauldronBlockEntity:602`](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/block/entity/LargeCauldronBlockEntity.java#L602) |
| `LargeCauldronEvent.FluidDamage` | [`LargeCauldronBlockEntity:1347`](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/block/entity/LargeCauldronBlockEntity.java#L1347) |
| `LargeCauldronEvent.MixingOutput` | [`LargeCauldronBlockEntity:833`](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/block/entity/LargeCauldronBlockEntity.java#L833)、[`LargeCauldronBlockEntity:853`](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/block/entity/LargeCauldronBlockEntity.java#L853) |
