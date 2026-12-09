# Dimensions, Damage, Sound Sets & Data Maps

A dimension definition references a dimension type and a generator. Data pack dimensions take effect during world creation. Test changes in a new world.

## `dimension`

File path: `data/anvilcraft/dimension/overworld_like.json`.

```json
{
  "type": "minecraft:overworld",
  "generator": {
    "type": "minecraft:noise",
    "biome_source": {
      "type": "anvilcraft:vanilla_overworld"
    },
    "settings": "minecraft:overworld"
  }
}
```

[Full resource file](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/main/resources/data/anvilcraft/dimension/overworld_like.json)

| Root Field Used in This File | Value Type in Example | Meaning |
| --- | --- | --- |
| `type` | String | Registered ID selecting the sub-format |
| `generator` | Object | Chunk generator for this dimension |

## `dimension_type`

File path: `data/anvilcraft/dimension_type/void_planet.json`.

```json
{
  "ambient_light": 0.0,
  "attributes": {
    "minecraft:audio/ambient_sounds": {
      "mood": {
        "block_search_extent": 8,
        "offset": 2.0,
        "sound": "minecraft:ambient.cave",
        "tick_delay": 6000
      }
    },
    "minecraft:audio/background_music": {
      "creative": {
        "max_delay": 24000,
        "min_delay": 12000,
        "sound": "minecraft:music.creative"
      },
      "default": {
        "max_delay": 24000,
        "min_delay": 12000,
        "sound": "minecraft:music.game"
      }
    },
    "minecraft:gameplay/bed_rule": {
      "can_set_spawn": "never",
      "can_sleep": "never",
      "destroy_on_use": true
    },
    "minecraft:gameplay/respawn_anchor_works": false,
    "minecraft:gameplay/straw_bed_rule": {
      "can_set_spawn": "never",
      "can_sleep": "never",
      "destroy_on_use": true
    },
    "minecraft:visual/ambient_light_color": "#3f473f",
    "minecraft:visual/fog_color": "#1c2026",
    "minecraft:visual/sky_color": "#000000",
    "minecraft:visual/sky_light_color": "#ac60cd",
    "minecraft:visual/sky_light_factor": 0.0,
    "minecraft:gameplay/can_start_raid": false,
    "minecraft:gameplay/can_pillager_patrol_spawn": false
  },
  "coordinate_scale": 1.0,
  "default_clock": "minecraft:overworld",
  "has_ceiling": false,
  "has_ender_dragon_fight": false,
  "has_fixed_time": true,
  "has_skylight": true,
  "height": 384,
  "infiniburn": "#minecraft:infiniburn_end",
  "logical_height": 384,
  "min_y": -64,
  "monster_spawn_block_light_limit": 0,
  "monster_spawn_light_level": 0,
  "skybox": "end",
  "timelines": "#minecraft:universal"
}
```

[Full resource file](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/main/resources/data/anvilcraft/dimension_type/void_planet.json)

| Root Field Used in This File | Value Type in Example | Meaning |
| --- | --- | --- |
| `ambient_light` | Number | Read according to the resource ID definition above |
| `attributes` | Object | Read according to the resource ID definition above |
| `coordinate_scale` | Number | Read according to the resource ID definition above |
| `default_clock` | String | Read according to the resource ID definition above |
| `has_ceiling` | Boolean | Read according to the resource ID definition above |
| `has_ender_dragon_fight` | Boolean | Read according to the resource ID definition above |
| `has_fixed_time` | Boolean | Read according to the resource ID definition above |
| `has_skylight` | Boolean | Read according to the resource ID definition above |
| `height` | Integer | Fountain height condition |
| `infiniburn` | String | Read according to the resource ID definition above |
| `logical_height` | Integer | Read according to the resource ID definition above |
| `min_y` | Integer | Read according to the resource ID definition above |
| `monster_spawn_block_light_limit` | Integer | Read according to the resource ID definition above |
| `monster_spawn_light_level` | Integer | Read according to the resource ID definition above |
| `skybox` | String | Read according to the resource ID definition above |
| `timelines` | String | Read according to the resource ID definition above |

## `damage_type`

File path: `data/anvilcraft/damage_type/planetary_collapse.json`.

```json
{
  "exhaustion": 0.0,
  "message_id": "anvilcraft.planetary_collapse",
  "scaling": "never"
}
```

[Full resource file](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/generated/resources/data/anvilcraft/damage_type/planetary_collapse.json)

| Root Field Used in This File | Value Type in Example | Meaning |
| --- | --- | --- |
| `exhaustion` | Number | Hunger exhaustion when dealing damage |
| `message_id` | String | Death message translation key suffix |
| `scaling` | String | Difficulty scaling mode |

## `block_sound_set` and Furnace Fuel Changes

Minecraft 26.4 exposes block sound sets as the data-driven registry `block_sound_set` under `data/<namespace>/block_sound_set/<name>.json`.

```json
{
  "break_sound": "minecraft:block.anvil.break",
  "fall_sound": "minecraft:block.anvil.fall",
  "hit_sound": "minecraft:block.anvil.hit",
  "pitch": 0.45,
  "place_sound": "minecraft:block.anvil.place",
  "step_sound": "minecraft:block.anvil.step",
  "volume": 0.55
}
```

[Full resource file](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/generated/resources/data/anvilcraft/block_sound_set/giant_anvil.json) · [ModBlockSoundSets.java](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/main/java/dev/dubhe/anvilcraft/init/block/ModBlockSoundSets.java)

In addition, Minecraft 26.4 and NeoForge remove the `neoforge:furnace_fuels` item data map; mod furnace fuels are now declared on item properties via `Item.Properties#cookingFuel`.

## Fluid Temperature Data Map

Declare fluid temperatures in Kelvin inside the `values` object of `data/neoforge/data_maps/fluid/fluid_temperatures.json`.

```json
{
  "values": {
    "anvilcraft:melt_gem": {
      "temperature": 1300
    }
  }
}
```

[Full resource file](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/generated/resources/data/neoforge/data_maps/fluid/fluid_temperatures.json) · [ModDataMapProvider.java](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/main/java/dev/dubhe/anvilcraft/data/provider/ModDataMapProvider.java)
