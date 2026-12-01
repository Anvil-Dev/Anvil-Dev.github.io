# Multiblock Crafting

Describes the input structure with a layered character grid, where each non-empty symbol matches blocks through the mapping table.

Create `data/example/recipe/multiblock/example.json` in your data pack. The game selects the serializer by `type`. The recipe ID for this file is `example:multiblock/example`.

## Recipe Example

```json
{
  "type": "anvilcraft:multiblock",
  "pattern": {
    "grid": [
      [
        "000",
        "000",
        "000"
      ],
      [
        "000",
        "000",
        "000"
      ],
      [
        "000",
        "000",
        "000"
      ]
    ],
    "mapping": {
      "0": {
        "blocks": "#c:storage_blocks/coal"
      }
    }
  },
  "result": {
    "count": 1,
    "id": "minecraft:diamond_block"
  }
}
```

[Built-in recipe source](https://github.com/Anvil-Dev/AnvilCraft/blob/72f78afaed4762c1c56ededbdb4d2608281513a3/src/generated/resources/data/anvilcraft/recipe/multiblock/diamond_block.json)

## Fields & Values

Set the required `type` field on the root object to `anvilcraft:multiblock`.

| Field | JSON Type or Codec | Required & Default | Purpose |
| --- | --- | --- | --- |
| `pattern` | `MultiblockDefinition.CODEC` | Required | Ordered input pattern or structure definition [Declaration](https://github.com/Anvil-Dev/AnvilCraft/blob/72f78afaed4762c1c56ededbdb4d2608281513a3/src/main/java/dev/dubhe/anvilcraft/recipe/multiblock/MultiblockRecipe.java#L203) |
| `result` | Item stack object | Required | Result used after recipe completion [Declaration](https://github.com/Anvil-Dev/AnvilCraft/blob/72f78afaed4762c1c56ededbdb4d2608281513a3/src/main/java/dev/dubhe/anvilcraft/recipe/multiblock/MultiblockRecipe.java#L206) |

[Recipe implementation & matching rules](https://github.com/Anvil-Dev/AnvilCraft/blob/72f78afaed4762c1c56ededbdb4d2608281513a3/src/main/java/dev/dubhe/anvilcraft/recipe/multiblock/MultiblockRecipe.java)
