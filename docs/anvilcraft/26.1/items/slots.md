# 支持轮询与大容量库存

轮询处理器决定从哪个槽位开始访问。大容量接口使用 long 读取数量；通过 ResourceHandler 插入或提取时使用返回的实际转移量，并遵守外层事务的提交或回滚。

## 源码中的用例

- [`FishTankBlockEntity` · 第 227 行](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/block/entity/FishTankBlockEntity.java#L227)
- [`CreativeCrateBlockEntity` · 第 31 行](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/block/entity/CreativeCrateBlockEntity.java#L31)

## 接口和参数

| 类型 | 声明 |
| --- | --- |
| `PollableItemHandler` | [Java](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/api/itemhandler/PollableItemHandler.java) |
| `OverLimitItemHandler` | [Java](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/api/itemhandler/OverLimitItemHandler.java) |
| `InfinityItemStackHandler` | [Java](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/api/item/InfinityItemStackHandler.java) |

<!-- source-guide -->
