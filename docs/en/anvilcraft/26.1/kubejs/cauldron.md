# Cauldron Processing

All 6 cauldron-based recipes in AnvilCraft extend [CauldronSchemaSupport](https://github.com/Anvil-Dev/AnvilCraft-KubeJS/blob/26bfea452a7881a61c90a11ecfeb79a5aaaca895/src/main/java/dev/anvilcraft/kubejs/recipe/anvil/CauldronSchemaSupport.java). `squeezing` extends `CauldronKubeRecipe` directly, while the other 5 extend `ItemCauldronKubeRecipe`.

## Shared Cauldron Keys & Chained Methods

Every `CauldronKubeRecipe` shares 5 `alwaysWrite` cauldron control keys:

| Key | Type | Default | Description |
| --- | --- | --- | --- |
| `fluid` | `FluidStackPredicate` | Empty (`amount = 0`) | Required cauldron fluid predicate |
| `consume` | `Integer` | `0` | Fluid amount or level consumed per recipe |
| `transform` | `List<FluidStackTemplate>` | `[]` | Target fluid stack templates written after processing |
| `chance` | `Float` | `1.0f` | Chance to apply consumption or fluid transformation |
| `ignited` | `Boolean` | `false` | Whether the cauldron must be ignited |

`ItemCauldronKubeRecipe` also shares `ingredients` (`List<ItemIngredientPredicate>`, default `[]`) and `results` (`List<ChanceItemStack>`, default `[]`).

### Shared Methods

- **Fluid condition**:
  - `fluid(FluidStackPredicate predicate)`
  - `fluid(Fluid fluid)` / `fluid(Identifier fluidId)`
  - `fluidTag(String fluidTag)` (must start with `#`)
  - `cauldron(Block cauldron)` (maps a cauldron block to its fluid via `WrapUtils.cauldron2Fluid`)
  - `emptyCauldron()` (resets to empty fluid predicate)
- **Consumption & transformation**:
  - `consume(int consume)`, `chance(float chance)`
  - `transform(FluidStackTemplate fluidStack)` (added in 26.1)
  - `transform(FluidStack fluidStack)` (converted to `FluidStackTemplate` when non-empty)
  - `transform(Fluid fluid, int amount)`
  - `transform(Identifier fluidId, int amount)`
  - `transform(Block cauldron, int amount)`
- **Ignition**: `ignite()` (shorthand for `ignited(true)`), `ignited(boolean ignited)`.
- **Items** (`ItemCauldronKubeRecipe` subclasses only):
  - `requires(ItemStack ingredient)`, `requiresTag(String ingredient[, int count])`
  - `result(ItemStack result[, float chance | NumberProvider count])`

## Item Cauldron Schemas

`super_heating`, `fast_cooking`, `neutron_irradiation`, and `solid_liquid` share 5 positional constructors in addition to zero-arg and ID constructors:

- `(ingredients, results, fluid, consume, transform)`
- `(ingredients, results, fluid, consume)`
- `(ingredients, results, fluid)`
- `(ingredients, results)`
- Full-argument constructor (including `chance`, `ignited`, and any trailing schema-specific key)

| Recipe Type ID | Schema Class | Extra Key & Method | Data Pack Format |
| --- | --- | --- | --- |
| `anvilcraft:super_heating` | `SuperHeatingRecipeSchema` | None | [Super Heating](../packs/machine/super_heating) |
| `anvilcraft:fast_cooking` | `FastCookingRecipeSchema` | None | [Fast Cooking](../packs/machine/fast_cooking) |
| `anvilcraft:neutron_irradiation` | `NeutronIrradiationRecipeSchema` | None | [Neutron Irradiation](../packs/machine/neutron_irradiation) |
| `anvilcraft:solid_liquid` | `SolidLiquidRecipeSchema` | `maxEfficiency(int maxEfficiency)` for `max_efficiency` (default `Integer.MAX_VALUE`) | [Solid-Liquid Conversion](../packs/machine/solid_liquid) |

## Squeezing (`squeezing`)

Backed by [SqueezingRecipeSchema](https://github.com/Anvil-Dev/AnvilCraft-KubeJS/blob/26bfea452a7881a61c90a11ecfeb79a5aaaca895/src/main/java/dev/anvilcraft/kubejs/recipe/anvil/SqueezingRecipeSchema.java) (see [Squeezing](../packs/impact/squeezing)). It replaces item I/O with block I/O:

- `input(Block... block)` / `inputTag(String block)` (sets `ingredient`)
- `result(Block block)` (sets `result`)
- `anvil(HasAnvil anvil)` (sets `anvil`, default `HasAnvil.DEFAULT`)

Positional constructors range from `(ingredient, result)` up to `(ingredient, result, fluid, consume, transform, chance, ignited, anvil)`.

## Time Warp (`time_warp`)

Backed by [TimeWarpRecipeSchema](https://github.com/Anvil-Dev/AnvilCraft-KubeJS/blob/26bfea452a7881a61c90a11ecfeb79a5aaaca895/src/main/java/dev/anvilcraft/kubejs/recipe/anvil/TimeWarpRecipeSchema.java) (see [Time Warp](../packs/machine/time_warp)). Adds three keys and methods to `ItemCauldronKubeRecipe`:

- `heat(HeatTier tier, int duration)`: appends a `ProduceHeat.HeatData` entry to `heat` (default `[]`).
- `distance(Distance distance)`: sets `distance` (default `Distance.DEFAULT`).
- `catalyst(ItemStack catalyst)` / `catalystTag(String catalystTag[, int count])`: appends catalyst predicates to `catalysts` (default `[]`).

```js
ServerEvents.recipes(event => {
    event.recipes.anvilcraft.super_heating()
        .requires('minecraft:cobblestone')
        .consume(1000)
        .transform('minecraft:lava', 1000)
        .ignite()

    event.recipes.anvilcraft.squeezing()
        .input('minecraft:wet_sponge')
        .result('minecraft:sponge')
        .transform('minecraft:water', 1000)

    event.recipes.anvilcraft.time_warp()
        .requires('minecraft:ice')
        .emptyCauldron()
        .catalyst('minecraft:blaze_powder')
        .heat(HeatTier.HEATED, 200)
        .result('minecraft:packed_ice')
})
```
