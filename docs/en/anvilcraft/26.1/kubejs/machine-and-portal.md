# Fluid Mixing, Charging, Laser & Portals

This page covers the 5 KubeJS schemas for fluid mixing, charger charging, energy weapon crafting, laser hits, and portal conversions.

## Fluid Mixing (`fluid_mixing`)

Backed by [FluidMixingRecipeSchema](https://github.com/Anvil-Dev/AnvilCraft-KubeJS/blob/26bfea452a7881a61c90a11ecfeb79a5aaaca895/src/main/java/dev/anvilcraft/kubejs/recipe/FluidMixingRecipeSchema.java) (see [Fluid Mixing](../packs/machine/fluid_mixing)). Positional constructors support `(ingredients, results)`, `(ingredients, fluid_results)`, and `(ingredients, results, fluid_results, consume_maximum)`.

- `requires(SizedFluidIngredient ingredient)` / `requires(FluidStack fluid)`: appends a fluid input to `ingredients` (in 26.1, `FluidStack` converts via `SizedFluidIngredient.of(fluid.getFluid(), fluid.getAmount())`).
- `result(ItemStack stack)`: appends an item output to `results` (default `[]`).
- `fluidResult(FluidStack fluid)`: appends a fluid output to `fluid_results` (default `[]`).
- `consumeMaximum(boolean consumeMaximum)`: sets `consume_maximum` (default `false`).

## Charger Charging (`charger_charging`)

Backed by [ChargerChargingRecipeSchema](https://github.com/Anvil-Dev/AnvilCraft-KubeJS/blob/26bfea452a7881a61c90a11ecfeb79a5aaaca895/src/main/java/dev/anvilcraft/kubejs/recipe/ChargerChargingRecipeSchema.java) (see [Charger Charging](../packs/machine/charger_charging)). Positional constructor: `(ingredient, result, power, time)`.

- `requires(Ingredient ingredient)`: sets the input item (`ingredient`).
- `result(ItemStack result)`: sets the output item (`result`).
- `power(int power)`: sets wattage; negative values charge the item, positive values discharge it (`power`).
- `time(int time)`: sets duration in ticks (`time`).

## Energy Weapon Crafting (`energy_weapon_make`)

Backed by [EnergyWeaponMakeRecipeSchema](https://github.com/Anvil-Dev/AnvilCraft-KubeJS/blob/26bfea452a7881a61c90a11ecfeb79a5aaaca895/src/main/java/dev/anvilcraft/kubejs/recipe/EnergyWeaponMakeRecipeSchema.java) (see [Energy Weapon Crafting](../packs/crafting/energy_weapon_make)). Constructor: `(ingredients, result)`.

- `requires(ItemStack ingredient)` / `requiresTag(String tag[, int count])`: appends to `ingredients` (`List<ItemIngredientPredicate>`).
- `result(ItemStack result)`: sets `result`.

## Laser Hit (`laser_hit`)

Backed by [LaserHitRecipeSchema](https://github.com/Anvil-Dev/AnvilCraft-KubeJS/blob/26bfea452a7881a61c90a11ecfeb79a5aaaca895/src/main/java/dev/anvilcraft/kubejs/recipe/LaserHitRecipeSchema.java) (see [Laser Hit](../packs/machine/laser_hit)). Positional constructor: `(input, laser_strength, hit_time, result_items, result_block)`.

| Method | Key (Default) | Description |
| --- | --- | --- |
| `input(Block... block)` / `inputTag(String tag)` | `input` (none) | Target block or tag hit by the laser |
| `dimension(Identifier dimension)` | `dimension` (none) | Optional dimension restriction |
| `laserStrength(int laserStrength)` | `laser_strength` (`1`) | Required laser strength |
| `hitTime(int hitTime)` | `hit_time` (`1`) | Required hit duration in ticks |
| `resultItem(ItemStack stack)` | `result_items` (`[]`) | Appends an output item |
| `resultBlock(Block block)` / `resultBlock(BlockState state)` | `result_block` (`minecraft:air`) | Sets the converted target block or state |
| `useBlockLoot(boolean useBlockLoot)` | `use_block_loot` (`false`) | Whether to drop the block's loot table |
| `requiresLens(boolean requiresLens)` | `requires_lens` (`false`) | Whether a lens is required |
| `priority(int priority)` | `priority` (`0`) | Matching priority |
| `laserType(LaserHitRecipe.LaserType laserType)` | `laser_type` (`NORMAL`) | Laser type (use global binding `LaserType`) |
| `heatDuration(int heatDuration)` | `heat_duration` (`0`) | Duration the block stays heated |

## Portal Conversion (`portal_conversion`)

Backed by [PortalConversionRecipeSchema](https://github.com/Anvil-Dev/AnvilCraft-KubeJS/blob/26bfea452a7881a61c90a11ecfeb79a5aaaca895/src/main/java/dev/anvilcraft/kubejs/recipe/PortalConversionRecipeSchema.java) (see [Portal Conversion](../packs/machine/portal_conversion)). In 26.1, the output key is `results` (`WeightedChanceBlockStates`), with positional constructor `(portal, input, results)`.

- `portal(Identifier portalId)` / `portal(PortalType portalType)`: sets `portal` (use global binding `PortalType`).
- `input(Block... block)` / `inputTag(String tag)`: sets `input`.
- `result(Block block)`: shorthand that builds a `WeightedChanceBlockStates` with a single `1.0f`-chance block entry.
- `results(WeightedChanceBlockStates results)`: sets weighted multi-candidate block results directly (use global binding `WeightedChanceBlockStates`).

```js
ServerEvents.recipes(event => {
    event.recipes.anvilcraft.charger_charging()
        .requires('minecraft:iron_ingot')
        .result('anvilcraft:magnet_ingot')
        .power(-4)
        .time(40)

    event.recipes.anvilcraft.laser_hit()
        .input('minecraft:sand')
        .laserStrength(1)
        .hitTime(20)
        .resultBlock('minecraft:glass')
        .laserType(LaserType.NORMAL)

    event.recipes.anvilcraft.portal_conversion()
        .portal(PortalType.END_PORTAL)
        .input('minecraft:anvil')
        .results(
            WeightedChanceBlockStates.builder()
                .add(new ChanceBlockState(Block.getBlock('anvilcraft:spectral_anvil').defaultBlockState(), 0.9))
                .add(new ChanceBlockState(Block.getBlock('anvilcraft:end_dust').defaultBlockState(), 0.1))
                .build()
        )
})
```
