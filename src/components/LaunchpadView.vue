<template>
  <section class="view-shell launchpad-view">
    <div class="container launchpad-stack">
      <!-- Instant Search Trigger Strip (Utility Above the Fold, Zero Editorial Fluff) -->
      <div class="launchpad-command-bar">
        <button
          type="button"
          class="launchpad-search-trigger"
          @click="$emit('open-search')"
        >
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="M21 21l-4.35-4.35" />
          </svg>
          <span class="trigger-placeholder">{{ t('search.placeholder') }}</span>
          <kbd class="trigger-kbd">Q</kbd>
        </button>

        <div class="chronicle-mini tabular-nums">
          <button
            type="button"
            class="chronicle-pill"
            @click="$emit('select-view', 'runes', { runeUncollected: false })"
          >
            <span class="chronicle-dot chronicle-dot--rune"></span>
            <span>{{ t('nav.runes') }} {{ runeProgress.collected }}/{{ runeProgress.total }}</span>
          </button>
          <button
            type="button"
            class="chronicle-pill"
            @click="$emit('select-view', 'runewords', { rwUncollected: false })"
          >
            <span class="chronicle-dot chronicle-dot--rw"></span>
            <span>{{ t('nav.runewords') }} {{ runewordProgress.collected }}/{{ runewordProgress.total }}</span>
          </button>
        </div>
      </div>

      <!-- Bucket 1: Core Entity Catalogs (3px Red Primary Accent Bar) -->
      <div class="launchpad-bucket">
        <h1 class="obs-section-heading">{{ t('hub.bucketCatalogs') }}</h1>

        <div class="launchpad-grid">
          <button
            v-for="tile in catalogTiles"
            :key="tile.id"
            type="button"
            class="launchpad-tile"
            @click="$emit('select-view', tile.id)"
          >
            <span class="tile-well" :class="`tile-well--${tile.tone}`" aria-hidden="true">
              <!-- Crisp Vector Domain Glyphs -->
              <svg v-if="tile.icon === 'rune'" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8">
                <polygon points="12 2 20 7 18 19 6 19 4 7" />
                <path d="M9 9l6 6M15 9l-6 4M12 6v10" />
              </svg>
              <svg v-else-if="tile.icon === 'runeword'" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8">
                <path d="M14.5 4l5.5 5.5-9.5 9.5H5v-5.5L14.5 4z" />
                <circle cx="9.5" cy="14.5" r="1.2" fill="currentColor" />
                <circle cx="13" cy="11" r="1.2" fill="currentColor" />
              </svg>
              <svg v-else-if="tile.icon === 'base'" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8">
                <path d="M12 3l8 3v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6l8-3z" />
                <circle cx="10" cy="10" r="1.3" />
                <circle cx="14" cy="10" r="1.3" />
                <circle cx="10" cy="14" r="1.3" />
                <circle cx="14" cy="14" r="1.3" />
              </svg>
              <svg v-else-if="tile.icon === 'charm'" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8">
                <polygon points="12 2 19 9 12 22 5 9" />
                <path d="M9 9l4 4-2 5" />
              </svg>
              <svg v-else viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8">
                <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z" />
                <path d="M12 12l8-4.5M12 12v9M12 12L4 7.5" />
              </svg>
            </span>

            <span class="tile-title" :class="`tile-title--${tile.tone}`">
              {{ t(tile.labelKey) }}
            </span>
            <span class="tile-sub">{{ t(`${tile.labelKey}.sub`) }}</span>
            <span class="tile-badge tabular-nums">{{ tile.badge }}</span>
          </button>
        </div>
      </div>

      <!-- Bucket 2: Reference Tables, Calculators & Endgame (3px Teal Secondary Accent Bar) -->
      <div class="launchpad-bucket">
        <h2 class="obs-section-heading obs-section-heading--secondary">{{ t('hub.bucketTools') }}</h2>

        <div class="launchpad-grid">
          <button
            v-for="tile in toolTiles"
            :key="tile.id"
            type="button"
            class="launchpad-tile"
            @click="$emit('select-view', tile.id)"
          >
            <span class="tile-well" :class="`tile-well--${tile.tone}`" aria-hidden="true">
              <svg v-if="tile.icon === 'matcher'" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8">
                <rect x="3" y="4" width="18" height="16" rx="2" />
                <path d="M7 9h4M7 13h10M15 9l2 2 3-3" />
              </svg>
              <svg v-else-if="tile.icon === 'trans'" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8">
                <path d="M4 6h9M8.5 4v2M5.5 6c.5 3.5 2.5 6 6 7.5M9.5 9.5C8.2 12 6.5 13.5 4 14.5" />
                <path d="M13 19l3.5-9 3.5 9M14.2 16h4.6" />
              </svg>
              <svg v-else-if="tile.icon === 'bp'" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8">
                <circle cx="12" cy="13" r="8" />
                <path d="M12 9v4l3 2M9 2h6" />
              </svg>
              <svg v-else-if="tile.icon === 'merc'" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8">
                <path d="M5 19L19 5M15 5h4v4M6 14l4 4" />
                <circle cx="8" cy="8" r="2.5" />
              </svg>
              <svg v-else viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8">
                <ellipse cx="12" cy="12" rx="7" ry="9" />
                <path d="M12 6c2 2 2 10 0 12M9 10c1.5 1 4.5 1 6 0" />
              </svg>
            </span>

            <span class="tile-title" :class="`tile-title--${tile.tone}`">
              {{ t(tile.labelKey) }}
            </span>
            <span class="tile-sub">{{ t(`${tile.labelKey}.sub`) }}</span>
            <span class="tile-badge tabular-nums">{{ tile.badge }}</span>
          </button>
        </div>
      </div>

      <p class="launchpad-hint">{{ t('hub.quickHint') }}</p>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { runes } from '../data/runes.js'
import { runewords } from '../data/runewords.js'
import { baseItems } from '../data/baseItems.js'
import { sunderAndEndgameItems } from '../data/charmsAndEndgame.js'
import { craftedRecipes } from '../data/craftedItems.js'
import { cubeRecipes } from '../data/cubeRecipes.js'
import { translationEntries } from '../data/translations.js'
import { classBreakpoints } from '../data/breakpointsAndEndgame.js'
import { mercenaries, farmingZones } from '../data/mercsAndFarming.js'
import { useI18n } from '../composables/useI18n.js'

const { runeProgress, runewordProgress, craftableCount = 0 } = defineProps({
  runeProgress: { type: Object, required: true },
  runewordProgress: { type: Object, required: true },
  craftableCount: { type: Number, default: 0 },
})

defineEmits(['select-view', 'open-search'])

const { t } = useI18n()

const catalogTiles = computed(() => [
  { id: 'runes', labelKey: 'nav.runes', icon: 'rune', tone: 'craft', badge: `${runes.length}` },
  { id: 'runewords', labelKey: 'nav.runewords', icon: 'runeword', tone: 'gold', badge: `${runewords.length}` },
  { id: 'bases', labelKey: 'nav.bases', icon: 'base', tone: 'attr', badge: `${baseItems.length}` },
  { id: 'charms', labelKey: 'nav.charms', icon: 'charm', tone: 'warn', badge: `${sunderAndEndgameItems.length}` },
  { id: 'cube', labelKey: 'nav.cube', icon: 'cube', tone: 'craft', badge: `${craftedRecipes.length + cubeRecipes.length}` },
])

const toolTiles = computed(() => [
  {
    id: 'matcher',
    labelKey: 'nav.matcher',
    icon: 'matcher',
    tone: 'group',
    badge: craftableCount > 0 ? `${craftableCount} Ready` : 'Stash',
  },
  { id: 'translations', labelKey: 'nav.translations', icon: 'trans', tone: 'warn', badge: `${translationEntries.length}` },
  { id: 'breakpoints', labelKey: 'nav.breakpoints', icon: 'bp', tone: 'attr', badge: `${classBreakpoints.length} Classes` },
  { id: 'mercs', labelKey: 'nav.mercs', icon: 'merc', tone: 'gold', badge: `${mercsCount}` },
  { id: 'farming', labelKey: 'nav.farming', icon: 'farm', tone: 'danger', badge: `Alvl 85` },
])

const mercsCount = `${mercenaries.length} Mercs`
void farmingZones
</script>

<style scoped>
.launchpad-stack {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.launchpad-command-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 10px 12px;
  background: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-md);
}

.launchpad-search-trigger {
  flex: 1 1 280px;
  display: flex;
  align-items: center;
  gap: 9px;
  height: 36px;
  padding: 0 10px 0 12px;
  background: var(--bg-media-well);
  border: 1px solid var(--border-strong);
  border-radius: var(--radius-md);
  color: var(--text-secondary);
  font-size: 13px;
  text-align: left;
  transition: border-color var(--transition-fast), color var(--transition-fast);
}

.launchpad-search-trigger:hover {
  border-color: var(--border-active);
  color: var(--text-primary);
}

.trigger-placeholder {
  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.trigger-kbd {
  padding: 1px 6px;
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 600;
  color: var(--semantic-highlight);
  background: var(--bg-surface);
  border: 1px solid var(--border-strong);
  border-radius: var(--radius-sm);
}

.chronicle-mini {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
}

.chronicle-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 10px;
  font-size: 12px;
  color: var(--text-secondary);
  background: var(--bg-surface-elevated);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-sm);
  transition: border-color var(--transition-fast), color var(--transition-fast);
}

.chronicle-pill:hover {
  color: var(--text-primary);
  border-color: var(--border-strong);
}

.chronicle-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
}

.chronicle-dot--rune {
  background: var(--semantic-craft);
}

.chronicle-dot--rw {
  background: var(--semantic-group);
}

.launchpad-bucket {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

/* SKILL Section 3 Exact Responsive Breakpoints: <640px = 3 cols | 640–1023px = 4 cols | >=1024px = 5 cols */
.launchpad-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
}

@media (min-width: 640px) {
  .launchpad-grid {
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 10px;
  }
}

@media (min-width: 1024px) {
  .launchpad-grid {
    grid-template-columns: repeat(5, minmax(0, 1fr));
    gap: 12px;
  }
}

.launchpad-tile {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  gap: 6px;
  padding: 14px 8px 12px;
  background: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-md);
  text-align: center;
  transition: background-color var(--transition-fast), border-color var(--transition-fast);
}

.launchpad-tile:hover {
  background: var(--bg-surface-hover);
  border-color: var(--border-strong);
}

.tile-well {
  width: 44px;
  height: 44px;
  border-radius: var(--radius-md);
  background: var(--bg-media-well);
  border: 1px solid var(--border-subtle);
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.tile-well--gold,
.tile-title--gold {
  color: var(--semantic-highlight);
}

.tile-well--craft,
.tile-title--craft {
  color: var(--semantic-craft);
}

.tile-well--attr,
.tile-title--attr {
  color: var(--semantic-attribute);
}

.tile-well--group,
.tile-title--group {
  color: var(--semantic-group);
}

.tile-well--warn {
  color: var(--semantic-warning);
}

.tile-title--warn {
  color: var(--semantic-highlight);
}

.tile-well--danger {
  color: var(--semantic-danger);
}

.tile-title--danger {
  color: var(--text-primary);
}

.tile-title {
  font-size: 13.5px;
  font-weight: 600;
  line-height: 1.25;
}

.tile-sub {
  font-size: 11.5px;
  color: var(--text-secondary);
  line-height: 1.35;
}

.tile-badge {
  font-size: 11px;
  color: var(--text-muted);
  background: var(--bg-media-well);
  border: 1px solid var(--border-subtle);
  padding: 1px 6px;
  border-radius: var(--radius-sm);
  margin-top: auto;
}

@media (max-width: 639px) {
  .tile-sub {
    display: none;
  }

  .launchpad-tile {
    padding: 12px 6px 10px;
  }

  .tile-title {
    font-size: 12.5px;
  }
}

.launchpad-hint {
  font-size: 12px;
  color: var(--text-muted);
  text-align: center;
}
</style>
