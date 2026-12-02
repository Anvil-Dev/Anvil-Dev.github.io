# 流体混合、充放电、激光与传送门

本页说明 5 种与流体、电能、能量武器、激光及传送门相关的 KubeJS 配方 Schema。

## 流体混合（`fluid_mixing`）

对应 [FluidMixingRecipeSchema](https://github.com/Anvil-Dev/AnvilCraft-KubeJS/blob/26bfea452a7881a61c90a11ecfeb79a5aaaca895/src/main/java/dev/anvilcraft/kubejs/recipe/FluidMixingRecipeSchema.java)，格式见 [流体混合](../packs/machine/fluid_mixing)。位置参数构造器支持 `(ingredients, results)`、`(ingredients, fluid_results)` 以及四参 `(ingredients, results, fluid_results, consume_maximum)`。

- `requires(SizedFluidIngredient ingredient)` / `requires(FluidStack fluid)`：向 `ingredients` 追加流体输入（26.1 内部通过 `SizedFluidIngredient.of(fluid.getFluid(), fluid.getAmount())` 构建）。
- `result(ItemStack stack)`：向 `results`（默认 `[]`）追加物品产物。
- `fluidResult(FluidStack fluid)`：向 `fluid_results`（默认 `[]`）追加流体产物。
- `consumeMaximum(boolean consumeMaximum)`：设置是否尽量消耗最大配比（键 `consume_maximum`，默认 `false`）。

## 充放电（`charger_charging`）

对应 [ChargerChargingRecipeSchema](https://github.com/Anvil-Dev/AnvilCraft-KubeJS/blob/26bfea452a7881a61c90a11ecfeb79a5aaaca895/src/main/java/dev/anvilcraft/kubejs/recipe/ChargerChargingRecipeSchema.java)，格式见 [充放电](../packs/machine/charger_charging)。完整位置参数构造器为 `(ingredient, result, power, time)`。

- `requires(Ingredient ingredient)`：设置输入物品条件（键 `ingredient`）。
- `result(ItemStack result)`：设置输出物品栈（键 `result`）。
- `power(int power)`：设置功率，负值代表充电、正值代表放电（键 `power`）。
- `time(int time)`：设置耗时，单位为 tick（键 `time`）。

## 能量武器制造（`energy_weapon_make`）

对应 [EnergyWeaponMakeRecipeSchema](https://github.com/Anvil-Dev/AnvilCraft-KubeJS/blob/26bfea452a7881a61c90a11ecfeb79a5aaaca895/src/main/java/dev/anvilcraft/kubejs/recipe/EnergyWeaponMakeRecipeSchema.java)，格式见 [能量武器制造](../packs/crafting/energy_weapon_make)。构造器为 `(ingredients, result)`。

- `requires(ItemStack ingredient)` / `requiresTag(String tag[, int count])`：向 `ingredients`（`List<ItemIngredientPredicate>`）追加原料条件。
- `result(ItemStack result)`：设置输出物品栈（键 `result`）。

## 激光照射（`laser_hit`）

对应 [LaserHitRecipeSchema](https://github.com/Anvil-Dev/AnvilCraft-KubeJS/blob/26bfea452a7881a61c90a11ecfeb79a5aaaca895/src/main/java/dev/anvilcraft/kubejs/recipe/LaserHitRecipeSchema.java)，格式见 [激光照射](../packs/machine/laser_hit)。五参位置构造器为 `(input, laser_strength, hit_time, result_items, result_block)`。

| 方法签名 | 对应键（默认值） | 说明 |
| --- | --- | --- |
| `input(Block... block)` / `inputTag(String tag)` | `input`（无） | 被激光照射的目标方块或标签 |
| `dimension(Identifier dimension)` | `dimension`（无） | 限定生效维度 ID |
| `laserStrength(int laserStrength)` | `laser_strength`（`1`） | 所需激光强度等级 |
| `hitTime(int hitTime)` | `hit_time`（`1`） | 所需照射时间（tick） |
| `resultItem(ItemStack stack)` | `result_items`（`[]`） | 追加产物物品 |
| `resultBlock(Block block)` / `resultBlock(BlockState state)` | `result_block`（`minecraft:air`） | 设置转换后的目标方块或状态 |
| `useBlockLoot(boolean useBlockLoot)` | `use_block_loot`（`false`） | 是否采用原方块战利品表掉落 |
| `requiresLens(boolean requiresLens)` | `requires_lens`（`false`） | 是否要求经过透镜聚焦 |
| `priority(int priority)` | `priority`（`0`） | 配方匹配优先级 |
| `laserType(LaserHitRecipe.LaserType laserType)` | `laser_type`（`NORMAL`） | 激光类型（可使用全局绑定 `LaserType`） |
| `heatDuration(int heatDuration)` | `heat_duration`（`0`） | 照射后方块受热持续时间 |

## 传送门转化（`portal_conversion`）

对应 [PortalConversionRecipeSchema](https://github.com/Anvil-Dev/AnvilCraft-KubeJS/blob/26bfea452a7881a61c90a11ecfeb79a5aaaca895/src/main/java/dev/anvilcraft/kubejs/recipe/PortalConversionRecipeSchema.java)，格式见 [传送门转化](../packs/machine/portal_conversion)。26.1 将输出键重构为 `results`（类型 `WeightedChanceBlockStates`），位置参数构造器为 `(portal, input, results)`。

- `portal(Identifier portalId)` / `portal(PortalType portalType)`：设置传送门 ID（可使用全局绑定 `PortalType`）。
- `input(Block... block)` / `inputTag(String tag)`：设置输入方块或标签条件（键 `input`）。
- `result(Block block)`：快捷写入单条概率为 `1.0f` 的 `WeightedChanceBlockStates`。
- `results(WeightedChanceBlockStates results)`：传入带权重与概率的多候选方块结果集合（可使用全局绑定 `WeightedChanceBlockStates`）。

```js
ServerEvents.recipes(event => {
    // 充放电示例
    event.recipes.anvilcraft.charger_charging()
        .requires('minecraft:iron_ingot')
        .result('anvilcraft:magnet_ingot')
        .power(-4)
        .time(40)

    // 激光照射示例
    event.recipes.anvilcraft.laser_hit()
        .input('minecraft:sand')
        .laserStrength(1)
        .hitTime(20)
        .resultBlock('minecraft:glass')
        .laserType(LaserType.NORMAL)

    // 传送门多候选转化示例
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
