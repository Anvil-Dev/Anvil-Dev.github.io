# 附加喷流行为

生成检查、燃料和方块操作在服务端执行。需要视觉反馈时使用客户端粒子回调，保持客户端类与服务端逻辑分开加载。

## 源码中的用例

- [`PlasmaJetHooks` · 第 58 行](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/main/java/dev/dubhe/anvilcraft/api/plasma/PlasmaJetHooks.java#L58)
- [`PlasmaJetsBlock` · 第 81 行](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/main/java/dev/dubhe/anvilcraft/block/special/PlasmaJetsBlock.java#L81)
- [`ModHeaterInfos` · 第 95 行](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/main/java/dev/dubhe/anvilcraft/init/ModHeaterInfos.java#L95)
- [`ModBlockEntities` · 第 485 行](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/main/java/dev/dubhe/anvilcraft/init/block/ModBlockEntities.java#L485)

## 接口和参数

| 类型 | 声明 |
| --- | --- |
| `PlasmaJetBehavior` | [Java](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/main/java/dev/dubhe/anvilcraft/api/plasma/PlasmaJetBehavior.java) |
| `PlasmaJetsBlockEntity` | [Java](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/main/java/dev/dubhe/anvilcraft/block/entity/PlasmaJetsBlockEntity.java) |

<!-- source-guide -->
