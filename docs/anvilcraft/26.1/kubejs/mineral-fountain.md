# 矿物涌泉配方

三类矿物涌泉配方均继承自 [MineralFountainSchemaSupport](https://github.com/Anvil-Dev/AnvilCraft-KubeJS/blob/26bfea452a7881a61c90a11ecfeb79a5aaaca895/src/main/java/dev/anvilcraft/kubejs/recipe/mineral/MineralFountainSchemaSupport.java)，在脚本中可直接配合全局绑定 `HeatTier`、`AroundRequirement` 与 `ChanceBlockState` 使用。

## 共享字段与链式方法

| 键名 | 默认值 | 链式方法 | 说明 |
| --- | --- | --- | --- |
| `dimension` | 无 | `dimension(Identifier dimension)` | 限定生效维度 ID |
| `height` | `HeightRange.DEFAULT` | `height(int min, int max)` | 允许触发的 Y 轴高度范围 |
| `priority` | `0` | `priority(int priority)` | 候选配方优先级 |
| `weight` | `AbstractMineralFountainRecipe.DEFAULT_WEIGHT` | 由子类主动/被动 Schema 提供 `weight(int)` | 同优先级下的随机权重 |
| `from_block` | `AbstractMineralFountainRecipe.DEFAULT_FROM` | `fromBlock(Block... block)` / `fromBlockTag(String tag)` | 可被涌泉替换的源方块 |
| `to_block` | 无 | `toBlock(Block block)` / `toBlock(ChanceBlockState state)` | 涌泉生成的目标方块 |
| `heat` | 无 | `heat(HeatTier tier, int duration, int count)` | 伴随产生的热能参数 |
| `to_fluid` | 无 | `toFluid(FluidStackTemplate)` / `toFluid(FluidStack)` / `toFluid(Fluid, int amount)` | 26.1 新增模板与流体/数量重载，伴随输出流体 |

## 主动矿物涌泉（`mineral_fountain_active`）

对应 [MineralFountainActiveRecipeSchema](https://github.com/Anvil-Dev/AnvilCraft-KubeJS/blob/26bfea452a7881a61c90a11ecfeb79a5aaaca895/src/main/java/dev/anvilcraft/kubejs/recipe/mineral/MineralFountainActiveRecipeSchema.java)，格式见 [主动矿物涌泉](../packs/fountain/mineral_fountain_active)。构造器为 `(from_block, to_block, around)`。

- `weight(int weight)`：设置随机权重（键 `weight`）。
- `around(Block block, int count)` / `around(AroundRequirement requirement)`：向 `around`（默认 `[]`）追加周边方块数量条件。

## 被动矿物涌泉（`mineral_fountain_passive`）

对应 [MineralFountainPassiveRecipeSchema](https://github.com/Anvil-Dev/AnvilCraft-KubeJS/blob/26bfea452a7881a61c90a11ecfeb79a5aaaca895/src/main/java/dev/anvilcraft/kubejs/recipe/mineral/MineralFountainPassiveRecipeSchema.java)，格式见 [被动矿物涌泉](../packs/fountain/mineral_fountain_passive)。构造器为 `(from_block, to_block)`。

- `weight(int weight)`：设置无匹配主动配方时的被动产出权重。

## 矿物涌泉替换（`mineral_fountain_replacement`）

对应 [MineralFountainReplacementRecipeSchema](https://github.com/Anvil-Dev/AnvilCraft-KubeJS/blob/26bfea452a7881a61c90a11ecfeb79a5aaaca895/src/main/java/dev/anvilcraft/kubejs/recipe/mineral/MineralFountainReplacementRecipeSchema.java)，格式见 [矿物涌泉替换](../packs/fountain/mineral_fountain_replacement)。构造器为 `(replace, from_block, to_block, chance)`。

- `replace(Identifier recipeId)`：向 `replace` 列表（默认 `[]`）追加可被重定向替换的主动涌泉配方 ID。
- `chance(double chance)`：设置替换触发概率（键 `chance`，默认 `0.0`）。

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
