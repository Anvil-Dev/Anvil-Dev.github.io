# Block Crushing Recipe Builder

Filters the block to crush with a state predicate, then specifies the resulting block state.

Both input and result must provide a block; otherwise saving throws IllegalArgumentException. [Builder validation](https://github.com/Anvil-Dev/AnvilCraft/blob/72f78afaed4762c1c56ededbdb4d2608281513a3/src/main/java/dev/dubhe/anvilcraft/recipe/anvil/wrap/BlockCrushRecipe.java#L178)

Call `generate` from your add-on’s data provider with the current `RecipeOutput`. Data generation writes recipe `example:block_crush/guide` to `data/example/recipe/block_crush/guide.json`.

```java
package dev.example.recipebuild;

import dev.dubhe.anvilcraft.recipe.anvil.wrap.BlockCrushRecipe;
import net.minecraft.data.recipes.RecipeOutput;
import net.minecraft.resources.ResourceLocation;
import net.minecraft.world.level.block.Blocks;
import net.neoforged.neoforge.common.Tags;

public final class BlockCrushRecipes {
    public static void generate(RecipeOutput destination) {
        BlockCrushRecipe.builder().input(Tags.Blocks.GRAVELS).result(Blocks.SAND)
            .save(destination, ResourceLocation.fromNamespaceAndPath("example", "block_crush/guide"));
    }
}
```

Implementation uses an actual recipe chain from upstream `BlockCrushRecipeLoader.init`. [Original recipe call](https://github.com/Anvil-Dev/AnvilCraft/blob/72f78afaed4762c1c56ededbdb4d2608281513a3/src/main/java/dev/dubhe/anvilcraft/data/recipe/BlockCrushRecipeLoader.java#L13)

| Entrypoint | Calling Convention |
| --- | --- |
| `generate` | Receives the current output object during datagen; writes one recipe per call. |
| `save` | Explicitly specifies the recipe key. Each ID should be written only once per generation run. |

## Generated File Field Conventions

| Field | JSON Type or Codec | Required & Default | Purpose |
| --- | --- | --- | --- |
| `input` | Block state predicate | Required | Input entity to match |
| `result` | Block state with a probability | Required | Result used after recipe completion |

[View Block Crushing fields, defaults & recipe example](../packs/impact/block_crush)
