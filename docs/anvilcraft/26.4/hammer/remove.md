# 拆卸与手持效果

处理旋转、拆卸和持锤效果时分别选取对应接口。先检查玩家操作与方块状态，只有实际执行成功才报告处理成功，留出其他交互的机会。

## 源码中的用例

以本分支的 `TranscendenceSmithingTableBlock` 为例。该类在上游工程及其包名下编译。

::: details 查看完整 Java 类

```java
package dev.dubhe.anvilcraft.block;

import dev.dubhe.anvilcraft.api.block.ITranscendiumBlock;
import dev.dubhe.anvilcraft.api.hammer.IHammerRemovable;
import dev.dubhe.anvilcraft.inventory.TranscendenceSmithingMenu;
import net.minecraft.core.BlockPos;
import net.minecraft.network.chat.Component;
import net.minecraft.world.MenuProvider;
import net.minecraft.world.SimpleMenuProvider;
import net.minecraft.world.inventory.ContainerLevelAccess;
import net.minecraft.world.level.Level;
import net.minecraft.world.level.block.SmithingTableBlock;
import net.minecraft.world.level.block.state.BlockState;

/** 可以执行全部锻造操作的超限锻造台。 */
public class TranscendenceSmithingTableBlock extends SmithingTableBlock
    implements IHammerRemovable, ITranscendiumBlock {
    private static final Component CONTAINER_TITLE =
        Component.translatable("block.anvilcraft.transcendence_smithing_table");

    public TranscendenceSmithingTableBlock(Properties properties) {
        super(properties);
    }

    @Override
    public MenuProvider getMenuProvider(BlockState state, Level level, BlockPos pos) {
        return new SimpleMenuProvider(
            (id, inventory, player) -> new TranscendenceSmithingMenu(
                id,
                inventory,
                ContainerLevelAccess.create(level, pos)
            ),
            TranscendenceSmithingTableBlock.CONTAINER_TITLE
        );
    }
}
```

:::

[原始文件](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/main/java/dev/dubhe/anvilcraft/block/TranscendenceSmithingTableBlock.java)

- [`INegativeShapeBlock` · 第 8 行](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/main/java/dev/dubhe/anvilcraft/api/block/INegativeShapeBlock.java#L8)
- [`LargeCauldronBlock` · 第 62 行](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/main/java/dev/dubhe/anvilcraft/block/LargeCauldronBlock.java#L62)
- [`ProcessingTableBlock` · 第 46 行](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/main/java/dev/dubhe/anvilcraft/block/ProcessingTableBlock.java#L46)
- [`TranscendenceGrindstoneBlock` · 第 23 行](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/main/java/dev/dubhe/anvilcraft/block/TranscendenceGrindstoneBlock.java#L23)
- [`TranscendenceSmithingTableBlock` · 第 17 行](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/main/java/dev/dubhe/anvilcraft/block/TranscendenceSmithingTableBlock.java#L17)

## 接口和参数

| 类型 | 声明 |
| --- | --- |
| `IHammerRemovable` | [Java](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/main/java/dev/dubhe/anvilcraft/api/hammer/IHammerRemovable.java) |
| `IHasHammerEffect` | [Java](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/main/java/dev/dubhe/anvilcraft/api/hammer/IHasHammerEffect.java) |

`IHasHammerEffect.axisBlockPos()` 默认返回 `renderingBlockPos()`；多方块模型从其他部件开始渲染时，可覆写该方法将轮盘选向的坐标轴固定在命中部件上。

<!-- source-guide -->
