# Mob Transformation

This page covers `mob_transform` and `mob_transform_with_item` KubeJS schemas, supporting entity NBT predicates and modifications via the global bindings `ValueFunction`, `ModifyOperation`, and `TransformOptions`.

## Mob Transformation (`mob_transform`)

Backed by [MobTransformRecipeSchema](https://github.com/Anvil-Dev/AnvilCraft-KubeJS/blob/26bfea452a7881a61c90a11ecfeb79a5aaaca895/src/main/java/dev/anvilcraft/kubejs/recipe/transform/MobTransformRecipeSchema.java) (see [Mob Transformation](../packs/transform/mob_transform)). Constructors support `(input, results)` and `(input, results, tag_predicates, tag_modifications, transform_options)`.

| Method | Key (Default) | Description |
| --- | --- | --- |
| `input(EntityType<?> entityType)` | `input` (none) | Source entity type |
| `addResult(EntityType<?> entityType)` / `addResult(EntityType<?> entityType, double probability)` | `results` (none) | Appends a target entity and weight/probability (default `1`) |
| `predicate(Consumer<NumericTagValuePredicate.Builder> consumer)` | `tag_predicates` (`[]`) | Appends a numeric entity NBT check via builder callback |
| `modification(Consumer<TagModification.Builder> consumer)` | `tag_modifications` (`[]`) | Appends an entity NBT modification rule via builder callback |
| `transformOption(TransformOptions transformOptions)` | `transform_options` (`[]`) | Appends a transformation option |

## Mob Transformation with Item (`mob_transform_with_item`)

Backed by [MobTransformWithItemRecipeSchema](https://github.com/Anvil-Dev/AnvilCraft-KubeJS/blob/26bfea452a7881a61c90a11ecfeb79a5aaaca895/src/main/java/dev/anvilcraft/kubejs/recipe/transform/MobTransformWithItemRecipeSchema.java) (see [Mob Transformation with Items](../packs/transform/mob_transform_with_item)). Positional constructor: `(input, ingredients, special_result, item_result, chance_percent_per_item)`.

| Method | Key (Default) | Description |
| --- | --- | --- |
| `input(EntityType<?> entityType)` | `input` (none) | Source entity type |
| `requires(ItemStack ingredient)` / `requiresTag(String tag[, int count])` | `ingredients` (`[]`) | Appends item predicates influencing the special outcome |
| `specialResult(EntityType<?> entityType[, double probability])` | `special_result` (none) | Target entity for item-triggered conversion (default `1.0`) |
| `itemResult(ItemStack itemResult)` | `item_result` (none) | Item result carried or spawned during transformation |
| `chancePercentPerItem(int chancePercentPerItem)` | `chance_percent_per_item` (none) | Percentage chance added per matching item |
| `predicate(...)`, `modification(...)`, `transformOption(...)` | `tag_predicates` / `tag_modifications` / `transform_options` (`[]`) | Same behavior as `mob_transform` |

```js
ServerEvents.recipes(event => {
    event.recipes.anvilcraft.mob_transform()
        .input('minecraft:zombie')
        .addResult('minecraft:drowned', 1.0)
        .predicate(p => p.path('Age').compare(ValueFunction.GREATER_OR_EQUAL).value(0))
        .modification(m => m.path('PersistenceRequired').operation(ModifyOperation.SET).value('1b'))
        .transformOption(TransformOptions.KEEP_INVENTORY)

    event.recipes.anvilcraft.mob_transform_with_item()
        .input('minecraft:pig')
        .requires('minecraft:golden_carrot')
        .specialResult('minecraft:piglin')
        .itemResult('minecraft:gold_ingot')
        .chancePercentPerItem(25)
})
```
