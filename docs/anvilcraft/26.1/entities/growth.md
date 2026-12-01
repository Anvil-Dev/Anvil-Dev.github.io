# 对指定维度催熟或抑制生成

催熟状态按维度管理，重复触发同一位置可能命中当刻的去重逻辑。电感灯的抑制区域由已登记的方块实体快照维护。

## 源码中的用例

- [`InductionLightBlockEntity` · 第 47 行](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/block/entity/InductionLightBlockEntity.java#L47)

## 接口和参数

| 类型 | 声明 |
| --- | --- |
| `RipeningManager` | [Java](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/api/RipeningManager.java) |
| `SpawningManager` | [Java](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/api/SpawningManager.java) |

<!-- source-guide -->
