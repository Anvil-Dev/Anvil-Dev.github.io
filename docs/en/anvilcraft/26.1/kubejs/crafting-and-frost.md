# Jewel Crafting, Multi-Smithing & Frost Forging

This page covers the 6 KubeJS schemas for jewel crafting, multi-to-one smithing, and frost metal forging.

## Jewel Crafting (`jewel_crafting`)

Backed by [JewelCraftingRecipeSchema](https://github.com/Anvil-Dev/AnvilCraft-KubeJS/blob/26bfea452a7881a61c90a11ecfeb79a5aaaca895/src/main/java/dev/anvilcraft/kubejs/recipe/JewelCraftingRecipeSchema.java) (see [Jewel Crafting](../packs/crafting/jewel_crafting)). Constructors support `(ingredients, result, has_vanishing_curse)` and `(ingredients, result)`.

- `requires(Ingredient ingredient)` / `requires(Ingredient ingredient, int count)`: appends counted item ingredients to `ingredients`.
- `result(ItemStack result)`: sets `result`.
- `hasVanishingCurse(boolean hasVanishingCurse)`: sets `has_vanishing_curse` (default `true`).

## Multiple-to-One Smithing (3 Types)

`two_to_one_smithing`, `four_to_one_smithing`, and `eight_to_one_smithing` share [MultipleToOneSmithingRecipeSchema](https://github.com/Anvil-Dev/AnvilCraft-KubeJS/blob/26bfea452a7881a61c90a11ecfeb79a5aaaca895/src/main/java/dev/anvilcraft/kubejs/recipe/multiple/MultipleToOneSmithingRecipeSchema.java), with constructors `(template, material, inputs, result, modifiers)` and `(template, material, inputs, result)`.

| Recipe Type ID | KubeJS Entrypoint | Data Pack Format |
| --- | --- | --- |
| `anvilcraft:two_to_one_smithing` | `event.recipes.anvilcraft.two_to_one_smithing()` | [Two-to-One Smithing](../packs/crafting/two_to_one_smithing) |
| `anvilcraft:four_to_one_smithing` | `event.recipes.anvilcraft.four_to_one_smithing()` | [Four-to-One Smithing](../packs/crafting/four_to_one_smithing) |
| `anvilcraft:eight_to_one_smithing` | `event.recipes.anvilcraft.eight_to_one_smithing()` | [Eight-to-One Smithing](../packs/crafting/eight_to_one_smithing) |

### Chained Methods

- `template(ItemLike template)` / `template(ItemIngredientPredicate template)`: sets `template`.
- `material(ItemLike material)` / `materialTag(String tag)` / `material(ItemIngredientPredicate material)`: sets `material`.
- `input(ItemStack input)` / `inputTag(String tag)`: appends a component predicate to `inputs`.
- `result(ItemStack result)`: extracts the `Item` from `result` and sets key `result`.
- `modifier(IResultModifier modifier)`: appends a modifier to `modifiers` (default `[]`; see [Result Modifiers](../packs/crafting/modifiers)).

## Permutation (`permutation`)

Backed by [PermutationRecipeSchema](https://github.com/Anvil-Dev/AnvilCraft-KubeJS/blob/26bfea452a7881a61c90a11ecfeb79a5aaaca895/src/main/java/dev/anvilcraft/kubejs/recipe/frost/PermutationRecipeSchema.java) (see [Permutation](../packs/crafting/permutation)). Constructors support `(template, input, options)` and `(input, options)`.

- `template(ItemLike template)`: sets `template` (defaults to `PermutationRecipe.DEFAULT_TEMPLATE`).
- `input(ItemStack input)` / `inputTag(String tag)`: sets `input`.
- `option(FrostSmithingOption option)` / `option(IFrostMaterialPredicate material, ItemLike result)`: appends a material-to-result mapping to `options`.

## Deformation (`deformation`)

Backed by [DeformationRecipeSchema](https://github.com/Anvil-Dev/AnvilCraft-KubeJS/blob/26bfea452a7881a61c90a11ecfeb79a5aaaca895/src/main/java/dev/anvilcraft/kubejs/recipe/frost/DeformationRecipeSchema.java) (see [Deformation](../packs/crafting/deformation)). Constructors support `(template, material, inputs)` and `(material, inputs)`.

- `template(ItemLike template)`: sets `template` (defaults to `DeformationRecipe.DEFAULT_TEMPLATE`).
- `material(IFrostMaterialPredicate material)`: sets `material`.
- `input(RecipeResult result)` / `input(ItemLike item)`: appends a cyclic deformation entry to `inputs` (`List<RecipeResult>`).

```js
ServerEvents.recipes(event => {
    event.recipes.anvilcraft.jewel_crafting()
        .requires('minecraft:diamond', 2)
        .requires('minecraft:gold_ingot', 4)
        .result('minecraft:totem_of_undying')
        .hasVanishingCurse(false)

    event.recipes.anvilcraft.two_to_one_smithing()
        .template('anvilcraft:two_to_one_smithing_template')
        .materialTag('#c:ingots/iron')
        .input('minecraft:iron_sword')
        .input('minecraft:iron_pickaxe')
        .result('minecraft:diamond_sword')
})
```
