# Anvil Impact & Item Processing

This page covers the 13 KubeJS schemas for block processing, item processing, injection, and anvil collisions. All `Block` arguments accept block ID strings via [BlockWrapper](https://github.com/Anvil-Dev/AnvilCraft-KubeJS/blob/de7e61496a4e8429a7ac9f0988b1e072ee42dde8/src/main/java/dev/anvilcraft/kubejs/wrapper/BlockWrapper.java).

## Block Processing (4 Types)

Each of these 4 recipe types uses its own schema class with input key `inputs` (or `input`) and output key `result` (`ChanceBlockState`).

| Recipe Type ID | KubeJS Entrypoint | Positional Constructor | Data Pack Format |
| --- | --- | --- | --- |
| `anvilcraft:block_compress` | `event.recipes.anvilcraft.block_compress()` | `(inputs, result)` | [Block Compression](../packs/impact/block_compress) |
| `anvilcraft:block_crush` | `event.recipes.anvilcraft.block_crush()` | `(input, result)` | [Block Crushing](../packs/impact/block_crush) |
| `anvilcraft:block_smear` | `event.recipes.anvilcraft.block_smear()` | `(inputs, result)` | [Block Smearing](../packs/impact/block_smear) |
| `anvilcraft:block_processing` | `event.recipes.anvilcraft.block_processing()` | `(inputs, result)` | [Block Processing](../packs/impact/block_processing) |

### Chained Methods

- `input(Block... block)`: appends a block predicate to `inputs` (sets `input` for `block_crush`).
- `inputTag(String... block)` (`inputTag(String tag)` on `block_crush`): accepts block tag strings prefixed with `#`, e.g. `'#c:cobblestones'`.
- `result(Block block)`: sets the output block with chance `1.0f`.

```js
ServerEvents.recipes(event => {
    event.recipes.anvilcraft.block_compress()
        .input('minecraft:netherrack')
        .input('minecraft:nether_wart_block')
        .result('minecraft:crimson_nylium')

    event.recipes.anvilcraft.block_crush()
        .inputTag('#c:gravels')
        .result('minecraft:sand')
})
```

## Item Processing (6 Types)

### General Item Processing & Compression

`item_crush`, `unpack`, `stamping`, and `mesh` share [ItemProcessRecipeSchema](https://github.com/Anvil-Dev/AnvilCraft-KubeJS/blob/de7e61496a4e8429a7ac9f0988b1e072ee42dde8/src/main/java/dev/anvilcraft/kubejs/recipe/anvil/ItemProcessRecipeSchema.java), while `item_compress` uses [ItemCompressRecipeSchema](https://github.com/Anvil-Dev/AnvilCraft-KubeJS/blob/de7e61496a4e8429a7ac9f0988b1e072ee42dde8/src/main/java/dev/anvilcraft/kubejs/recipe/anvil/ItemCompressRecipeSchema.java) with an extra `priority` key and 3-argument constructor.

| Recipe Type ID | Constructors & Extra Keys | Methods | Data Pack Format |
| --- | --- | --- | --- |
| `anvilcraft:item_crush` | `(ingredients, results)` | `requires`, `requiresTag`, `result` | [Item Crushing](../packs/impact/item_crush) |
| `anvilcraft:unpack` | `(ingredients, results)` | Same as above | [Unpacking](../packs/impact/unpack) |
| `anvilcraft:stamping` | `(ingredients, results)` | Same as above | [Stamping](../packs/impact/stamping) |
| `anvilcraft:mesh` | `(ingredients, results)` | Same as above | [Meshing](../packs/impact/mesh) |
| `anvilcraft:item_compress` | Adds `priority`; `(ingredients, results, priority)` and `(ingredients, results)` | Adds `priority(int)` | [Item Compression](../packs/impact/item_compress) |

Common method overloads:

- `requires(ItemStack ingredient)`: appends an item ingredient predicate.
- `requiresTag(String ingredient)` / `requiresTag(String ingredient, int count)`: appends an item tag predicate with an optional count.
- `result(ItemStack result)`: appends a guaranteed output.
- `result(ItemStack result, float chance)`: appends a binomial chance output (`BinomialDistributionGenerator`).
- `result(ItemStack result, NumberProvider count)`: uses a custom loot number provider for the output count.

### Unique Item Stamping (`stamping_unique_items`)

In 1.21.1, `anvilcraft:stamping_unique_items` uses [StampingUniqueItemsRecipeSchema](https://github.com/Anvil-Dev/AnvilCraft-KubeJS/blob/de7e61496a4e8429a7ac9f0988b1e072ee42dde8/src/main/java/dev/anvilcraft/kubejs/recipe/anvil/StampingUniqueItemsRecipeSchema.java), storing `List<Ingredient>` under `ingredients` (data format in [Unique Item Stamping](../packs/impact/stamping_unique_items)):

- `requires(Ingredient ingredient)` / `requires(Ingredient ingredient, int count)`: appends the given `Ingredient` `count` times to `ingredients`.
- `result(ItemStack result[, float chance | NumberProvider count])`: same output options as general item processing.

```js
ServerEvents.recipes(event => {
    event.recipes.anvilcraft.item_compress()
        .requires('9x minecraft:bamboo')
        .result('minecraft:bamboo_block')
        .priority(10)

    event.recipes.anvilcraft.stamping_unique_items()
        .requires('minecraft:iron_ingot', 2)
        .requires('minecraft:copper_ingot')
        .result('minecraft:heavy_weighted_pressure_plate', 0.85)
})
```

## Injection Recipes (2 Types)

### Item Injection (`item_inject`)

Backed by [ItemInjectRecipeSchema](https://github.com/Anvil-Dev/AnvilCraft-KubeJS/blob/de7e61496a4e8429a7ac9f0988b1e072ee42dde8/src/main/java/dev/anvilcraft/kubejs/recipe/anvil/ItemInjectRecipeSchema.java) (see [Item Injection](../packs/impact/item_inject)). Constructors support `(ingredients, results, block_ingredient, block_result)` and `(ingredients, block_ingredient, block_result)`.

- Item inputs: `requires(ItemStack)`, `requiresTag(String[, int count])`.
- Item outputs: `result(ItemStack[, float chance | NumberProvider count])`.
- Block input & output: `inputBlock(Block... block)`, `inputBlockTag(String tag)`, `resultBlock(Block block)`.

### Mass Injection (`mass_inject`)

Backed by [MassInjectRecipeSchema](https://github.com/Anvil-Dev/AnvilCraft-KubeJS/blob/de7e61496a4e8429a7ac9f0988b1e072ee42dde8/src/main/java/dev/anvilcraft/kubejs/recipe/anvil/MassInjectRecipeSchema.java) (see [Mass Injection](../packs/impact/mass_inject)) with constructor `(ingredient, mass)`.

- `ingredient(Ingredient ingredient)`: sets the input ingredient (`ingredient`).
- `mass(int mass)`: sets the injected mass amount (`mass`).

```js
ServerEvents.recipes(event => {
    event.recipes.anvilcraft.item_inject()
        .requires('minecraft:heart_of_the_sea')
        .inputBlock('minecraft:wet_sponge')
        .resultBlock('minecraft:sponge')

    event.recipes.anvilcraft.mass_inject()
        .ingredient('minecraft:iron_block')
        .mass(90)
})
```

## Anvil Collision (`anvil_collision`)

Backed by [AnvilCollisionCraftRecipeSchema](https://github.com/Anvil-Dev/AnvilCraft-KubeJS/blob/de7e61496a4e8429a7ac9f0988b1e072ee42dde8/src/main/java/dev/anvilcraft/kubejs/recipe/anvil/AnvilCollisionCraftRecipeSchema.java) (see [Anvil Collision](../packs/impact/anvil_collision)). Full positional constructor: `(anvil, consume, hitBlock, transform_blocks, output_items, speed)`.

| Method | Key (Default) | Description |
| --- | --- | --- |
| `anvil(Block... anvil)` / `anvilTag(String tag)` | `anvil` (none) | Anvil block or tag triggering the collision |
| `consume(boolean consume)` | `consume` (`false`) | Whether the anvil is consumed |
| `hitBlock(Block... blocks)` / `hitBlockTag(String tag)` | `hitBlock` (none) | Target block hit by the anvil |
| `transformBlock(BlockTransform transform)` | `transform_blocks` (`[]`) | Appends a `BlockTransform` entry |
| `transformBlock(Block input, Block output, int maxCount)` | `transform_blocks` (`[]`) | Shorthand adding a `BlockTransform` with chance `1.0f` |
| `outputItem(ItemStack stack)` / `outputItem(ItemStack stack, float chance)` | `output_items` (`[]`) | Appends a collision item drop |
| `speed(int speed)` | `speed` (`0`) | Minimum speed threshold required |

```js
ServerEvents.recipes(event => {
    event.recipes.anvilcraft.anvil_collision()
        .anvil('anvilcraft:frost_anvil')
        .hitBlock('anvilcraft:ember_metal_block')
        .consume(true)
        .speed(16)
        .transformBlock('minecraft:obsidian', 'minecraft:crying_obsidian', 8)
        .outputItem('minecraft:amethyst_shard', 0.5)
})
```
