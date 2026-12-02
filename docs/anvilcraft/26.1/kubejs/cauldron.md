# 炼药锅加工配方

AnvilCraft 中围绕炼药锅工作的 6 种配方均继承自 [CauldronSchemaSupport](https://github.com/Anvil-Dev/AnvilCraft-KubeJS/blob/26bfea452a7881a61c90a11ecfeb79a5aaaca895/src/main/java/dev/anvilcraft/kubejs/recipe/anvil/CauldronSchemaSupport.java)。除 `squeezing` 直接继承 `CauldronKubeRecipe` 外，其余 5 种均继承 `ItemCauldronKubeRecipe`。

## 共享炼药锅字段与链式方法

所有继承 `CauldronKubeRecipe` 的配方都共享以下 5 个炼药锅控制键（均带默认值且标记 `alwaysWrite`）：

| 键名 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `fluid` | `FluidStackPredicate` | 空流体条件（`amount = 0`） | 锅内需匹配的流体条件 |
| `consume` | `Integer` | `0` | 每次配方消耗的流体毫桶数或层数 |
| `transform` | `List<FluidStackTemplate>` | `[]` | 配方完成后的锅内目标流体列表 |
| `chance` | `Float` | `1.0f` | 触发流体消耗或转换的概率 |
| `ignited` | `Boolean` | `false` | 是否要求炼药锅被点燃 |

`ItemCauldronKubeRecipe` 额外共享 `ingredients`（`List<ItemIngredientPredicate>`，默认 `[]`）与 `results`（`List<ChanceItemStack>`，默认 `[]`）。

### 共享链式方法

- **流体条件**：
  - `fluid(FluidStackPredicate predicate)`
  - `fluid(Fluid fluid)` / `fluid(Identifier fluidId)`
  - `fluidTag(String fluidTag)`（标签字符串需以 `#` 开头）
  - `cauldron(Block cauldron)`（通过 `WrapUtils.cauldron2Fluid` 从锅方块推导流体）
  - `emptyCauldron()`（重置为空锅条件）
- **消耗与转换**：
  - `consume(int consume)`、`chance(float chance)`
  - `transform(FluidStackTemplate fluidStack)`（26.1 新增模板重载）
  - `transform(FluidStack fluidStack)`（非空时转为 `FluidStackTemplate`）
  - `transform(Fluid fluid, int amount)`
  - `transform(Identifier fluidId, int amount)`
  - `transform(Block cauldron, int amount)`
- **点燃状态**：`ignite()`（等价于 `ignited(true)`）、`ignited(boolean ignited)`。
- **物品原料与产物**（仅 `ItemCauldronKubeRecipe` 5 个子类）：
  - `requires(ItemStack ingredient)`、`requiresTag(String ingredient[, int count])`
  - `result(ItemStack result[, float chance | NumberProvider count])`

## 通用炼药锅配方类型

`super_heating`、`fast_cooking`、`neutron_irradiation` 与 `solid_liquid` 均支持 5 组共享位置参数构造器，以及空参 / ID 构造器：

- `(ingredients, results, fluid, consume, transform)`
- `(ingredients, results, fluid, consume)`
- `(ingredients, results, fluid)`
- `(ingredients, results)`
- 外加全字段构造器（包含 `chance`、`ignited` 及各自专属尾字段）

| 配方类型 ID | Schema 类 | 专属字段与方法 | 数据包格式 |
| --- | --- | --- | --- |
| `anvilcraft:super_heating` | `SuperHeatingRecipeSchema` | 无额外字段 | [高温加热](../packs/machine/super_heating) |
| `anvilcraft:fast_cooking` | `FastCookingRecipeSchema` | 无额外字段 | [快速烹饪](../packs/machine/fast_cooking) |
| `anvilcraft:neutron_irradiation` | `NeutronIrradiationRecipeSchema` | 无额外字段 | [中子辐照](../packs/machine/neutron_irradiation) |
| `anvilcraft:solid_liquid` | `SolidLiquidRecipeSchema` | `maxEfficiency(int maxEfficiency)`，对应 `max_efficiency`（默认 `Integer.MAX_VALUE`） | [固液转换](../packs/machine/solid_liquid) |

## 压榨（`squeezing`）

对应 [SqueezingRecipeSchema](https://github.com/Anvil-Dev/AnvilCraft-KubeJS/blob/26bfea452a7881a61c90a11ecfeb79a5aaaca895/src/main/java/dev/anvilcraft/kubejs/recipe/anvil/SqueezingRecipeSchema.java)，格式见 [压榨](../packs/impact/squeezing)。其输入输出是方块而非物品，因此仅保留炼药锅共享方法并新增：

- `input(Block... block)` / `inputTag(String block)`（键 `ingredient`）
- `result(Block block)`（键 `result`）
- `anvil(HasAnvil anvil)`（键 `anvil`，默认 `HasAnvil.DEFAULT`）

位置参数构造器依次支持 `(ingredient, result)` 到全参 `(ingredient, result, fluid, consume, transform, chance, ignited, anvil)`。

## 时移（`time_warp`）

对应 [TimeWarpRecipeSchema](https://github.com/Anvil-Dev/AnvilCraft-KubeJS/blob/26bfea452a7881a61c90a11ecfeb79a5aaaca895/src/main/java/dev/anvilcraft/kubejs/recipe/anvil/TimeWarpRecipeSchema.java)，格式见 [时移](../packs/machine/time_warp)。在 `ItemCauldronKubeRecipe` 基础上新增三个键与对应方法：

- `heat(HeatTier tier, int duration)`：追加一条产热记录至 `heat`（`List<ProduceHeat.HeatData>`，默认 `[]`）。
- `distance(Distance distance)`：设置 `distance`（默认 `Distance.DEFAULT`）。
- `catalyst(ItemStack catalyst)` / `catalystTag(String catalystTag[, int count])`：追加催化剂谓词至 `catalysts`（默认 `[]`）。

```js
ServerEvents.recipes(event => {
    // 高温加热 + 熔岩变换
    event.recipes.anvilcraft.super_heating()
        .requires('minecraft:cobblestone')
        .consume(1000)
        .transform('minecraft:lava', 1000)
        .ignite()

    // 压榨方块产水
    event.recipes.anvilcraft.squeezing()
        .input('minecraft:wet_sponge')
        .result('minecraft:sponge')
        .transform('minecraft:water', 1000)

    // 时移产热示例
    event.recipes.anvilcraft.time_warp()
        .requires('minecraft:ice')
        .emptyCauldron()
        .catalyst('minecraft:blaze_powder')
        .heat(HeatTier.HEATED, 200)
        .result('minecraft:packed_ice')
})
```
