# Global Loot Modifiers

When the server reloads, it reads each entry in `loot_modifiers`. The optional integer `priority` defaults to 1000. Higher values run first. Both modifiers supplied by AnvilCraft explicitly set their priority to 0.

Modifier files live at `data/<namespace>/loot_modifiers/<name>.json`. `type` is the implementation ID, and `conditions` is an optional array of loot conditions; omitting it or leaving it empty allows attempting in any context meeting the implementation's requirements. Built-in smelting and disintegration logic is implemented in code.

```json
{
  "type": "anvilcraft:smelting_loot_modifier",
  "priority": 0
}
```

[Full resource file](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/generated/resources/data/anvilcraft/loot_modifiers/smelting_loot_modifier.json)

[ModLootModifiers.java](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/main/java/dev/dubhe/anvilcraft/init/loot/ModLootModifiers.java) · [ModLootItemFunctions.java](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/main/java/dev/dubhe/anvilcraft/init/loot/ModLootItemFunctions.java)
