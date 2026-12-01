# Block Smearing Recipe Builder

Write the touching block pair into `inputs`. Placing the same materials in different positions may match other processing modes.

The input list cannot be empty and result cannot be null. Set the output and input predicates separately so the second input is not mistaken for the result. [Builder validation](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/recipe/anvil/wrap/BlockSmearRecipe.java#L148)

Call `generate` from your add-on’s data provider with the current `RecipeOutput`. Data generation writes recipe `example:block_smear/guide` to `data/example/recipe/block_smear/guide.json`.

```java
package dev.example.recipebuild;

import dev.anvilcraft.lib.v2.registrum.providers.generators.RegistrumRecipeProvider;
import dev.dubhe.anvilcraft.recipe.anvil.wrap.BlockSmearRecipe;
import net.minecraft.core.registries.Registries;
import net.minecraft.data.recipes.RecipeOutput;
import net.minecraft.resources.Identifier;
import net.minecraft.resources.ResourceKey;
import net.minecraft.world.level.block.Blocks;
import net.neoforged.neoforge.common.Tags;

public final class BlockSmearRecipes {
    public static void generate(RecipeOutput destination, RegistrumRecipeProvider provider) {
        BlockSmearRecipe.builder()
            .input(Blocks.MOSS_BLOCK)
            .input(provider.getRegistries().lookupOrThrow(Registries.BLOCK), Tags.Blocks.COBBLESTONES_NORMAL)
            .result(Blocks.MOSSY_COBBLESTONE)
            .save(destination, ResourceKey.create(Registries.RECIPE, Identifier.fromNamespaceAndPath("example", "block_smear/guide")));
    }
}
```

The example follows a recipe from `BlockSmearRecipeLoader.init`. The caller supplies `RegistrumRecipeProvider provider` from the data generation context. [Original recipe call](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/data/recipe/BlockSmearRecipeLoader.java#L22)

| Entrypoint | Calling Convention |
| --- | --- |
| `generate` | Receives the current output object during datagen; writes one recipe per call. |
| `save` | Explicitly specifies the recipe key. Each ID should be written only once per generation run. |

## Generated File Field Conventions

| Field | JSON Type or Codec | Required & Default | Purpose |
| --- | --- | --- | --- |
| `inputs` | Block state predicate array | Required | Group of inputs participating in matching |
| `result` | Block state with a probability | Required | Result used after recipe completion |

[View Block Smearing fields, defaults & recipe example](../packs/impact/block_smear)
