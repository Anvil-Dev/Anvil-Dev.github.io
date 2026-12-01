# LargeCauldronEvent

Interactions, damage, and outputs of the large cauldron have three separate result outlets. `UseItem` is posted before default handheld interaction: to take over, call `setResult(...)` and cancel, and the poster returns it directly; the default result is `TRY_WITH_EMPTY_HAND`. `FluidDamage` can override contact damage of burning fluids, and `MixingOutput` receives a copy of the base output, after which the poster continues dispensing with the modified `getResult()`.

`ServerTick` and `EntityInside` are suitable for observing the cauldron and entities. `GiantAnvilImpact` on giant anvil impact can replace `landedAnvilState`, though the result must still pass giant anvil part and main-block position checks, with per-entity same-tick deduplication; setting an unrelated state causes that giant anvil processing path to return early. [Interaction return value](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/block/LargeCauldronBlock.java) · [Impact, damage & output](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/block/entity/LargeCauldronBlockEntity.java)

| Event Type | Construction Site |
| --- | --- |
| `LargeCauldronEvent` | No direct construction call site under this name in this commit |
| `LargeCauldronEvent.ServerTick` | [`LargeCauldronBlockEntity:213`](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/block/entity/LargeCauldronBlockEntity.java#L213) |
| `LargeCauldronEvent.EntityInside` | [`LargeCauldronBlock:382`](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/block/LargeCauldronBlock.java#L382) |
| `LargeCauldronEvent.UseItem` | [`LargeCauldronBlock:281`](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/block/LargeCauldronBlock.java#L281) |
| `LargeCauldronEvent.GiantAnvilImpact` | [`LargeCauldronBlockEntity:602`](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/block/entity/LargeCauldronBlockEntity.java#L602) |
| `LargeCauldronEvent.FluidDamage` | [`LargeCauldronBlockEntity:1347`](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/block/entity/LargeCauldronBlockEntity.java#L1347) |
| `LargeCauldronEvent.MixingOutput` | [`LargeCauldronBlockEntity:833`](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/block/entity/LargeCauldronBlockEntity.java#L833), [`LargeCauldronBlockEntity:853`](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/block/entity/LargeCauldronBlockEntity.java#L853) |
