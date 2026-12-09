# Mob Transformation

Select one or more transformation results for an entity type, with optional extra conditions on entity tag data.

Create `data/example/recipe/mob_transform/example.json` in your data pack. The game selects the serializer by `type`. The recipe ID for this file is `example:mob_transform/example`.

## Recipe Example

```json
{
  "type": "anvilcraft:mob_transform",
  "input": "minecraft:allay",
  "results": [
    {
      "probability": 1.0,
      "result_entity_type": "minecraft:vex"
    }
  ]
}
```

[Built-in recipe source](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/generated/resources/data/anvilcraft/recipe/mob_transform/allay.json)

## Fields & Values

Set the required `type` field on the root object to `anvilcraft:mob_transform`.

| Field | JSON Type or Codec | Required & Default | Purpose |
| --- | --- | --- | --- |
| `input` | Entity type ID | Required | Input entity to match [Declaration](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/main/java/dev/dubhe/anvilcraft/recipe/transform/MobTransformRecipe.java#L53) |
| `results` | `TransformResult.CODEC` array | Required | Result list used for each output [Declaration](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/main/java/dev/dubhe/anvilcraft/recipe/transform/MobTransformRecipe.java#L57) |
| `tag_predicates` | `NumericTagValuePredicate.CODEC` array | Optional, default `[]` | Extra checks on entity data before transformation [Declaration](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/main/java/dev/dubhe/anvilcraft/recipe/transform/MobTransformRecipe.java#L61) |
| `tag_modifications` | `TagModification.CODEC` array | Optional, default `[]` | Modifications applied to entity data during transformation [Declaration](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/main/java/dev/dubhe/anvilcraft/recipe/transform/MobTransformRecipe.java#L65) |
| `transform_options` | `TransformOptions.CODEC` array | Optional, default `[]` | Options enabled during transformation [Declaration](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/main/java/dev/dubhe/anvilcraft/recipe/transform/MobTransformRecipe.java#L69) |

### TransformResult

| Field | JSON Type or Codec | Required & Default | Purpose |
| --- | --- | --- | --- |
| `result_entity_type` | Entity type ID | Required | Resulting entity type [Declaration](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/main/java/dev/dubhe/anvilcraft/recipe/transform/TransformResult.java#L15) |
| `probability` | Number | Required | Probability of selecting this result [Declaration](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/main/java/dev/dubhe/anvilcraft/recipe/transform/TransformResult.java#L18) |

### NumericTagValuePredicate

| Field | JSON Type or Codec | Required & Default | Purpose |
| --- | --- | --- | --- |
| `tagKeyPath` | String | Required | Target numeric tag path [Declaration](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/main/java/dev/dubhe/anvilcraft/recipe/transform/NumericTagValuePredicate.java#L27) |
| `requirement` | `ValueFunction.CODEC` | Required | Comparison operation [Declaration](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/main/java/dev/dubhe/anvilcraft/recipe/transform/NumericTagValuePredicate.java#L28) |
| `expected` | Long integer | Required | Integer to compare against [Declaration](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/main/java/dev/dubhe/anvilcraft/recipe/transform/NumericTagValuePredicate.java#L29) |

### TagModification

| Field | JSON Type or Codec | Required & Default | Purpose |
| --- | --- | --- | --- |
| `path` | String | Required | Data path to modify [Declaration](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/main/java/dev/dubhe/anvilcraft/recipe/transform/TagModification.java#L31) |
| `op` | `ModifyOperation.CODEC` | Required | Modification operation to perform [Declaration](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/main/java/dev/dubhe/anvilcraft/recipe/transform/TagModification.java#L32) |
| `index` | Integer | Optional | Step or list index [Declaration](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/main/java/dev/dubhe/anvilcraft/recipe/transform/TagModification.java#L34) |
| `tag` | String | Required | Tag content to write [Declaration](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/main/java/dev/dubhe/anvilcraft/recipe/transform/TagModification.java#L36) |

[Recipe implementation & matching rules](https://github.com/Anvil-Dev/AnvilCraft/blob/47f408cf990a7c62ebd2bd7431938f7bba314392/src/main/java/dev/dubhe/anvilcraft/recipe/transform/MobTransformRecipe.java)
