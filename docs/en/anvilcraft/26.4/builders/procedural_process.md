# Sequential Assembly Recipe Builder

Organizes multiple processing steps in a step list. The initial block, display models, loop settings, and final block are configured independently.

Requires at least one step and loop >= 1. The builder also checks that steps are anvil processing recipes and that displayed model count does not exceed the step sequence limit. [Builder validation](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/main/java/dev/dubhe/anvilcraft/recipe/anvil/procedural/ProceduralProcessRecipeBuilder.java#L122)

Call `generate` from your add-on’s data provider with the current `RecipeOutput`. Data generation writes recipe `example:procedural_process/guide` to `data/example/recipe/procedural_process/guide.json`.

```java
package dev.example.recipebuild;

import dev.dubhe.anvilcraft.AnvilCraft;
import dev.dubhe.anvilcraft.init.block.ModBlocks;
import dev.dubhe.anvilcraft.recipe.anvil.procedural.ProceduralProcessRecipeBuilder;
import dev.dubhe.anvilcraft.recipe.anvil.wrap.BlockCompressRecipe;
import net.minecraft.core.registries.Registries;
import net.minecraft.data.recipes.RecipeOutput;
import net.minecraft.resources.Identifier;
import net.minecraft.resources.ResourceKey;
import net.minecraft.world.item.ItemStackTemplate;
import net.minecraft.world.level.block.Blocks;

public final class ProceduralProcessRecipes {
    public static void generate(RecipeOutput destination) {
        ProceduralProcessRecipeBuilder.of(Blocks.BLACKSTONE)
            .addStep(
                BlockCompressRecipe.builder()
                    .input(ModBlocks.SPACETIME_SUPERCOMPUTER.get())
                    .input(Blocks.BLACKSTONE)
                    .result(ModBlocks.WIP_BLOCK.get())
                    .buildRecipe()
            )
            .addStep(
                BlockCompressRecipe.builder()
                    .input(ModBlocks.MASS_ENERGY_INVERTER.get())
                    .input(ModBlocks.WIP_BLOCK.get())
                    .result(ModBlocks.MONOLITH.get())
                    .buildRecipe()
            )
            .result(ModBlocks.MONOLITH)
            .icon(new ItemStackTemplate(ModBlocks.MONOLITH.asItem()))
            .displayedModels(
                AnvilCraft.of("block/wip_display/monolith_wip")
            )
            .save(destination, ResourceKey.create(Registries.RECIPE, Identifier.fromNamespaceAndPath("example", "procedural_process/guide")));
    }
}
```

Implementation uses an actual recipe chain from upstream `ProceduralProcessRecipeLoader.init`. [Original recipe call](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/main/java/dev/dubhe/anvilcraft/data/recipe/ProceduralProcessRecipeLoader.java#L320)

| Entrypoint | Calling Convention |
| --- | --- |
| `generate` | Receives the current output object during datagen; writes one recipe per call. |
| `save` | Explicitly specifies the recipe key. Each ID should be written only once per generation run. |

## Generated File Field Conventions

| Field | JSON Type or Codec | Required & Default | Purpose |
| --- | --- | --- | --- |
| `initial_block` | Block state predicate | Required | Block condition before the first step begins |
| `steps` | `ProceduralProcessStep.CODEC` array | Required | Ordered list of step objects |
| `result_block` | Block state with a probability | Required | Block state after processing |
| `icon` | Item stack template object | Optional | Item stack for the UI icon |
| `loop` | Integer | Required | Loop count |
| `displayed_model` | Resource ID | Optional | Model ID used for display |
| `displayed_models` | Resource ID array | Optional, default `[]` | List of model IDs for multiple phases |
| `multiple_loop_first_step` | `ProceduralProcessStep.CODEC` | Optional | First step used for repeated loops |
| `index` | Integer | Required | Step or list index |
| `content` | `Recipe.DIRECT_CODEC` | Required | Sub-recipe actually executed |

[View Sequential Assembly fields, defaults & recipe example](../packs/structures/procedural_process)
