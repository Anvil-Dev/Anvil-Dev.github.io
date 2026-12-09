# Locating Traversal Events

Inspect the entity and portal context at the dispatch site of portal-related events to distinguish checking trigger conditions from handling a traversal that has already occurred.

## Example in Source

Take `PortalEventListener` from this branch as an example. This class compiles under the upstream project and its package name.

::: details View full Java class

```java
package dev.dubhe.anvilcraft.event;

import dev.dubhe.anvilcraft.AnvilCraft;
import dev.dubhe.anvilcraft.api.event.EntityThroughPortalEvent;
import dev.dubhe.anvilcraft.api.portal.PortalType;
import dev.dubhe.anvilcraft.init.block.ModBlockTags;
import dev.dubhe.anvilcraft.init.block.ModBlocks;
import dev.dubhe.anvilcraft.init.recipe.ModRecipeTypes;
import dev.dubhe.anvilcraft.recipe.PortalConversionRecipe;
import dev.dubhe.anvilcraft.util.CompatUtil;
import net.minecraft.nbt.CompoundTag;
import net.minecraft.server.level.ServerLevel;
import net.minecraft.tags.BlockTags;
import net.minecraft.world.entity.item.FallingBlockEntity;
import net.minecraft.world.item.crafting.RecipeHolder;
import net.minecraft.world.level.block.Blocks;
import net.minecraft.world.level.block.state.BlockState;
import net.neoforged.bus.api.SubscribeEvent;
import net.neoforged.fml.common.EventBusSubscriber;

import java.util.Map;
import java.util.Optional;

@EventBusSubscriber(modid = AnvilCraft.MOD_ID)
public class PortalEventListener {
    @SubscribeEvent
    public static void onThroughPortal(EntityThroughPortalEvent event) {
        if (!(event.getLevel() instanceof ServerLevel level)) return;
        if (!(event.getEntity() instanceof FallingBlockEntity entity)) return;
        PortalEventListener.processBlockPortalConversionRecipe(level, entity, event.getType());
    }

    private static void processBlockPortalConversionRecipe(ServerLevel level, FallingBlockEntity entity, PortalType type) {
        if (entity.anvilcraft$isSpectral()) {
            entity.discard();
            return;
        }
        if (entity.blockState.is(ModBlockTags.END_PORTAL_UNABLE_CHANGE)) return;
        Map.Entry<BlockState, CompoundTag> result = null;
        Optional<RecipeHolder<PortalConversionRecipe>> recipeOp = level.getServer().getRecipeManager().getRecipeFor(
            ModRecipeTypes.PORTAL_CONVERSION.get(),
            new PortalConversionRecipe.Input(type, entity),
            level
        );
        if (recipeOp.isPresent()) result = recipeOp.get().value().getResults().getResult(level);
        if (result == null) result = CompatUtil.PORTAL_DEFAULT_CONVERSION.get(type.getPortal());
        if (result == null) return;
        BlockState converted = result.getKey();
        if (type.getPortal() == Blocks.END_PORTAL && entity.blockState.is(BlockTags.ANVIL)
            && (converted.is(ModBlocks.END_DUST.get()) || converted.is(ModBlocks.SPECTRAL_ANVIL.get()))) {
            entity.anvilcraft$disablePortalImpactDamage();
        }
        entity.blockState = converted;
        entity.blockData = result.getValue().copy();
    }
}
```

:::

[Source file](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/main/java/dev/dubhe/anvilcraft/event/PortalEventListener.java)

- [`EntityMixin` · Line 346](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/main/java/dev/dubhe/anvilcraft/mixin/EntityMixin.java#L346)
- [`PortalConversionRecipeLoader` · Line 24](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/main/java/dev/dubhe/anvilcraft/data/recipe/PortalConversionRecipeLoader.java#L24)
- [`PortalEventListener` · Line 40](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/main/java/dev/dubhe/anvilcraft/event/PortalEventListener.java#L40)
- [`ModRecipeSerializers` · Line 228](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/main/java/dev/dubhe/anvilcraft/init/recipe/ModRecipeSerializers.java#L228)
- [`ModRecipeTypes` · Line 117](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/main/java/dev/dubhe/anvilcraft/init/recipe/ModRecipeTypes.java#L117)

## Interfaces and Parameters

| Type | Declaration |
| --- | --- |
| `EntityThroughPortalEvent` | [Java](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/main/java/dev/dubhe/anvilcraft/api/event/EntityThroughPortalEvent.java) |
| `PortalConversionRecipe` | [Java](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/main/java/dev/dubhe/anvilcraft/recipe/PortalConversionRecipe.java) |

<!-- source-guide -->
