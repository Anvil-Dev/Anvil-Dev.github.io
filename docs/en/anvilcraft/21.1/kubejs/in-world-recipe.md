# In-World Recipes

`anvillib:in_world_recipe` is registered under the AnvilLib namespace in [InWorldRecipeSchema](https://github.com/Anvil-Dev/AnvilCraft-KubeJS/blob/de7e61496a4e8429a7ac9f0988b1e072ee42dde8/src/main/java/dev/anvilcraft/kubejs/recipe/anvil/InWorldRecipeSchema.java). Scripts must call **`event.recipes.anvillib.in_world_recipe()`** rather than `event.recipes.anvilcraft`.

See [Predicates](../packs/impact/predicates) and [Outcomes](../packs/impact/outcomes) for underlying data formats.

## Recipe Keys & Constructors

| Key | Type | Default | Description |
| --- | --- | --- | --- |
| `icon` | `ItemStack` | `ItemStack.EMPTY` (`alwaysWrite`) | Icon displayed in guides |
| `trigger` | `IRecipeTrigger` | None | Recipe trigger (e.g. anvil landing) |
| `conflicting` | `List<IRecipePredicate<?>>` | None | Conflicting predicates (consume/claim targets) |
| `non_conflicting` | `List<IRecipePredicate<?>>` | None | Non-conflicting environmental predicates |
| `outcomes` | `List<IRecipeOutcome<?>>` | None | Outcomes executed on match |
| `priority` | `Integer` | `0` (`alwaysWrite`) | Matching priority |
| `compatible` | `Boolean` | `true` (`alwaysWrite`) | Enables vanilla anvil recipe compatibility |
| `max_efficiency` | `Integer` | `Integer.MAX_VALUE` | Maximum batch efficiency per execution |

Positional constructors support `(trigger, conflicting, non_conflicting, outcomes)`, 7 arguments (through `compatible`), and all 8 arguments, alongside zero-arg and ID constructors.

## Offset Cursor & Low-Level Helpers

`InWorldKubeRecipe` tracks an internal `offset` cursor (initially `Vec3.ZERO`) so multiple predicates and outcomes at the same relative position can be chained concisely.

- **Move cursor (does not call `save()`)**:
  - `offset(Vec3 offset)` / `offset(double x, double y, double z)`
  - `below()` (1 block down) / `below(double below)`
  - `above()` (1 block up) / `above(double above)`
- **Low-level setters**:
  - `icon(ItemStack icon)`, `trigger(IRecipeTrigger trigger)`
  - `priority(int priority)`, `compatible(boolean compatible)`, `maxEfficiency(int maxEfficiency)`
  - `addPredicate(IRecipePredicate<?> predicate)`: routes automatically to `conflicting` or `non_conflicting` based on `predicate.getType().conflict()`.
  - `addConflicting(IRecipePredicate<?> predicate)` / `addNonConflicting(IRecipePredicate<?> predicate)`
  - `addOutcome(IRecipeOutcome<?> outcome)`

## Predicate Shorthands

Each shorthand uses the current `offset` unless an explicit `Vec3 offset` or `double x, y, z` is passed, and dispatches through `addPredicate(...)`.

| Category | Supported Overloads | Description |
| --- | --- | --- |
| Item entity (`HasItem`) | `hasItem(ItemLike...)`, `hasItem(String itemTag)` | Requires matching item entity without consuming it (`#` prefix for tags) |
| Item ingredient (`HasItemIngredient`) | `hasItemIngredient(ItemLike...)`, `hasItemIngredient(String itemTag)` | Matches and consumes item entities |
| Block (`HasBlock`) | `hasBlock(Block...)`, `hasBlock(Collection<Block>)`, `hasBlock(String blockTag)`, `hasBlock(BlockState)` | `BlockState` overloads match all properties differing from the block's default state |
| Block ingredient (`HasBlockIngredient`) | `hasBlockIngredient(Block...)`, `hasBlockIngredient(Collection<Block>)`, `hasBlockIngredient(String blockTag)`, `hasBlockIngredient(BlockState)` | Matches and consumes the target block |
| Cauldron (`HasCauldron`) | `hasCauldron()`, `hasCauldron(String fluid[, int consume])`, `hasCauldron(Block cauldron[, int consume])` | Matches empty cauldrons, fluid IDs, or cauldron blocks with optional consumption |

## Outcome Shorthands

- `spawnItem(ItemStack stack)` / `spawnItem(Vec3 offset, [double chance,] ItemStack stack)` / `spawnItem(double x, double y, double z, [double chance,] ItemStack stack)`: spawns items at the given offset (`chance` defaults to `1`).
- `setBlock(BlockState state)` / `setBlock(Vec3 offset, [double chance,] BlockState state)` / `setBlock(double x, double y, double z, [double chance,] BlockState state)`: places a block state (`chance` defaults to `1`).
- `damageAnvil()`: appends `DamageAnvil` to damage the triggering anvil by one stage.

```js
ServerEvents.recipes(event => {
    event.recipes.anvillib.in_world_recipe()
        .icon('minecraft:diamond')
        .trigger(Java.loadClass('dev.dubhe.anvilcraft.init.recipe.ModRecipeTriggers').ANVIL_FALL_ON_BLOCK.get())
        .below()
        .hasBlock('minecraft:obsidian')
        .hasItemIngredient('minecraft:coal_block')
        .spawnItem(0, -0.5, 0, 'minecraft:diamond')
        .damageAnvil()
        .priority(5)
})
```
