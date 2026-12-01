# BlockEntityEvent

缓存某个位置的能力或网络节点时，在 `ServerLoad` 建立索引，在 `ServerUnload` 按实例移除。区块代码确认位置上实际注册的是该实例后才广播加载。卸载有多个入口，监听器宜允许重复清理；同坐标出现新实例时，要避免清掉后来者。

该组事件定义在 [`BlockEntityEvent.java`](https://github.com/Anvil-Dev/AnvilCraft/blob/72f78afaed4762c1c56ededbdb4d2608281513a3/src/main/java/dev/dubhe/anvilcraft/api/event/BlockEntityEvent.java)。

| 事件类型 | 创建位置 |
| --- | --- |
| `BlockEntityEvent` | 此提交中未检出以该名称直接构造的调用点 |
| `BlockEntityEvent.ServerLoad` | [`LevelChunkMixin:71`](https://github.com/Anvil-Dev/AnvilCraft/blob/72f78afaed4762c1c56ededbdb4d2608281513a3/src/main/java/dev/dubhe/anvilcraft/mixin/LevelChunkMixin.java#L71) |
| `BlockEntityEvent.ServerUnload` | [`LevelChunkMixin:84`](https://github.com/Anvil-Dev/AnvilCraft/blob/72f78afaed4762c1c56ededbdb4d2608281513a3/src/main/java/dev/dubhe/anvilcraft/mixin/LevelChunkMixin.java#L84)、[`LevelChunkMixin:103`](https://github.com/Anvil-Dev/AnvilCraft/blob/72f78afaed4762c1c56ededbdb4d2608281513a3/src/main/java/dev/dubhe/anvilcraft/mixin/LevelChunkMixin.java#L103)、[`LevelChunkMixin:116`](https://github.com/Anvil-Dev/AnvilCraft/blob/72f78afaed4762c1c56ededbdb4d2608281513a3/src/main/java/dev/dubhe/anvilcraft/mixin/LevelChunkMixin.java#L116) |
