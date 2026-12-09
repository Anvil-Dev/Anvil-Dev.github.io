# Accelerating Growth or Suppressing Spawning in a Dimension

Ripening state is managed per dimension; triggering the same position repeatedly may hit the same-tick deduplication logic. Suppression zones for induction lights are maintained by snapshots of registered block entities.

For [`IBrokenCrystalsBudding`](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/main/java/dev/dubhe/anvilcraft/api/block/IBrokenCrystalsBudding.java), the built-in mixin covers only vanilla `BuddingAmethystBlock` by default; non-amethyst blocks without custom budding logic run 5 random ticks by default.

## Example in Source

- [`InductionLightBlockEntity` · Line 47](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/main/java/dev/dubhe/anvilcraft/block/entity/InductionLightBlockEntity.java#L47)

## Interfaces and Parameters

| Type | Declaration |
| --- | --- |
| `RipeningManager` | [Java](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/main/java/dev/dubhe/anvilcraft/api/RipeningManager.java) |
| `SpawningManager` | [Java](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/main/java/dev/dubhe/anvilcraft/api/SpawningManager.java) |
| `IBrokenCrystalsBudding` | [Java](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/main/java/dev/dubhe/anvilcraft/api/block/IBrokenCrystalsBudding.java) |

<!-- source-guide -->
