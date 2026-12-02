# 生物转化配方

本页说明 `mob_transform` 与 `mob_transform_with_item` 两种生物转化配方的 KubeJS Schema，支持在脚本回调中配合全局绑定 `ValueFunction`、`ModifyOperation` 与 `TransformOptions` 进行实体标签过滤与属性迁移。

## 生物转化（`mob_transform`）

对应 [MobTransformRecipeSchema](https://github.com/Anvil-Dev/AnvilCraft-KubeJS/blob/26bfea452a7881a61c90a11ecfeb79a5aaaca895/src/main/java/dev/anvilcraft/kubejs/recipe/transform/MobTransformRecipeSchema.java)，格式见 [生物转化](../packs/transform/mob_transform)。支持构造器 `(input, results)` 与全参 `(input, results, tag_predicates, tag_modifications, transform_options)`。

| 方法签名 | 对应键（默认值） | 说明 |
| --- | --- | --- |
| `input(EntityType<?> entityType)` | `input`（无） | 被转化的源实体类型 |
| `addResult(EntityType<?> entityType)` / `addResult(EntityType<?> entityType, double probability)` | `results`（无） | 追加目标实体与概率权重（默认 `1`） |
| `predicate(Consumer<NumericTagValuePredicate.Builder> consumer)` | `tag_predicates`（`[]`） | 通过构建器回调添加源实体 NBT 数值条件 |
| `modification(Consumer<TagModification.Builder> consumer)` | `tag_modifications`（`[]`） | 通过构建器回调添加目标实体 NBT 修改规则 |
| `transformOption(TransformOptions transformOptions)` | `transform_options`（`[]`） | 追加转化行为选项（如保留装备或生命值） |

## 携带物品的生物转化（`mob_transform_with_item`）

对应 [MobTransformWithItemRecipeSchema](https://github.com/Anvil-Dev/AnvilCraft-KubeJS/blob/26bfea452a7881a61c90a11ecfeb79a5aaaca895/src/main/java/dev/anvilcraft/kubejs/recipe/transform/MobTransformWithItemRecipeSchema.java)，格式见 [物品参与的生物转化](../packs/transform/mob_transform_with_item)。五参位置构造器为 `(input, ingredients, special_result, item_result, chance_percent_per_item)`。

| 方法签名 | 对应键（默认值） | 说明 |
| --- | --- | --- |
| `input(EntityType<?> entityType)` | `input`（无） | 源实体类型 |
| `requires(ItemStack ingredient)` / `requiresTag(String tag[, int count])` | `ingredients`（`[]`） | 追加影响概率或触发转化的物品条件 |
| `specialResult(EntityType<?> entityType[, double probability])` | `special_result`（无） | 设置触发特殊转化的目标实体（默认概率 `1.0`） |
| `itemResult(ItemStack itemResult)` | `item_result`（无） | 设置被转化实体主手/携带生成的物品结果 |
| `chancePercentPerItem(int chancePercentPerItem)` | `chance_percent_per_item`（无） | 每个匹配物品增加的转化百分比概率 |
| `predicate(...)`、`modification(...)`、`transformOption(...)` | `tag_predicates` / `tag_modifications` / `transform_options`（均 `[]`） | 与 `mob_transform` 用法一致 |

```js
ServerEvents.recipes(event => {
    // 僵尸 -> 溺尸并保留核心属性与 NBT
    event.recipes.anvilcraft.mob_transform()
        .input('minecraft:zombie')
        .addResult('minecraft:drowned', 1.0)
        .predicate(p => p.path('Age').compare(ValueFunction.GREATER_OR_EQUAL).value(0))
        .modification(m => m.path('PersistenceRequired').operation(ModifyOperation.SET).value('1b'))
        .transformOption(TransformOptions.KEEP_INVENTORY)

    // 物品影响生物转化概率示例
    event.recipes.anvilcraft.mob_transform_with_item()
        .input('minecraft:pig')
        .requires('minecraft:golden_carrot')
        .specialResult('minecraft:piglin')
        .itemResult('minecraft:gold_ingot')
        .chancePercentPerItem(25)
})
```
