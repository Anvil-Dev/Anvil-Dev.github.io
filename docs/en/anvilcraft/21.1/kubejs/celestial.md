# Celestial & Temple Recipes

This page covers `planet_resource`, `temple_demand`, and `special_celestial_body` KubeJS schemas. In 1.21.1, the celestial recipe classes reside under `dev.dubhe.anvilcraft.block.entity.celestial`.

## Planet Resource (`planet_resource`)

Backed by [PlanetResourceRecipeSchema](https://github.com/Anvil-Dev/AnvilCraft-KubeJS/blob/de7e61496a4e8429a7ac9f0988b1e072ee42dde8/src/main/java/dev/anvilcraft/kubejs/recipe/celestial/PlanetResourceRecipeSchema.java) (see [Planet Resources](../packs/celestial/planet_resource)). Constructor: `(category)`.

- `category(PlanetResourceCategory category)`: sets `category`.
- Category payload setters: `mineral(MineralData)`, `fluid(FluidData)`, `giant(GiantData)`, `biological(BiologicalData)`, `offering(OfferingData)`, `wasteland(WastelandData)`.

## Temple Demand (`temple_demand`)

Backed by [TempleDemandRecipeSchema](https://github.com/Anvil-Dev/AnvilCraft-KubeJS/blob/de7e61496a4e8429a7ac9f0988b1e072ee42dde8/src/main/java/dev/anvilcraft/kubejs/recipe/celestial/TempleDemandRecipeSchema.java) (see [Temple Demands](../packs/celestial/temple_demand)). Constructor: `(category, entries)`.

- `category(TempleDemandCategory category)`: sets demand category (`BLESSING` or `PUNISHMENT`).
- `entry(String itemId, int count)` / `entry(TempleDemandRecipe.Entry entry)`: appends an item requirement to `entries`.

## Special Celestial Body (`special_celestial_body`)

Backed by [SpecialCelestialBodyRecipeSchema](https://github.com/Anvil-Dev/AnvilCraft-KubeJS/blob/de7e61496a4e8429a7ac9f0988b1e072ee42dde8/src/main/java/dev/anvilcraft/kubejs/recipe/celestial/SpecialCelestialBodyRecipeSchema.java) (see [Special Celestial Bodies](../packs/celestial/special_celestial_body)). Positional constructor: `(name, time, space, mass, energy, model)`.

| Method | Key (Default) | Description |
| --- | --- | --- |
| `name(String name)` | `name` (none) | Celestial body name or translation key |
| `stats(int time, int space, int mass, int energy)` | `time`, `space`, `mass`, `energy` (none) | Four-dimensional synthesis stats |
| `model(String model)` | `model` (none) | Model identifier string |
| `atmosphere(int rgb)` | `atmosphere` (none) | Wraps an ARGB int in `ColorRGBA` (serialized as `#RRGGBBAA`) |
| `liquidCoverage(LiquidCoverage liquidCoverage)` | `liquid_coverage` (none) | Liquid coverage enum |
| `magneticField(int magneticField)` | `magnetic_field` (none) | Magnetic field strength |
| `rotationSpeed(int rotationSpeed)` | `rotation_speed` (none) | Rotation speed |
| `axialTilt(float axialTilt)` | `axial_tilt` (none) | Axial tilt |
| `seedItem(ResourceLocation seedItem)` | `seed_items` (none) | Appends a seed item ID |
| `needsCustomModel(boolean needsCustomModel)` | `needs_custom_model` (`false`) | Whether a custom model is required |
| `canBeShattered(boolean canBeShattered)` | `can_be_shattered` (none) | Whether the body can be shattered |
| `excludeFromMonolith(boolean excludeFromMonolith)` | `exclude_from_monolith` (`false`) | Whether to exclude from monolith evolution |
| `resources(SpecialCelestialResources resources)` | `resources` (none) | Sets resource tables and temple entries |
| `landing(CelestialTravelData landing)` | `landing` (none) | Sets landing parameters |

### `SpecialCelestialResources` Record

[SpecialCelestialResources](https://github.com/Anvil-Dev/AnvilCraft-KubeJS/blob/de7e61496a4e8429a7ac9f0988b1e072ee42dde8/src/main/java/dev/anvilcraft/kubejs/recipe/celestial/SpecialCelestialResources.java) takes 7 lists built with the global bindings `CelestialWeightedEntry` and `CelestialDemandEntry`:

1. `minerals` (`List<WeightedEntry>`)
2. `fluids` (`List<WeightedEntry>`)
3. `biologicalItems` (`List<WeightedEntry>`)
4. `biologicalFluids` (`List<WeightedEntry>`)
5. `offerings` (`List<WeightedEntry>`)
6. `templeBlessings` (`List<DemandEntry>`)
7. `templePunishments` (`List<DemandEntry>`)

```js
ServerEvents.recipes(event => {
    event.recipes.anvilcraft.temple_demand()
        .category(TempleDemandCategory.BLESSING)
        .entry('minecraft:diamond', 4)
        .entry('minecraft:emerald', 8)
})
```
