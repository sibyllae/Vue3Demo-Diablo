<template>
  <section class="view-shell sanctuary-desk">
    <div class="container desk-stack">
      <!-- 1. SANCTUARY COMMAND ALTAR (Atmospheric Header + Instant Search + Hot Meta Jumps) -->
      <div class="altar-banner">
        <div class="altar-top">
          <div class="altar-copy">
            <p class="altar-eyebrow">{{ t('hub.heroEyebrow') }}</p>
            <h1 class="altar-title">{{ t('hub.heroTitle') }}</h1>
            <p class="altar-desc">{{ t('hub.heroDesc') }}</p>
          </div>

          <!-- Holy Grail Progress Plaques -->
          <div class="grail-counters tabular-nums">
            <button
              type="button"
              class="grail-plaque"
              @click="$emit('select-view', 'runes', { runeUncollected: false })"
            >
              <span class="grail-label">{{ t('nav.runes') }}</span>
              <span class="grail-val grail-val--rune">{{ runeProgress.collected }}<small>/{{ runeProgress.total }}</small></span>
            </button>
            <button
              type="button"
              class="grail-plaque"
              @click="$emit('select-view', 'runewords', { rwUncollected: false })"
            >
              <span class="grail-label">{{ t('nav.runewords') }}</span>
              <span class="grail-val grail-val--rw">{{ runewordProgress.collected }}<small>/{{ runewordProgress.total }}</small></span>
            </button>
          </div>
        </div>

        <!-- Prominent Command Search Bar -->
        <div class="altar-search-row">
          <button
            type="button"
            class="altar-search-trigger"
            @click="$emit('open-search')"
          >
            <D2Icon name="search" :size="17" class="altar-search-icon" />
            <span class="altar-search-text">{{ t('search.placeholder') }}</span>
            <kbd class="altar-kbd">Q</kbd>
          </button>
        </div>

        <!-- 1-Click Veteran Quick-Jump Chips (Hoverable for Runewords!) -->
        <div class="hot-jumps-row">
          <span class="hot-jumps-label">{{ t('hub.hotLabel') }}</span>
          <button
            v-for="hot in hotShortcuts"
            :key="hot.label"
            type="button"
            class="hot-jump-chip"
            @mouseenter="hot.rw ? showRunewordTooltip($event, hot.rw) : null"
            @mousemove="hot.rw ? moveTooltip($event) : null"
            @mouseleave="hideTooltip"
            @click="onHotJump(hot)"
          >
            {{ isZH ? hot.zh : hot.en }}
          </button>
        </div>
      </div>

      <!-- 2. HORADRIC LIVE RUNE STASH TRAY (D2Runewizard Style — Toggle Owned Runes Right on Home!) -->
      <div class="stash-tray-card">
        <div class="stash-tray-head">
          <div>
            <h2 class="tray-heading">
              <D2Icon name="stash" :size="16" class="tray-icon" />
              <span>{{ t('hub.stashStripTitle') }}</span>
            </h2>
            <p class="tray-sub">{{ t('hub.stashStripSub') }}</p>
          </div>

          <div class="stash-tray-stats tabular-nums">
            <button
              v-if="craftableCount > 0"
              type="button"
              class="tray-stat-pill tray-stat-pill--ready"
              @click="$emit('select-view', 'runewords', { rwOnlyCraftable: true, rwCat: 'all', rwSockets: 'all', rwPatch: 'all', rwRune: 'all' })"
            >
              {{ t('hub.craftableNow', { count: craftableCount }) }}
            </button>
            <button
              v-if="almostCount > 0"
              type="button"
              class="tray-stat-pill tray-stat-pill--almost"
              @click="$emit('select-view', 'matcher')"
            >
              {{ t('hub.almostNow', { count: almostCount }) }}
            </button>
            <button
              type="button"
              class="tray-open-link"
              @click="$emit('select-view', 'matcher')"
            >
              {{ t('hub.openMatcher') }}
            </button>
          </div>
        </div>

        <!-- Compact 33-Rune Stone Strip -->
        <div class="mini-rune-strip">
          <button
            v-for="r in runes"
            :key="r.id"
            type="button"
            class="mini-rune-cell"
            :class="{
              owned: ownedRunes.has(r.name),
              high: r.tier === 'high',
            }"
            :aria-pressed="ownedRunes.has(r.name)"
            @mouseenter="showRuneTooltip($event, r)"
            @mousemove="moveTooltip($event)"
            @mouseleave="hideTooltip"
            @click="$emit('toggle-owned-rune', r.name)"
          >
            <RuneStoneIcon :rune-id="r.id" :tier="r.tier" :owned="ownedRunes.has(r.name)" :size="22" />
            <span class="mini-rune-label">{{ isZH ? r.nameTW : r.name }}</span>
            <span class="mini-rune-num tabular-nums">#{{ String(r.id).padStart(2, '0') }}</span>
          </button>
        </div>
      </div>

      <!-- 3. ICONIC LADDER & ENDGAME RUNEWORDS SPOTLIGHT (Hover to Preview Full D2 Tooltip!) -->
      <div class="spotlight-block">
        <div class="spotlight-head">
          <h2 class="obs-section-heading">{{ t('hub.metaSpotlight') }}</h2>
          <button
            type="button"
            class="tray-open-link"
            @click="$emit('select-view', 'runewords')"
          >
            {{ t('hub.viewAllRw') }}
          </button>
        </div>

        <div class="spotlight-grid">
          <button
            v-for="rw in spotlightRunewords"
            :key="rw.id"
            type="button"
            class="spotlight-plate"
            :class="{ 'spotlight-plate--ready': isRwCraftable(rw) }"
            @mouseenter="showRunewordTooltip($event, rw)"
            @mousemove="moveTooltip($event)"
            @mouseleave="hideTooltip"
            @click="$emit('jump-runeword', rw.name)"
          >
            <div class="sp-top">
              <span class="sp-name">{{ isZH ? rw.nameTW : rw.name }}</span>
              <span class="sp-meta tabular-nums">{{ rw.sockets }}S · Lv {{ rw.level }}</span>
            </div>
            <div class="sp-chant">'{{ rw.runes.join('') }}'</div>
            <div class="sp-bases">{{ rw.itemTypes[langKey].join(' · ') }}</div>
          </button>
        </div>
      </div>

      <!-- 4. TWO-WING HORADRIC CODEX DIRECTORY (Structured Asymmetric Plaques, Zero App-Icon Clutter) -->
      <div class="codex-wings">
        <!-- Wing I: Itemization & Horadric Forge -->
        <div class="codex-wing">
          <h2 class="obs-section-heading">{{ t('hub.bucketForge') }}</h2>
          <div class="tome-list">
            <button
              v-for="entry in forgeEntries"
              :key="entry.id"
              type="button"
              class="tome-plaque"
              @click="$emit('select-view', entry.id)"
            >
              <span class="tome-sigil" :class="`tome-sigil--${entry.tone}`">
                <D2Icon :name="entry.icon" :size="20" />
              </span>
              <span class="tome-body">
                <span class="tome-title">{{ t(entry.labelKey) }}</span>
                <span class="tome-desc">{{ t(`${entry.labelKey}.sub`) }}</span>
              </span>
              <span class="tome-count tabular-nums">{{ entry.badge }}</span>
            </button>
          </div>
        </div>

        <!-- Wing II: Combat Frames & Endgame Hunting -->
        <div class="codex-wing">
          <h2 class="obs-section-heading">{{ t('hub.bucketSanctuary') }}</h2>
          <div class="tome-list">
            <button
              v-for="entry in sanctuaryEntries"
              :key="entry.id"
              type="button"
              class="tome-plaque"
              @click="$emit('select-view', entry.id)"
            >
              <span class="tome-sigil" :class="`tome-sigil--${entry.tone}`">
                <D2Icon :name="entry.icon" :size="20" />
              </span>
              <span class="tome-body">
                <span class="tome-title">{{ t(entry.labelKey) }}</span>
                <span class="tome-desc">{{ t(`${entry.labelKey}.sub`) }}</span>
              </span>
              <span class="tome-count tabular-nums">{{ entry.badge }}</span>
            </button>
          </div>
        </div>
      </div>

      <p class="desk-hint">{{ t('hub.quickHint') }}</p>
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
import { mercenaries } from '../data/mercsAndFarming.js'
import { useI18n } from '../composables/useI18n.js'
import { useGameTooltip } from '../composables/useGameTooltip.js'
import D2Icon from './D2Icon.vue'
import RuneStoneIcon from './RuneStoneIcon.vue'

const {
  runeProgress,
  runewordProgress,
  ownedRunes,
  craftableCount = 0,
  almostCount = 0,
} = defineProps({
  runeProgress: { type: Object, required: true },
  runewordProgress: { type: Object, required: true },
  ownedRunes: { type: Object, required: true },
  craftableCount: { type: Number, default: 0 },
  almostCount: { type: Number, default: 0 },
})

const emit = defineEmits([
  'select-view',
  'open-search',
  'toggle-owned-rune',
  'jump-runeword',
  'navigate-shortcut',
])

const { t, isZH, langKey } = useI18n()
const { showRuneTooltip, showRunewordTooltip, moveTooltip, hideTooltip } = useGameTooltip()

const SPOTLIGHT_NAMES = ['Stealth', 'Spirit', 'Insight', 'Grief', 'Infinity', 'Enigma']
const spotlightRunewords = computed(() =>
  SPOTLIGHT_NAMES.map((n) => runewords.find((rw) => rw.name === n)).filter(Boolean),
)

function isRwCraftable(rw) {
  return ownedRunes.size > 0 && rw.runes.every((rn) => ownedRunes.has(rn))
}

const hotShortcuts = [
  { label: 'enigma', zh: '謎團 Enigma', en: 'Enigma', rw: 'Enigma' },
  { label: 'grief', zh: '悲痛／悔恨 Grief', en: 'Grief', rw: 'Grief' },
  { label: 'infinity', zh: '無限 Infinity', en: 'Infinity', rw: 'Infinity' },
  { label: 'spirit', zh: '精神 Spirit', en: 'Spirit', rw: 'Spirit' },
  { label: 'insight', zh: '靈光／眼光 Insight', en: 'Insight', rw: 'Insight' },
  { label: 'monarch', zh: '統治者大盾 (統盾)', en: 'Monarch 4S', view: 'bases', slug: 'base-monarch' },
  { label: 'sunder', zh: '天堂裂痕 (破電板)', en: 'Lightning Sunder', view: 'charms', slug: 'charm-crack-heavens' },
  { label: 'merc', zh: '三祈禱米山配裝', en: 'Triple-Prayer Merc', view: 'mercs', slug: 'merc-act2-prayer' },
]

function onHotJump(hot) {
  hideTooltip()
  if (hot.rw) {
    emit('jump-runeword', hot.rw)
  } else {
    emit('navigate-shortcut', { view: hot.view, slug: hot.slug })
  }
}

const forgeEntries = computed(() => [
  { id: 'runewords', labelKey: 'nav.runewords', icon: 'weapon', tone: 'gold', badge: `${runewords.length}` },
  { id: 'runes', labelKey: 'nav.runes', icon: 'jewel', tone: 'craft', badge: `${runes.length}` },
  { id: 'bases', labelKey: 'nav.bases', icon: 'shield', tone: 'socket', badge: `${baseItems.length}` },
  { id: 'charms', labelKey: 'nav.charms', icon: 'sunder', tone: 'gold', badge: `${sunderAndEndgameItems.length}` },
  { id: 'cube', labelKey: 'nav.cube', icon: 'cube', tone: 'craft', badge: `${craftedRecipes.length + cubeRecipes.length}` },
])

const sanctuaryEntries = computed(() => [
  {
    id: 'matcher',
    labelKey: 'nav.matcher',
    icon: 'stash',
    tone: 'set',
    badge: craftableCount > 0 ? `${craftableCount} Ready` : `${ownedRunes.size}/33`,
  },
  { id: 'breakpoints', labelKey: 'nav.breakpoints', icon: 'breakpoints', tone: 'magic', badge: `${classBreakpoints.length} Classes` },
  { id: 'mercs', labelKey: 'nav.mercs', icon: 'mercs', tone: 'gold', badge: `${mercenaries.length} Acts` },
  { id: 'farming', labelKey: 'nav.farming', icon: 'farming', tone: 'crimson', badge: 'Alvl 85 / Ubers' },
  { id: 'translations', labelKey: 'nav.translations', icon: 'translations', tone: 'rare', badge: `${translationEntries.length}` },
])
</script>

<style scoped>
.desk-stack {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

/* 1. Sanctuary Command Altar */
.altar-banner {
  position: relative;
  padding: 20px 20px 16px;
  background:
    radial-gradient(ellipse 75% 120% at 50% 0%, rgba(158, 36, 24, 0.22) 0%, transparent 70%),
    linear-gradient(180deg, #18130e 0%, #0e0b09 100%);
  border: 1px solid var(--border-gold);
  border-radius: var(--radius-md);
  box-shadow: var(--plate-shadow);
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.altar-banner::before {
  content: "";
  position: absolute;
  inset: 3px;
  border: 1px solid rgba(199, 179, 119, 0.12);
  pointer-events: none;
}

.altar-top {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  justify-content: space-between;
  gap: 14px;
}

.altar-copy {
  max-width: 720px;
}

.altar-eyebrow {
  font-family: var(--font-display);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.14em;
  color: var(--crimson-bright);
  margin-bottom: 4px;
}

.altar-title {
  font-family: var(--font-serif);
  font-size: clamp(22px, 3vw, 28px);
  font-weight: 700;
  color: var(--d2-unique-bright);
  letter-spacing: 0.03em;
  text-shadow: 0 2px 10px rgba(0, 0, 0, 0.9);
}

.altar-desc {
  margin-top: 4px;
  font-size: 13.5px;
  color: var(--text-secondary);
  line-height: 1.55;
}

.grail-counters {
  display: flex;
  align-items: center;
  gap: 8px;
}

.grail-plaque {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  padding: 7px 12px;
  background: rgba(8, 7, 6, 0.85);
  border: 1px solid var(--border-strong);
  border-radius: var(--radius-sm);
  transition: border-color var(--transition-fast);
}

.grail-plaque:hover {
  border-color: var(--d2-unique);
}

.grail-label {
  font-size: 11px;
  color: var(--text-muted);
}

.grail-val {
  font-family: var(--font-display);
  font-size: 16px;
  font-weight: 700;
}

.grail-val small {
  font-size: 11.5px;
  color: var(--text-muted);
  margin-left: 1px;
}

.grail-val--rune {
  color: var(--d2-craft);
}

.grail-val--rw {
  color: var(--d2-unique);
}

.altar-search-row {
  display: flex;
}

.altar-search-trigger {
  width: 100%;
  height: 42px;
  padding: 0 12px 0 14px;
  display: flex;
  align-items: center;
  gap: 10px;
  background: #070605;
  border: 1px solid var(--border-gold);
  border-radius: var(--radius-sm);
  box-shadow: inset 0 2px 8px rgba(0, 0, 0, 0.85);
  color: var(--text-secondary);
  font-size: 13.5px;
  text-align: left;
  transition: border-color var(--transition-fast), color var(--transition-fast);
}

.altar-search-trigger:hover {
  border-color: var(--d2-unique-bright);
  color: var(--text-primary);
}

.altar-search-icon {
  color: var(--d2-unique);
}

.altar-search-text {
  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.altar-kbd {
  padding: 2px 8px;
  font-family: var(--font-display);
  font-size: 11.5px;
  font-weight: 700;
  color: var(--d2-unique-bright);
  background: #1a1510;
  border: 1px solid var(--border-gold);
  border-radius: 2px;
}

.hot-jumps-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
}

.hot-jumps-label {
  font-size: 12px;
  font-weight: 600;
  color: var(--d2-unique);
}

.hot-jump-chip {
  padding: 3px 9px;
  font-size: 12px;
  color: var(--text-secondary);
  background: rgba(18, 14, 11, 0.9);
  border: 1px solid var(--border-strong);
  border-radius: var(--radius-sm);
  transition: border-color var(--transition-fast), color var(--transition-fast), background-color var(--transition-fast);
}

.hot-jump-chip:hover {
  border-color: var(--d2-unique);
  color: var(--d2-unique-bright);
  background: #221b14;
}

/* 2. Horadric Live Stash Strip */
.stash-tray-card {
  background: linear-gradient(180deg, #14100c 0%, #0c0a08 100%);
  border: 1px solid var(--border-strong);
  border-radius: var(--radius-md);
  box-shadow: var(--plate-shadow);
  padding: 14px 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.stash-tray-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 14px;
}

.tray-heading {
  font-family: var(--font-serif);
  font-size: 15.5px;
  font-weight: 700;
  color: var(--d2-craft);
  display: flex;
  align-items: center;
  gap: 7px;
}

.tray-sub {
  font-size: 12px;
  color: var(--text-secondary);
  margin-top: 2px;
}

.stash-tray-stats {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}

.tray-stat-pill {
  padding: 3px 9px;
  font-size: 12px;
  font-weight: 700;
  border-radius: var(--radius-sm);
}

.tray-stat-pill--ready {
  color: var(--d2-set);
  background: rgba(40, 217, 62, 0.12);
  border: 1px solid rgba(40, 217, 62, 0.45);
}

.tray-stat-pill--almost {
  color: var(--d2-rare);
  background: rgba(240, 220, 90, 0.1);
  border: 1px solid rgba(240, 220, 90, 0.38);
}

.tray-open-link {
  font-size: 12.5px;
  font-weight: 600;
  color: var(--d2-unique);
}

.tray-open-link:hover {
  color: var(--d2-unique-bright);
  text-decoration: underline;
}

.mini-rune-strip {
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 4px;
}

@media (min-width: 640px) {
  .mini-rune-strip {
    grid-template-columns: repeat(11, minmax(0, 1fr));
  }
}

.mini-rune-cell {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  padding: 5px 3px;
  background: #090806;
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-sm);
  transition: border-color var(--transition-fast), background-color var(--transition-fast);
}

.mini-rune-cell:hover {
  background: #1a1510;
  border-color: var(--border-gold);
}

.mini-rune-cell.owned {
  background: linear-gradient(180deg, rgba(240, 142, 44, 0.2) 0%, rgba(36, 24, 12, 0.85) 100%);
  border-color: var(--d2-craft);
  box-shadow: inset 0 0 8px rgba(240, 142, 44, 0.2);
}

.mini-rune-cell.high.owned {
  background: linear-gradient(180deg, rgba(212, 63, 47, 0.26) 0%, rgba(44, 18, 12, 0.9) 100%);
  border-color: var(--crimson-bright);
}

.mini-rune-label {
  font-size: 11px;
  font-weight: 600;
  color: var(--text-primary);
  line-height: 1.1;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 100%;
}

.mini-rune-num {
  font-size: 9.5px;
  color: var(--text-muted);
}

/* 3. Spotlight Strip */
.spotlight-block {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.spotlight-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.spotlight-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
}

@media (min-width: 768px) {
  .spotlight-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (min-width: 1100px) {
  .spotlight-grid {
    grid-template-columns: repeat(6, minmax(0, 1fr));
  }
}

.spotlight-plate {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 3px;
  padding: 11px 10px;
  background: var(--bg-tooltip);
  border: 1px solid var(--border-strong);
  border-radius: var(--radius-sm);
  box-shadow: var(--plate-shadow);
  text-align: center;
  transition: border-color var(--transition-fast), transform var(--transition-fast);
}

.spotlight-plate:hover {
  border-color: var(--d2-unique);
}

.spotlight-plate--ready {
  border-color: rgba(40, 217, 62, 0.5);
}

.sp-top {
  width: 100%;
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 4px;
}

.sp-name {
  font-family: var(--font-serif);
  font-size: 14px;
  font-weight: 700;
  color: var(--d2-unique);
}

.sp-meta {
  font-size: 10.5px;
  color: var(--text-muted);
}

.sp-chant {
  font-family: var(--font-display);
  font-size: 12px;
  font-weight: 700;
  color: var(--d2-craft);
  margin-top: 2px;
}

.sp-bases {
  font-size: 11px;
  color: var(--d2-socket);
}

/* 4. Two-Wing Horadric Codex Directory */
.codex-wings {
  display: grid;
  grid-template-columns: 1fr;
  gap: 18px;
}

@media (min-width: 900px) {
  .codex-wings {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.codex-wing {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.tome-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.tome-plaque {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 11px 14px;
  background: linear-gradient(90deg, #16120e 0%, #0e0c09 100%);
  border: 1px solid var(--border-strong);
  border-radius: var(--radius-sm);
  box-shadow: var(--bevel-inset);
  text-align: left;
  transition: border-color var(--transition-fast), background var(--transition-fast);
}

.tome-plaque:hover {
  border-color: var(--border-gold);
  background: linear-gradient(90deg, #211a13 0%, #14100c 100%);
}

.tome-sigil {
  width: 40px;
  height: 40px;
  border-radius: var(--radius-sm);
  background: #090806;
  border: 1px solid var(--border-subtle);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  color: var(--d2-unique);
}

.tome-sigil--craft {
  color: var(--d2-craft);
}

.tome-sigil--socket {
  color: var(--d2-socket);
}

.tome-sigil--set {
  color: var(--d2-set);
}

.tome-sigil--magic {
  color: var(--d2-magic);
}

.tome-sigil--crimson {
  color: var(--crimson-bright);
}

.tome-sigil--rare {
  color: var(--d2-rare);
}

.tome-body {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.tome-title {
  font-family: var(--font-serif);
  font-size: 14.5px;
  font-weight: 700;
  color: var(--d2-unique-bright);
}

.tome-desc {
  font-size: 12px;
  color: var(--text-secondary);
}

.tome-count {
  padding: 2px 8px;
  font-family: var(--font-display);
  font-size: 11px;
  font-weight: 600;
  color: var(--text-secondary);
  background: #090806;
  border: 1px solid var(--border-subtle);
  border-radius: 2px;
  white-space: nowrap;
}

.desk-hint {
  font-size: 12px;
  color: var(--text-muted);
  text-align: center;
}
</style>
