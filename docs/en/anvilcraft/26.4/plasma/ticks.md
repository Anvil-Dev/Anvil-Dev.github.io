# Attaching Jet Behavior

Spawn checks, fuel, and block operations run on the server. When visual feedback is needed, use client particle callbacks while keeping client classes loaded separately from server logic.

## Example in Source

- [`PlasmaJetHooks` · Line 58](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/main/java/dev/dubhe/anvilcraft/api/plasma/PlasmaJetHooks.java#L58)
- [`PlasmaJetsBlock` · Line 81](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/main/java/dev/dubhe/anvilcraft/block/special/PlasmaJetsBlock.java#L81)
- [`ModHeaterInfos` · Line 95](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/main/java/dev/dubhe/anvilcraft/init/ModHeaterInfos.java#L95)
- [`ModBlockEntities` · Line 485](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/main/java/dev/dubhe/anvilcraft/init/block/ModBlockEntities.java#L485)

## Interfaces and Parameters

| Type | Declaration |
| --- | --- |
| `PlasmaJetBehavior` | [Java](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/main/java/dev/dubhe/anvilcraft/api/plasma/PlasmaJetBehavior.java) |
| `PlasmaJetsBlockEntity` | [Java](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/main/java/dev/dubhe/anvilcraft/block/entity/PlasmaJetsBlockEntity.java) |

<!-- source-guide -->
