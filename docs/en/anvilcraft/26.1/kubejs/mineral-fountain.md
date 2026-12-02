# Mineral Fountain

All three mineral fountain schemas extend [MineralFountainSchemaSupport](https://github.com/Anvil-Dev/AnvilCraft-KubeJS/blob/26bfea452a7881a61c90a11ecfeb79a5aaaca895/src/main/java/dev/anvilcraft/kubejs/recipe/mineral/MineralFountainSchemaSupport.java) and pair cleanly with the global bindings `HeatTier`, `AroundRequirement`, and `ChanceBlockState`.

## Shared Keys & Methods

| Key | Default | Method | Description |
| --- | --- | --- | --- |
| `dimension` | None | `dimension(Identifier dimension)` | Optional dimension filter |
| `height` | `HeightRange.DEFAULT` | `height(int min, int max)` | Valid Y-level range |
| `priority` | `0` | `priority(int priority)` | Candidate priority |
| `weight` | `AbstractMineralFountainRecipe.DEFAULT_WEIGHT` | `weight(int)` on active/passive schemas | Random selection weight |
| `from_block` | `AbstractMineralFountainRecipe.DEFAULT_FROM` | `fromBlock(Block... block)` / `fromBlockTag(String tag)` | Source block predicate to transform |
| `to_block` | None | `toBlock(Block block)` / `toBlock(ChanceBlockState state)` | Output block state |
| `heat` | None | `heat(HeatTier tier, int duration, int count)` | Heat emission settings |
| `to_fluid` | None | `toFluid(FluidStackTemplate)` / `toFluid(FluidStack)` / `toFluid(Fluid, int amount)` | Added `FluidStackTemplate` and `(Fluid, int)` overloads in 26.1 |

## Active Mineral Fountain (`mineral_fountain_active`)

Backed by [MineralFountainActiveRecipeSchema](https://github.com/Anvil-Dev/AnvilCraft-KubeJS/blob/26bfea452a7881a61c90a11ecfeb79a5aaaca895/src/main/java/dev/anvilcraft/kubejs/recipe/mineral/MineralFountainActiveRecipeSchema.java) (see [Active Mineral Fountain](../packs/fountain/mineral_fountain_active)). Constructor: `(from_block, to_block, around)`.

- `weight(int weight)`: sets `weight`.
- `around(Block block, int count)` / `around(AroundRequirement requirement)`: appends surrounding block count requirements to `around` (default `[]`).

## Passive Mineral Fountain (`mineral_fountain_passive`)

Backed by [MineralFountainPassiveRecipeSchema](https://github.com/Anvil-Dev/AnvilCraft-KubeJS/blob/26bfea452a7881a61c90a11ecfeb79a5aaaca895/src/main/java/dev/anvilcraft/kubejs/recipe/mineral/MineralFountainPassiveRecipeSchema.java) (see [Passive Mineral Fountain](../packs/fountain/mineral_fountain_passive)). Constructor: `(from_block, to_block)`.

- `weight(int weight)`: sets selection weight when no active recipe matches.

## Mineral Fountain Replacement (`mineral_fountain_replacement`)

Backed by [MineralFountainReplacementRecipeSchema](https://github.com/Anvil-Dev/AnvilCraft-KubeJS/blob/26bfea452a7881a61c90a11ecfeb79a5aaaca895/src/main/java/dev/anvilcraft/kubejs/recipe/mineral/MineralFountainReplacementRecipeSchema.java) (see [Mineral Fountain Replacement](../packs/fountain/mineral_fountain_replacement)). Constructor: `(replace, from_block, to_block, chance)`.

- `replace(Identifier recipeId)`: appends an active fountain recipe ID to `replace` (default `[]`).
- `chance(double chance)`: sets replacement probability (`chance`, default `0.0`).

```js
ServerEvents.recipes(event => {
    event.recipes.anvilcraft.mineral_fountain_active()
        .fromBlockTag('#c:ore_bearing_ground/deepslate')
        .around('minecraft:raw_gold_block', 4)
        .toBlock('minecraft:deepslate_gold_ore')

    event.recipes.anvilcraft.mineral_fountain_passive()
        .dimension('minecraft:the_nether')
        .weight(2)
        .toBlock('anvilcraft:nether_dust')

    event.recipes.anvilcraft.mineral_fountain_replacement()
        .dimension('minecraft:overworld')
        .fromBlockTag('#c:ore_bearing_ground/deepslate')
        .chance(0.05)
        .toBlock('anvilcraft:void_stone')
})
```
