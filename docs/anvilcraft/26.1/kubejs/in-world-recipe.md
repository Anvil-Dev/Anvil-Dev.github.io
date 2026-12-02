# 世界内通用配方

`anvillib:in_world_recipe` 由 AnvilLib 注册至 [InWorldRecipeSchema](https://github.com/Anvil-Dev/AnvilCraft-KubeJS/blob/26bfea452a7881a61c90a11ecfeb79a5aaaca895/src/main/java/dev/anvilcraft/kubejs/recipe/anvil/InWorldRecipeSchema.java)。因为其配方命名空间属于 AnvilLib，服务端脚本中必须使用 **`event.recipes.anvillib.in_world_recipe()`** 访问。

关于底层谓词与结果的数据包格式，参见 [铁砧谓词参考](../packs/impact/predicates) 与 [铁砧结果参考](../packs/impact/outcomes)。

## 配方键与构造器

| 键名 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `icon` | `ItemStack` | `ItemStack.EMPTY`（`alwaysWrite`） | 配方指南展示图标 |
| `trigger` | `IRecipeTrigger` | 无 | 触发器（如铁砧落地触发） |
| `conflicting` | `List<IRecipePredicate<?>>` | 无 | 互斥型输入谓词（会消耗/占用配额） |
| `non_conflicting` | `List<IRecipePredicate<?>>` | 无 | 非互斥型环境谓词（不消耗配额） |
| `outcomes` | `List<IRecipeOutcome<?>>` | 无 | 配方执行结果列表 |
| `priority` | `Integer` | `0`（`alwaysWrite`） | 匹配优先级 |
| `compatible` | `Boolean` | `true`（`alwaysWrite`） | 是否开启原版铁砧配方兼容模式 |
| `max_efficiency` | `Integer` | `Integer.MAX_VALUE` | 单次执行最大并行数上限 |

位置参数构造器支持 `(trigger, conflicting, non_conflicting, outcomes)`、七参（到 `compatible`）与八参全量构造器，以及空参 / ID 构造器。

## 偏移游标与通用添加方法

`InWorldKubeRecipe` 内部维护一个 `offset` 状态（默认 `Vec3.ZERO`），便于在不重复传坐标的前提下连续书写多条同一位置或邻近位置的谓词与结果。

- **移动游标（不触发 `save()`）**：
  - `offset(Vec3 offset)` / `offset(double x, double y, double z)`
  - `below()`（向下 1 格）/ `below(double below)`
  - `above()`（向上 1 格）/ `above(double above)`
- **通用底层方法**：
  - `icon(ItemStack icon)`、`trigger(IRecipeTrigger trigger)`
  - `priority(int priority)`、`compatible(boolean compatible)`、`maxEfficiency(int maxEfficiency)`
  - `addPredicate(IRecipePredicate<?> predicate)`：依据 `predicate.getType().conflict()` 自动加入 `conflicting` 或 `non_conflicting` 列表。
  - `addConflicting(IRecipePredicate<?> predicate)` / `addNonConflicting(IRecipePredicate<?> predicate)`：显式指定目标列表。
  - `addOutcome(IRecipeOutcome<?> outcome)`：追加自定义结果对象。

## 快捷谓词方法

下列快捷方法默认采用当前 `offset`，也可显式传入 `Vec3 offset` 或 `double x, double y, double z`，内部均通过 `addPredicate(...)` 自动分类加入 `conflicting` 或 `non_conflicting`。

| 分类 | 支持重载 | 说明 |
| --- | --- | --- |
| 物品实体（`HasItem`） | `hasItem(ItemLike...)`、`hasItem(String itemTag)` | 匹配指定偏移处存在物品实体；标签字符串需以 `#` 开头 |
| 物品原料消耗（`HasItemIngredient`） | `hasItemIngredient(ItemLike...)`、`hasItemIngredient(String itemTag)` | 匹配并消耗指定物品实体 |
| 方块条件（`HasBlock`） | `hasBlock(Block...)`、`hasBlock(Collection<Block>)`、`hasBlock(String blockTag)`、`hasBlock(BlockState)` | 使用 `BlockState` 时自动校验与默认状态不同的全部方块属性 |
| 方块原料消耗（`HasBlockIngredient`） | `hasBlockIngredient(Block...)`、`hasBlockIngredient(Collection<Block>)`、`hasBlockIngredient(String blockTag)`、`hasBlockIngredient(BlockState)` | 匹配并替换/消耗指定位置方块 |
| 炼药锅（`HasCauldron`） | `hasCauldron()`、`hasCauldron(String fluid[, int consume])`、`hasCauldron(Block cauldron[, int consume])` | 分别匹配空锅、指定流体 ID 与指定锅方块（可附带消耗量） |

## 快捷结果方法

- `spawnItem(ItemStack stack)` / `spawnItem(Vec3 offset, [double chance,] ItemStack stack)` / `spawnItem(double x, double y, double z, [double chance,] ItemStack stack)`：在指定偏移处生成物品掉落（`chance` 默认 `1`）。
- `setBlock(BlockState state)` / `setBlock(Vec3 offset, [double chance,] BlockState state)` / `setBlock(double x, double y, double z, [double chance,] BlockState state)`：在指定偏移处放置方块状态（`chance` 默认 `1`）。
- `damageAnvil()`：追加 `DamageAnvil` 结果，使触发配方的铁砧损坏一级。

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
