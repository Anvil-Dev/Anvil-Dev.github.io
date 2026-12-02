# 多方块与序列装配

本页说明 `multiblock`、`multiblock_conversion`、`4d_multiblock` 与 `procedural_process` 四种结构及流程配方的 KubeJS 写法。

## 多方块合成（`multiblock`）

对应 [MultiblockRecipeSchema](https://github.com/Anvil-Dev/AnvilCraft-KubeJS/blob/de7e61496a4e8429a7ac9f0988b1e072ee42dde8/src/main/java/dev/anvilcraft/kubejs/recipe/multiblock/MultiblockRecipeSchema.java)，格式见 [多方块合成](../packs/structures/multiblock)。支持构造器 `(pattern, result)`。

可通过全局绑定 `MultiblockDefinition` 直接传参，也可以直接使用 Schema 内置的 `SeriaBuilder` 链式构造器：

- `pattern(MultiblockDefinition pattern)`：直接设置已构建好的多方块定义。
- `layer(String... layers)`：追加一层字符图样并重新构建 `pattern`。
- `symbol(char symbol, Block block)` / `symbol(char symbol, BlockState state)` / `symbol(char symbol, BlockStatePredicate predicate)` / `symbol(char symbol, BlockStatePredicate.Builder predicate)`：映射字符符号对应的方块或状态谓词。
- `symbolTag(char symbol, String blockTag)`：映射以 `#` 开头的方块标签。
- `result(ItemStack result)`：设置产出物品栈。

```js
ServerEvents.recipes(event => {
    event.recipes.anvilcraft.multiblock()
        .layer('AAA', 'ABA', 'AAA')
        .layer('AAA', 'ACA', 'AAA')
        .symbol('A', 'minecraft:stone_bricks')
        .symbol('B', 'minecraft:beacon')
        .symbolTag('C', '#c:storage_blocks/iron')
        .result('minecraft:nether_star')
})
```

## 多方块转换（`multiblock_conversion`）

对应 [MultiblockConversionRecipeSchema](https://github.com/Anvil-Dev/AnvilCraft-KubeJS/blob/de7e61496a4e8429a7ac9f0988b1e072ee42dde8/src/main/java/dev/anvilcraft/kubejs/recipe/multiblock/MultiblockConversionRecipeSchema.java)，格式见 [多方块转换](../packs/structures/multiblock_conversion)。支持构造器 `(inputPattern, outputPattern)` 与 `(inputPattern, outputPattern, modifySpawnerAction)`。

- `inputPattern(MultiblockDefinition pattern)`：设置待匹配的输入结构图样（键 `inputPattern`）。
- `outputPattern(MultiblockDefinition pattern)`：设置转换后的输出结构图样（键 `outputPattern`）。
- `modifySpawnerAction(BlockPos fromPos, BlockPos toPos)` / `modifySpawnerAction(ModifySpawnerAction action)`：配置刷怪笼实体数据迁移的相对坐标（键 `modifySpawnerAction`）。

## 四维多方块合成（`4d_multiblock`）

对应 [Multiblock4DRecipeSchema](https://github.com/Anvil-Dev/AnvilCraft-KubeJS/blob/de7e61496a4e8429a7ac9f0988b1e072ee42dde8/src/main/java/dev/anvilcraft/kubejs/recipe/multiblock/Multiblock4DRecipeSchema.java)，格式见 [四维多方块合成](../packs/structures/4d_multiblock)。构造器为 `(definitions, result)`。

> [!WARNING]
> 因为 `4d_multiblock` 以数字 `4` 开头，JavaScript 中不可使用点号语法，必须改用方括号访问：`event.recipes.anvilcraft['4d_multiblock']()`。

- `definition(MultiblockDefinition definition)`：向 `definitions` 列表追加一个三维结构切片，多份切片按调用顺序组成四维演变序列。
- `result(ItemStack result)`：设置最终产出物品。

```js
ServerEvents.recipes(event => {
    const step1 = MultiblockDefinition.seriaBuilder()
        .layer('AA', 'AA')
        .map('A', Block.getBlock('minecraft:stone'))
        .build()

    event.recipes.anvilcraft['4d_multiblock']()
        .definition(step1)
        .result('minecraft:bedrock')
})
```

## 序列装配（`procedural_process`）

对应 [ProceduralProcessRecipeSchema](https://github.com/Anvil-Dev/AnvilCraft-KubeJS/blob/de7e61496a4e8429a7ac9f0988b1e072ee42dde8/src/main/java/dev/anvilcraft/kubejs/recipe/anvil/ProceduralProcessRecipeSchema.java)，格式见 [序列装配](../packs/structures/procedural_process)。五参构造器为 `(initial_block, steps, result_block, icon, loop)`。

| 方法签名 | 对应键（默认值） | 说明 |
| --- | --- | --- |
| `initialBlock(BlockStatePredicate block)` / `initialBlock(Block... block)` | `initial_block`（无） | 序列起始方块条件 |
| `step(ProceduralProcessStep step)` | `steps`（无） | 追加一步装配操作 |
| `resultBlock(ChanceBlockState resultBlock)` / `resultBlock(Block resultBlock)` | `result_block`（无） | 序列结束后的产物方块 |
| `icon(ItemStack icon)` | `icon`（无） | 配方指南与进度图标 |
| `loop(int loop)` | `loop`（`1`） | 序列循环执行次数 |
| `displayedModel(ResourceLocation model)` | `displayed_model`（无） | 单个阶段展示模型 ID |
| `displayedModels(List<ResourceLocation> models)` | `displayed_models`（`[]`） | 多阶段展示模型列表 |
| `multipleLoopFirstStep(ProceduralProcessStep step)` | `multiple_loop_first_step`（无） | 后续循环轮次的起始替换步骤 |
