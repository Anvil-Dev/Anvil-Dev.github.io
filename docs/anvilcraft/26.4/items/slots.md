# 支持轮询与大容量库存

轮询处理器决定从哪个槽位开始访问。大容量接口使用 long 读取数量；通过 ResourceHandler 插入或提取时使用返回的实际转移量，并遵守外层事务的提交或回滚。

## 源码中的用例

- [`FishTankBlockEntity` · 第 229 行](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/main/java/dev/dubhe/anvilcraft/block/entity/FishTankBlockEntity.java#L229)
- [`CreativeCrateBlockEntity` · 第 32 行](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/main/java/dev/dubhe/anvilcraft/block/entity/CreativeCrateBlockEntity.java#L32)

## 接口和参数

| 类型 | 声明 |
| --- | --- |
| `PollableItemHandler` | [Java](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/main/java/dev/dubhe/anvilcraft/api/itemhandler/PollableItemHandler.java) |
| `OverLimitItemHandler` | [Java](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/main/java/dev/dubhe/anvilcraft/api/itemhandler/OverLimitItemHandler.java) |
| `InfinityItemStackHandler` | [Java](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/main/java/dev/dubhe/anvilcraft/api/item/InfinityItemStackHandler.java) |

<!-- source-guide -->
