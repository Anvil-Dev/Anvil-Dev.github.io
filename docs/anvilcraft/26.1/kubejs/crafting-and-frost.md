# 珠宝合成、多合一锻造与霜金属锻造

本页说明珠宝合成、多合一锻造与霜金属锻造共 6 种配方的 KubeJS Schema。

## 珠宝合成（`jewel_crafting`）

对应 [JewelCraftingRecipeSchema](https://github.com/Anvil-Dev/AnvilCraft-KubeJS/blob/26bfea452a7881a61c90a11ecfeb79a5aaaca895/src/main/java/dev/anvilcraft/kubejs/recipe/JewelCraftingRecipeSchema.java)，格式见 [珠宝合成](../packs/crafting/jewel_crafting)。构造器支持 `(ingredients, result, has_vanishing_curse)` 与 `(ingredients, result)`。

- `requires(Ingredient ingredient)` / `requires(Ingredient ingredient, int count)`：向 `ingredients` 追加附带数量的物品条件。
- `result(ItemStack result)`：设置产出物品（键 `result`）。
- `hasVanishingCurse(boolean hasVanishingCurse)`：设置产物是否附带消失诅咒（键 `has_vanishing_curse`，默认 `true`）。

## 多合一锻造（3 种）

`two_to_one_smithing`、`four_to_one_smithing` 与 `eight_to_one_smithing` 共用 [MultipleToOneSmithingRecipeSchema](https://github.com/Anvil-Dev/AnvilCraft-KubeJS/blob/26bfea452a7881a61c90a11ecfeb79a5aaaca895/src/main/java/dev/anvilcraft/kubejs/recipe/multiple/MultipleToOneSmithingRecipeSchema.java)，支持构造器 `(template, material, inputs, result, modifiers)` 与 `(template, material, inputs, result)`。

| 配方类型 ID | KubeJS 入口 | 数据包格式 |
| --- | --- | --- |
| `anvilcraft:two_to_one_smithing` | `event.recipes.anvilcraft.two_to_one_smithing()` | [二合一锻造](../packs/crafting/two_to_one_smithing) |
| `anvilcraft:four_to_one_smithing` | `event.recipes.anvilcraft.four_to_one_smithing()` | [四合一锻造](../packs/crafting/four_to_one_smithing) |
| `anvilcraft:eight_to_one_smithing` | `event.recipes.anvilcraft.eight_to_one_smithing()` | [八合一锻造](../packs/crafting/eight_to_one_smithing) |

### 链式方法

- `template(ItemLike template)` / `template(ItemIngredientPredicate template)`：设置锻造模板条件（键 `template`）。
- `material(ItemLike material)` / `materialTag(String tag)` / `material(ItemIngredientPredicate material)`：设置锻造材料条件（键 `material`）。
- `input(ItemStack input)` / `inputTag(String tag)`：向 `inputs` 列表追加一个待合成组件谓词。
- `result(ItemStack result)`：取该物品栈对应的 `Item` 写入 `result` 键。
- `modifier(IResultModifier modifier)`：向 `modifiers`（默认 `[]`）追加一条结果数据修饰器，更多修饰器语义见 [结果修饰器](../packs/crafting/modifiers)。

## 置换（`permutation`）

对应 [PermutationRecipeSchema](https://github.com/Anvil-Dev/AnvilCraft-KubeJS/blob/26bfea452a7881a61c90a11ecfeb79a5aaaca895/src/main/java/dev/anvilcraft/kubejs/recipe/frost/PermutationRecipeSchema.java)，格式见 [置换](../packs/crafting/permutation)。构造器支持 `(template, input, options)` 与 `(input, options)`。

- `template(ItemLike template)`：设置模板物品（键 `template`，省略时默认使用 `PermutationRecipe.DEFAULT_TEMPLATE`）。
- `input(ItemStack input)` / `inputTag(String tag)`：设置待置换的基础物品（键 `input`）。
- `option(FrostSmithingOption option)` / `option(IFrostMaterialPredicate material, ItemLike result)`：向 `options` 列表追加一组材料条件与目标物品映射。

## 形变（`deformation`）

对应 [DeformationRecipeSchema](https://github.com/Anvil-Dev/AnvilCraft-KubeJS/blob/26bfea452a7881a61c90a11ecfeb79a5aaaca895/src/main/java/dev/anvilcraft/kubejs/recipe/frost/DeformationRecipeSchema.java)，格式见 [形变](../packs/crafting/deformation)。构造器支持 `(template, material, inputs)` 与 `(material, inputs)`。

- `template(ItemLike template)`：设置模板物品（键 `template`，省略时默认使用 `DeformationRecipe.DEFAULT_TEMPLATE`）。
- `material(IFrostMaterialPredicate material)`：设置霜金属材料条件（键 `material`）。
- `input(RecipeResult result)` / `input(ItemLike item)`：向 `inputs`（`List<RecipeResult>`）追加一个可参与循环形变的条目。

```js
ServerEvents.recipes(event => {
    // 珠宝合成：关闭默认消失诅咒
    event.recipes.anvilcraft.jewel_crafting()
        .requires('minecraft:diamond', 2)
        .requires('minecraft:gold_ingot', 4)
        .result('minecraft:totem_of_undying')
        .hasVanishingCurse(false)

    // 二合一锻造示例
    event.recipes.anvilcraft.two_to_one_smithing()
        .template('anvilcraft:two_to_one_smithing_template')
        .materialTag('#c:ingots/iron')
        .input('minecraft:iron_sword')
        .input('minecraft:iron_pickaxe')
        .result('minecraft:diamond_sword')
})
```
