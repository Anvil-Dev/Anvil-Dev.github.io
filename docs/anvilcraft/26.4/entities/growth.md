# 对指定维度催熟或抑制生成

催熟状态按维度管理，重复触发同一位置可能命中当刻的去重逻辑。电感灯的抑制区域由已登记的方块实体快照维护。

对于[碎晶簇生长接口](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/main/java/dev/dubhe/anvilcraft/api/block/IBrokenCrystalsBudding.java)，内置 Mixin 默认仅覆盖原版 `BuddingAmethystBlock`；其他未实现自定义催熟逻辑的非紫水晶方块默认执行 5 次随机刻。

## 源码中的用例

- [`InductionLightBlockEntity` · 第 47 行](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/main/java/dev/dubhe/anvilcraft/block/entity/InductionLightBlockEntity.java#L47)

## 接口和参数

| 类型 | 声明 |
| --- | --- |
| `RipeningManager` | [Java](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/main/java/dev/dubhe/anvilcraft/api/RipeningManager.java) |
| `SpawningManager` | [Java](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/main/java/dev/dubhe/anvilcraft/api/SpawningManager.java) |
| `IBrokenCrystalsBudding` | [Java](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/main/java/dev/dubhe/anvilcraft/api/block/IBrokenCrystalsBudding.java) |

<!-- source-guide -->
