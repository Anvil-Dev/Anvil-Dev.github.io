# Block Models, Sounds, and Fonts

Resource packs override built-in assets by full path. After reloading with F3+T, verify in a minimal test case whether the added assets are referenced by existing blocks, particles, sound events, or fonts.

## `blockstates`

File path: `assets/anvilcraft/blockstates/ruins_block.json`.

```json
{
  "variants": {
    "": {
      "model": "anvilcraft:block/ruins_block"
    }
  }
}
```

[Full resource file](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/resources/assets/anvilcraft/blockstates/ruins_block.json)

| Root Field Used in This File | Value Type in Example | Meaning |
| --- | --- | --- |
| `variants` | Object | Map from block state to model variant |

## `models`

File path: `assets/anvilcraft/models/item/pipe.json`.

```json
{
  "parent": "anvilcraft:block/pipe"
}
```

[Full resource file](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/resources/assets/anvilcraft/models/item/pipe.json)

| Root Field Used in This File | Value Type in Example | Meaning |
| --- | --- | --- |
| `parent` | String | Parent model to inherit from |

## `particles`

File path: `assets/anvilcraft/particles/ionocraft_backpack_exhaust.json`.

```json
{
  "textures": [
    "anvilcraft:anvilon_air"
  ]
}
```

[Full resource file](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/generated/resources/assets/anvilcraft/particles/ionocraft_backpack_exhaust.json)

| Root Field Used in This File | Value Type in Example | Meaning |
| --- | --- | --- |
| `textures` | Array | Texture variables or texture references |

## `font`

File path: `assets/anvilcraft/font/small.json`.

```json
{
  "providers": [
    {
      "type": "bitmap",
      "file": "anvilcraft:font/small.png",
      "height": 6,
      "ascent": 5,
      "chars": [
        "1234567890!?.",
        "ABCDEFGHIJKLM",
        "NOPQRSTUVWXYZ",
        "abcdefghijklm",
        "nopqrstuvwxyz",
        "()[]{}-+=<>:;",
        "'\",_^$%/\\&`| "
      ]
    },
    {
      "type": "bitmap",
      "file": "anvilcraft:font/infinity.png",
      "height": 6,
      "ascent": 5,
      "chars": [
        "∞"
      ]
    }
  ]
}
```

[Full resource file](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/resources/assets/anvilcraft/font/small.json)

| Root Field Used in This File | Value Type in Example | Meaning |
| --- | --- | --- |
| `providers` | Array | Font providers ordered by priority |

## `sounds.json`

File path: `assets/anvilcraft/sounds.json`.

```json
{
  "anvil_hammer_rotate_block": {
    "sounds": [
      {
        "type": "event",
        "name": "block.copper_bulb.turn_on"
      }
    ],
    "subtitle": "subtitles.anvilcraft.anvil_hammer_rotate_block"
  },
  "block.anvilcraft.auto_enchanting_table.use": {
    "sounds": [
      {
        "type": "event",
        "name": "block.enchantment_table.use"
      }
    ],
    "subtitle": "subtitles.anvilcraft.auto_enchanting_table.use"
  },
  "burning_heater": {
    "sounds": [
      "block/furnace/fire_crackle1",
      "block/furnace/fire_crackle2",
      "block/furnace/fire_crackle3",
      "block/furnace/fire_crackle4",
      "block/furnace/fire_crackle5"
    ],
    "subtitle": "subtitles.anvilcraft.burning_heater"
  },
  "giant_anvil_land": {
    "sounds": [
      {
        "type": "event",
        "name": "block.anvil.land"
      }
    ],
    "subtitle": "subtitles.anvilcraft.giant_anvil_land"
  },
  "giant_anvil_resin_shock": {
    "sounds": [
      {
        "type": "event",
        "name": "block.slime_block.break"
      }
    ],
    "subtitle": "subtitles.anvilcraft.giant_anvil_resin_shock"
  },
  "giant_anvil_shock": {
    "sounds": [
      {
        "type": "event",
        "name": "entity.generic.explode"
      }
    ],
    "subtitle": "subtitles.anvilcraft.giant_anvil_shock"
  },
  "music.mun.above_the_mun_dust": {
    "sounds": [
      {
        "name": "anvilcraft:music/mun/above_the_mun_dust",
        "stream": true
      }
    ]
  },
  "music.mun.beyond_the_horizon": {
    "sounds": [
      {
        "name": "anvilcraft:music/mun/beyond_the_horizon",
        "stream": true
      }
    ]
  },
  "music.mun.far_side_glow": {
    "sounds": [
      {
        "name": "anvilcraft:music/mun/far_side_glow",
        "stream": true
      }
    ]
  },
  "music.mun.munlight": {
    "sounds": [
      {
        "name": "anvilcraft:music/mun/munlight",
        "stream": true
      }
    ]
  },
  "neoforge_land": {
    "sounds": [
      {
        "type": "event",
        "name": "entity.fox.ambient"
      }
    ],
    "subtitle": "subtitles.entity.fox.ambient"
  },
  "plasma_jet": {
    "sounds": [
      {
        "type": "event",
        "name": "entity.blaze.burn"
      }
    ],
    "subtitle": "subtitles.anvilcraft.plasma_jet"
  },
  "plasma_jet_lava": {
    "sounds": [
      {
        "type": "event",
        "name": "block.lava.extinguish"
      }
    ],
    "subtitle": "subtitles.anvilcraft.plasma_jet_lava"
  },
  "quenched_out": {
    "sounds": [
      {
        "attenuation_distance": 64,
        "name": "anvilcraft:quenched_out"
      }
    ],
    "subtitle": "subtitles.anvilcraft.quenched_out"
  },
  "smart_block_placer_extend": {
    "sounds": [
      {
        "type": "event",
        "name": "block.piston.extend"
      }
    ],
    "subtitle": "subtitles.anvilcraft.smart_block_placer_extend"
  },
  "smart_block_placer_retract": {
    "sounds": [
      {
        "type": "event",
        "name": "block.piston.contract"
      }
    ],
    "subtitle": "subtitles.anvilcraft.smart_block_placer_retract"
  },
  "tesla_tower_strike": {
    "sounds": [
      "anvilcraft:tesla_tower_strike"
    ],
    "subtitle": "subtitles.anvilcraft.tesla_tower_strike"
  }
}
```

[Full resource file](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/generated/resources/assets/anvilcraft/sounds.json)

| Root Field Used in This File | Value Type in Example | Meaning |
| --- | --- | --- |
| `anvil_hammer_rotate_block` | Object | Read according to the resource ID definition above |
| `block.anvilcraft.auto_enchanting_table.use` | Object | Read according to the resource ID definition above |
| `burning_heater` | Object | Read according to the resource ID definition above |
| `giant_anvil_land` | Object | Read according to the resource ID definition above |
| `giant_anvil_resin_shock` | Object | Read according to the resource ID definition above |
| `giant_anvil_shock` | Object | Read according to the resource ID definition above |
| `music.mun.above_the_mun_dust` | Object | Read according to the resource ID definition above |
| `music.mun.beyond_the_horizon` | Object | Read according to the resource ID definition above |
| `music.mun.far_side_glow` | Object | Read according to the resource ID definition above |
| `music.mun.munlight` | Object | Read according to the resource ID definition above |
| `neoforge_land` | Object | Read according to the resource ID definition above |
| `plasma_jet` | Object | Read according to the resource ID definition above |
| `plasma_jet_lava` | Object | Read according to the resource ID definition above |
| `quenched_out` | Object | Read according to the resource ID definition above |
| `smart_block_placer_extend` | Object | Read according to the resource ID definition above |
| `smart_block_placer_retract` | Object | Read according to the resource ID definition above |
| `tesla_tower_strike` | Object | Read according to the resource ID definition above |

## `items`

File path: `assets/anvilcraft/items/pill.json`.

```json
{
  "model": {
    "type": "minecraft:model",
    "model": "anvilcraft:item/pill",
    "tints": [
      {
        "type": "minecraft:potion",
        "default": 16777215
      }
    ]
  }
}
```

[Full resource file](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/generated/resources/assets/anvilcraft/items/pill.json)

| Root Field Used in This File | Value Type in Example | Meaning |
| --- | --- | --- |
| `model` | Object | Model identifier |

## `equipment`

File path: `assets/anvilcraft/equipment/ionocraft_backpack.json`.

```json
{
  "layers": {
    "humanoid": [
      {
        "texture": "anvilcraft:ionocraft_backpack",
        "use_player_texture": false
      }
    ]
  }
}
```

[Full resource file](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/resources/assets/anvilcraft/equipment/ionocraft_backpack.json)

| Root Field Used in This File | Value Type in Example | Meaning |
| --- | --- | --- |
| `layers` | Object | Overlay |

## `atlases`

File path: `assets/anvilcraft/atlases/laser.json`.

```json
{
  "sources": [
    {
      "type": "minecraft:single",
      "resource": "anvilcraft:laser/beam",
      "sprite": "anvilcraft:laser/beam"
    },
    {
      "type": "minecraft:single",
      "resource": "minecraft:block/white_concrete",
      "sprite": "anvilcraft:laser/solid"
    }
  ]
}
```

[Full resource file](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/resources/assets/anvilcraft/atlases/laser.json)

| Root Field Used in This File | Value Type in Example | Meaning |
| --- | --- | --- |
| `sources` | Array | Read according to the resource ID definition above |

## `post_effect`

File path: `assets/anvilcraft/post_effect/gravitational_lens.json`.

```json
{
  "targets": {
    "lens_out": {}
  },
  "passes": [
    {
      "vertex_shader": "minecraft:core/screenquad",
      "fragment_shader": "anvilcraft:post/gravitational_lens",
      "inputs": [
        {
          "sampler_name": "Diffuse",
          "target": "minecraft:main"
        }
      ],
      "output": "lens_out"
    },
    {
      "vertex_shader": "minecraft:core/screenquad",
      "fragment_shader": "minecraft:post/blit",
      "inputs": [
        {
          "sampler_name": "In",
          "target": "lens_out"
        }
      ],
      "uniforms": {
        "BlitConfig": [
          {
            "name": "ColorModulate",
            "type": "vec4",
            "value": [
              1.0,
              1.0,
              1.0,
              1.0
            ]
          }
        ]
      },
      "output": "minecraft:main"
    }
  ]
}
```

[Full resource file](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/resources/assets/anvilcraft/post_effect/gravitational_lens.json)

| Root Field Used in This File | Value Type in Example | Meaning |
| --- | --- | --- |
| `targets` | Object | Read according to the resource ID definition above |
| `passes` | Array | Read according to the resource ID definition above |
