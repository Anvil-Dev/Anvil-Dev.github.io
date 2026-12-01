# 定位穿越事件

在传送相关事件的发布点检查实体和传送门上下文，区分判断触发条件与处理已经发生的穿越。

## 源码中的用例

以本分支的 `PortalEventListener` 为例。该类在上游工程及其包名下编译。

::: details 查看完整 Java 类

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

[原始文件](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/event/PortalEventListener.java)

- [`EntityMixin` · 第 327 行](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/mixin/EntityMixin.java#L327)
- [`PortalConversionRecipeLoader` · 第 24 行](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/data/recipe/PortalConversionRecipeLoader.java#L24)
- [`PortalEventListener` · 第 40 行](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/event/PortalEventListener.java#L40)
- [`ModRecipeSerializers` · 第 228 行](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/init/recipe/ModRecipeSerializers.java#L228)
- [`ModRecipeTypes` · 第 117 行](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/init/recipe/ModRecipeTypes.java#L117)

## 接口和参数

| 类型 | 声明 |
| --- | --- |
| `EntityThroughPortalEvent` | [Java](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/api/event/EntityThroughPortalEvent.java) |
| `PortalConversionRecipe` | [Java](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/recipe/PortalConversionRecipe.java) |

<!-- source-guide -->
