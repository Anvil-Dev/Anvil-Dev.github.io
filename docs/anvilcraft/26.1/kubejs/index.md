# AnvilCraft-KubeJS

AnvilCraft 的 KubeJS 集成附属模组（模组 ID：`anvilcraft_kubejs`），用于通过 KubeJS 服务端脚本以链式调用方式添加、修改或移除 AnvilCraft 与 AnvilLib 配方，并暴露常用谓词、结果与枚举类型绑定。[查看取材提交](https://github.com/Anvil-Dev/AnvilCraft-KubeJS/tree/26bfea452a7881a61c90a11ecfeb79a5aaaca895)

加载该模组后，[CheckIntegrationLoadedEventListener](https://github.com/Anvil-Dev/AnvilCraft-KubeJS/blob/26bfea452a7881a61c90a11ecfeb79a5aaaca895/src/main/java/dev/anvilcraft/kubejs/event/CheckIntegrationLoadedEventListener.java) 会自动向 AnvilCraft 声明 `kubejs` 集成已就绪。

## 环境要求与下载

| 项目 | 26.1 版本要求 |
| --- | --- |
| 模组版本 | `1.2.0`（分支 `releases/26.1.2`） |
| Minecraft / NeoForge | `26.1.2`（范围 `[26.1,26.2)`）/ `26.1.2.114`（范围 `[26.1.2.114,)`） |
| Java | Java 25 |
| AnvilCraft / AnvilLib | `1.6.0` / `2.0.1+snapshot.709` |
| Ageratum | `1.0.0` |
| KubeJS / Rhino | `26.1.2-8.0.8`（KubeJS 8）/ `2101.2.8-build.91` |
| 下载页面 | [Modrinth](https://modrinth.com/mod/anvilcraft-kubejs) · [CurseForge](https://www.curseforge.com/minecraft/mc-mods/anvilcraft-kubejs) |

将对应版本的 JAR 放入游戏目录的 `mods/` 文件夹后启动即可。

## 快速上手

全部配方操作均位于 `kubejs/server_scripts/` 的 `ServerEvents.recipes` 事件中；当前版本未注册额外的自定义 KubeJS 事件。

```js
ServerEvents.recipes(event => {
    // 使用链式构造器新增粉碎配方
    event.recipes.anvilcraft.item_crush()
        .requires('minecraft:dirt')
        .result('3x minecraft:gold_nugget')

    // 移除既有配方
    event.remove({ type: 'anvilcraft:item_crush', output: 'minecraft:cobblestone' })
})
```

### 三种配方构造方式

所有在 [AnvilCraftKubeJS.registerRecipeSchemas](https://github.com/Anvil-Dev/AnvilCraft-KubeJS/blob/26bfea452a7881a61c90a11ecfeb79a5aaaca895/src/main/java/dev/anvilcraft/kubejs/AnvilCraftKubeJS.java#L156) 中注册的 Schema 均提供三类构造入口：

1. **无参构造 + 链式调用（推荐）**：`event.recipes.anvilcraft.<type>().method(...)`。所有自定义链式方法在修改字段后都会自动调用内部 `save()`，无需手动收尾。
2. **显式 ID 构造**：通过 [IDRecipeConstructor](https://github.com/Anvil-Dev/AnvilCraft-KubeJS/blob/26bfea452a7881a61c90a11ecfeb79a5aaaca895/src/main/java/dev/anvilcraft/kubejs/recipe/IDRecipeConstructor.java) 传入目标配方 ID 字符串，例如 `event.recipes.anvilcraft.item_crush('mypack:dirt_to_nugget').requires('minecraft:dirt').result('3x minecraft:gold_nugget')`。
3. **位置参数构造**：按照对应 Schema `.constructor(...)` 声明的键顺序直接传参，如 `event.recipes.anvilcraft.block_crush(['minecraft:cobblestone'], 'minecraft:gravel')`。

> [!TIP]
> 名字以数字开头的 `4d_multiblock` 不能使用点号访问，请改用方括号写法：`event.recipes.anvilcraft['4d_multiblock']()`。`in_world_recipe` 的命名空间属于 AnvilLib，需通过 `event.recipes.anvillib.in_world_recipe()` 访问。

## 已注册配方类型总览

当前分支共注册 43 种配方类型（42 种 `anvilcraft:*` 与 1 种 `anvillib:in_world_recipe`），其中原 1.21.1 的 `stamping_unique_items` 在 26.1 已调整为 `stamping_diff`。

### 通用类型、绑定与组件

- [全局绑定、类型包装与配方组件](./bindings-and-types)：`registerClasses` 白名单、`Block` 与标签包装器、35 个全局绑定与全部组件类型。

### 铁砧冲击与物品加工

详情见 [铁砧冲击与物品加工配方](./impact-and-item)。

| 配方类型 ID | KubeJS 入口 | 对应数据包格式 |
| --- | --- | --- |
| `anvilcraft:block_compress` | `event.recipes.anvilcraft.block_compress()` | [方块压缩](../packs/impact/block_compress) |
| `anvilcraft:block_crush` | `event.recipes.anvilcraft.block_crush()` | [方块粉碎](../packs/impact/block_crush) |
| `anvilcraft:block_smear` | `event.recipes.anvilcraft.block_smear()` | [方块涂抹](../packs/impact/block_smear) |
| `anvilcraft:block_processing` | `event.recipes.anvilcraft.block_processing()` | [方块加工](../packs/impact/block_processing) |
| `anvilcraft:item_crush` | `event.recipes.anvilcraft.item_crush()` | [物品粉碎](../packs/impact/item_crush) |
| `anvilcraft:item_compress` | `event.recipes.anvilcraft.item_compress()` | [物品压缩](../packs/impact/item_compress) |
| `anvilcraft:unpack` | `event.recipes.anvilcraft.unpack()` | [解包](../packs/impact/unpack) |
| `anvilcraft:stamping` | `event.recipes.anvilcraft.stamping()` | [冲压](../packs/impact/stamping) |
| `anvilcraft:stamping_diff` | `event.recipes.anvilcraft.stamping_diff()` | [异物冲压](../packs/impact/stamping_diff) |
| `anvilcraft:mesh` | `event.recipes.anvilcraft.mesh()` | [筛网过滤](../packs/impact/mesh) |
| `anvilcraft:item_inject` | `event.recipes.anvilcraft.item_inject()` | [物品注入](../packs/impact/item_inject) |
| `anvilcraft:mass_inject` | `event.recipes.anvilcraft.mass_inject()` | [质量注入](../packs/impact/mass_inject) |
| `anvilcraft:anvil_collision` | `event.recipes.anvilcraft.anvil_collision()` | [铁砧碰撞](../packs/impact/anvil_collision) |

### 炼药锅加工

详情见 [炼药锅加工配方](./cauldron)。

| 配方类型 ID | KubeJS 入口 | 对应数据包格式 |
| --- | --- | --- |
| `anvilcraft:super_heating` | `event.recipes.anvilcraft.super_heating()` | [高温加热](../packs/machine/super_heating) |
| `anvilcraft:fast_cooking` | `event.recipes.anvilcraft.fast_cooking()` | [快速烹饪](../packs/machine/fast_cooking) |
| `anvilcraft:solid_liquid` | `event.recipes.anvilcraft.solid_liquid()` | [固液转换](../packs/machine/solid_liquid) |
| `anvilcraft:neutron_irradiation` | `event.recipes.anvilcraft.neutron_irradiation()` | [中子辐照](../packs/machine/neutron_irradiation) |
| `anvilcraft:squeezing` | `event.recipes.anvilcraft.squeezing()` | [压榨](../packs/impact/squeezing) |
| `anvilcraft:time_warp` | `event.recipes.anvilcraft.time_warp()` | [时移](../packs/machine/time_warp) |

### 流体混合、充放电、激光与传送门

详情见 [流体混合、充放电、激光与传送门](./machine-and-portal)。

| 配方类型 ID | KubeJS 入口 | 对应数据包格式 |
| --- | --- | --- |
| `anvilcraft:fluid_mixing` | `event.recipes.anvilcraft.fluid_mixing()` | [流体混合](../packs/machine/fluid_mixing) |
| `anvilcraft:charger_charging` | `event.recipes.anvilcraft.charger_charging()` | [充放电](../packs/machine/charger_charging) |
| `anvilcraft:energy_weapon_make` | `event.recipes.anvilcraft.energy_weapon_make()` | [能量武器制造](../packs/crafting/energy_weapon_make) |
| `anvilcraft:laser_hit` | `event.recipes.anvilcraft.laser_hit()` | [激光照射](../packs/machine/laser_hit) |
| `anvilcraft:portal_conversion` | `event.recipes.anvilcraft.portal_conversion()` | [传送门转化](../packs/machine/portal_conversion) |

### 珠宝合成、多合一锻造与霜金属锻造

详情见 [珠宝合成、多合一锻造与霜金属锻造](./crafting-and-frost)。

| 配方类型 ID | KubeJS 入口 | 对应数据包格式 |
| --- | --- | --- |
| `anvilcraft:jewel_crafting` | `event.recipes.anvilcraft.jewel_crafting()` | [珠宝合成](../packs/crafting/jewel_crafting) |
| `anvilcraft:two_to_one_smithing` | `event.recipes.anvilcraft.two_to_one_smithing()` | [二合一锻造](../packs/crafting/two_to_one_smithing) |
| `anvilcraft:four_to_one_smithing` | `event.recipes.anvilcraft.four_to_one_smithing()` | [四合一锻造](../packs/crafting/four_to_one_smithing) |
| `anvilcraft:eight_to_one_smithing` | `event.recipes.anvilcraft.eight_to_one_smithing()` | [八合一锻造](../packs/crafting/eight_to_one_smithing) |
| `anvilcraft:permutation` | `event.recipes.anvilcraft.permutation()` | [置换](../packs/crafting/permutation) |
| `anvilcraft:deformation` | `event.recipes.anvilcraft.deformation()` | [形变](../packs/crafting/deformation) |

### 多方块、矿物涌泉、生物转化、天体与世界内配方

| 主题页 | 包含配方类型 ID | 对应数据包章节 |
| --- | --- | --- |
| [多方块与序列装配](./structures) | `multiblock`、`multiblock_conversion`、`4d_multiblock`、`procedural_process` | [多方块与序列装配](../packs/structures/) |
| [矿物涌泉配方](./mineral-fountain) | `mineral_fountain_active`、`mineral_fountain_passive`、`mineral_fountain_replacement` | [矿物涌泉](../packs/fountain/) |
| [生物转化配方](./mob-transform) | `mob_transform`、`mob_transform_with_item` | [生物转化](../packs/transform/) |
| [天体与神庙配方](./celestial) | `planet_resource`、`temple_demand`、`special_celestial_body` | [天体与神庙配方](../packs/celestial/) |
| [世界内通用配方](./in-world-recipe) | `anvillib:in_world_recipe` | [谓词](../packs/impact/predicates) · [结果](../packs/impact/outcomes) |
