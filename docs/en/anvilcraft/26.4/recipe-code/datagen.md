# Generating a Block Crushing Recipe from the Data Event

Use the block crushing serializer to turn end stone into calcite when an anvil hits it. The example adds `sandstone_press:crush/end_stone`. In Minecraft 26.4 and NeoForge, data generation registers a `RecipeProvider` factory via `event.recipe(...)` on `GatherDataRegistryEntriesEvent`, replacing the older `RecipeProvider.Runner`.

Add `dev/example/press/PressRecipeProvider.java` to your add-on's main source set. This example starts data generation with `clientData()` and subscribes to `GatherDataRegistryEntriesEvent` on the mod event bus. This run generates server-side recipes under `data/`.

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

Append this run configuration to the `build.gradle` from [Getting Started](../getting-started/gradle). Include the generated directory in the main resource source set so the recipes ship with the add-on.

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

Run `./gradlew runData` and inspect `src/generated/resources/data/sandstone_press/recipe/crush/end_stone.json`. Its top-level `type` should be `anvilcraft:block_crush`. If the build reports a duplicate ID, check whether another generator saves the same recipe.

| Entry point or parameter | When and how to use it |
| --- | --- |
| `GatherDataRegistryEntriesEvent` | Collects datapack registry entries during data generation. Call `event.recipe(PressRecipeProvider::new)` here to register the server-side recipe provider. |
| `BootstrapContext<Recipe<?>>`, `BootstrapContext<Advancement>` | Bootstrap contexts passed to the `RecipeProvider` constructor; use the base class field `items` (`HolderGetter<Item>`) or `recipeOutput.lookup(...)` when looking up tags or entries. |
| `buildRecipes()` | Runs when the provider generates recipes. Loading recipes on the server or triggering an anvil in-game does not call this method. |
| `input(Block)`, `result(Block)` | Specify the block to match and the block it becomes, respectively. |
| `save(output, id)` | Passes the recipe to this run's `RecipeOutput`. The ID's namespace and path determine the data file's location. |

[Block crushing fields and example](../packs/impact/block_crush) · [Recipe builders for this version](../builders/) · [Gradle configuration for the data run](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/gradle/scripts/moddevgradle.gradle)
