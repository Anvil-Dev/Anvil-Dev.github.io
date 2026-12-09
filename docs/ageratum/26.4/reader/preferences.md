# 调整客户端配置与预览

这些选项由客户端的 `AgeratumClientConfig` 管理。通过 `AgeratumClient.CONFIG` 访问 Java 字段时，应把调用放在物理客户端。主题按钮会处理当前配置的保存。

| Java 字段 | 类型 | 默认值 | 影响 |
| --- | --- | --- | --- |
| `darkMode` | boolean | false | 正文配色与手册贴图。 |
| `reducedMotion` | boolean | false | 降低结构预览中的运动，保留较轻的过渡。 |
| `breadCrumbsHasLabel` | boolean | false | 侧栏切页是否进入面包屑历史。 |
| `showCodeBlockLineNumbers` | boolean | true | 代码块行号。 |
| `allowCodeBlockLineContentLineBreaks` | boolean | true | 代码行是否允许折行。 |
| `enablePreview` | boolean | false | 启用开发预览。 |
| `previewPath` | String | `ageratum_preview` | 开发预览目录，相对路径以游戏目录为基准。 |
| `shareGuideOnlyInTeam` | boolean | false | 分享操作默认是否按队伍过滤。 |
| `itemBindingHoldDurationMs` | int | 750 | 按住物品导航键所需毫秒数，允许 100 至 5000。 |
| `scale` | double | 1.0 | 手册逻辑缩放，允许 0.5 至 4.0 的小数。 |
| `directorySide` | `DirectorySide` | `LEFT` | 决定含目录面板的最终侧别，取 `LEFT` 或 `RIGHT`。 |

按住 Ctrl 滚动滚轮可调整当前手册缩放（每次 2 个百分点，加按 Shift 为 10 个百分点），缩放时页面顶部会横向淡入缩放滑条，拖动或停止操作片刻后自动淡出。缩放按文档命名空间保存到 `config/ageratum/zoom.json`；点击“默认”按钮或按 Ctrl+0 可清除当前命名空间的覆盖记录并恢复 `scale` 配置。

测试正在编辑的单页时，可启用预览并从 `/ageratum preview` 打开。验证资源包覆盖、语言回退与物品索引时，应将文件放回正式的 `assets` 目录并重载资源。

[配置字段](https://github.com/Anvil-Dev/Ageratum/blob/9f4da0d3eff75ff4d6704f1861af6c9b5baea1d9/src/main/java/dev/anvilcraft/resource/ageratum/client/AgeratumClientConfig.java) · [当前布局选择](https://github.com/Anvil-Dev/Ageratum/blob/9f4da0d3eff75ff4d6704f1861af6c9b5baea1d9/src/main/java/dev/anvilcraft/resource/ageratum/client/layout/GuideLayoutManager.java) · [缩放控件](https://github.com/Anvil-Dev/Ageratum/blob/9f4da0d3eff75ff4d6704f1861af6c9b5baea1d9/src/main/java/dev/anvilcraft/resource/ageratum/client/gui/GuideZoomSlider.java)
