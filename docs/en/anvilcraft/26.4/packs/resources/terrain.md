# Worldgen and Dimensions

When modifying lunar ore veins or terrain, distinguish between feature definitions, placed features, and dimension references. `worldgen/feature` describes what to generate (flat schema in 26.4 without the `config` wrapper), while placed features specify attempt counts, height, and spatial filters.

## `biome`

File path: `data/anvilcraft/worldgen/biome/mun.json`.

```json
{
  "carvers": [],
  "downfall": 0.0,
  "effects": {
    "water_color": "#3f76e4"
  },
  "features": [
    [],
    [],
    [],
    [],
    [],
    [],
    [
      "anvilcraft:mun_deepslate_iron_ore",
      "anvilcraft:mun_deepslate_titanium_ore"
    ],
    [],
    [],
    [],
    []
  ],
  "has_precipitation": false,
  "temperature": 0.5,
  "attributes": {
    "minecraft:visual/fog_color": "#000000",
    "minecraft:visual/sky_color": "#000000",
    "minecraft:visual/water_fog_color": "#050533",
    "minecraft:audio/ambient_sounds": {
      "mood": {
        "block_search_extent": 8,
        "offset": 2.0,
        "sound": "minecraft:ambient.cave",
        "tick_delay": 6000
      }
    }
  }
}
```

[Full resource file](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/main/resources/data/anvilcraft/worldgen/biome/mun.json)

| Root Field Used in This File | Value Type in Example | Meaning |
| --- | --- | --- |
| `carvers` | Array | Read according to the resource ID definition above |
| `downfall` | Number | Read according to the resource ID definition above |
| `effects` | Object | Read according to the resource ID definition above |
| `features` | Array | Read according to the resource ID definition above |
| `has_precipitation` | Boolean | Read according to the resource ID definition above |
| `temperature` | Number | Temperature parameter |
| `attributes` | Object | Read according to the resource ID definition above |

## `feature`

File path: `data/anvilcraft/worldgen/feature/mun_deepslate_iron_ore.json`.

```json
{
  "type": "minecraft:ore",
  "discard_chance_on_air_exposure": 0.0,
  "size": 9,
  "targets": [
    {
      "state": "minecraft:deepslate_iron_ore",
      "target": {
        "predicate_type": "minecraft:tag_match",
        "tag": "minecraft:deepslate_ore_replaceables"
      }
    }
  ]
}
```

[Full resource file](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/main/resources/data/anvilcraft/worldgen/feature/mun_deepslate_iron_ore.json)

| Root Field Used in This File | Value Type in Example | Meaning |
| --- | --- | --- |
| `type` | String | Registered ID selecting the sub-format |
| `discard_chance_on_air_exposure` | Number | Discard chance when exposed to air |
| `size` | Integer | Vein size |
| `targets` | Array | Target block states and replacement predicate pairs |

## `placed_feature`

File path: `data/anvilcraft/worldgen/placed_feature/mun_deepslate_iron_ore.json`.

```json
{
  "feature": "anvilcraft:mun_deepslate_iron_ore",
  "placement": [
    {
      "type": "minecraft:count",
      "count": 40
    },
    {
      "type": "minecraft:in_square"
    },
    {
      "type": "minecraft:height_range",
      "height": {
        "type": "minecraft:uniform",
        "max_inclusive": {
          "absolute": 40
        },
        "min_inclusive": {
          "absolute": -64
        }
      }
    },
    {
      "type": "minecraft:biome"
    }
  ]
}
```

[Full resource file](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/main/resources/data/anvilcraft/worldgen/placed_feature/mun_deepslate_iron_ore.json)

| Root Field Used in This File | Value Type in Example | Meaning |
| --- | --- | --- |
| `feature` | String | Referenced feature ID |
| `placement` | Array | Position filters or repeaters executed in order |

## `noise`

File path: `data/anvilcraft/worldgen/noise/crater_cell.json`.

```json
{
  "base_amplitude": 0.9494731054427981,
  "base_octave": 0,
  "octave_count": 2
}
```

[Full resource file](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/main/resources/data/anvilcraft/worldgen/noise/crater_cell.json)

| Root Field Used in This File | Value Type in Example | Meaning |
| --- | --- | --- |
| `base_amplitude` | Number | Base noise amplitude |
| `base_octave` | Integer | First sampled octave |
| `octave_count` | Integer | Number of octaves |

## `noise_settings`

File path: `data/anvilcraft/worldgen/noise_settings/mun.json`.

```json
{
  "default_fluid": "minecraft:air",
  "disable_mob_generation": true,
  "legacy_random_source": false,
  "material_rule": {
    "type": "minecraft:sequence",
    "sequence": [
      {
        "type": "minecraft:condition",
        "if_true": {
          "type": "minecraft:vertical_gradient",
          "false_at_and_above": {
            "above_bottom": 2
          },
          "random_name": "anvilcraft:mun_bedrock_floor",
          "true_at_and_below": {
            "above_bottom": 0
          }
        },
        "then_run": {
          "type": "minecraft:block",
          "result_state": "minecraft:bedrock"
        }
      },
      {
        "type": "minecraft:condition",
        "if_true": {
          "type": "minecraft:vertical_gradient",
          "false_at_and_above": {
            "absolute": 45
          },
          "random_name": "minecraft:deepslate",
          "true_at_and_below": {
            "absolute": 37
          }
        },
        "then_run": {
          "type": "minecraft:block",
          "result_state": "minecraft:deepslate"
        }
      },
      {
        "type": "minecraft:condition",
        "if_true": {
          "type": "minecraft:stone_depth",
          "add_surface_depth": true,
          "offset": 0,
          "secondary_depth_range": 4,
          "surface_type": "floor"
        },
        "then_run": {
          "type": "minecraft:block",
          "result_state": "anvilcraft:lunar_soil"
        }
      },
      {
        "type": "minecraft:block",
        "result_state": "anvilcraft:lunar_rock"
      }
    ]
  },
  "noise": {
    "height": 384,
    "min_y": -64
  },
  "noise_router": {
    "chunk_surface_level": {
      "type": "minecraft:add",
      "left": {
        "type": "minecraft:mul",
        "left": 65536.0,
        "right": 32768.0
      },
      "right": -1.0
    },
    "continents": 0.0,
    "depth": 0.0,
    "erosion": 0.0,
    "final_density": {
      "type": "minecraft:upscale",
      "input": {
        "type": "minecraft:add",
        "left": {
          "type": "minecraft:add",
          "left": {
            "type": "minecraft:gradient",
            "axis": "y",
            "from_coordinate": 40,
            "from_value": 1.0,
            "to_coordinate": 80,
            "to_value": -1.0
          },
          "right": {
            "type": "minecraft:mul",
            "left": 0.1,
            "right": {
              "type": "minecraft:noise",
              "noise": "anvilcraft:mun_base",
              "xz_scale": 1.0,
              "y_scale": 0.0
            }
          }
        },
        "right": {
          "type": "minecraft:mul",
          "left": {
            "type": "anvilcraft:crater",
            "layers": [
              {
                "bowl_depth": 0.5,
                "cell_size": 384,
                "max_radius": 150.0,
                "min_radius": 80.0,
                "rim_height": 0.5,
                "rim_width": 12.0
              },
              {
                "bowl_depth": 0.45,
                "cell_size": 192,
                "max_radius": 72.0,
                "min_radius": 32.0,
                "rim_height": 0.55,
                "rim_width": 7.0
              },
              {
                "bowl_depth": 0.2,
                "cell_size": 64,
                "max_radius": 18.0,
                "min_radius": 6.0,
                "rim_height": 0.15,
                "rim_width": 3.0
              }
            ],
            "noise": "anvilcraft:crater_cell"
          },
          "right": {
            "type": "minecraft:mul",
            "left": {
              "type": "minecraft:gradient",
              "axis": "y",
              "from_coordinate": 0,
              "from_value": 0.0,
              "to_coordinate": 30,
              "to_value": 1.0
            },
            "right": {
              "type": "minecraft:gradient",
              "axis": "y",
              "from_coordinate": 30,
              "from_value": 1.0,
              "to_coordinate": 160,
              "to_value": 0.0
            }
          }
        }
      },
      "x": {
        "cell_size": 4,
        "mode": "interpolate_linear"
      },
      "y": {
        "cell_size": 8,
        "mode": "interpolate_linear"
      },
      "z": {
        "cell_size": 4,
        "mode": "interpolate_linear"
      }
    },
    "ridges": 0.0,
    "temperature": 0.0,
    "vegetation": 0.0
  },
  "sea_level": -64,
  "spawn_target": []
}
```

[Full resource file](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/main/resources/data/anvilcraft/worldgen/noise_settings/mun.json)

| Root Field Used in This File | Value Type in Example | Meaning |
| --- | --- | --- |
| `default_fluid` | String | Default fluid state |
| `disable_mob_generation` | Boolean | Read according to the resource ID definition above |
| `legacy_random_source` | Boolean | Read according to the resource ID definition above |
| `material_rule` | Object | Surface and rock material replacement rule |
| `noise` | Object | Height bounds parameters |
| `noise_router` | Object | Read according to the resource ID definition above |
| `sea_level` | Integer | Read according to the resource ID definition above |
| `spawn_target` | Array | Read according to the resource ID definition above |

## `structure`

File path: `data/anvilcraft/worldgen/structure/small_monolith.json`.

```json
{
  "type": "minecraft:jigsaw",
  "start_pool": "anvilcraft:small_monolith_pool",
  "size": 1,
  "max_distance_from_center": 80,
  "biomes": "#minecraft:is_savanna",
  "step": "surface_structures",
  "terrain_adaptation": "beard_thin",
  "start_height": {
    "absolute": 0
  },
  "project_start_to_heightmap": "WORLD_SURFACE_WG",
  "spawn_overrides": {},
  "use_expansion_hack": false
}
```

[Full resource file](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/main/resources/data/anvilcraft/worldgen/structure/small_monolith.json)

| Root Field Used in This File | Value Type in Example | Meaning |
| --- | --- | --- |
| `type` | String | Registered ID selecting the sub-format |
| `start_pool` | String | Read according to the resource ID definition above |
| `size` | Integer | Size |
| `max_distance_from_center` | Integer | Read according to the resource ID definition above |
| `biomes` | String | Read according to the resource ID definition above |
| `step` | String | Resource generation step |
| `terrain_adaptation` | String | Read according to the resource ID definition above |
| `start_height` | Object | Read according to the resource ID definition above |
| `project_start_to_heightmap` | String | Read according to the resource ID definition above |
| `spawn_overrides` | Object | Read according to the resource ID definition above |
| `use_expansion_hack` | Boolean | Read according to the resource ID definition above |

## `structure_set`

File path: `data/anvilcraft/worldgen/structure_set/small_monolith.json`.

```json
{
  "structures": [
    {
      "structure": "anvilcraft:small_monolith",
      "weight": 1
    }
  ],
  "placement": {
    "type": "minecraft:random_spread",
    "salt": 1725764832,
    "spacing": 48,
    "separation": 24
  }
}
```

[Full resource file](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/main/resources/data/anvilcraft/worldgen/structure_set/small_monolith.json)

| Root Field Used in This File | Value Type in Example | Meaning |
| --- | --- | --- |
| `structures` | Array | Candidate structures and weights |
| `placement` | Object | Position filters or repeaters executed in order |

## `template_pool`

File path: `data/anvilcraft/worldgen/template_pool/the_monolith_pool.json`.

```json
{
  "fallback": "minecraft:empty",
  "elements": [
    {
      "weight": 1,
      "element": {
        "element_type": "minecraft:single_pool_element",
        "location": "anvilcraft:the_monolith",
        "processors": "minecraft:empty",
        "projection": "rigid"
      }
    }
  ]
}
```

[Full resource file](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/main/resources/data/anvilcraft/worldgen/template_pool/the_monolith_pool.json)

| Root Field Used in This File | Value Type in Example | Meaning |
| --- | --- | --- |
| `fallback` | String | Fallback template pool ID |
| `elements` | Array | Weighted entries of the template pool |

## Crater Density Function

The custom density function for lunar terrain also configures the following parameters.

| Field | JSON Type or Codec | Required & Default | Purpose |
| --- | --- | --- | --- |
| `noise` | `NormalNoise.CODEC` | Required | Noise sampler used [Declaration](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/main/java/dev/dubhe/anvilcraft/worldgen/CraterDensityFunction.java#L40) |
| `layers` | `Layer.CODEC` array | Required | Terrain sampling layer count [Declaration](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/main/java/dev/dubhe/anvilcraft/worldgen/CraterDensityFunction.java#L41) |
| `cell_size` | Integer | Required | Noise sampling cell size [Declaration](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/main/java/dev/dubhe/anvilcraft/worldgen/CraterDensityFunction.java#L80) |
| `min_radius` | Number | Required | Minimum crater radius [Declaration](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/main/java/dev/dubhe/anvilcraft/worldgen/CraterDensityFunction.java#L81) |
| `max_radius` | Number | Required | Maximum crater radius [Declaration](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/main/java/dev/dubhe/anvilcraft/worldgen/CraterDensityFunction.java#L82) |
| `rim_height` | Number | Required | Crater rim height [Declaration](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/main/java/dev/dubhe/anvilcraft/worldgen/CraterDensityFunction.java#L83) |
| `bowl_depth` | Number | Required | Crater bowl depth [Declaration](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/main/java/dev/dubhe/anvilcraft/worldgen/CraterDensityFunction.java#L84) |
| `rim_width` | Number | Required | Crater rim width [Declaration](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/main/java/dev/dubhe/anvilcraft/worldgen/CraterDensityFunction.java#L85) |
