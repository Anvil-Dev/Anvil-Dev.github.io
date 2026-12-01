# Maintaining Storage Sources Visible to Terminals

Visible terminal sources are maintained per dimension. Register the main block position once the block entity is ready, and unregister it upon removal or chunk unload so stale positions do not keep appearing in terminal queries.

## Example in Source

- [`StorageBlockEntity` · Line 71](https://github.com/Anvil-Dev/AnvilCraft/blob/72f78afaed4762c1c56ededbdb4d2608281513a3/src/main/java/dev/dubhe/anvilcraft/block/entity/storage/StorageBlockEntity.java#L71)
- [`StorageServerStub` · Line 5333](https://github.com/Anvil-Dev/AnvilCraft/blob/72f78afaed4762c1c56ededbdb4d2608281513a3/src/main/java/dev/dubhe/anvilcraft/rpc/StorageServerStub.java#L5333)

## Interfaces and Parameters

| Type | Declaration |
| --- | --- |
| `TerminalSourceManager` | [Java](https://github.com/Anvil-Dev/AnvilCraft/blob/72f78afaed4762c1c56ededbdb4d2608281513a3/src/main/java/dev/dubhe/anvilcraft/api/TerminalSourceManager.java) |
| `StorageComparatorManager` | [Java](https://github.com/Anvil-Dev/AnvilCraft/blob/72f78afaed4762c1c56ededbdb4d2608281513a3/src/main/java/dev/dubhe/anvilcraft/api/StorageComparatorManager.java) |
