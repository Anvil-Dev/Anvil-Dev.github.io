# 从数据生成事件写出方块粉碎配方

让铁砧把末地石砸成方解石，可以交给方块粉碎序列化器处理。下面新增 `sandstone_press:crush/end_stone`。在 Minecraft 26.4 与 NeoForge 中，数据生成通过 `GatherDataRegistryEntriesEvent` 的 `event.recipe(...)` 注册 `RecipeProvider` 工厂，不再使用旧版的 `RecipeProvider.Runner`。

在附属模组的主源集中加入 `dev/example/press/PressRecipeProvider.java`。这里采用 `clientData()` 启动数据生成，并在模组事件总线上订阅 `GatherDataRegistryEntriesEvent`。这次运行同样可以生成放在 `data/` 下的服务端配方。

```java
package dev.example.press;

import dev.dubhe.anvilcraft.recipe.anvil.wrap.BlockCrushRecipe;
import net.minecraft.advancements.Advancement;
import net.minecraft.data.recipes.RecipeProvider;
import net.minecraft.data.worldgen.BootstrapContext;
import net.minecraft.resources.Identifier;
import net.minecraft.world.item.crafting.Recipe;
import net.minecraft.world.level.block.Blocks;
import net.neoforged.bus.api.SubscribeEvent;
import net.neoforged.fml.common.EventBusSubscriber;
import net.neoforged.neoforge.data.event.GatherDataRegistryEntriesEvent;

@EventBusSubscriber(modid = "sandstone_press")
public final class PressRecipeProvider extends RecipeProvider {
    private PressRecipeProvider(
        BootstrapContext<Recipe<?>> recipeOutput,
        BootstrapContext<Advancement> advancementOutput
    ) {
        super(recipeOutput, advancementOutput);
    }

    @SubscribeEvent
    public static void gatherRegistries(GatherDataRegistryEntriesEvent event) {
        event.recipe(PressRecipeProvider::new);
    }

    @Override
    protected void buildRecipes() {
        BlockCrushRecipe.builder()
            .input(Blocks.END_STONE)
            .result(Blocks.CALCITE)
            .save(output, Identifier.fromNamespaceAndPath("sandstone_press", "crush/end_stone"));
    }
}
```

在[快速开始](../getting-started/gradle)的 `build.gradle` 末尾加入运行配置。生成文件还需进入主资源源集，打包时才会随附属模组发布。

```groovy
neoForge.runs {
    data {
        clientData()
        programArguments.addAll '--mod', 'sandstone_press', '--all',
            '--output', file('src/generated/resources').absolutePath,
            '--existing', file('src/main/resources').absolutePath
    }
}
sourceSets.main.resources.srcDir 'src/generated/resources'
```

运行 `./gradlew runData`，检查 `src/generated/resources/data/sandstone_press/recipe/crush/end_stone.json`。文件顶层的 `type` 应为 `anvilcraft:block_crush`。如果构建报同名 ID，查看是否有第二个生成器重复保存了这条配方。

| 入口或参数 | 含义和使用边界 |
| --- | --- |
| `GatherDataRegistryEntriesEvent` | 在数据生成阶段收集数据包注册表条目。调用 `event.recipe(PressRecipeProvider::new)` 注册服务端配方提供器。 |
| `BootstrapContext<Recipe<?>>`、`BootstrapContext<Advancement>` | 传递给 `RecipeProvider` 构造函数的配方与进度引导上下文；需要查询物品标签时可使用基类字段 `items`（`HolderGetter<Item>`）或调用 `recipeOutput.lookup(...)`。 |
| `buildRecipes()` | 本轮生成实际运行时调用。服务端加载配方或玩家触发铁砧时不会执行这段 Java。 |
| `input(Block)`、`result(Block)` | 分别给出待匹配方块及转换结果。 |
| `save(output, id)` | 将一条配方交给本次 `RecipeOutput`。ID 中的命名空间和路径决定数据文件的位置。 |

[方块粉碎的字段与示例](../packs/impact/block_crush) · [本分支的配方构建器](../builders/) · [数据运行的 Gradle 配置](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/gradle/scripts/moddevgradle.gradle)
