# Supporting Round-Robin Access and High-Capacity Inventories

The round-robin handler chooses which slot to visit first. Read high-capacity inventory counts as `long` values. When inserting or extracting through a `ResourceHandler`, use the amount the operation actually transferred and honor the enclosing transaction's commit or rollback.

## Example in Source

- [`FishTankBlockEntity` · line 227](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/main/java/dev/dubhe/anvilcraft/block/entity/FishTankBlockEntity.java#L229)
- [`CreativeCrateBlockEntity` · line 31](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/main/java/dev/dubhe/anvilcraft/block/entity/CreativeCrateBlockEntity.java#L32)

## Interfaces and Parameters

| Type | Declaration |
| --- | --- |
| `PollableItemHandler` | [Java](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/main/java/dev/dubhe/anvilcraft/api/itemhandler/PollableItemHandler.java) |
| `OverLimitItemHandler` | [Java](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/main/java/dev/dubhe/anvilcraft/api/itemhandler/OverLimitItemHandler.java) |
| `InfinityItemStackHandler` | [Java](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/main/java/dev/dubhe/anvilcraft/api/item/InfinityItemStackHandler.java) |

<!-- source-guide -->
