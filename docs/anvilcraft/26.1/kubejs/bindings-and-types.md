# 全局绑定、类型包装与配方组件

本页整理 [AnvilCraftKubeJS](https://github.com/Anvil-Dev/AnvilCraft-KubeJS/blob/26bfea452a7881a61c90a11ecfeb79a5aaaca895/src/main/java/dev/anvilcraft/kubejs/AnvilCraftKubeJS.java#L92) 在 26.1.2 分支（KubeJS 8 / Minecraft `Identifier`）向 KubeJS 暴露的 Java 类白名单、类型包装器、全局绑定与自定义配方组件。

## 类过滤器白名单

插件在 [registerClasses](https://github.com/Anvil-Dev/AnvilCraft-KubeJS/blob/26bfea452a7881a61c90a11ecfeb79a5aaaca895/src/main/java/dev/anvilcraft/kubejs/AnvilCraftKubeJS.java#L94) 中开放以下三个包前缀，可在脚本内通过 `Java.loadClass(...)` 按需加载额外内部类：

- `dev.dubhe.anvilcraft`
- `dev.anvilcraft.lib`
- `dev.anvilcraft.kubejs`

## 类型包装器

### `Block` 字符串包装器

[registerTypeWrappers](https://github.com/Anvil-Dev/AnvilCraft-KubeJS/blob/26bfea452a7881a61c90a11ecfeb79a5aaaca895/src/main/java/dev/anvilcraft/kubejs/AnvilCraftKubeJS.java#L215) 将 `net.minecraft.world.level.block.Block` 注册至 [BlockWrapper.fromString](https://github.com/Anvil-Dev/AnvilCraft-KubeJS/blob/26bfea452a7881a61c90a11ecfeb79a5aaaca895/src/main/java/dev/anvilcraft/kubejs/wrapper/BlockWrapper.java)。任何参数类型为 `Block` 或 `Block...` 的 Schema 方法，均可直接传入方块 ID 字符串：

- 传入 `Block` 实例时原样返回。
- 传入 `null` 时返回 `null`。
- 传入字符串时调用 `BuiltInRegistries.BLOCK.getValue(Identifier.parse(s))`，ID 格式非法时抛出 `KubeRuntimeException`。

### 标签字符串解析约定

各 `*Tag(String)` 方法内部调用 [TagKeyWrapper.fromString](https://github.com/Anvil-Dev/AnvilCraft-KubeJS/blob/26bfea452a7881a61c90a11ecfeb79a5aaaca895/src/main/java/dev/anvilcraft/kubejs/wrapper/TagKeyWrapper.java)：

- 字符串必须以 `#` 开头（例如 `'#c:ingots/iron'`），否则抛出 `KubeRuntimeException`。
- 26.1.2 分支收紧了空值校验，传入 `null` 也会立即抛出 `KubeRuntimeException("Tag must not be null")`；底层使用 `Identifier.parse(...)` 解析标签路径。

## 全局绑定清单（35 项）

插件在 [registerBindings](https://github.com/Anvil-Dev/AnvilCraft-KubeJS/blob/26bfea452a7881a61c90a11ecfeb79a5aaaca895/src/main/java/dev/anvilcraft/kubejs/AnvilCraftKubeJS.java#L101) 中注册了 35 个全局常量与类绑定，在服务端脚本中无需导入即可直接使用。

### 谓词与通用配方结构

| 绑定名 | 对应 Java 类 | 用途 |
| --- | --- | --- |
| `ChanceItemStack` | `dev.anvilcraft.lib.v2.util.predicate.ChanceItemStack` | 带概率/数量分布的物品输出 |
| `ChanceBlockState` | `dev.anvilcraft.lib.v2.util.predicate.ChanceBlockState` | 带概率的方块状态输出 |
| `WeightedChanceBlockStates` | `dev.anvilcraft.lib.v2.util.predicate.WeightedChanceBlockStates` | 26.1 新增：带权重的多候选方块输出（用于 `portal_conversion`） |
| `BlockStatePredicate` | `dev.anvilcraft.lib.v2.util.predicate.BlockStatePredicate` | 方块状态与属性条件谓词 |
| `ItemIngredientPredicate` | `dev.anvilcraft.lib.v2.util.predicate.ItemIngredientPredicate` | 物品原料与数量条件谓词 |
| `FluidStackPredicate` | `dev.dubhe.anvilcraft.util.FluidStackPredicate` | 流体、标签与容量条件谓词 |
| `MultiblockDefinition` | `dev.anvilcraft.lib.v2.multiblock.dynamic.definition.MultiblockDefinition` | 多方块与四维多方块结构定义 |

### 炼药锅、铁砧与世界内机制

| 绑定名 | 对应 Java 类 | 用途 |
| --- | --- | --- |
| `HasCauldron` | `dev.dubhe.anvilcraft.recipe.anvil.predicate.block.HasCauldron` | 炼药锅状态谓词 |
| `HasAnvil` | `dev.dubhe.anvilcraft.recipe.anvil.predicate.block.HasAnvil` | 铁砧下落速度/高度与类型条件 |
| `ProduceHeat` | `dev.dubhe.anvilcraft.recipe.anvil.outcome.ProduceHeat` | 产热结果与内部 `HeatData` |
| `Distance` | `dev.dubhe.anvilcraft.recipe.anvil.util.Distance` | 时移配方距离约束 |
| `HeatTier` | `dev.dubhe.anvilcraft.api.heat.HeatTier` | 热量等级枚举 |
| `ModifySpawnerAction` | `dev.dubhe.anvilcraft.recipe.multiblock.ModifySpawnerAction` | 多方块转化刷怪笼迁移位置 |
| `BlockTransform` | `dev.dubhe.anvilcraft.recipe.anvil.collision.BlockTransform` | 铁砧碰撞方块转换配置 |
| `ProceduralProcessStep` | `dev.dubhe.anvilcraft.recipe.anvil.procedural.ProceduralProcessStep` | 序列装配单步定义 |
| `PortalType` | `dev.dubhe.anvilcraft.api.portal.PortalType` | 传送门类型枚举 |
| `LaserType` | `dev.dubhe.anvilcraft.recipe.LaserHitRecipe.LaserType` | 激光照射类型枚举 |
| `RecipeResult` | `dev.dubhe.anvilcraft.api.recipe.result.RecipeResult` | 带修饰器的通用配方结果 |
| `FrostSmithingOption` | `dev.dubhe.anvilcraft.recipe.frost.FrostSmithingOption` | 霜金属置换选项 |

### 矿物涌泉与生物转化

| 绑定名 | 对应 Java 类 | 用途 |
| --- | --- | --- |
| `HeightRange` | `dev.dubhe.anvilcraft.recipe.mineral.HeightRange` | 矿物涌泉 Y 轴范围 |
| `AroundRequirement` | `dev.dubhe.anvilcraft.recipe.mineral.AroundRequirement` | 矿物涌泉周边方块数量要求 |
| `MineralFountainHeat` | `dev.dubhe.anvilcraft.recipe.mineral.MineralFountainHeat` | 矿物涌泉附带产热参数 |
| `ValueFunction` | `dev.dubhe.anvilcraft.recipe.transform.NumericTagValuePredicate.ValueFunction` | 实体 NBT 数值比较函数 |
| `ModifyOperation` | `dev.dubhe.anvilcraft.recipe.transform.TagModification.ModifyOperation` | 实体 NBT 修改操作枚举 |
| `TransformOptions` | `dev.dubhe.anvilcraft.recipe.transform.TransformOptions` | 生物转化附加选项枚举 |

### 天体与神庙配方

> [!NOTE]
> 在 26.1 中，`PlanetResourceRecipe`、`TempleDemandRecipe` 与 `SpecialCelestialBodyRecipe` 已迁至 `dev.dubhe.anvilcraft.recipe.celestial` 包下。

| 绑定名 | 对应 Java 类 | 用途 |
| --- | --- | --- |
| `PlanetResourceCategory` | `dev.dubhe.anvilcraft.recipe.celestial.PlanetResourceRecipe.Category` | 行星资源类别枚举 |
| `TempleDemandCategory` | `dev.dubhe.anvilcraft.recipe.celestial.TempleDemandRecipe.Category` | 神庙需求类别枚举 |
| `LiquidCoverage` | `dev.dubhe.anvilcraft.block.entity.celestial.LiquidCoverage` | 特殊天体液态覆盖度枚举 |
| `CelestialTravelData` | `dev.dubhe.anvilcraft.block.entity.celestial.CelestialTravelData` | 特殊天体着陆属性数据 |
| `SpecialCelestialResources` | `dev.anvilcraft.kubejs.recipe.celestial.SpecialCelestialResources` | 特殊天体资源聚合记录 |
| `CelestialWeightedEntry` | `dev.dubhe.anvilcraft.recipe.celestial.SpecialCelestialBodyRecipe.WeightedEntry` | 带权重资源条目 |
| `CelestialDemandEntry` | `dev.dubhe.anvilcraft.recipe.celestial.SpecialCelestialBodyRecipe.DemandEntry` | 神庙需求条目 |

### 世界内配方接口类型

| 绑定名 | 对应 Java 类 | 用途 |
| --- | --- | --- |
| `IRecipeTrigger` | `dev.anvilcraft.lib.v2.recipe.trigger.IRecipeTrigger` | 世界内配方触发器接口 |
| `IRecipePredicate` | `dev.anvilcraft.lib.v2.recipe.predicate.IRecipePredicate` | 世界内配方条件谓词接口 |
| `IRecipeOutcome` | `dev.anvilcraft.lib.v2.recipe.outcome.IRecipeOutcome` | 世界内配方结果接口 |

## 使用全局绑定示例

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

## 已注册配方组件

26.1 在 [registerRecipeComponents](https://github.com/Anvil-Dev/AnvilCraft-KubeJS/blob/26bfea452a7881a61c90a11ecfeb79a5aaaca895/src/main/java/dev/anvilcraft/kubejs/AnvilCraftKubeJS.java#L144) 中通过 KubeJS 8 的 `registry.unit(...)` 注册 5 个独立组件与 [AnvilCraftRecipeComponents](https://github.com/Anvil-Dev/AnvilCraft-KubeJS/blob/26bfea452a7881a61c90a11ecfeb79a5aaaca895/src/main/java/dev/anvilcraft/kubejs/recipe/AnvilCraftRecipeComponents.java) 中的 43 个通用组件：

- **独立谓词与列表组件**：`anvilcraft:block_state_predicate`、`anvilcraft:chance_block_state`、`anvilcraft:chance_item_stack`、`anvilcraft:item_ingredient_predicate`、`anvilcraft:ingredient_list`。
- **通用编解码组件**（相较 1.21.1 将 `resource_location` 改为 `identifier`，`cauldron_transforms` 改用 `FluidStackTemplate`，并新增 `fluid_stack_template` 与 `weighted_chance_block_states`）：`identifier`、`trigger`、`recipe_predicate`、`recipe_outcome`、`fluid_stack_predicate`、`fluid_stack_template`、`cauldron_transforms`、`weighted_chance_block_states`、`has_anvil`、`heat_data`、`distance`、`multiblock_definition`、`modify_spawner_action`、`entity_type`、`transform_result`、`numeric_tag_value_predicate`、`tag_modification`、`transform_options`、`height_range`、`around_requirement`、`mineral_fountain_heat`、`block_transform`、`procedural_process_step`、`laser_type`、`item`、`result_modifier`、`recipe_result`、`recipe_result_list`、`frost_material_predicate`、`frost_smithing_option`、`planet_resource_category`、`planet_mineral_data`、`planet_fluid_data`、`planet_giant_data`、`planet_biological_data`、`planet_offering_data`、`planet_wasteland_data`、`temple_demand_category`、`temple_demand_entry`、`color_rgba`、`liquid_coverage`、`special_celestial_resources`、`celestial_travel_data`。
