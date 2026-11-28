<template>
  <section class="view-shell" id="matcher-top">
    <div class="container">
      <div class="view-topbar">
        <div>
          <h1 class="obs-section-heading">{{ t('matcher.title') }}</h1>
          <p class="obs-section-desc">{{ t('matcher.desc') }}</p>
        </div>
      </div>

      <!-- Horadric Stash Vault Grid -->
      <div class="filter-panel matcher-vault">
        <div class="matcher-head">
          <span class="matcher-counter tabular-nums">
            <D2Icon name="stash" :size="15" />
            <span>{{ t('matcher.selectedCount', { count: ownedRunes.size }) }}</span>
          </span>

          <div class="chip-row">
            <button type="button" class="obs-chip obs-chip--reset" @click="$emit('preset', 'clear')">
              {{ t('common.clear') }}
            </button>
            <button type="button" class="obs-chip" @click="$emit('preset', 'low')">
              {{ t('matcher.presetLow') }}
            </button>
            <button type="button" class="obs-chip" @click="$emit('preset', 'low-mid')">
              {{ t('matcher.presetMid') }}
            </button>
            <button type="button" class="obs-chip" @click="$emit('preset', 'all')">
              {{ t('common.all') }}
            </button>
          </div>
        </div>

        <!-- 33 Carved Rune Stones Vault -->
        <div class="stash-grid">
          <button
            v-for="r in runes"
            :key="r.id"
            type="button"
            class="stash-tile"
            :class="{ selected: ownedRunes.has(r.name), high: r.tier === 'high' }"
            :aria-pressed="ownedRunes.has(r.name)"
            @mouseenter="showRuneTooltip($event, r)"
            @mousemove="moveTooltip($event)"
            @mouseleave="hideTooltip"
            @click="$emit('toggle-rune', r.name)"
          >
            <RuneStoneIcon :rune-id="r.id" :tier="r.tier" :owned="ownedRunes.has(r.name)" :size="26" />
            <div class="stash-copy">
              <span class="stash-name">{{ isZH ? r.nameTW : r.name }}</span>
              <span class="stash-sub tabular-nums">
                #{{ String(r.id).padStart(2, '0') }}<template v-if="isZH"> · {{ r.name }}</template>
              </span>
            </div>
          </button>
        </div>
      </div>

      <!-- Result Mode Tabs -->
      <div class="subcat-grid" role="tablist">
        <button
          type="button"
          class="subcat-tile tabular-nums"
          :class="{ active: resultTab === 'craftable' }"
          @click="resultTab = 'craftable'"
        >
          <D2Icon name="weapon" :size="15" />
          <span>{{ t('matcher.tabCraftable', { count: results.craftable.length }) }}</span>
        </button>
        <button
          type="button"
          class="subcat-tile tabular-nums"
          :class="{ active: resultTab === 'almost' }"
          @click="resultTab = 'almost'"
        >
          <D2Icon name="sunder" :size="15" />
          <span>{{ t('matcher.tabAlmost', { count: results.almostReady.length }) }}</span>
        </button>
      </div>

      <div v-if="ownedRunes.size === 0" class="zero-state">
        <p class="zero-state-desc">{{ t('matcher.emptyPick') }}</p>
      </div>

      <!-- Craftable Now Plates -->
      <div v-else-if="resultTab === 'craftable'">
        <div v-if="results.craftable.length > 0" class="d2-plate-grid">
          <article
            v-for="rw in results.craftable"
            :key="rw.id"
            class="d2-item-plate d2-item-plate--craftable"
            @mouseenter="showRunewordTooltip($event, rw)"
            @mousemove="moveTooltip($event)"
            @mouseleave="hideTooltip"
          >
            <div class="d2-plate-head">
              <button
                type="button"
                class="match-plate-title"
                @click="$emit('jump-runeword', rw.name)"
              >
                {{ isZH ? rw.nameTW : rw.name }}
              </button>
              <span class="d2-item-en">{{ isZH ? rw.name : rw.nameTW }}</span>
              <div class="d2-item-basetype tabular-nums">
                {{ rw.sockets }}S · {{ rw.itemTypes[langKey].join(' / ') }} · Lv {{ rw.level }}
              </div>
              <div class="d2-rune-chant">'{{ rw.runes.join('') }}'</div>

              <div class="token-strip match-strip">
                <button
                  v-for="(rn, idx) in rw.runes"
                  :key="`${rw.id}-${rn}-${idx}`"
                  type="button"
                  class="rune-badge-btn rune-badge-btn--owned"
                  @mouseenter.stop="showRuneTooltip($event, rn)"
                  @mousemove.stop="moveTooltip($event)"
                  @mouseleave.stop="hideTooltip"
                  @click="$emit('inspect-rune', rn)"
                >
                  {{ isZH ? `${runeTW(rn)} (${rn})` : rn }}
                </button>
              </div>
            </div>

            <div class="d2-plate-mods">
              <StatLine
                v-for="(p, pIdx) in rw.properties[langKey].slice(0, 5)"
                :key="pIdx"
                :text="p"
              />
            </div>
          </article>
        </div>
        <div v-else class="zero-state">
          <p class="zero-state-desc">{{ t('common.zeroTitle') }}</p>
        </div>
      </div>

      <!-- 1-Rune-Away Plates -->
      <div v-else>
        <div v-if="results.almostReady.length > 0" class="d2-plate-grid">
          <article
            v-for="entry in results.almostReady"
            :key="entry.runeword.id"
            class="d2-item-plate"
            @mouseenter="showRunewordTooltip($event, entry.runeword)"
            @mousemove="moveTooltip($event)"
            @mouseleave="hideTooltip"
          >
            <div class="d2-plate-toolbar">
              <span class="missing-pill">
                {{ t('matcher.missingOne', { rune: isZH ? `${runeTW(entry.missingRune)} ${entry.missingRune}` : entry.missingRune }) }}
              </span>
              <span class="tabular-nums">{{ entry.runeword.sockets }}S · Lv {{ entry.runeword.level }}</span>
            </div>

            <div class="d2-plate-head">
              <button
                type="button"
                class="match-plate-title"
                @click="$emit('jump-runeword', entry.runeword.name)"
              >
                {{ isZH ? entry.runeword.nameTW : entry.runeword.name }}
              </button>
              <span class="d2-item-en">{{ isZH ? entry.runeword.name : entry.runeword.nameTW }}</span>
              <div class="d2-item-basetype">{{ entry.runeword.itemTypes[langKey].join(' / ') }}</div>

              <div class="token-strip match-strip">
                <button
                  v-for="(rn, idx) in entry.runeword.runes"
                  :key="`${entry.runeword.id}-${rn}-${idx}`"
                  type="button"
                  class="rune-badge-btn"
                  :class="{
                    'rune-badge-btn--owned': ownedRunes.has(rn),
                    'rune-badge-btn--missing': !ownedRunes.has(rn),
                  }"
                  @mouseenter.stop="showRuneTooltip($event, rn)"
                  @mousemove.stop="moveTooltip($event)"
                  @mouseleave.stop="hideTooltip"
                  @click="$emit('inspect-rune', rn)"
                >
                  {{ isZH ? `${runeTW(rn)} (${rn})` : rn }}
                </button>
              </div>
            </div>

            <div class="d2-plate-mods">
              <StatLine
                v-for="(p, pIdx) in entry.runeword.properties[langKey].slice(0, 4)"
                :key="pIdx"
                :text="p"
              />
            </div>
          </article>
        </div>
        <div v-else class="zero-state">
          <p class="zero-state-desc">{{ t('common.zeroTitle') }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import { runes } from '../data/runes.js'
import { useI18n } from '../composables/useI18n.js'
import { useGameTooltip } from '../composables/useGameTooltip.js'
import RuneStoneIcon from './RuneStoneIcon.vue'
import D2Icon from './D2Icon.vue'
import StatLine from './StatLine.vue'

defineProps({
  ownedRunes: { type: Object, required: true },
  results: { type: Object, required: true },
})

defineEmits(['toggle-rune', 'preset', 'inspect-rune', 'jump-runeword'])

const { t, isZH, langKey } = useI18n()
const { showRuneTooltip, showRunewordTooltip, moveTooltip, hideTooltip } = useGameTooltip()
const resultTab = ref('craftable')
const runeByName = new Map(runes.map((r) => [r.name, r]))

function runeTW(name) {
  return runeByName.get(name)?.nameTW ?? name
}
</script>

<style scoped>
.matcher-vault {
  gap: 12px;
}

.matcher-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.matcher-counter {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-family: var(--font-serif);
  font-size: 14px;
  font-weight: 700;
  color: var(--d2-craft);
}

.stash-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 5px;
}

@media (min-width: 640px) {
  .stash-grid {
    grid-template-columns: repeat(6, minmax(0, 1fr));
  }
}

@media (min-width: 1100px) {
  .stash-grid {
    grid-template-columns: repeat(11, minmax(0, 1fr));
  }
}

.stash-tile {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 7px;
  background: #090806;
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-sm);
  text-align: left;
  transition: border-color var(--transition-fast), background-color var(--transition-fast);
}

.stash-tile:hover {
  background: #1c1610;
  border-color: var(--border-gold);
}

.stash-tile.selected {
  background: linear-gradient(180deg, rgba(240, 142, 44, 0.2) 0%, rgba(30, 20, 10, 0.9) 100%);
  border-color: var(--d2-craft);
}

.stash-tile.high.selected {
  background: linear-gradient(180deg, rgba(212, 63, 47, 0.25) 0%, rgba(40, 16, 12, 0.9) 100%);
  border-color: var(--crimson-bright);
}

.stash-copy {
  min-width: 0;
  display: flex;
  flex-direction: column;
  line-height: 1.15;
}

.stash-name {
  font-size: 12px;
  font-weight: 700;
  color: var(--text-primary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.stash-sub {
  font-size: 10px;
  color: var(--text-muted);
  white-space: nowrap;
}

.match-plate-title {
  font-family: var(--font-serif);
  font-size: 17px;
  font-weight: 700;
  color: var(--d2-unique);
}

.match-plate-title:hover {
  color: var(--d2-unique-bright);
  text-decoration: underline;
}

.match-strip {
  margin-top: 6px;
  justify-content: center;
}

.missing-pill {
  font-size: 11px;
  font-weight: 700;
  color: var(--d2-danger);
  background: rgba(226, 76, 76, 0.12);
  border: 1px solid rgba(226, 76, 76, 0.45);
  padding: 1px 7px;
  border-radius: 2px;
}

.rune-badge-btn--missing {
  color: var(--d2-danger);
  background: rgba(226, 76, 76, 0.1);
  border: 1px dashed rgba(226, 76, 76, 0.6);
}
</style>
