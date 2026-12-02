# Multiblocks & Procedural Processing

This page covers `multiblock`, `multiblock_conversion`, `4d_multiblock`, and `procedural_process` KubeJS recipe schemas.

## Multiblock Crafting (`multiblock`)

Backed by [MultiblockRecipeSchema](https://github.com/Anvil-Dev/AnvilCraft-KubeJS/blob/de7e61496a4e8429a7ac9f0988b1e072ee42dde8/src/main/java/dev/anvilcraft/kubejs/recipe/multiblock/MultiblockRecipeSchema.java) (see [Multiblocks](../packs/structures/multiblock)) with constructor `(pattern, result)`.

You can pass a built `MultiblockDefinition`, or chain directly on the schema's internal `SeriaBuilder`:

- `pattern(MultiblockDefinition pattern)`: sets a prebuilt multiblock definition.
- `layer(String... layers)`: appends a layer pattern and updates `pattern`.
- `symbol(char symbol, Block block)` / `symbol(char symbol, BlockState state)` / `symbol(char symbol, BlockStatePredicate predicate)` / `symbol(char symbol, BlockStatePredicate.Builder predicate)`: maps a character symbol to a block, state, or predicate.
- `symbolTag(char symbol, String blockTag)`: maps a character symbol to a block tag prefixed with `#`.
- `result(ItemStack result)`: sets the result item stack.

```js
ServerEvents.recipes(event => {
    event.recipes.anvilcraft.multiblock()
        .layer('AAA', 'ABA', 'AAA')
        .layer('AAA', 'ACA', 'AAA')
        .symbol('A', 'minecraft:stone_bricks')
        .symbol('B', 'minecraft:beacon')
        .symbolTag('C', '#c:storage_blocks/iron')
        .result('minecraft:nether_star')
})
```

## Multiblock Conversion (`multiblock_conversion`)

Backed by [MultiblockConversionRecipeSchema](https://github.com/Anvil-Dev/AnvilCraft-KubeJS/blob/de7e61496a4e8429a7ac9f0988b1e072ee42dde8/src/main/java/dev/anvilcraft/kubejs/recipe/multiblock/MultiblockConversionRecipeSchema.java) (see [Multiblock Conversion](../packs/structures/multiblock_conversion)). Constructors support `(inputPattern, outputPattern)` and `(inputPattern, outputPattern, modifySpawnerAction)`.

- `inputPattern(MultiblockDefinition pattern)`: sets `inputPattern`.
- `outputPattern(MultiblockDefinition pattern)`: sets `outputPattern`.
- `modifySpawnerAction(BlockPos fromPos, BlockPos toPos)` / `modifySpawnerAction(ModifySpawnerAction action)`: configures relative positions to transfer spawner data (`modifySpawnerAction`).

## 4D Multiblock Crafting (`4d_multiblock`)

Backed by [Multiblock4DRecipeSchema](https://github.com/Anvil-Dev/AnvilCraft-KubeJS/blob/de7e61496a4e8429a7ac9f0988b1e072ee42dde8/src/main/java/dev/anvilcraft/kubejs/recipe/multiblock/Multiblock4DRecipeSchema.java) (see [4D Multiblocks](../packs/structures/4d_multiblock)) with constructor `(definitions, result)`.

> [!WARNING]
> Because `4d_multiblock` starts with the digit `4`, JavaScript dot notation is invalid. Use bracket notation: `event.recipes.anvilcraft['4d_multiblock']()`.

- `definition(MultiblockDefinition definition)`: appends a 3D slice to `definitions` in sequence order.
- `result(ItemStack result)`: sets `result`.

```js
ServerEvents.recipes(event => {
    const step1 = MultiblockDefinition.seriaBuilder()
        .layer('AA', 'AA')
        .map('A', Block.getBlock('minecraft:stone'))
        .build()

    event.recipes.anvilcraft['4d_multiblock']()
        .definition(step1)
        .result('minecraft:bedrock')
})
```

## Procedural Processing (`procedural_process`)

Backed by [ProceduralProcessRecipeSchema](https://github.com/Anvil-Dev/AnvilCraft-KubeJS/blob/de7e61496a4e8429a7ac9f0988b1e072ee42dde8/src/main/java/dev/anvilcraft/kubejs/recipe/anvil/ProceduralProcessRecipeSchema.java) (see [Procedural Processing](../packs/structures/procedural_process)). Positional constructor: `(initial_block, steps, result_block, icon, loop)`.

| Method | Key (Default) | Description |
| --- | --- | --- |
| `initialBlock(BlockStatePredicate block)` / `initialBlock(Block... block)` | `initial_block` (none) | Initial block condition |
| `step(ProceduralProcessStep step)` | `steps` (none) | Appends a processing step |
| `resultBlock(ChanceBlockState resultBlock)` / `resultBlock(Block resultBlock)` | `result_block` (none) | Final output block |
| `icon(ItemStack icon)` | `icon` (none) | Display icon for guides/advancements |
| `loop(int loop)` | `loop` (`1`) | Loop iteration count |
| `displayedModel(ResourceLocation model)` | `displayed_model` (none) | Single displayed model ID |
| `displayedModels(List<ResourceLocation> models)` | `displayed_models` (`[]`) | List of displayed model IDs |
| `multipleLoopFirstStep(ProceduralProcessStep step)` | `multiple_loop_first_step` (none) | First step replacement for subsequent loops |
