# Fluid Tags

Path: `data/<namespace>/tags/fluid/<tag_name>.json`. Multiple data packs can append to the same tag.

`values` is required: an array of registry IDs, `#`-prefixed tag references, or entry objects. Optional boolean `replace` defaults to `false`. Object entries use string `id` and optional boolean `required` (default `true`); set `false` when depending on optional mods.

## Built-in Example

```json
{
  "values": []
}
```

[Full resource file](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/generated/resources/data/anvilcraft/tags/fluid/cannot_be_infinite.json)

## Tag Directory

| Tag ID | Built-in File |
| --- | --- |
| `anvilcraft:cannot_be_infinite` | [View entries](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/generated/resources/data/anvilcraft/tags/fluid/cannot_be_infinite.json) |
| `anvilcraft:ignitable` | [View entries](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/generated/resources/data/anvilcraft/tags/fluid/ignitable.json) |
| `anvilcraft:menger_sponge_can_absorb` | [View entries](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/generated/resources/data/anvilcraft/tags/fluid/menger_sponge_can_absorb.json) |
| `c:cement` | [View entries](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/generated/resources/data/c/tags/fluid/cement.json) |
| `c:experience` | [View entries](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/generated/resources/data/c/tags/fluid/experience.json) |
| `c:gaseous` | [View entries](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/generated/resources/data/c/tags/fluid/gaseous.json) |
| `c:lighter_than_air` | [View entries](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/generated/resources/data/c/tags/fluid/lighter_than_air.json) |
| `c:oil` | [View entries](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/generated/resources/data/c/tags/fluid/oil.json) |
| `minecraft:entity_floatable` | [View entries](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/generated/resources/data/minecraft/tags/fluid/entity_floatable.json) |
| `minecraft:swimmable` | [View entries](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/generated/resources/data/minecraft/tags/fluid/swimmable.json) |
