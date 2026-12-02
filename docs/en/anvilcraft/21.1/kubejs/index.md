# AnvilCraft-KubeJS

The KubeJS integration add-on for AnvilCraft (mod ID: `anvilcraft_kubejs`). It lets pack authors add, modify, or remove AnvilCraft and AnvilLib recipes via KubeJS server scripts with fluent builders, and exposes common predicates, results, and enum bindings. [View source commit](https://github.com/Anvil-Dev/AnvilCraft-KubeJS/tree/de7e61496a4e8429a7ac9f0988b1e072ee42dde8)

When loaded, [CheckIntegrationLoadedEventListener](https://github.com/Anvil-Dev/AnvilCraft-KubeJS/blob/de7e61496a4e8429a7ac9f0988b1e072ee42dde8/src/main/java/dev/anvilcraft/kubejs/event/CheckIntegrationLoadedEventListener.java) automatically notifies AnvilCraft that the `kubejs` integration is present.

## Requirements & Downloads

| Item | 1.21.1 Requirement |
| --- | --- |
| Mod version | `1.2.0` (branch `releases/1.21.1`) |
| Minecraft / NeoForge | `1.21.1` / `21.1.238` (range `[21.0.0-beta,)`) |
| Java | Java 21 |
| AnvilCraft / AnvilLib | `1.6.0` / `2.0.1+snapshot.703` |
| Ageratum | `1.0.0` |
| KubeJS / Rhino | `2101.7.2-build.382` (KubeJS 7) / `2101.2.8-build.91` |
| Dev autocomplete (optional) | ProbeJS `8304356` |
| Downloads | [Modrinth](https://modrinth.com/mod/anvilcraft-kubejs) · [CurseForge](https://www.curseforge.com/minecraft/mc-mods/anvilcraft-kubejs) |

Place the matching JAR into your `mods/` folder and launch the game.

## Quick Start

All recipe scripting takes place inside `ServerEvents.recipes` under `kubejs/server_scripts/`. No standalone custom KubeJS events are registered in this version.

```js
ServerEvents.recipes(event => {
    // Add an item crushing recipe with the fluent builder
    event.recipes.anvilcraft.item_crush()
        .requires('minecraft:dirt')
        .result('3x minecraft:gold_nugget')

    // Remove an existing recipe
    event.remove({ type: 'anvilcraft:item_crush', output: 'minecraft:cobblestone' })
})
```

### Three Ways to Construct Recipes

Every schema registered in [AnvilCraftKubeJS.registerRecipeSchemas](https://github.com/Anvil-Dev/AnvilCraft-KubeJS/blob/de7e61496a4e8429a7ac9f0988b1e072ee42dde8/src/main/java/dev/anvilcraft/kubejs/AnvilCraftKubeJS.java#L155) exposes three constructor forms:

1. **Zero-arg + fluent chaining (recommended)**: `event.recipes.anvilcraft.<type>().method(...)`. Every fluent helper internally calls `save()` after updating a field.
2. **Explicit recipe ID**: via [IDRecipeConstructor](https://github.com/Anvil-Dev/AnvilCraft-KubeJS/blob/de7e61496a4e8429a7ac9f0988b1e072ee42dde8/src/main/java/dev/anvilcraft/kubejs/recipe/IDRecipeConstructor.java), pass a recipe ID string such as `event.recipes.anvilcraft.item_crush('mypack:dirt_to_nugget').requires('minecraft:dirt').result('3x minecraft:gold_nugget')`.
3. **Positional arguments**: pass key values in the order declared by `.constructor(...)` on each schema, e.g. `event.recipes.anvilcraft.block_crush(['minecraft:cobblestone'], 'minecraft:gravel')`.

> [!TIP]
> Because `4d_multiblock` starts with a digit, access it with bracket notation in JavaScript: `event.recipes.anvilcraft['4d_multiblock']()`. `in_world_recipe` uses the AnvilLib namespace and must be called as `event.recipes.anvillib.in_world_recipe()`.

## Registered Recipe Types

This branch registers 43 recipe schemas (42 under `anvilcraft:*` and `anvillib:in_world_recipe`), organized by topic:

### Common Types, Bindings & Components

- [Global Bindings, Type Wrappers & Components](./bindings-and-types): `registerClasses` allowlist, `Block` and tag wrappers, all 34 global bindings, and all registered recipe components.

### Anvil Impact & Item Processing

See [Anvil Impact & Item Processing](./impact-and-item).

| Recipe Type ID | KubeJS Entrypoint | Data Pack Format |
| --- | --- | --- |
| `anvilcraft:block_compress` | `event.recipes.anvilcraft.block_compress()` | [Block Compression](../packs/impact/block_compress) |
| `anvilcraft:block_crush` | `event.recipes.anvilcraft.block_crush()` | [Block Crushing](../packs/impact/block_crush) |
| `anvilcraft:block_smear` | `event.recipes.anvilcraft.block_smear()` | [Block Smearing](../packs/impact/block_smear) |
| `anvilcraft:block_processing` | `event.recipes.anvilcraft.block_processing()` | [Block Processing](../packs/impact/block_processing) |
| `anvilcraft:item_crush` | `event.recipes.anvilcraft.item_crush()` | [Item Crushing](../packs/impact/item_crush) |
| `anvilcraft:item_compress` | `event.recipes.anvilcraft.item_compress()` | [Item Compression](../packs/impact/item_compress) |
| `anvilcraft:unpack` | `event.recipes.anvilcraft.unpack()` | [Unpacking](../packs/impact/unpack) |
| `anvilcraft:stamping` | `event.recipes.anvilcraft.stamping()` | [Stamping](../packs/impact/stamping) |
| `anvilcraft:stamping_unique_items` | `event.recipes.anvilcraft.stamping_unique_items()` | [Unique Item Stamping](../packs/impact/stamping_unique_items) |
| `anvilcraft:mesh` | `event.recipes.anvilcraft.mesh()` | [Meshing](../packs/impact/mesh) |
| `anvilcraft:item_inject` | `event.recipes.anvilcraft.item_inject()` | [Item Injection](../packs/impact/item_inject) |
| `anvilcraft:mass_inject` | `event.recipes.anvilcraft.mass_inject()` | [Mass Injection](../packs/impact/mass_inject) |
| `anvilcraft:anvil_collision` | `event.recipes.anvilcraft.anvil_collision()` | [Anvil Collision](../packs/impact/anvil_collision) |

### Cauldron Processing

See [Cauldron Processing](./cauldron).

| Recipe Type ID | KubeJS Entrypoint | Data Pack Format |
| --- | --- | --- |
| `anvilcraft:super_heating` | `event.recipes.anvilcraft.super_heating()` | [Super Heating](../packs/machine/super_heating) |
| `anvilcraft:fast_cooking` | `event.recipes.anvilcraft.fast_cooking()` | [Fast Cooking](../packs/machine/fast_cooking) |
| `anvilcraft:solid_liquid` | `event.recipes.anvilcraft.solid_liquid()` | [Solid-Liquid Conversion](../packs/machine/solid_liquid) |
| `anvilcraft:neutron_irradiation` | `event.recipes.anvilcraft.neutron_irradiation()` | [Neutron Irradiation](../packs/machine/neutron_irradiation) |
| `anvilcraft:squeezing` | `event.recipes.anvilcraft.squeezing()` | [Squeezing](../packs/impact/squeezing) |
| `anvilcraft:time_warp` | `event.recipes.anvilcraft.time_warp()` | [Time Warp](../packs/machine/time_warp) |

### Fluid Mixing, Charging, Laser & Portals

See [Fluid Mixing, Charging, Laser & Portals](./machine-and-portal).

| Recipe Type ID | KubeJS Entrypoint | Data Pack Format |
| --- | --- | --- |
| `anvilcraft:fluid_mixing` | `event.recipes.anvilcraft.fluid_mixing()` | [Fluid Mixing](../packs/machine/fluid_mixing) |
| `anvilcraft:charger_charging` | `event.recipes.anvilcraft.charger_charging()` | [Charger Charging](../packs/machine/charger_charging) |
| `anvilcraft:energy_weapon_make` | `event.recipes.anvilcraft.energy_weapon_make()` | [Energy Weapon Crafting](../packs/crafting/energy_weapon_make) |
| `anvilcraft:laser_hit` | `event.recipes.anvilcraft.laser_hit()` | [Laser Hit](../packs/machine/laser_hit) |
| `anvilcraft:portal_conversion` | `event.recipes.anvilcraft.portal_conversion()` | [Portal Conversion](../packs/machine/portal_conversion) |

### Jewel Crafting, Multi-Smithing & Frost Forging

See [Jewel Crafting, Multi-Smithing & Frost Forging](./crafting-and-frost).

| Recipe Type ID | KubeJS Entrypoint | Data Pack Format |
| --- | --- | --- |
| `anvilcraft:jewel_crafting` | `event.recipes.anvilcraft.jewel_crafting()` | [Jewel Crafting](../packs/crafting/jewel_crafting) |
| `anvilcraft:two_to_one_smithing` | `event.recipes.anvilcraft.two_to_one_smithing()` | [Two-to-One Smithing](../packs/crafting/two_to_one_smithing) |
| `anvilcraft:four_to_one_smithing` | `event.recipes.anvilcraft.four_to_one_smithing()` | [Four-to-One Smithing](../packs/crafting/four_to_one_smithing) |
| `anvilcraft:eight_to_one_smithing` | `event.recipes.anvilcraft.eight_to_one_smithing()` | [Eight-to-One Smithing](../packs/crafting/eight_to_one_smithing) |
| `anvilcraft:permutation` | `event.recipes.anvilcraft.permutation()` | [Permutation](../packs/crafting/permutation) |
| `anvilcraft:deformation` | `event.recipes.anvilcraft.deformation()` | [Deformation](../packs/crafting/deformation) |

### Multiblocks, Mineral Fountain, Mob Transformation, Celestial & In-World Recipes

| Topic Page | Covered Recipe Type IDs | Data Pack Section |
| --- | --- | --- |
| [Multiblocks & Procedural Processing](./structures) | `multiblock`, `multiblock_conversion`, `4d_multiblock`, `procedural_process` | [Multiblocks & Procedural Processing](../packs/structures/) |
| [Mineral Fountain](./mineral-fountain) | `mineral_fountain_active`, `mineral_fountain_passive`, `mineral_fountain_replacement` | [Mineral Fountains](../packs/fountain/) |
| [Mob Transformation](./mob-transform) | `mob_transform`, `mob_transform_with_item` | [Mob Transformation](../packs/transform/) |
| [Celestial & Temple Recipes](./celestial) | `planet_resource`, `temple_demand`, `special_celestial_body` | [Celestial & Temple Recipes](../packs/celestial/) |
| [In-World Recipes](./in-world-recipe) | `anvillib:in_world_recipe` | [Predicates](../packs/impact/predicates) · [Outcomes](../packs/impact/outcomes) |
