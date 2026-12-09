# 世界生成与维度

修改月球的矿脉或地形时要区分地物定义、放置规则与维度引用。`worldgen/feature` 描述生成内容（26.4 起使用扁平结构代替 `configured_feature` 的 `config` 包装），放置地物指定尝试次数、高度和空间筛选。

## `biome`

路径 `data/anvilcraft/worldgen/biome/mun.json`。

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

[完整资源文件](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/main/resources/data/anvilcraft/worldgen/biome/mun.json)

| 此文件使用的根字段 | 样例中的值类型 | 含义 |
| --- | --- | --- |
| `carvers` | 数组 | 按上方资源 ID 的定义读取 |
| `downfall` | 数值 | 按上方资源 ID 的定义读取 |
| `effects` | 对象 | 按上方资源 ID 的定义读取 |
| `features` | 数组 | 按上方资源 ID 的定义读取 |
| `has_precipitation` | 布尔值 | 按上方资源 ID 的定义读取 |
| `temperature` | 数值 | 温度参数 |
| `attributes` | 对象 | 按上方资源 ID 的定义读取 |

## `feature`

路径 `data/anvilcraft/worldgen/feature/mun_deepslate_iron_ore.json`。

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

[完整资源文件](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/main/resources/data/anvilcraft/worldgen/feature/mun_deepslate_iron_ore.json)

| 此文件使用的根字段 | 样例中的值类型 | 含义 |
| --- | --- | --- |
| `type` | 字符串 | 选择子格式的注册 ID |
| `discard_chance_on_air_exposure` | 数值 | 暴露在空气中时的丢弃概率 |
| `size` | 整数 | 矿脉大小 |
| `targets` | 数组 | 目标方块状态与替换谓词列表 |

## `placed_feature`

路径 `data/anvilcraft/worldgen/placed_feature/mun_deepslate_iron_ore.json`。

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

[完整资源文件](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/main/resources/data/anvilcraft/worldgen/placed_feature/mun_deepslate_iron_ore.json)

| 此文件使用的根字段 | 样例中的值类型 | 含义 |
| --- | --- | --- |
| `feature` | 字符串 | 引用的地物 ID |
| `placement` | 数组 | 按顺序执行的位置筛选或重复操作 |

## `noise`

路径 `data/anvilcraft/worldgen/noise/crater_cell.json`。

```json
{
  "base_amplitude": 0.9494731054427981,
  "base_octave": 0,
  "octave_count": 2
}
```

[完整资源文件](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/main/resources/data/anvilcraft/worldgen/noise/crater_cell.json)

| 此文件使用的根字段 | 样例中的值类型 | 含义 |
| --- | --- | --- |
| `base_amplitude` | 数值 | 基础振幅 |
| `base_octave` | 整数 | 起始八度 |
| `octave_count` | 整数 | 八度数量 |

## `noise_settings`

路径 `data/anvilcraft/worldgen/noise_settings/mun.json`。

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

[完整资源文件](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/main/resources/data/anvilcraft/worldgen/noise_settings/mun.json)

| 此文件使用的根字段 | 样例中的值类型 | 含义 |
| --- | --- | --- |
| `default_fluid` | 字符串 | 默认流体状态 |
| `disable_mob_generation` | 布尔值 | 按上方资源 ID 的定义读取 |
| `legacy_random_source` | 布尔值 | 按上方资源 ID 的定义读取 |
| `material_rule` | 对象 | 地表与岩石材质替换规则 |
| `noise` | 对象 | 高度区间参数 |
| `noise_router` | 对象 | 按上方资源 ID 的定义读取 |
| `sea_level` | 整数 | 按上方资源 ID 的定义读取 |
| `spawn_target` | 数组 | 按上方资源 ID 的定义读取 |

## `structure`

路径 `data/anvilcraft/worldgen/structure/small_monolith.json`。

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

[完整资源文件](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/main/resources/data/anvilcraft/worldgen/structure/small_monolith.json)

| 此文件使用的根字段 | 样例中的值类型 | 含义 |
| --- | --- | --- |
| `type` | 字符串 | 选择子格式的注册 ID |
| `start_pool` | 字符串 | 按上方资源 ID 的定义读取 |
| `size` | 整数 | 尺寸 |
| `max_distance_from_center` | 整数 | 按上方资源 ID 的定义读取 |
| `biomes` | 字符串 | 按上方资源 ID 的定义读取 |
| `step` | 字符串 | 资源生成步长 |
| `terrain_adaptation` | 字符串 | 按上方资源 ID 的定义读取 |
| `start_height` | 对象 | 按上方资源 ID 的定义读取 |
| `project_start_to_heightmap` | 字符串 | 按上方资源 ID 的定义读取 |
| `spawn_overrides` | 对象 | 按上方资源 ID 的定义读取 |
| `use_expansion_hack` | 布尔值 | 按上方资源 ID 的定义读取 |

## `structure_set`

路径 `data/anvilcraft/worldgen/structure_set/small_monolith.json`。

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

[完整资源文件](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/main/resources/data/anvilcraft/worldgen/structure_set/small_monolith.json)

| 此文件使用的根字段 | 样例中的值类型 | 含义 |
| --- | --- | --- |
| `structures` | 数组 | 候选结构及权重 |
| `placement` | 对象 | 按顺序执行的位置筛选或重复操作 |

## `template_pool`

路径 `data/anvilcraft/worldgen/template_pool/the_monolith_pool.json`。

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

[完整资源文件](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/main/resources/data/anvilcraft/worldgen/template_pool/the_monolith_pool.json)

| 此文件使用的根字段 | 样例中的值类型 | 含义 |
| --- | --- | --- |
| `fallback` | 字符串 | 备用模板池 ID |
| `elements` | 数组 | 模板池的加权条目 |

## 撞击坑密度函数

月球地形中的自定义密度函数还可配置以下参数。

| 字段 | JSON 类型或解码器 | 必填与默认值 | 用途 |
| --- | --- | --- | --- |
| `noise` | `NormalNoise.CODEC` | 必填 | 使用的噪声采样器 [声明](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/main/java/dev/dubhe/anvilcraft/worldgen/CraterDensityFunction.java#L40) |
| `layers` | `Layer.CODEC`数组 | 必填 | 地形采样层数 [声明](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/main/java/dev/dubhe/anvilcraft/worldgen/CraterDensityFunction.java#L41) |
| `cell_size` | 整数 | 必填 | 噪声采样单元尺寸 [声明](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/main/java/dev/dubhe/anvilcraft/worldgen/CraterDensityFunction.java#L80) |
| `min_radius` | 数值 | 必填 | 最小撞击坑半径 [声明](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/main/java/dev/dubhe/anvilcraft/worldgen/CraterDensityFunction.java#L81) |
| `max_radius` | 数值 | 必填 | 最大撞击坑半径 [声明](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/main/java/dev/dubhe/anvilcraft/worldgen/CraterDensityFunction.java#L82) |
| `rim_height` | 数值 | 必填 | 撞击坑边缘高度 [声明](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/main/java/dev/dubhe/anvilcraft/worldgen/CraterDensityFunction.java#L83) |
| `bowl_depth` | 数值 | 必填 | 坑底深度 [声明](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/main/java/dev/dubhe/anvilcraft/worldgen/CraterDensityFunction.java#L84) |
| `rim_width` | 数值 | 必填 | 撞击坑边缘宽度 [声明](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/main/java/dev/dubhe/anvilcraft/worldgen/CraterDensityFunction.java#L85) |
