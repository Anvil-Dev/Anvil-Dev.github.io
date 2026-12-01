# 登记可缓存的渲染器

按方块实体类型选择渲染器，登记发生在类型可用之后。将渲染注册放在客户端初始化路径，避免服务端加载 Minecraft 客户端类。

## 源码中的用例

- [`RenderRegion` · 第 182 行](https://github.com/Anvil-Dev/AnvilCraft/blob/72f78afaed4762c1c56ededbdb4d2608281513a3/src/main/java/dev/dubhe/anvilcraft/api/rendering/RenderRegion.java#L182)

## 接口和参数

| 类型 | 声明 |
| --- | --- |
| `CacheableBlockEntityRenderer` | [Java](https://github.com/Anvil-Dev/AnvilCraft/blob/72f78afaed4762c1c56ededbdb4d2608281513a3/src/main/java/dev/dubhe/anvilcraft/api/rendering/CacheableBlockEntityRenderer.java) |
| `CacheableBlockEntityRenderers` | [Java](https://github.com/Anvil-Dev/AnvilCraft/blob/72f78afaed4762c1c56ededbdb4d2608281513a3/src/main/java/dev/dubhe/anvilcraft/api/rendering/CacheableBlockEntityRenderers.java) |
