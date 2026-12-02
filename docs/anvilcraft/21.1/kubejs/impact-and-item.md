# 铁砧冲击与物品加工配方

本页说明 13 种铁砧压合、方块加工、物品加工、注入与铁砧碰撞配方的 KubeJS Schema。所有 `Block` 参数均可通过 [BlockWrapper](https://github.com/Anvil-Dev/AnvilCraft-KubeJS/blob/de7e61496a4e8429a7ac9f0988b1e072ee42dde8/src/main/java/dev/anvilcraft/kubejs/wrapper/BlockWrapper.java) 直接传入方块 ID 字符串。

## 方块加工（4 种）

这 4 种配方分别对应独立的 Schema 类，共有输入键 `inputs`（或 `input`）与输出键 `result`（`ChanceBlockState`）。

| 配方类型 ID | KubeJS 入口 | 构造器参数 | 数据包格式 |
| --- | --- | --- | --- |
| `anvilcraft:block_compress` | `event.recipes.anvilcraft.block_compress()` | `(inputs, result)` | [方块压缩](../packs/impact/block_compress) |
| `anvilcraft:block_crush` | `event.recipes.anvilcraft.block_crush()` | `(input, result)` | [方块粉碎](../packs/impact/block_crush) |
| `anvilcraft:block_smear` | `event.recipes.anvilcraft.block_smear()` | `(inputs, result)` | [方块涂抹](../packs/impact/block_smear) |
| `anvilcraft:block_processing` | `event.recipes.anvilcraft.block_processing()` | `(inputs, result)` | [方块加工](../packs/impact/block_processing) |

### 链式方法

- `input(Block... block)`：向 `inputs` 列表追加一个方块谓词；对于 `block_crush` 则是设置唯一 `input`。
- `inputTag(String... block)`（`block_crush` 为 `inputTag(String tag)`）：传入以 `#` 开头的方块标签字符串，例如 `'#c:cobblestones'`。
- `result(Block block)`：设置成品方块（固定概率 `1.0f`）。

```js
ServerEvents.recipes(event => {
    // 方块压缩：两个下界岩 -> 绯红菌岩
    event.recipes.anvilcraft.block_compress()
        .input('minecraft:netherrack')
        .input('minecraft:nether_wart_block')
        .result('minecraft:crimson_nylium')

    // 方块粉碎：标签输入 -> 沙子
    event.recipes.anvilcraft.block_crush()
        .inputTag('#c:gravels')
        .result('minecraft:sand')
})
```

## 物品加工（6 种）

### 通用物品加工与压缩

`item_crush`、`unpack`、`stamping`、`mesh` 共用 [ItemProcessRecipeSchema](https://github.com/Anvil-Dev/AnvilCraft-KubeJS/blob/de7e61496a4e8429a7ac9f0988b1e072ee42dde8/src/main/java/dev/anvilcraft/kubejs/recipe/anvil/ItemProcessRecipeSchema.java)；`item_compress` 对应 [ItemCompressRecipeSchema](https://github.com/Anvil-Dev/AnvilCraft-KubeJS/blob/de7e61496a4e8429a7ac9f0988b1e072ee42dde8/src/main/java/dev/anvilcraft/kubejs/recipe/anvil/ItemCompressRecipeSchema.java)，额外增加 `priority(int)` 与三参构造器。

| 配方类型 ID | 额外字段与构造器 | 链式方法 | 数据包格式 |
| --- | --- | --- | --- |
| `anvilcraft:item_crush` | `(ingredients, results)` | `requires`、`requiresTag`、`result` | [物品粉碎](../packs/impact/item_crush) |
| `anvilcraft:unpack` | `(ingredients, results)` | 同上 | [解包](../packs/impact/unpack) |
| `anvilcraft:stamping` | `(ingredients, results)` | 同上 | [冲压](../packs/impact/stamping) |
| `anvilcraft:mesh` | `(ingredients, results)` | 同上 | [筛网过滤](../packs/impact/mesh) |
| `anvilcraft:item_compress` | 新增 `priority`；支持 `(ingredients, results, priority)` 与 `(ingredients, results)` | 增加 `priority(int)` | [物品压缩](../packs/impact/item_compress) |

通用链式方法参数说明：

- `requires(ItemStack ingredient)`：追加一条物品原料谓词。
- `requiresTag(String ingredient)` / `requiresTag(String ingredient, int count)`：追加标签原料谓词，可指定数量。
- `result(ItemStack result)`：追加确定产物。
- `result(ItemStack result, float chance)`：按二项分布 `BinomialDistributionGenerator` 设置期望概率。
- `result(ItemStack result, NumberProvider count)`：传入自定义战利品数字提供器控制掉落数量。

### 互异物品冲压（`stamping_unique_items`）

1.21.1 中的 `anvilcraft:stamping_unique_items` 使用独立的 [StampingUniqueItemsRecipeSchema](https://github.com/Anvil-Dev/AnvilCraft-KubeJS/blob/de7e61496a4e8429a7ac9f0988b1e072ee42dde8/src/main/java/dev/anvilcraft/kubejs/recipe/anvil/StampingUniqueItemsRecipeSchema.java)，其 `ingredients` 键使用 `List<Ingredient>`，格式与字段见 [互异物品冲压](../packs/impact/stamping_unique_items)：

- `requires(Ingredient ingredient)` / `requires(Ingredient ingredient, int count)`：向 `ingredients` 列表重复添加指定次数的 `Ingredient`。
- `result(ItemStack result[, float chance | NumberProvider count])`：与通用物品加工一致。

```js
ServerEvents.recipes(event => {
    event.recipes.anvilcraft.item_compress()
        .requires('9x minecraft:bamboo')
        .result('minecraft:bamboo_block')
        .priority(10)

    event.recipes.anvilcraft.stamping_unique_items()
        .requires('minecraft:iron_ingot', 2)
        .requires('minecraft:copper_ingot')
        .result('minecraft:heavy_weighted_pressure_plate', 0.85)
})
```

## 注入配方（2 种）

### 物品注入（`item_inject`）

对应 [ItemInjectRecipeSchema](https://github.com/Anvil-Dev/AnvilCraft-KubeJS/blob/de7e61496a4e8429a7ac9f0988b1e072ee42dde8/src/main/java/dev/anvilcraft/kubejs/recipe/anvil/ItemInjectRecipeSchema.java)，格式见 [物品注入](../packs/impact/item_inject)。构造器支持 `(ingredients, results, block_ingredient, block_result)` 与 `(ingredients, block_ingredient, block_result)`。

- 物品条件：`requires(ItemStack)`、`requiresTag(String[, int count])`。
- 物品输出：`result(ItemStack[, float chance | NumberProvider count])`。
- 方块条件与输出：`inputBlock(Block... block)`、`inputBlockTag(String tag)`、`resultBlock(Block block)`。

### 质量注入（`mass_inject`）

对应 [MassInjectRecipeSchema](https://github.com/Anvil-Dev/AnvilCraft-KubeJS/blob/de7e61496a4e8429a7ac9f0988b1e072ee42dde8/src/main/java/dev/anvilcraft/kubejs/recipe/anvil/MassInjectRecipeSchema.java)，格式见 [质量注入](../packs/impact/mass_inject)。构造器为 `(ingredient, mass)`。

- `ingredient(Ingredient ingredient)`：设置输入原料（键 `ingredient`）。
- `mass(int mass)`：设置注入的质量值（键 `mass`）。

```js
ServerEvents.recipes(event => {
    event.recipes.anvilcraft.item_inject()
        .requires('minecraft:heart_of_the_sea')
        .inputBlock('minecraft:wet_sponge')
        .resultBlock('minecraft:sponge')

    event.recipes.anvilcraft.mass_inject()
        .ingredient('minecraft:iron_block')
        .mass(90)
})
```

## 铁砧碰撞（`anvil_collision`）

对应 [AnvilCollisionCraftRecipeSchema](https://github.com/Anvil-Dev/AnvilCraft-KubeJS/blob/de7e61496a4e8429a7ac9f0988b1e072ee42dde8/src/main/java/dev/anvilcraft/kubejs/recipe/anvil/AnvilCollisionCraftRecipeSchema.java)，格式见 [铁砧碰撞](../packs/impact/anvil_collision)。完整构造器为 `(anvil, consume, hitBlock, transform_blocks, output_items, speed)`。

| 方法签名 | 对应键（默认值） | 说明 |
| --- | --- | --- |
| `anvil(Block... anvil)` / `anvilTag(String tag)` | `anvil`（无） | 触发碰撞的铁砧方块或标签 |
| `consume(boolean consume)` | `consume`（`false`） | 是否消耗撞击铁砧 |
| `hitBlock(Block... blocks)` / `hitBlockTag(String tag)` | `hitBlock`（无） | 被撞击的目标方块 |
| `transformBlock(BlockTransform transform)` | `transform_blocks`（`[]`） | 追加方块转换条目 |
| `transformBlock(Block input, Block output, int maxCount)` | `transform_blocks`（`[]`） | 快捷追加 `BlockTransform`（概率 `1.0f`） |
| `outputItem(ItemStack stack)` / `outputItem(ItemStack stack, float chance)` | `output_items`（`[]`） | 追加碰撞掉落物 |
| `speed(int speed)` | `speed`（`0`） | 触发所需最小速度阈值 |

```js
ServerEvents.recipes(event => {
    event.recipes.anvilcraft.anvil_collision()
        .anvil('anvilcraft:frost_anvil')
        .hitBlock('anvilcraft:ember_metal_block')
        .consume(true)
        .speed(16)
        .transformBlock('minecraft:obsidian', 'minecraft:crying_obsidian', 8)
        .outputItem('minecraft:amethyst_shard', 0.5)
})
```
