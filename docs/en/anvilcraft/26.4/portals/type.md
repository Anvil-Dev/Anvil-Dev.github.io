# Constructing Portal Types from Block IDs

`PortalType` stores both the registry ID and the `Portal` implementation. When constructed from data, it queries the block registry; the registered block must implement `Portal`, otherwise construction fails. Serialization passes the ID.

## Example in Source

- [`EntityMixin` · Line 349](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/main/java/dev/dubhe/anvilcraft/mixin/EntityMixin.java#L349)
- [`PortalConversionRecipe` · Line 45](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/main/java/dev/dubhe/anvilcraft/recipe/PortalConversionRecipe.java#L45)

## Interfaces and Parameters

| Type | Declaration |
| --- | --- |
| `PortalType` | [Java](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/main/java/dev/dubhe/anvilcraft/api/portal/PortalType.java) |

<!-- source-guide -->
