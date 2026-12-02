# 天体与神庙配方

本页说明行星资源、神庙需求与特殊天体共 3 种天体相关配方的 KubeJS Schema，26.1 中行星与神庙配方数据类已迁移至 `dev.dubhe.anvilcraft.recipe.celestial` 包下。

## 行星资源（`planet_resource`）

对应 [PlanetResourceRecipeSchema](https://github.com/Anvil-Dev/AnvilCraft-KubeJS/blob/26bfea452a7881a61c90a11ecfeb79a5aaaca895/src/main/java/dev/anvilcraft/kubejs/recipe/celestial/PlanetResourceRecipeSchema.java)，格式见 [行星资源](../packs/celestial/planet_resource)。构造器支持 `(category)`。

- `category(PlanetResourceCategory category)`：设置资源类别（键 `category`）。
- 按类别调用对应数据 setter：`mineral(MineralData)`、`fluid(FluidData)`、`giant(GiantData)`、`biological(BiologicalData)`、`offering(OfferingData)`、`wasteland(WastelandData)`。

## 神庙需求（`temple_demand`）

对应 [TempleDemandRecipeSchema](https://github.com/Anvil-Dev/AnvilCraft-KubeJS/blob/26bfea452a7881a61c90a11ecfeb79a5aaaca895/src/main/java/dev/anvilcraft/kubejs/recipe/celestial/TempleDemandRecipeSchema.java)，格式见 [神庙需求](../packs/celestial/temple_demand)。构造器支持 `(category, entries)`。

- `category(TempleDemandCategory category)`：设置需求类别（如祝福或惩罚需求）。
- `entry(String itemId, int count)` / `entry(TempleDemandRecipe.Entry entry)`：向 `entries` 列表追加物品 ID 与数量条目。

## 特殊天体（`special_celestial_body`）

对应 [SpecialCelestialBodyRecipeSchema](https://github.com/Anvil-Dev/AnvilCraft-KubeJS/blob/26bfea452a7881a61c90a11ecfeb79a5aaaca895/src/main/java/dev/anvilcraft/kubejs/recipe/celestial/SpecialCelestialBodyRecipeSchema.java)，格式见 [特殊天体](../packs/celestial/special_celestial_body)。六参位置构造器为 `(name, time, space, mass, energy, model)`。

| 方法签名 | 对应键（默认值） | 说明 |
| --- | --- | --- |
| `name(String name)` | `name`（无） | 特殊天体名称或翻译键 |
| `stats(int time, int space, int mass, int energy)` | `time`、`space`、`mass`、`energy`（无） | 四维属性需求 |
| `model(String model)` | `model`（无） | 天体模型名称 |
| `atmosphere(int rgb)` | `atmosphere`（无） | 以 ARGB 整数构建 `ColorRGBA`（序列化为 `#RRGGBBAA`） |
| `liquidCoverage(LiquidCoverage liquidCoverage)` | `liquid_coverage`（无） | 液态覆盖度枚举 |
| `magneticField(int magneticField)` | `magnetic_field`（无） | 磁场强度 |
| `rotationSpeed(int rotationSpeed)` | `rotation_speed`（无） | 自转速度 |
| `axialTilt(float axialTilt)` | `axial_tilt`（无） | 轴倾角 |
| `seedItem(Identifier seedItem)` | `seed_items`（无） | 追加种子物品 ID（26.1 使用 `Identifier`） |
| `needsCustomModel(boolean needsCustomModel)` | `needs_custom_model`（`false`） | 是否需要自定义模型 |
| `canBeShattered(boolean canBeShattered)` | `can_be_shattered`（无） | 是否可被击碎 |
| `excludeFromMonolith(boolean excludeFromMonolith)` | `exclude_from_monolith`（`false`） | 是否从独石柱演化中排除 |
| `resources(SpecialCelestialResources resources)` | `resources`（无） | 设置天体可开采资源与神庙条目 |
| `landing(CelestialTravelData landing)` | `landing`（无） | 设置星际着陆数据 |

### `SpecialCelestialResources` 构造参数

[SpecialCelestialResources](https://github.com/Anvil-Dev/AnvilCraft-KubeJS/blob/26bfea452a7881a61c90a11ecfeb79a5aaaca895/src/main/java/dev/anvilcraft/kubejs/recipe/celestial/SpecialCelestialResources.java) 接收 7 个列表，元素可使用全局绑定 `CelestialWeightedEntry` 与 `CelestialDemandEntry` 构建：

1. `minerals`（`List<WeightedEntry>`）
2. `fluids`（`List<WeightedEntry>`）
3. `biologicalItems`（`List<WeightedEntry>`）
4. `biologicalFluids`（`List<WeightedEntry>`）
5. `offerings`（`List<WeightedEntry>`）
6. `templeBlessings`（`List<DemandEntry>`）
7. `templePunishments`（`List<DemandEntry>`）

```js
ServerEvents.recipes(event => {
    event.recipes.anvilcraft.temple_demand()
        .category(TempleDemandCategory.BLESSING)
        .entry('minecraft:diamond', 4)
        .entry('minecraft:emerald', 8)
})
```
