# AmuletEvent

When an add-on equipment slot wants to participate in amulet scanning, first call `pass()` for supported entities in `EntityCheck`, then yield candidate items with `provide(stack)` in `Find`. `EntityCheck` fails by default, in which case the manager returns `null`; if it passes without finding any amulets, an empty list is returned.

Containers with nested items can unpack their contents in `ProcessFound`; canceling only discards the current candidate. Once one or more stacks are provided, the manager keeps only stacks with the `AMULET` component and no longer uses the outer stack automatically. `ModifyRaffleProbability` runs after a failed draw; listeners receive the original probability plus 10, clamped to `0`–`100`, affecting the next draw. [Amulet lookup & draw](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/main/java/dev/dubhe/anvilcraft/api/amulet/AmuletManager.java)

| Event Type | Construction Site |
| --- | --- |
| `AmuletEvent` | No direct construction call site under this name in this commit |
| `AmuletEvent.Find` | [`AmuletManager:84`](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/main/java/dev/dubhe/anvilcraft/api/amulet/AmuletManager.java#L84) |
| `AmuletEvent.ProcessFound` | [`AmuletManager:93`](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/main/java/dev/dubhe/anvilcraft/api/amulet/AmuletManager.java#L93) |
| `AmuletEvent.ModifyRaffleProbability` | [`AmuletManager:205`](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/main/java/dev/dubhe/anvilcraft/api/amulet/AmuletManager.java#L205) |
| `AmuletEvent.EntityCheck` | [`AmuletManager:80`](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/main/java/dev/dubhe/anvilcraft/api/amulet/AmuletManager.java#L80) |
