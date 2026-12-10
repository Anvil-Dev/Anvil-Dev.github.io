<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useData } from 'vitepress'
import {
  BASELINE_TODAY,
  RELEASES_URL,
  TIMELINE_START,
  VERSION_GROUPS,
  type SupportStatus,
  type VersionEntry,
} from '../data/version-support'

interface TimelineTick {
  label: string
  leftPct: number
  isYearStart: boolean
  align: 'start' | 'center' | 'end'
}

interface PositionedBar {
  leftPct: number
  widthPct: number
  rightPct: number
  labelMode: 'inside' | 'after' | 'before'
  durationDays: number
}

const DAY_MS = 86400000

const { lang } = useData()
const isEn = computed(() => lang.value === 'en')

const todayIso = ref(BASELINE_TODAY)
const selectedId = ref(VERSION_GROUPS[0].entries[0].id)
const hoveredId = ref<string | null>(null)
const statusFilter = ref<'all' | SupportStatus>('all')

onMounted(() => {
  const currentIso = new Date().toISOString().slice(0, 10)
  if (currentIso > BASELINE_TODAY) {
    todayIso.value = currentIso
  }
})

function parseUtcDate(dateStr: string): number {
  const [year, month, day] = dateStr.split('-').map(Number)
  return Date.UTC(year, month - 1, day)
}

function addUtcMonthsFirstDay(dateStr: string, months: number): number {
  const [year, month] = dateStr.split('-').map(Number)
  return Date.UTC(year, month - 1 + months, 1)
}

const timelineStartMs = parseUtcDate(TIMELINE_START)
const todayMs = computed(() => parseUtcDate(todayIso.value))
const timelineEndMs = computed(() => addUtcMonthsFirstDay(todayIso.value, 2))
const totalSpanMs = computed(() => Math.max(DAY_MS, timelineEndMs.value - timelineStartMs))

const todayPct = computed(() => {
  const raw = ((todayMs.value - timelineStartMs) / totalSpanMs.value) * 100
  return Math.min(98, Math.max(2, raw))
})

const ticks = computed<TimelineTick[]>(() => {
  const result: TimelineTick[] = []
  const startDate = new Date(timelineStartMs)
  let year = startDate.getUTCFullYear()
  let month = 1

  while (true) {
    const ms = Date.UTC(year, month - 1, 1)
    if (ms >= timelineEndMs.value - DAY_MS * 10) {
      break
    }
    const leftPct = ((ms - timelineStartMs) / totalSpanMs.value) * 100
    if (leftPct >= 2 && leftPct <= 98) {
      const isYearStart = month === 1
      let align: TimelineTick['align'] = 'center'
      if (leftPct < 4) {
        align = 'start'
      } else if (leftPct > 95) {
        align = 'end'
      }
      const paddedMonth = String(month).padStart(2, '0')
      const label = isYearStart ? String(year) : `${year}-${paddedMonth}`
      result.push({ label, leftPct, isYearStart, align })
    }
    month += 3
    if (month > 12) {
      month -= 12
      year += 1
    }
  }
  return result
})

function computeBar(entry: VersionEntry): PositionedBar {
  const startMs = parseUtcDate(entry.startDate)
  const endMs = entry.endDate ? parseUtcDate(entry.endDate) : todayMs.value
  const clampedEndMs = Math.max(startMs, endMs)
  const leftPct = ((startMs - timelineStartMs) / totalSpanMs.value) * 100
  const widthPct = ((clampedEndMs - startMs) / totalSpanMs.value) * 100
  const rightPct = leftPct + widthPct
  const durationDays = Math.max(1, Math.round((clampedEndMs - startMs) / DAY_MS) + 1)

  let labelMode: PositionedBar['labelMode'] = 'inside'
  if (widthPct < 14) {
    if (rightPct >= 74) {
      labelMode = 'before'
    } else {
      labelMode = 'after'
    }
  }
  return { leftPct, widthPct, rightPct, labelMode, durationDays }
}

const groupedRows = computed(() => {
  return VERSION_GROUPS.map(group => ({
    mcGroup: group.mcGroup,
    rows: group.entries.map(entry => ({
      entry,
      bar: computeBar(entry),
    })),
  }))
})

const allEntries = computed(() => VERSION_GROUPS.flatMap(group => group.entries))

const statusCounts = computed(() => {
  const counts: Record<SupportStatus, number> = { active: 0, fixes: 0, eol: 0 }
  for (const entry of allEntries.value) {
    counts[entry.status] += 1
  }
  return counts
})

const activeEntry = computed(() => {
  const targetId = hoveredId.value ?? selectedId.value
  return allEntries.value.find(entry => entry.id === targetId) ?? allEntries.value[0]
})

const activeBar = computed(() => computeBar(activeEntry.value))

const copy = computed(() => {
  if (isEn.value) {
    return {
      title: 'Version Support Timeline',
      subtitle: 'Minecraft version, mod series, and loader lifecycle timeline compiled from AnvilCraft commit history and GitHub Releases.',
      axisLabel: 'MC Version',
      todayLabel: 'Today',
      allFilter: 'All',
      present: 'Present',
      daysUnit: 'days',
      releasesLabel: 'GitHub Releases',
      mcField: 'Minecraft',
      periodField: 'Support Window',
      releaseRangeField: 'Release Span',
      releaseCountField: 'Releases',
      noReleases: 'No release yet (branch active)',
      statusNames: {
        active: 'In Development',
        fixes: 'Bug Fixes Only',
        eol: 'End of Support',
      } as Record<SupportStatus, string>,
    }
  }
  return {
    title: '版本支持周期甘特图',
    subtitle: '基于 AnvilCraft 提交历史与 GitHub Releases 整理的 Minecraft 版本、模组版本及加载器维护周期时间线。',
    axisLabel: 'MC 版本',
    todayLabel: '当前',
    allFilter: '全部',
    present: '至今',
    daysUnit: '天',
    releasesLabel: '查看 GitHub Releases',
    mcField: '游戏版本',
    periodField: '支持周期',
    releaseRangeField: '发布范围',
    releaseCountField: '发布数量',
    noReleases: '尚无发布（分支开发中）',
    statusNames: {
      active: '开发中',
      fixes: '仅修复问题',
      eol: '停止支持',
    } as Record<SupportStatus, string>,
  }
})

function barText(entry: VersionEntry): string {
  return `${entry.modVersion} · ${entry.loader}`
}

function toggleFilter(target: 'all' | SupportStatus): void {
  if (target === statusFilter.value) {
    statusFilter.value = 'all'
  } else {
    statusFilter.value = target
  }
}

function selectEntry(entry: VersionEntry): void {
  selectedId.value = entry.id
}

function releaseRangeText(entry: VersionEntry): string {
  if (!entry.firstRelease || !entry.lastRelease) {
    return copy.value.noReleases
  }
  if (entry.firstRelease === entry.lastRelease) {
    return entry.firstRelease
  }
  return `${entry.firstRelease} ~ ${entry.lastRelease}`
}

function isDimmed(entry: VersionEntry): boolean {
  if (statusFilter.value === 'all') {
    return false
  }
  return entry.status !== statusFilter.value
}
</script>

<template>
  <section class="version-gantt" :aria-label="copy.title">
    <div class="gantt-container">
      <div class="gantt-card">
        <div class="gantt-brand-stripe" aria-hidden="true" />
        <header class="gantt-header">
          <div class="gantt-heading">
            <h2 class="gantt-title">{{ copy.title }}</h2>
            <p class="gantt-subtitle">{{ copy.subtitle }}</p>
          </div>
          <div class="gantt-legend" role="group" :aria-label="copy.title">
            <button
              type="button"
              class="legend-chip"
              :class="{ 'is-selected': statusFilter === 'all' }"
              @click="toggleFilter('all')"
            >
              <span>{{ copy.allFilter }} ({{ allEntries.length }})</span>
            </button>
            <button
              type="button"
              class="legend-chip status-active"
              :class="{ 'is-selected': statusFilter === 'active' }"
              @click="toggleFilter('active')"
            >
              <span class="legend-dot dot-active" aria-hidden="true" />
              <span>{{ copy.statusNames.active }} ({{ statusCounts.active }})</span>
            </button>
            <button
              type="button"
              class="legend-chip status-fixes"
              :class="{ 'is-selected': statusFilter === 'fixes' }"
              @click="toggleFilter('fixes')"
            >
              <span class="legend-dot dot-fixes" aria-hidden="true" />
              <span>{{ copy.statusNames.fixes }} ({{ statusCounts.fixes }})</span>
            </button>
            <button
              type="button"
              class="legend-chip status-eol"
              :class="{ 'is-selected': statusFilter === 'eol' }"
              @click="toggleFilter('eol')"
            >
              <span class="legend-dot dot-eol" aria-hidden="true" />
              <span>{{ copy.statusNames.eol }} ({{ statusCounts.eol }})</span>
            </button>
          </div>
        </header>

        <div class="gantt-scroll">
          <div class="gantt-board">
            <div class="gantt-axis-row">
              <div class="gantt-axis-corner">{{ copy.axisLabel }}</div>
              <div class="gantt-axis-track">
                <div
                  v-for="tick in ticks"
                  :key="tick.label"
                  class="axis-tick"
                  :class="['align-' + tick.align, { 'is-year': tick.isYearStart }]"
                  :style="{ left: tick.leftPct + '%' }"
                >
                  <span class="axis-tick-label">{{ tick.label }}</span>
                </div>
                <div class="today-badge" :style="{ left: todayPct + '%' }">
                  <span>{{ copy.todayLabel }} · {{ todayIso }}</span>
                </div>
              </div>
            </div>

            <div class="gantt-body">
              <div class="gantt-grid-overlay" aria-hidden="true">
                <div class="gantt-grid-spacer" />
                <div class="gantt-grid-area">
                  <div
                    v-for="tick in ticks"
                    :key="'grid-' + tick.label"
                    class="grid-line"
                    :class="{ 'is-year': tick.isYearStart }"
                    :style="{ left: tick.leftPct + '%' }"
                  />
                  <div class="today-line" :style="{ left: todayPct + '%' }" />
                </div>
              </div>

              <div
                v-for="group in groupedRows"
                :key="group.mcGroup"
                class="gantt-group"
              >
                <div class="gantt-group-label">
                  <span>{{ group.mcGroup }}</span>
                </div>
                <div class="gantt-group-lanes">
                  <div
                    v-for="{ entry, bar } in group.rows"
                    :key="entry.id"
                    class="gantt-lane"
                    :class="{
                      'is-dimmed': isDimmed(entry),
                      'is-active-row': activeEntry.id === entry.id,
                    }"
                  >
                    <template v-if="bar.labelMode === 'inside'">
                      <button
                        type="button"
                        class="gantt-bar bar-inside"
                        :class="[
                          'palette-' + entry.paletteKey,
                          'status-' + entry.status,
                          { 'is-selected': activeEntry.id === entry.id },
                        ]"
                        :style="{
                          left: bar.leftPct + '%',
                          width: bar.widthPct + '%',
                        }"
                        :aria-label="`${entry.mcVersion} / ${entry.modVersion} ${entry.loader} (${copy.statusNames[entry.status]})`"
                        @mouseenter="hoveredId = entry.id"
                        @mouseleave="hoveredId = null"
                        @focus="hoveredId = entry.id"
                        @blur="hoveredId = null"
                        @click="selectEntry(entry)"
                      >
                        <span class="bar-text">{{ barText(entry) }}</span>
                        <span v-if="entry.status !== 'eol'" class="bar-ongoing-dot" aria-hidden="true" />
                      </button>
                    </template>

                    <template v-else-if="bar.labelMode === 'after'">
                      <div class="lane-flow is-after">
                        <span
                          class="lane-spacer"
                          :style="{ flexBasis: bar.leftPct + '%' }"
                          aria-hidden="true"
                        />
                        <button
                          type="button"
                          class="gantt-bar bar-compact"
                          :class="[
                            'palette-' + entry.paletteKey,
                            'status-' + entry.status,
                            { 'is-selected': activeEntry.id === entry.id },
                          ]"
                          :style="{ flexBasis: bar.widthPct + '%' }"
                          :aria-label="`${entry.mcVersion} / ${entry.modVersion} ${entry.loader} (${copy.statusNames[entry.status]})`"
                          @mouseenter="hoveredId = entry.id"
                          @mouseleave="hoveredId = null"
                          @focus="hoveredId = entry.id"
                          @blur="hoveredId = null"
                          @click="selectEntry(entry)"
                        />
                        <span
                          class="bar-label-outside is-after"
                          :class="{ 'is-selected': activeEntry.id === entry.id }"
                          @mouseenter="hoveredId = entry.id"
                          @mouseleave="hoveredId = null"
                          @click="selectEntry(entry)"
                        >
                          {{ barText(entry) }}
                        </span>
                      </div>
                    </template>

                    <template v-else>
                      <div class="lane-flow is-before">
                        <span class="lane-spacer-grow" aria-hidden="true" />
                        <span
                          class="bar-label-outside is-before"
                          :class="{ 'is-selected': activeEntry.id === entry.id }"
                          @mouseenter="hoveredId = entry.id"
                          @mouseleave="hoveredId = null"
                          @click="selectEntry(entry)"
                        >
                          {{ barText(entry) }}
                        </span>
                        <button
                          type="button"
                          class="gantt-bar bar-compact"
                          :class="[
                            'palette-' + entry.paletteKey,
                            'status-' + entry.status,
                            { 'is-selected': activeEntry.id === entry.id },
                          ]"
                          :style="{ flexBasis: bar.widthPct + '%' }"
                          :aria-label="`${entry.mcVersion} / ${entry.modVersion} ${entry.loader} (${copy.statusNames[entry.status]})`"
                          @mouseenter="hoveredId = entry.id"
                          @mouseleave="hoveredId = null"
                          @focus="hoveredId = entry.id"
                          @blur="hoveredId = null"
                          @click="selectEntry(entry)"
                        >
                          <span v-if="entry.status !== 'eol'" class="bar-ongoing-dot" aria-hidden="true" />
                        </button>
                        <span
                          class="lane-spacer"
                          :style="{ flexBasis: Math.max(0, 100 - bar.rightPct) + '%' }"
                          aria-hidden="true"
                        />
                      </div>
                    </template>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <footer class="gantt-details">
          <div class="details-main">
            <div class="details-identity">
              <span
                class="details-swatch"
                :class="'palette-' + activeEntry.paletteKey"
                aria-hidden="true"
              />
              <strong class="details-name">
                {{ activeEntry.mcVersion }} / {{ activeEntry.modVersion }} · {{ activeEntry.loader }}
              </strong>
              <span class="details-status" :class="'status-' + activeEntry.status">
                {{ copy.statusNames[activeEntry.status] }}
              </span>
            </div>
            <dl class="details-meta">
              <div class="meta-item">
                <dt>{{ copy.mcField }}</dt>
                <dd>{{ activeEntry.mcVersion }}</dd>
              </div>
              <div class="meta-item">
                <dt>{{ copy.periodField }}</dt>
                <dd>
                  {{ activeEntry.startDate }} → {{ activeEntry.endDate ?? copy.present }}
                  ({{ activeBar.durationDays }} {{ copy.daysUnit }})
                </dd>
              </div>
              <div class="meta-item">
                <dt>{{ copy.releaseRangeField }}</dt>
                <dd>{{ releaseRangeText(activeEntry) }}</dd>
              </div>
              <div class="meta-item">
                <dt>{{ copy.releaseCountField }}</dt>
                <dd>{{ activeEntry.releaseCount }}</dd>
              </div>
            </dl>
          </div>
          <a
            class="details-link"
            :href="RELEASES_URL"
            target="_blank"
            rel="noopener"
          >
            {{ copy.releasesLabel }} ↗
          </a>
        </footer>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
.version-gantt {
  position: relative;
  margin-top: 48px;
  padding: 0 24px;
}

@media (min-width: 640px) {
  .version-gantt {
    margin-top: 64px;
    padding: 0 48px;
  }
}

@media (min-width: 960px) {
  .version-gantt {
    padding: 0 64px;
  }
}

.gantt-container {
  margin: 0 auto;
  max-width: 1152px;
}

.gantt-card {
  position: relative;
  overflow: hidden;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  background-color: var(--vp-c-bg-soft);
}

.gantt-brand-stripe {
  height: 3px;
  width: 100%;
  background: linear-gradient(120deg, #bd34fe 30%, #41d1ff);
}

.gantt-header {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px;
  padding: 20px 24px 16px;
  border-bottom: 1px solid var(--vp-c-divider);
}

.gantt-heading {
  min-width: 0;
}

.gantt-title {
  margin: 0;
  font-size: 1.25rem;
  font-weight: 700;
  line-height: 1.35;
  color: var(--vp-c-text-1);
}

.gantt-subtitle {
  margin: 6px 0 0;
  font-size: 0.875rem;
  line-height: 1.5;
  color: var(--vp-c-text-2);
}

.gantt-legend {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.legend-chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 999px;
  background-color: var(--vp-c-bg);
  color: var(--vp-c-text-2);
  font-size: 0.78rem;
  font-weight: 500;
  line-height: 1.4;
  cursor: pointer;
  transition: border-color 0.2s ease, background-color 0.2s ease, color 0.2s ease;

  &:hover {
    border-color: var(--vp-c-brand-1);
    color: var(--vp-c-text-1);
  }

  &.is-selected {
    border-color: var(--vp-c-brand-1);
    background-color: var(--vp-c-brand-soft);
    color: var(--vp-c-text-1);
    font-weight: 600;
  }
}

.legend-dot {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  flex: none;
}

.dot-active {
  background-color: #10b981;
}

.dot-fixes {
  background-color: #eab308;
}

.dot-eol {
  background-color: #dc2626;
}

.gantt-scroll {
  overflow-x: auto;
  overflow-y: hidden;
  scrollbar-width: thin;
}

.gantt-board {
  min-width: 920px;
}

.gantt-axis-row {
  display: flex;
  align-items: stretch;
  border-bottom: 1px solid var(--vp-c-divider);
  background-color: var(--vp-c-bg-soft);
}

.gantt-axis-corner {
  position: sticky;
  left: 0;
  z-index: 4;
  flex: 0 0 88px;
  width: 88px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 10px 8px;
  border-right: 1px solid var(--vp-c-divider);
  background-color: var(--vp-c-bg-soft);
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--vp-c-text-2);
}

.gantt-axis-track {
  position: relative;
  flex: 1 1 auto;
  height: 44px;
}

.axis-tick {
  position: absolute;
  bottom: 6px;
  font-size: 0.75rem;
  line-height: 1;
  color: var(--vp-c-text-3);
  white-space: nowrap;

  &.is-year {
    color: var(--vp-c-text-1);
    font-weight: 700;
  }

  &.align-center {
    transform: translateX(-50%);
  }

  &.align-start {
    transform: translateX(4px);
  }

  &.align-end {
    transform: translateX(calc(-100% - 4px));
  }
}

.today-badge {
  position: absolute;
  top: 4px;
  transform: translateX(-100%);
  padding: 2px 7px;
  border-radius: 4px;
  background-color: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
  font-size: 0.68rem;
  font-weight: 600;
  line-height: 1.3;
  white-space: nowrap;
}

.gantt-body {
  position: relative;
}

.gantt-grid-overlay {
  position: absolute;
  inset: 0;
  display: flex;
  pointer-events: none;
  z-index: 1;
}

.gantt-grid-spacer {
  flex: 0 0 88px;
  width: 88px;
}

.gantt-grid-area {
  position: relative;
  flex: 1 1 auto;
}

.grid-line {
  position: absolute;
  top: 0;
  bottom: 0;
  width: 1px;
  background-color: var(--vp-c-divider);
  opacity: 0.55;

  &.is-year {
    opacity: 0.95;
  }
}

.today-line {
  position: absolute;
  top: 0;
  bottom: 0;
  width: 0;
  border-left: 2px dashed var(--vp-c-brand-1);
  opacity: 0.85;
}

.gantt-group {
  position: relative;
  z-index: 2;
  display: flex;
  align-items: stretch;
  border-bottom: 1px solid var(--vp-c-divider);

  &:last-child {
    border-bottom: none;
  }
}

.gantt-group-label {
  position: sticky;
  left: 0;
  z-index: 3;
  flex: 0 0 88px;
  width: 88px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 8px;
  border-right: 1px solid var(--vp-c-divider);
  background-color: var(--vp-c-bg-soft);
  font-size: 0.875rem;
  font-weight: 700;
  color: var(--vp-c-text-1);
  font-variant-numeric: tabular-nums;
}

.gantt-group-lanes {
  flex: 1 1 auto;
  min-width: 0;
}

.gantt-lane {
  position: relative;
  height: 36px;
  border-bottom: 1px dashed rgba(128, 128, 128, 0.16);
  transition: opacity 0.2s ease, background-color 0.2s ease;

  &:last-child {
    border-bottom: none;
  }

  &.is-active-row {
    background-color: rgba(128, 128, 128, 0.06);
  }

  &.is-dimmed {
    opacity: 0.24;
  }
}

.lane-flow {
  display: flex;
  align-items: center;
  width: 100%;
  height: 100%;
}

.lane-spacer {
  flex-grow: 0;
  flex-shrink: 0;
  height: 1px;
}

.lane-spacer-grow {
  flex: 1 1 auto;
  min-width: 0;
}

.gantt-bar {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: 24px;
  min-width: 14px;
  padding: 0 8px;
  border: 1px solid var(--bar-border);
  border-radius: 6px;
  background-color: var(--bar-bg);
  color: var(--bar-fg);
  font-size: 0.76rem;
  font-weight: 600;
  line-height: 1;
  white-space: nowrap;
  cursor: pointer;
  transition: transform 0.15s ease, box-shadow 0.15s ease, filter 0.15s ease;

  &.bar-inside {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
  }

  &.bar-compact {
    flex-grow: 0;
    flex-shrink: 0;
    padding: 0 4px;
  }

  &:hover,
  &:focus-visible,
  &.is-selected {
    box-shadow: 0 0 0 2px var(--vp-c-bg), 0 0 0 4px var(--bar-border);
    filter: brightness(1.04);
    z-index: 2;
  }

  &:focus-visible {
    outline: none;
  }

  &.status-active,
  &.status-fixes {
    border-top-right-radius: 3px;
    border-bottom-right-radius: 3px;
  }
}

.bar-text {
  overflow: hidden;
  text-overflow: ellipsis;
}

.bar-ongoing-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background-color: currentColor;
  flex: none;
  opacity: 0.88;
}

.bar-label-outside {
  font-size: 0.76rem;
  font-weight: 600;
  line-height: 1;
  color: var(--vp-c-text-1);
  white-space: nowrap;
  cursor: pointer;
  user-select: none;

  &.is-after {
    margin-left: 8px;
  }

  &.is-before {
    margin-right: 8px;
  }

  &.is-selected {
    color: var(--vp-c-brand-1);
  }
}

.gantt-details {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px 20px;
  padding: 14px 24px;
  border-top: 1px solid var(--vp-c-divider);
  background-color: var(--vp-c-bg-elv);
}

.details-main {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px 24px;
  min-width: 0;
}

.details-identity {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.details-swatch {
  width: 14px;
  height: 14px;
  border-radius: 4px;
  border: 1px solid var(--bar-border);
  background-color: var(--bar-bg);
  flex: none;
}

.details-name {
  font-size: 0.92rem;
  color: var(--vp-c-text-1);
  font-variant-numeric: tabular-nums;
}

.details-status {
  padding: 2px 8px;
  border-radius: 999px;
  font-size: 0.72rem;
  font-weight: 600;
  line-height: 1.4;

  &.status-active {
    background-color: rgba(16, 185, 129, 0.16);
    color: #047857;
  }

  &.status-fixes {
    background-color: rgba(234, 179, 8, 0.2);
    color: #a16207;
  }

  &.status-eol {
    background-color: rgba(220, 38, 38, 0.14);
    color: #b91c1c;
  }
}

.details-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 6px 20px;
  margin: 0;
}

.meta-item {
  display: inline-flex;
  align-items: baseline;
  gap: 6px;
  font-size: 0.8rem;

  dt {
    color: var(--vp-c-text-3);
  }

  dd {
    margin: 0;
    color: var(--vp-c-text-2);
    font-weight: 500;
    font-variant-numeric: tabular-nums;
  }
}

.details-link {
  flex: none;
  font-size: 0.82rem;
  font-weight: 600;
  color: var(--vp-c-brand-1);
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }
}

.palette-active-neoforge-16 {
  --bar-bg: #10b981;
  --bar-border: #047857;
  --bar-fg: #ffffff;
}

.palette-fixes-261-16 {
  --bar-bg: #fde047;
  --bar-border: #ca8a04;
  --bar-fg: #422006;
}

.palette-fixes-121-16 {
  --bar-bg: #f59e0b;
  --bar-border: #b45309;
  --bar-fg: #422006;
}

.palette-eol-neoforge-15 {
  --bar-bg: #ef4444;
  --bar-border: #b91c1c;
  --bar-fg: #ffffff;
}

.palette-eol-neoforge-14 {
  --bar-bg: #e85d4a;
  --bar-border: #c2410c;
  --bar-fg: #ffffff;
}

.palette-eol-fabric-14 {
  --bar-bg: #f43f5e;
  --bar-border: #be123c;
  --bar-fg: #ffffff;
}

.palette-eol-forge-14 {
  --bar-bg: #d9264e;
  --bar-border: #9f1239;
  --bar-fg: #ffffff;
}

.palette-eol-fabric-13 {
  --bar-bg: #dc2626;
  --bar-border: #991b1b;
  --bar-fg: #ffffff;
}

.palette-eol-forge-13 {
  --bar-bg: #c2185b;
  --bar-border: #880e4f;
  --bar-fg: #ffffff;
}

.palette-eol-fabric-12 {
  --bar-bg: #c93b2b;
  --bar-border: #9a2417;
  --bar-fg: #ffffff;
}

.palette-eol-forge-12 {
  --bar-bg: #a61b46;
  --bar-border: #7a0e30;
  --bar-fg: #ffffff;
}

.palette-eol-fabric-11 {
  --bar-bg: #b91c1c;
  --bar-border: #7f1d1d;
  --bar-fg: #ffffff;
}

.palette-eol-fabric-10 {
  --bar-bg: #991b1b;
  --bar-border: #6b1111;
  --bar-fg: #ffffff;
}

.palette-eol-fabric-00 {
  --bar-bg: #7f1d1d;
  --bar-border: #450a0a;
  --bar-fg: #ffffff;
}

:global(html.dark) .version-gantt {
  .dot-active {
    background-color: #34d399;
  }

  .dot-fixes {
    background-color: #facc15;
  }

  .dot-eol {
    background-color: #f87171;
  }

  .details-status.status-active {
    background-color: rgba(52, 211, 153, 0.2);
    color: #6ee7b7;
  }

  .details-status.status-fixes {
    background-color: rgba(250, 204, 21, 0.2);
    color: #fde047;
  }

  .details-status.status-eol {
    background-color: rgba(248, 113, 113, 0.2);
    color: #fca5a5;
  }

  .palette-active-neoforge-16 {
    --bar-bg: #22c55e;
    --bar-border: #4ade80;
    --bar-fg: #052e16;
  }

  .palette-fixes-261-16 {
    --bar-bg: #fde047;
    --bar-border: #facc15;
    --bar-fg: #422006;
  }

  .palette-fixes-121-16 {
    --bar-bg: #f59e0b;
    --bar-border: #fbbf24;
    --bar-fg: #422006;
  }

  .palette-eol-neoforge-15 {
    --bar-bg: #f87171;
    --bar-border: #ef4444;
    --bar-fg: #450a0a;
  }

  .palette-eol-neoforge-14 {
    --bar-bg: #fb7f67;
    --bar-border: #f97316;
    --bar-fg: #431407;
  }

  .palette-eol-fabric-14 {
    --bar-bg: #fb7185;
    --bar-border: #f43f5e;
    --bar-fg: #4c0519;
  }

  .palette-eol-forge-14 {
    --bar-bg: #f43f5e;
    --bar-border: #e11d48;
    --bar-fg: #ffffff;
  }

  .palette-eol-fabric-13 {
    --bar-bg: #ef4444;
    --bar-border: #dc2626;
    --bar-fg: #ffffff;
  }

  .palette-eol-forge-13 {
    --bar-bg: #e9407a;
    --bar-border: #c2185b;
    --bar-fg: #ffffff;
  }

  .palette-eol-fabric-12 {
    --bar-bg: #e05242;
    --bar-border: #b91c1c;
    --bar-fg: #ffffff;
  }

  .palette-eol-forge-12 {
    --bar-bg: #d6336c;
    --bar-border: #a61b46;
    --bar-fg: #ffffff;
  }

  .palette-eol-fabric-11 {
    --bar-bg: #dc3838;
    --bar-border: #991b1b;
    --bar-fg: #ffffff;
  }

  .palette-eol-fabric-10 {
    --bar-bg: #c42b2b;
    --bar-border: #7f1d1d;
    --bar-fg: #ffffff;
  }

  .palette-eol-fabric-00 {
    --bar-bg: #aa2424;
    --bar-border: #6b1111;
    --bar-fg: #ffffff;
  }
}

@media (max-width: 639px) {
  .gantt-header {
    padding: 16px;
  }

  .gantt-axis-corner,
  .gantt-grid-spacer,
  .gantt-group-label {
    flex: 0 0 74px;
    width: 74px;
  }

  .gantt-details {
    padding: 14px 16px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .legend-chip,
  .gantt-lane,
  .gantt-bar {
    transition: none;
  }
}
</style>
