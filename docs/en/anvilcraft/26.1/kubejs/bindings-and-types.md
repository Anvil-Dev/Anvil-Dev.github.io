# Global Bindings, Type Wrappers & Components

This page documents the Java class filter, type wrappers, global bindings, and recipe components exposed in `releases/26.1.2` (KubeJS 8 / Minecraft `Identifier`) by [AnvilCraftKubeJS](https://github.com/Anvil-Dev/AnvilCraft-KubeJS/blob/26bfea452a7881a61c90a11ecfeb79a5aaaca895/src/main/java/dev/anvilcraft/kubejs/AnvilCraftKubeJS.java#L92).

## Class Filter Allowlist

In [registerClasses](https://github.com/Anvil-Dev/AnvilCraft-KubeJS/blob/26bfea452a7881a61c90a11ecfeb79a5aaaca895/src/main/java/dev/anvilcraft/kubejs/AnvilCraftKubeJS.java#L94), the plugin allows scripts to load classes via `Java.loadClass(...)` from these package prefixes:

- `dev.dubhe.anvilcraft`
- `dev.anvilcraft.lib`
- `dev.anvilcraft.kubejs`

## Type Wrappers

### `Block` String Wrapper

[registerTypeWrappers](https://github.com/Anvil-Dev/AnvilCraft-KubeJS/blob/26bfea452a7881a61c90a11ecfeb79a5aaaca895/src/main/java/dev/anvilcraft/kubejs/AnvilCraftKubeJS.java#L215) maps `net.minecraft.world.level.block.Block` to [BlockWrapper.fromString](https://github.com/Anvil-Dev/AnvilCraft-KubeJS/blob/26bfea452a7881a61c90a11ecfeb79a5aaaca895/src/main/java/dev/anvilcraft/kubejs/wrapper/BlockWrapper.java). Any schema method expecting `Block` or `Block...` accepts block ID strings directly:

- `Block` instances are returned as-is.
- `null` returns `null`.
- Strings are resolved via `BuiltInRegistries.BLOCK.getValue(Identifier.parse(s))`, throwing `KubeRuntimeException` if invalid.

### Tag String Parsing

All `*Tag(String)` helpers use [TagKeyWrapper.fromString](https://github.com/Anvil-Dev/AnvilCraft-KubeJS/blob/26bfea452a7881a61c90a11ecfeb79a5aaaca895/src/main/java/dev/anvilcraft/kubejs/wrapper/TagKeyWrapper.java):

- Strings must start with `#` (such as `'#c:ingots/iron'`); otherwise a `KubeRuntimeException` is thrown.
- In 26.1.2, passing `null` also throws `KubeRuntimeException("Tag must not be null")`, and tag IDs are parsed via `Identifier.parse(...)`.

## Global Bindings (35 Total)

[registerBindings](https://github.com/Anvil-Dev/AnvilCraft-KubeJS/blob/26bfea452a7881a61c90a11ecfeb79a5aaaca895/src/main/java/dev/anvilcraft/kubejs/AnvilCraftKubeJS.java#L101) exposes 35 global bindings directly inside server scripts without manual imports.

### Predicates & General Recipe Types

| Binding | Java Class | Purpose |
| --- | --- | --- |
| `ChanceItemStack` | `dev.anvilcraft.lib.v2.util.predicate.ChanceItemStack` | Item output with probability or count provider |
| `ChanceBlockState` | `dev.anvilcraft.lib.v2.util.predicate.ChanceBlockState` | Block state output with probability |
| `WeightedChanceBlockStates` | `dev.anvilcraft.lib.v2.util.predicate.WeightedChanceBlockStates` | Added in 26.1: weighted multi-block output (used by `portal_conversion`) |
| `BlockStatePredicate` | `dev.anvilcraft.lib.v2.util.predicate.BlockStatePredicate` | Block state and property predicate |
| `ItemIngredientPredicate` | `dev.anvilcraft.lib.v2.util.predicate.ItemIngredientPredicate` | Item ingredient predicate with count |
| `FluidStackPredicate` | `dev.dubhe.anvilcraft.util.FluidStackPredicate` | Fluid, tag, and amount predicate |
| `MultiblockDefinition` | `dev.anvilcraft.lib.v2.multiblock.dynamic.definition.MultiblockDefinition` | Multiblock and 4D multiblock structure definition |

### Cauldron, Anvil & In-World Helpers

| Binding | Java Class | Purpose |
| --- | --- | --- |
| `HasCauldron` | `dev.dubhe.anvilcraft.recipe.anvil.predicate.block.HasCauldron` | Cauldron block/fluid predicate |
| `HasAnvil` | `dev.dubhe.anvilcraft.recipe.anvil.predicate.block.HasAnvil` | Anvil height, fall distance, and type predicate |
| `ProduceHeat` | `dev.dubhe.anvilcraft.recipe.anvil.outcome.ProduceHeat` | Heat outcome and nested `HeatData` |
| `Distance` | `dev.dubhe.anvilcraft.recipe.anvil.util.Distance` | Distance constraint for time warp recipes |
| `HeatTier` | `dev.dubhe.anvilcraft.api.heat.HeatTier` | Heat tier enum |
| `ModifySpawnerAction` | `dev.dubhe.anvilcraft.recipe.multiblock.ModifySpawnerAction` | Spawner transfer action for multiblock conversion |
| `BlockTransform` | `dev.dubhe.anvilcraft.recipe.anvil.collision.BlockTransform` | Block conversion entry for anvil collisions |
| `ProceduralProcessStep` | `dev.dubhe.anvilcraft.recipe.anvil.procedural.ProceduralProcessStep` | Step definition for procedural processing |
| `PortalType` | `dev.dubhe.anvilcraft.api.portal.PortalType` | Portal type enum |
| `LaserType` | `dev.dubhe.anvilcraft.recipe.LaserHitRecipe.LaserType` | Laser hit type enum |
| `RecipeResult` | `dev.dubhe.anvilcraft.api.recipe.result.RecipeResult` | Recipe result with modifiers |
| `FrostSmithingOption` | `dev.dubhe.anvilcraft.recipe.frost.FrostSmithingOption` | Frost smithing permutation option |

### Mineral Fountains & Mob Transformation

| Binding | Java Class | Purpose |
| --- | --- | --- |
| `HeightRange` | `dev.dubhe.anvilcraft.recipe.mineral.HeightRange` | Y-level range for mineral fountains |
| `AroundRequirement` | `dev.dubhe.anvilcraft.recipe.mineral.AroundRequirement` | Surrounding block count requirement |
| `MineralFountainHeat` | `dev.dubhe.anvilcraft.recipe.mineral.MineralFountainHeat` | Heat settings for mineral fountains |
| `ValueFunction` | `dev.dubhe.anvilcraft.recipe.transform.NumericTagValuePredicate.ValueFunction` | Numeric NBT comparison operator |
| `ModifyOperation` | `dev.dubhe.anvilcraft.recipe.transform.TagModification.ModifyOperation` | Entity NBT modification operation |
| `TransformOptions` | `dev.dubhe.anvilcraft.recipe.transform.TransformOptions` | Additional mob transformation flags |

### Celestial & Temple Recipes

> [!NOTE]
> In 26.1, `PlanetResourceRecipe`, `TempleDemandRecipe`, and `SpecialCelestialBodyRecipe` moved to `dev.dubhe.anvilcraft.recipe.celestial`.

| Binding | Java Class | Purpose |
| --- | --- | --- |
| `PlanetResourceCategory` | `dev.dubhe.anvilcraft.recipe.celestial.PlanetResourceRecipe.Category` | Planet resource category enum |
| `TempleDemandCategory` | `dev.dubhe.anvilcraft.recipe.celestial.TempleDemandRecipe.Category` | Temple demand category enum |
| `LiquidCoverage` | `dev.dubhe.anvilcraft.block.entity.celestial.LiquidCoverage` | Liquid coverage level enum |
| `CelestialTravelData` | `dev.dubhe.anvilcraft.block.entity.celestial.CelestialTravelData` | Landing data for special celestial bodies |
| `SpecialCelestialResources` | `dev.anvilcraft.kubejs.recipe.celestial.SpecialCelestialResources` | Resource container for special celestial bodies |
| `CelestialWeightedEntry` | `dev.dubhe.anvilcraft.recipe.celestial.SpecialCelestialBodyRecipe.WeightedEntry` | Weighted resource entry |
| `CelestialDemandEntry` | `dev.dubhe.anvilcraft.recipe.celestial.SpecialCelestialBodyRecipe.DemandEntry` | Temple demand entry |

### In-World Recipe Interfaces

| Binding | Java Class | Purpose |
| --- | --- | --- |
| `IRecipeTrigger` | `dev.anvilcraft.lib.v2.recipe.trigger.IRecipeTrigger` | Trigger interface for in-world recipes |
| `IRecipePredicate` | `dev.anvilcraft.lib.v2.recipe.predicate.IRecipePredicate` | Predicate interface for in-world recipes |
| `IRecipeOutcome` | `dev.anvilcraft.lib.v2.recipe.outcome.IRecipeOutcome` | Outcome interface for in-world recipes |

## Global Bindings Example

```js
ServerEvents.recipes(event => {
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

## Registered Recipe Components

In 26.1, [registerRecipeComponents](https://github.com/Anvil-Dev/AnvilCraft-KubeJS/blob/26bfea452a7881a61c90a11ecfeb79a5aaaca895/src/main/java/dev/anvilcraft/kubejs/AnvilCraftKubeJS.java#L144) registers 5 standalone components and 43 shared components from [AnvilCraftRecipeComponents](https://github.com/Anvil-Dev/AnvilCraft-KubeJS/blob/26bfea452a7881a61c90a11ecfeb79a5aaaca895/src/main/java/dev/anvilcraft/kubejs/recipe/AnvilCraftRecipeComponents.java) via KubeJS 8's `registry.unit(...)`:

- **Standalone predicate and list components**: `anvilcraft:block_state_predicate`, `anvilcraft:chance_block_state`, `anvilcraft:chance_item_stack`, `anvilcraft:item_ingredient_predicate`, `anvilcraft:ingredient_list`.
- **Shared codec components** (replacing `resource_location` with `identifier`, switching `cauldron_transforms` to `FluidStackTemplate`, and adding `fluid_stack_template` and `weighted_chance_block_states`): `identifier`, `trigger`, `recipe_predicate`, `recipe_outcome`, `fluid_stack_predicate`, `fluid_stack_template`, `cauldron_transforms`, `weighted_chance_block_states`, `has_anvil`, `heat_data`, `distance`, `multiblock_definition`, `modify_spawner_action`, `entity_type`, `transform_result`, `numeric_tag_value_predicate`, `tag_modification`, `transform_options`, `height_range`, `around_requirement`, `mineral_fountain_heat`, `block_transform`, `procedural_process_step`, `laser_type`, `item`, `result_modifier`, `recipe_result`, `recipe_result_list`, `frost_material_predicate`, `frost_smithing_option`, `planet_resource_category`, `planet_mineral_data`, `planet_fluid_data`, `planet_giant_data`, `planet_biological_data`, `planet_offering_data`, `planet_wasteland_data`, `temple_demand_category`, `temple_demand_entry`, `color_rgba`, `liquid_coverage`, `special_celestial_resources`, `celestial_travel_data`.
