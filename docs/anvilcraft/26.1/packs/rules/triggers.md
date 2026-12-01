# 进度触发器

在 `data/<命名空间>/advancement/<名称>.json` 的 `criteria` 对象内，每个自命名准则包含 `trigger` 字符串和可选 `conditions` 对象。下列字段表描述对应触发器的 `conditions`。例如检查涌泉建立时，注册 ID 拼写为 `anvilcraft:mineral_fountain_crate`。

## 使用示例

给整合包加一个隐藏进度，在方块放置器成功放下另一个放置器时授予玩家。新建 `data/workshop/advancement/automation/place_a_placer.json`，使用本体的方块谓词匹配目标。省略 `display` 后，进度不会出现在界面里。调试时用 `/advancement revoke @s only workshop:automation/place_a_placer` 清除记录，即可重试。

```json
{
  "criteria": {
    "placer_place_placer": {
      "conditions": {
        "block": {
          "block": "anvilcraft:block_placer"
        }
      },
      "trigger": "anvilcraft:placer_place_block"
    }
  },
  "requirements": [
    [
      "placer_place_placer"
    ]
  ]
}
```

[上游放置器进度](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/generated/resources/data/anvilcraft/advancement/anvilcraft/block_placer.json)

## 类型与字段

### `anvilcraft:placer_place_block`

| 字段 | JSON 类型或解码器 | 必填与默认值 | 用途 |
| --- | --- | --- | --- |
| `player` | `EntityPredicate.ADVANCEMENT_CODEC` | 可省略 | 触发该准则的玩家谓词 [声明](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/PlacerPlaceTrigger.java#L29) |
| `block` | `BlockPredicate.CODEC` | 可省略 | 目标方块的匹配条件 [声明](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/PlacerPlaceTrigger.java#L30) |

[PlacerPlaceTrigger.java](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/PlacerPlaceTrigger.java)

### `anvilcraft:placer_shuttle`

| 字段 | JSON 类型或解码器 | 必填与默认值 | 用途 |
| --- | --- | --- | --- |
| `player` | `ContextAwarePredicate.CODEC` | 可省略 | 触发该准则的玩家谓词 [声明](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/PlacerShuttleTrigger.java#L25) |

[PlacerShuttleTrigger.java](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/PlacerShuttleTrigger.java)

### `anvilcraft:devourer_devour_block`

| 字段 | JSON 类型或解码器 | 必填与默认值 | 用途 |
| --- | --- | --- | --- |
| `player` | `EntityPredicate.ADVANCEMENT_CODEC` | 可省略 | 触发该准则的玩家谓词 [声明](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/DevourerDevourTrigger.java#L27) |
| `block` | `BlockPredicate.CODEC` | 可省略 | 目标方块的匹配条件 [声明](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/DevourerDevourTrigger.java#L28) |

[DevourerDevourTrigger.java](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/DevourerDevourTrigger.java)

### `anvilcraft:lifting_anvil`

| 字段 | JSON 类型或解码器 | 必填与默认值 | 用途 |
| --- | --- | --- | --- |
| `player` | `EntityPredicate.ADVANCEMENT_CODEC` | 可省略 | 触发该准则的玩家谓词 [声明](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/MagnetLiftingAnvilTrigger.java#L26) |

[MagnetLiftingAnvilTrigger.java](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/MagnetLiftingAnvilTrigger.java)

### `anvilcraft:anvil_on_ground`

| 字段 | JSON 类型或解码器 | 必填与默认值 | 用途 |
| --- | --- | --- | --- |
| `player` | `EntityPredicate.ADVANCEMENT_CODEC` | 可省略 | 触发该准则的玩家谓词 [声明](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/AnvilOnGroundTrigger.java#L26) |

[AnvilOnGroundTrigger.java](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/AnvilOnGroundTrigger.java)

### `anvilcraft:milk`

| 字段 | JSON 类型或解码器 | 必填与默认值 | 用途 |
| --- | --- | --- | --- |
| `player` | `EntityPredicate.ADVANCEMENT_CODEC` | 可省略 | 触发该准则的玩家谓词 [声明](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/MilkTrigger.java#L26) |

[MilkTrigger.java](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/MilkTrigger.java)

### `anvilcraft:anvil_looting`

| 字段 | JSON 类型或解码器 | 必填与默认值 | 用途 |
| --- | --- | --- | --- |
| `player` | `EntityPredicate.ADVANCEMENT_CODEC` | 可省略 | 触发该准则的玩家谓词 [声明](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/AnvilLootingTrigger.java#L33) |
| `entity` | `EntityPredicate.ADVANCEMENT_CODEC` | 可省略 | 实体谓词 [声明](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/AnvilLootingTrigger.java#L34) |

[AnvilLootingTrigger.java](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/AnvilLootingTrigger.java)

### `anvilcraft:repair_iron_golem`

| 字段 | JSON 类型或解码器 | 必填与默认值 | 用途 |
| --- | --- | --- | --- |
| `player` | `EntityPredicate.ADVANCEMENT_CODEC` | 可省略 | 触发该准则的玩家谓词 [声明](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/DispenserRepairIronGolem.java#L26) |

[DispenserRepairIronGolem.java](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/DispenserRepairIronGolem.java)

### `anvilcraft:in_world_recipe`

| 字段 | JSON 类型或解码器 | 必填与默认值 | 用途 |
| --- | --- | --- | --- |
| `player` | `EntityPredicate.ADVANCEMENT_CODEC` | 可省略 | 触发该准则的玩家谓词 [声明](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/InWorldRecipeTrigger.java#L29) |
| `recipeType` | 资源 ID | 可省略 | 被匹配的配方类型 [声明](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/InWorldRecipeTrigger.java#L30) |
| `id` | 资源 ID | 可省略 | 注册 ID [声明](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/InWorldRecipeTrigger.java#L31) |

[InWorldRecipeTrigger.java](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/InWorldRecipeTrigger.java)

### `anvilcraft:anvil_hammer_click_block`

| 字段 | JSON 类型或解码器 | 必填与默认值 | 用途 |
| --- | --- | --- | --- |
| `player` | `EntityPredicate.ADVANCEMENT_CODEC` | 可省略 | 触发该准则的玩家谓词 [声明](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/AnvilHammerClickBlockTrigger.java#L29) |
| `type` | 字符串 | 可省略 | 分派到对应实现的类型 ID [声明](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/AnvilHammerClickBlockTrigger.java#L30) |

[AnvilHammerClickBlockTrigger.java](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/AnvilHammerClickBlockTrigger.java)

### `anvilcraft:anvil_hammer_change_block`

| 字段 | JSON 类型或解码器 | 必填与默认值 | 用途 |
| --- | --- | --- | --- |
| `player` | `EntityPredicate.ADVANCEMENT_CODEC` | 可省略 | 触发该准则的玩家谓词 [声明](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/AnvilHammerChangeBlockTrigger.java#L32) |
| `old_state` | 方块状态谓词 | 可省略 | 转换前的状态条件 [声明](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/AnvilHammerChangeBlockTrigger.java#L33) |
| `new_state` | 方块状态谓词 | 可省略 | 转换后的状态条件 [声明](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/AnvilHammerChangeBlockTrigger.java#L34) |

[AnvilHammerChangeBlockTrigger.java](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/AnvilHammerChangeBlockTrigger.java)

### `anvilcraft:anvil_hammer_hurt_entity`

| 字段 | JSON 类型或解码器 | 必填与默认值 | 用途 |
| --- | --- | --- | --- |
| `player` | `EntityPredicate.ADVANCEMENT_CODEC` | 可省略 | 触发该准则的玩家谓词 [声明](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/AnvilHammerHurtEntityTrigger.java#L38) |
| `damage` | 数值 | 可省略 | 伤害来源或伤害谓词 [声明](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/AnvilHammerHurtEntityTrigger.java#L39) |
| `item` | `ItemPredicate.CODEC` | 可省略 | 物品或物品栈 [声明](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/AnvilHammerHurtEntityTrigger.java#L40) |

[AnvilHammerHurtEntityTrigger.java](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/AnvilHammerHurtEntityTrigger.java)

### `anvilcraft:player_killed_entity_by_anvil_hammer`

| 字段 | JSON 类型或解码器 | 必填与默认值 | 用途 |
| --- | --- | --- | --- |
| `player` | `EntityPredicate.ADVANCEMENT_CODEC` | 可省略 | 触发该准则的玩家谓词 [声明](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/PlayerKilledEntityByAnvilHammerTrigger.java#L33) |
| `entity` | `EntityPredicate.ADVANCEMENT_CODEC` | 可省略 | 实体谓词 [声明](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/PlayerKilledEntityByAnvilHammerTrigger.java#L34) |

[PlayerKilledEntityByAnvilHammerTrigger.java](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/PlayerKilledEntityByAnvilHammerTrigger.java)

### `anvilcraft:anvil_hit_piezoelectric_crystal`

| 字段 | JSON 类型或解码器 | 必填与默认值 | 用途 |
| --- | --- | --- | --- |
| `player` | `EntityPredicate.ADVANCEMENT_CODEC` | 可省略 | 触发该准则的玩家谓词 [声明](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/AnvilHitPiezoelectricCrystalTrigger.java#L26) |

[AnvilHitPiezoelectricCrystalTrigger.java](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/AnvilHitPiezoelectricCrystalTrigger.java)

### `anvilcraft:enter_power_grid`

| 字段 | JSON 类型或解码器 | 必填与默认值 | 用途 |
| --- | --- | --- | --- |
| `player` | `EntityPredicate.ADVANCEMENT_CODEC` | 可省略 | 触发该准则的玩家谓词 [声明](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/EnterPowerGridTrigger.java#L28) |

[EnterPowerGridTrigger.java](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/EnterPowerGridTrigger.java)

### `anvilcraft:convert_beacon`

| 字段 | JSON 类型或解码器 | 必填与默认值 | 用途 |
| --- | --- | --- | --- |
| `player` | `EntityPredicate.ADVANCEMENT_CODEC` | 可省略 | 触发该准则的玩家谓词 [声明](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/ConvertBeaconTrigger.java#L26) |

[ConvertBeaconTrigger.java](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/ConvertBeaconTrigger.java)

### `anvilcraft:fire_reforge`

| 字段 | JSON 类型或解码器 | 必填与默认值 | 用途 |
| --- | --- | --- | --- |
| `player` | `EntityPredicate.ADVANCEMENT_CODEC` | 可省略 | 触发该准则的玩家谓词 [声明](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/FireReforgeTrigger.java#L26) |

[FireReforgeTrigger.java](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/FireReforgeTrigger.java)

### `anvilcraft:electric_allergy`

| 字段 | JSON 类型或解码器 | 必填与默认值 | 用途 |
| --- | --- | --- | --- |
| `player` | `EntityPredicate.ADVANCEMENT_CODEC` | 可省略 | 触发该准则的玩家谓词 [声明](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/ElectricAllergyTrigger.java#L30) |

[ElectricAllergyTrigger.java](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/ElectricAllergyTrigger.java)

### `anvilcraft:connect_fluid_containers`

| 字段 | JSON 类型或解码器 | 必填与默认值 | 用途 |
| --- | --- | --- | --- |
| `player` | `EntityPredicate.ADVANCEMENT_CODEC` | 可省略 | 触发该准则的玩家谓词 [声明](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/ConnectFluidContainersTrigger.java#L26) |

[ConnectFluidContainersTrigger.java](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/ConnectFluidContainersTrigger.java)

### `anvilcraft:heat_collector_collect`

| 字段 | JSON 类型或解码器 | 必填与默认值 | 用途 |
| --- | --- | --- | --- |
| `player` | `EntityPredicate.ADVANCEMENT_CODEC` | 可省略 | 触发该准则的玩家谓词 [声明](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/HeatCollectorTrigger.java#L36) |
| `collecting` | 方块状态谓词 | 可省略 | 约束热量收集状态 [声明](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/HeatCollectorTrigger.java#L37) |
| `output` | `MinMaxBounds.Ints.CODEC` | 可省略 | 转换后的结果 [声明](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/HeatCollectorTrigger.java#L38) |

[HeatCollectorTrigger.java](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/HeatCollectorTrigger.java)

### `anvilcraft:void_collector_collect`

| 字段 | JSON 类型或解码器 | 必填与默认值 | 用途 |
| --- | --- | --- | --- |
| `player` | `EntityPredicate.ADVANCEMENT_CODEC` | 可省略 | 触发该准则的玩家谓词 [声明](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/VoidCollectorTrigger.java#L28) |

[VoidCollectorTrigger.java](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/VoidCollectorTrigger.java)

### `anvilcraft:mineral_fountain_crate`

| 字段 | JSON 类型或解码器 | 必填与默认值 | 用途 |
| --- | --- | --- | --- |
| `player` | `ContextAwarePredicate.CODEC` | 可省略 | 触发该准则的玩家谓词 [声明](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/MineralFountainCreateTrigger.java#L25) |

[MineralFountainCreateTrigger.java](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/MineralFountainCreateTrigger.java)

### `anvilcraft:use_item`

| 字段 | JSON 类型或解码器 | 必填与默认值 | 用途 |
| --- | --- | --- | --- |
| `player` | `EntityPredicate.ADVANCEMENT_CODEC` | 可省略 | 触发该准则的玩家谓词 [声明](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/UseItemTrigger.java#L29) |
| `item` | `ItemPredicate.CODEC` | 可省略 | 物品或物品栈 [声明](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/UseItemTrigger.java#L30) |

[UseItemTrigger.java](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/UseItemTrigger.java)

### `anvilcraft:block_comparator_turn_over`

| 字段 | JSON 类型或解码器 | 必填与默认值 | 用途 |
| --- | --- | --- | --- |
| `player` | `EntityPredicate.ADVANCEMENT_CODEC` | 可省略 | 触发该准则的玩家谓词 [声明](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/BlockComparatorTurnOverTrigger.java#L26) |

[BlockComparatorTurnOverTrigger.java](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/BlockComparatorTurnOverTrigger.java)

### `anvilcraft:multi_block_form`

| 字段 | JSON 类型或解码器 | 必填与默认值 | 用途 |
| --- | --- | --- | --- |
| `player` | `EntityPredicate.ADVANCEMENT_CODEC` | 可省略 | 触发该准则的玩家谓词 [声明](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/MultiBlockFormTrigger.java#L26) |

[MultiBlockFormTrigger.java](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/MultiBlockFormTrigger.java)

### `anvilcraft:player_wear_anvil_hammer`

| 字段 | JSON 类型或解码器 | 必填与默认值 | 用途 |
| --- | --- | --- | --- |
| `player` | `EntityPredicate.ADVANCEMENT_CODEC` | 可省略 | 触发该准则的玩家谓词 [声明](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/PlayerWearAnvilHammerTrigger.java#L26) |

[PlayerWearAnvilHammerTrigger.java](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/PlayerWearAnvilHammerTrigger.java)

### `anvilcraft:pipe_connect_containers`

| 字段 | JSON 类型或解码器 | 必填与默认值 | 用途 |
| --- | --- | --- | --- |
| `player` | `EntityPredicate.ADVANCEMENT_CODEC` | 可省略 | 触发该准则的玩家谓词 [声明](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/PipeConnectContainersTrigger.java#L26) |

[PipeConnectContainersTrigger.java](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/PipeConnectContainersTrigger.java)

### `anvilcraft:void_energy_collector_working`

| 字段 | JSON 类型或解码器 | 必填与默认值 | 用途 |
| --- | --- | --- | --- |
| `player` | `EntityPredicate.ADVANCEMENT_CODEC` | 可省略 | 触发该准则的玩家谓词 [声明](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/VoidEnergyCollectorWorkingTrigger.java#L26) |

[VoidEnergyCollectorWorkingTrigger.java](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/VoidEnergyCollectorWorkingTrigger.java)

### `anvilcraft:celestial_evolution`

| 字段 | JSON 类型或解码器 | 必填与默认值 | 用途 |
| --- | --- | --- | --- |
| `player` | `EntityPredicate.ADVANCEMENT_CODEC` | 可省略 | 触发该准则的玩家谓词 [声明](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/CelestialEvolutionTrigger.java#L32) |
| `mass_anvils` | `MinMaxBounds.Ints.CODEC` | 可省略 | 演化体量的铁砧数条件 [声明](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/CelestialEvolutionTrigger.java#L33) |
| `terminal` | `StellarTerminal.Kind.CODEC` | 可省略 | 演化结束后留下的天体 [声明](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/CelestialEvolutionTrigger.java#L34) |

[CelestialEvolutionTrigger.java](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/CelestialEvolutionTrigger.java)

### `anvilcraft:planet_detonation`

| 字段 | JSON 类型或解码器 | 必填与默认值 | 用途 |
| --- | --- | --- | --- |
| `player` | `EntityPredicate.ADVANCEMENT_CODEC` | 可省略 | 触发该准则的玩家谓词 [声明](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/PlanetDetonationTrigger.java#L26) |

[PlanetDetonationTrigger.java](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/PlanetDetonationTrigger.java)

### `anvilcraft:planetary_collapse_death`

| 字段 | JSON 类型或解码器 | 必填与默认值 | 用途 |
| --- | --- | --- | --- |
| `player` | `EntityPredicate.ADVANCEMENT_CODEC` | 可省略 | 触发该准则的玩家谓词 [声明](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/PlanetaryCollapseDeathTrigger.java#L26) |

[PlanetaryCollapseDeathTrigger.java](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/PlanetaryCollapseDeathTrigger.java)

### `anvilcraft:star_contact_death`

| 字段 | JSON 类型或解码器 | 必填与默认值 | 用途 |
| --- | --- | --- | --- |
| `player` | `EntityPredicate.ADVANCEMENT_CODEC` | 可省略 | 触发该准则的玩家谓词 [声明](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/StarContactDeathTrigger.java#L26) |

[StarContactDeathTrigger.java](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/StarContactDeathTrigger.java)

### `anvilcraft:monolith_touch`

| 字段 | JSON 类型或解码器 | 必填与默认值 | 用途 |
| --- | --- | --- | --- |
| `player` | `EntityPredicate.ADVANCEMENT_CODEC` | 可省略 | 触发该准则的玩家谓词 [声明](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/MonolithTouchTrigger.java#L29) |

[MonolithTouchTrigger.java](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/MonolithTouchTrigger.java)

### `anvilcraft:dice_triple_six`

| 字段 | JSON 类型或解码器 | 必填与默认值 | 用途 |
| --- | --- | --- | --- |
| `player` | `EntityPredicate.ADVANCEMENT_CODEC` | 可省略 | 触发该准则的玩家谓词 [声明](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/DiceTripleSixTrigger.java#L29) |

[DiceTripleSixTrigger.java](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/DiceTripleSixTrigger.java)

### `anvilcraft:moon_landing`

| 字段 | JSON 类型或解码器 | 必填与默认值 | 用途 |
| --- | --- | --- | --- |
| `player` | `EntityPredicate.ADVANCEMENT_CODEC` | 可省略 | 触发该准则的玩家谓词 [声明](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/MoonLandingTrigger.java#L29) |

[MoonLandingTrigger.java](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/MoonLandingTrigger.java)

### `anvilcraft:moon_far_side`

| 字段 | JSON 类型或解码器 | 必填与默认值 | 用途 |
| --- | --- | --- | --- |
| `player` | `EntityPredicate.ADVANCEMENT_CODEC` | 可省略 | 触发该准则的玩家谓词 [声明](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/MoonFarSideTrigger.java#L29) |

[MoonFarSideTrigger.java](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/MoonFarSideTrigger.java)

### `anvilcraft:compressed_biscuit`

| 字段 | JSON 类型或解码器 | 必填与默认值 | 用途 |
| --- | --- | --- | --- |
| `player` | `EntityPredicate.ADVANCEMENT_CODEC` | 可省略 | 触发该准则的玩家谓词 [声明](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/CompressedBiscuitTrigger.java#L29) |

[CompressedBiscuitTrigger.java](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/CompressedBiscuitTrigger.java)

### `anvilcraft:big_stomach`

| 字段 | JSON 类型或解码器 | 必填与默认值 | 用途 |
| --- | --- | --- | --- |
| `player` | `EntityPredicate.ADVANCEMENT_CODEC` | 可省略 | 触发该准则的玩家谓词 [声明](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/BigStomachTrigger.java#L29) |

[BigStomachTrigger.java](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/BigStomachTrigger.java)

### `anvilcraft:pill_box_eight`

| 字段 | JSON 类型或解码器 | 必填与默认值 | 用途 |
| --- | --- | --- | --- |
| `player` | `EntityPredicate.ADVANCEMENT_CODEC` | 可省略 | 触发该准则的玩家谓词 [声明](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/PillBoxEightTrigger.java#L29) |

[PillBoxEightTrigger.java](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/PillBoxEightTrigger.java)

### `anvilcraft:railgun_collision`

| 字段 | JSON 类型或解码器 | 必填与默认值 | 用途 |
| --- | --- | --- | --- |
| `player` | `EntityPredicate.ADVANCEMENT_CODEC` | 可省略 | 触发该准则的玩家谓词 [声明](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/RailgunCollisionTrigger.java#L29) |

[RailgunCollisionTrigger.java](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/RailgunCollisionTrigger.java)

### `anvilcraft:wear_breathing_helmet`

| 字段 | JSON 类型或解码器 | 必填与默认值 | 用途 |
| --- | --- | --- | --- |
| `player` | `EntityPredicate.ADVANCEMENT_CODEC` | 可省略 | 触发该准则的玩家谓词 [声明](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/WearBreathingHelmetTrigger.java#L29) |

[WearBreathingHelmetTrigger.java](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/WearBreathingHelmetTrigger.java)

### `anvilcraft:shulker_container_upgrade`

| 字段 | JSON 类型或解码器 | 必填与默认值 | 用途 |
| --- | --- | --- | --- |
| `player` | `EntityPredicate.ADVANCEMENT_CODEC` | 可省略 | 触发该准则的玩家谓词 [声明](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/ShulkerContainerUpgradeTrigger.java#L29) |

[ShulkerContainerUpgradeTrigger.java](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/ShulkerContainerUpgradeTrigger.java)

### `anvilcraft:hyperdimension_station_upgrade`

| 字段 | JSON 类型或解码器 | 必填与默认值 | 用途 |
| --- | --- | --- | --- |
| `player` | `EntityPredicate.ADVANCEMENT_CODEC` | 可省略 | 触发该准则的玩家谓词 [声明](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/HyperdimensionStationUpgradeTrigger.java#L29) |

[HyperdimensionStationUpgradeTrigger.java](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/HyperdimensionStationUpgradeTrigger.java)

### `anvilcraft:large_cauldron_cocktail`

| 字段 | JSON 类型或解码器 | 必填与默认值 | 用途 |
| --- | --- | --- | --- |
| `player` | `EntityPredicate.ADVANCEMENT_CODEC` | 可省略 | 触发该准则的玩家谓词 [声明](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/LargeCauldronCocktailTrigger.java#L29) |

[LargeCauldronCocktailTrigger.java](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/LargeCauldronCocktailTrigger.java)

### `anvilcraft:full_spacesuit`

| 字段 | JSON 类型或解码器 | 必填与默认值 | 用途 |
| --- | --- | --- | --- |
| `player` | `EntityPredicate.ADVANCEMENT_CODEC` | 可省略 | 触发该准则的玩家谓词 [声明](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/FullSpacesuitTrigger.java#L29) |

[FullSpacesuitTrigger.java](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/FullSpacesuitTrigger.java)

### `anvilcraft:void_walker`

| 字段 | JSON 类型或解码器 | 必填与默认值 | 用途 |
| --- | --- | --- | --- |
| `player` | `EntityPredicate.ADVANCEMENT_CODEC` | 可省略 | 触发该准则的玩家谓词 [声明](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/VoidWalkerTrigger.java#L29) |

[VoidWalkerTrigger.java](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/VoidWalkerTrigger.java)

### `anvilcraft:gamma_laser`

| 字段 | JSON 类型或解码器 | 必填与默认值 | 用途 |
| --- | --- | --- | --- |
| `player` | `EntityPredicate.ADVANCEMENT_CODEC` | 可省略 | 触发该准则的玩家谓词 [声明](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/GammaLaserTrigger.java#L29) |

[GammaLaserTrigger.java](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/GammaLaserTrigger.java)

### `anvilcraft:dyson_sphere`

| 字段 | JSON 类型或解码器 | 必填与默认值 | 用途 |
| --- | --- | --- | --- |
| `player` | `EntityPredicate.ADVANCEMENT_CODEC` | 可省略 | 触发该准则的玩家谓词 [声明](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/DysonSphereTrigger.java#L29) |

[DysonSphereTrigger.java](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/DysonSphereTrigger.java)

### `anvilcraft:inexhaustible`

| 字段 | JSON 类型或解码器 | 必填与默认值 | 用途 |
| --- | --- | --- | --- |
| `player` | `EntityPredicate.ADVANCEMENT_CODEC` | 可省略 | 触发该准则的玩家谓词 [声明](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/InexhaustibleTrigger.java#L29) |

[InexhaustibleTrigger.java](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/InexhaustibleTrigger.java)

### `anvilcraft:railgun_self_kill`

| 字段 | JSON 类型或解码器 | 必填与默认值 | 用途 |
| --- | --- | --- | --- |
| `player` | `EntityPredicate.ADVANCEMENT_CODEC` | 可省略 | 触发该准则的玩家谓词 [声明](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/RailgunSelfKillTrigger.java#L29) |

[RailgunSelfKillTrigger.java](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/RailgunSelfKillTrigger.java)

### `anvilcraft:wormhole_delivery`

| 字段 | JSON 类型或解码器 | 必填与默认值 | 用途 |
| --- | --- | --- | --- |
| `player` | `EntityPredicate.ADVANCEMENT_CODEC` | 可省略 | 触发该准则的玩家谓词 [声明](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/WormholeDeliveryTrigger.java#L29) |

[WormholeDeliveryTrigger.java](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/WormholeDeliveryTrigger.java)

### `anvilcraft:celestial_visit`

| 字段 | JSON 类型或解码器 | 必填与默认值 | 用途 |
| --- | --- | --- | --- |
| `player` | `EntityPredicate.ADVANCEMENT_CODEC` | 可省略 | 触发该准则的玩家谓词 [声明](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/CelestialVisitTrigger.java#L86) |
| `count` | 整数 | 可省略 | 要求累计锁定的天体类别数 [声明](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/CelestialVisitTrigger.java#L87) |

[CelestialVisitTrigger.java](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/CelestialVisitTrigger.java)

### `anvilcraft:high_voltage_tower`

| 字段 | JSON 类型或解码器 | 必填与默认值 | 用途 |
| --- | --- | --- | --- |
| `player` | `EntityPredicate.ADVANCEMENT_CODEC` | 可省略 | 触发该准则的玩家谓词 [声明](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/HighVoltageTowerTrigger.java#L29) |

[HighVoltageTowerTrigger.java](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/HighVoltageTowerTrigger.java)

### `anvilcraft:infinite_power`

| 字段 | JSON 类型或解码器 | 必填与默认值 | 用途 |
| --- | --- | --- | --- |
| `player` | `EntityPredicate.ADVANCEMENT_CODEC` | 可省略 | 触发该准则的玩家谓词 [声明](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/InfinitePowerTrigger.java#L29) |

[InfinitePowerTrigger.java](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/advancements/criterion/InfinitePowerTrigger.java)

[ModCriterionTriggers.java](https://github.com/Anvil-Dev/AnvilCraft/blob/a299a803757a6e0a241339501c1bf48ff59a41e4/src/main/java/dev/dubhe/anvilcraft/init/ModCriterionTriggers.java)
