# Transferring Energy to Adjacent Blocks via Capabilities

Queries the target block's energy capability from a given direction. Calling `insertEnergy` attempts immediate insertion without returning the amount accepted; when you need to settle remaining energy, use the capability's return value directly.

## Example in Source

- [`CapabilitiesEventListener` · Line 288](https://github.com/Anvil-Dev/AnvilCraft/blob/72f78afaed4762c1c56ededbdb4d2608281513a3/src/main/java/dev/dubhe/anvilcraft/event/CapabilitiesEventListener.java#L288)

## Interfaces and Parameters

| Type | Declaration |
| --- | --- |
| `EnergyHelper` | [Java](https://github.com/Anvil-Dev/AnvilCraft/blob/72f78afaed4762c1c56ededbdb4d2608281513a3/src/main/java/dev/dubhe/anvilcraft/api/energy/EnergyHelper.java) |
| `ItemFEStorage` | [Java](https://github.com/Anvil-Dev/AnvilCraft/blob/72f78afaed4762c1c56ededbdb4d2608281513a3/src/main/java/dev/dubhe/anvilcraft/api/energy/ItemFEStorage.java) |
| `IEnergyHandlerHolder` | [Java](https://github.com/Anvil-Dev/AnvilCraft/blob/72f78afaed4762c1c56ededbdb4d2608281513a3/src/main/java/dev/dubhe/anvilcraft/api/energy/IEnergyHandlerHolder.java) |
