# Registering Cacheable Renderers

Select renderers by block entity type, with registration occurring after the type is available. Keep renderer registration on the client initialization path so the server does not load Minecraft client classes.

## Example in Source

- [`RenderRegion` · Line 182](https://github.com/Anvil-Dev/AnvilCraft/blob/72f78afaed4762c1c56ededbdb4d2608281513a3/src/main/java/dev/dubhe/anvilcraft/api/rendering/RenderRegion.java#L182)

## Interfaces and Parameters

| Type | Declaration |
| --- | --- |
| `CacheableBlockEntityRenderer` | [Java](https://github.com/Anvil-Dev/AnvilCraft/blob/72f78afaed4762c1c56ededbdb4d2608281513a3/src/main/java/dev/dubhe/anvilcraft/api/rendering/CacheableBlockEntityRenderer.java) |
| `CacheableBlockEntityRenderers` | [Java](https://github.com/Anvil-Dev/AnvilCraft/blob/72f78afaed4762c1c56ededbdb4d2608281513a3/src/main/java/dev/dubhe/anvilcraft/api/rendering/CacheableBlockEntityRenderers.java) |
