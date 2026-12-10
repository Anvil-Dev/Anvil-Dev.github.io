/** 版本支持生命周期状态：开发中、仅修复问题或已停止支持。 */
export type SupportStatus = 'active' | 'fixes' | 'eol'

/** 模组运行的加载器名称。 */
export type ModLoader = 'NeoForge' | 'Fabric' | 'Forge'

/** 各版本条对应的独立配色键，用于区分状态与加载器组合。 */
export type VersionPaletteKey =
  | 'active-neoforge-16'
  | 'fixes-261-16'
  | 'fixes-121-16'
  | 'eol-neoforge-15'
  | 'eol-neoforge-14'
  | 'eol-fabric-14'
  | 'eol-forge-14'
  | 'eol-fabric-13'
  | 'eol-forge-13'
  | 'eol-fabric-12'
  | 'eol-forge-12'
  | 'eol-fabric-11'
  | 'eol-fabric-10'
  | 'eol-fabric-00'

/** 单条模组版本与加载器支持记录。 */
export interface VersionEntry {
  id: string
  mcVersion: string
  modVersion: string
  loader: ModLoader
  status: SupportStatus
  startDate: string
  endDate: string | null
  firstRelease: string | null
  lastRelease: string | null
  releaseCount: number
  paletteKey: VersionPaletteKey
}

/** 按 Minecraft 主版本划分的甘特图纵轴分组。 */
export interface VersionGroup {
  mcGroup: string
  entries: readonly VersionEntry[]
}

/** 甘特图时间轴起始日期。 */
export const TIMELINE_START = '2024-02-01'

/** 构建期默认今日基线日期，避免客户端与服务端初次渲染不一致。 */
export const BASELINE_TODAY = '2026-12-10'

/** 上游 GitHub Releases 页面地址。 */
export const RELEASES_URL = 'https://github.com/Anvil-Dev/AnvilCraft/releases'

/** 依提交历史与 GitHub Releases 整理的 AnvilCraft 全版本支持周期分组数据。 */
export const VERSION_GROUPS: readonly VersionGroup[] = [
  {
    mcGroup: '26.4',
    entries: [
      {
        id: '26.4-1.6-neoforge',
        mcVersion: '26.4',
        modVersion: '1.6',
        loader: 'NeoForge',
        status: 'active',
        startDate: '2026-12-09',
        endDate: null,
        firstRelease: null,
        lastRelease: null,
        releaseCount: 0,
        paletteKey: 'active-neoforge-16',
      },
    ],
  },
  {
    mcGroup: '26.1',
    entries: [
      {
        id: '26.1-1.6-neoforge',
        mcVersion: '26.1.2',
        modVersion: '1.6',
        loader: 'NeoForge',
        status: 'fixes',
        startDate: '2026-05-02',
        endDate: null,
        firstRelease: '1.6.0+pre-release.13',
        lastRelease: '1.6.0',
        releaseCount: 5,
        paletteKey: 'fixes-261-16',
      },
    ],
  },
  {
    mcGroup: '1.21',
    entries: [
      {
        id: '1.21-1.6-neoforge',
        mcVersion: '1.21.1',
        modVersion: '1.6',
        loader: 'NeoForge',
        status: 'fixes',
        startDate: '2025-12-22',
        endDate: null,
        firstRelease: '1.6.0+pre-release.1',
        lastRelease: '1.6.0',
        releaseCount: 17,
        paletteKey: 'fixes-121-16',
      },
      {
        id: '1.21-1.5-neoforge',
        mcVersion: '1.21.1',
        modVersion: '1.5',
        loader: 'NeoForge',
        status: 'eol',
        startDate: '2025-07-12',
        endDate: '2026-07-16',
        firstRelease: '1.5.0+pre-release.1',
        lastRelease: '1.5.5',
        releaseCount: 35,
        paletteKey: 'eol-neoforge-15',
      },
      {
        id: '1.21-1.4-neoforge',
        mcVersion: '1.21.1',
        modVersion: '1.4',
        loader: 'NeoForge',
        status: 'eol',
        startDate: '2024-09-06',
        endDate: '2025-07-12',
        firstRelease: '1.4.2+teacon.1',
        lastRelease: '1.4.10',
        releaseCount: 4,
        paletteKey: 'eol-neoforge-14',
      },
    ],
  },
  {
    mcGroup: '1.20.1',
    entries: [
      {
        id: '1.20.1-1.4-fabric',
        mcVersion: '1.20.1',
        modVersion: '1.4',
        loader: 'Fabric',
        status: 'eol',
        startDate: '2024-05-22',
        endDate: '2024-08-16',
        firstRelease: '1.4.0+pre-release.1',
        lastRelease: '1.4.1+pre-release.1',
        releaseCount: 9,
        paletteKey: 'eol-fabric-14',
      },
      {
        id: '1.20.1-1.4-forge',
        mcVersion: '1.20.1',
        modVersion: '1.4',
        loader: 'Forge',
        status: 'eol',
        startDate: '2024-05-22',
        endDate: '2024-08-16',
        firstRelease: '1.4.0+pre-release.1',
        lastRelease: '1.4.1+pre-release.1',
        releaseCount: 9,
        paletteKey: 'eol-forge-14',
      },
      {
        id: '1.20.1-1.3-fabric',
        mcVersion: '1.20.1',
        modVersion: '1.3',
        loader: 'Fabric',
        status: 'eol',
        startDate: '2024-04-13',
        endDate: '2024-05-22',
        firstRelease: '1.3.0',
        lastRelease: '1.3.3',
        releaseCount: 4,
        paletteKey: 'eol-fabric-13',
      },
      {
        id: '1.20.1-1.3-forge',
        mcVersion: '1.20.1',
        modVersion: '1.3',
        loader: 'Forge',
        status: 'eol',
        startDate: '2024-04-13',
        endDate: '2024-05-22',
        firstRelease: '1.3.0',
        lastRelease: '1.3.3',
        releaseCount: 4,
        paletteKey: 'eol-forge-13',
      },
      {
        id: '1.20.1-1.2-fabric',
        mcVersion: '1.20.1',
        modVersion: '1.2',
        loader: 'Fabric',
        status: 'eol',
        startDate: '2024-04-01',
        endDate: '2024-04-13',
        firstRelease: '1.2.0',
        lastRelease: '1.2.3',
        releaseCount: 4,
        paletteKey: 'eol-fabric-12',
      },
      {
        id: '1.20.1-1.2-forge',
        mcVersion: '1.20.1',
        modVersion: '1.2',
        loader: 'Forge',
        status: 'eol',
        startDate: '2024-04-01',
        endDate: '2024-04-13',
        firstRelease: '1.2.0',
        lastRelease: '1.2.3',
        releaseCount: 4,
        paletteKey: 'eol-forge-12',
      },
      {
        id: '1.20.1-1.1-fabric',
        mcVersion: '1.20.1',
        modVersion: '1.1',
        loader: 'Fabric',
        status: 'eol',
        startDate: '2024-03-27',
        endDate: '2024-04-01',
        firstRelease: '1.1.0',
        lastRelease: '1.1.0',
        releaseCount: 1,
        paletteKey: 'eol-fabric-11',
      },
      {
        id: '1.20.1-1.0-fabric',
        mcVersion: '1.20.1',
        modVersion: '1.0',
        loader: 'Fabric',
        status: 'eol',
        startDate: '2024-03-22',
        endDate: '2024-03-26',
        firstRelease: '1.0.0',
        lastRelease: '1.0.0',
        releaseCount: 1,
        paletteKey: 'eol-fabric-10',
      },
      {
        id: '1.20.1-0.0-fabric',
        mcVersion: '1.20.1',
        modVersion: '0.0',
        loader: 'Fabric',
        status: 'eol',
        startDate: '2024-02-25',
        endDate: '2024-03-22',
        firstRelease: '0.0.1',
        lastRelease: '0.0.1',
        releaseCount: 1,
        paletteKey: 'eol-fabric-00',
      },
    ],
  },
]
