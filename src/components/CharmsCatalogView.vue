<template>
  <section class="view-shell" id="charms-top">
    <div class="container">
      <div class="view-topbar">
        <div>
          <h1 class="obs-section-heading">{{ t('charms.title') }}</h1>
          <p class="obs-section-desc">{{ t('charms.desc') }}</p>
        </div>
        <button type="button" class="hub-back-btn" @click="$emit('go-home')">
          ← {{ t('brand.hub') }}
        </button>
      </div>

      <!-- Visual Sub-Category Switcher -->
      <div class="subcat-grid" role="tablist">
        <button
          v-for="cat in charmCategories"
          :key="cat.value"
          type="button"
          class="subcat-tile"
          :class="{ active: filters.charmCat === cat.value }"
          @click="filters.charmCat = cat.value"
        >
          <span class="subcat-icon" aria-hidden="true">{{ cat.glyph }}</span>
          <span>{{ t(cat.labelKey) }}</span>
        </button>
      </div>

      <!-- Filter Bar -->
      <div class="filter-panel">
        <div class="filter-search-row">
          <div class="filter-input-wrap">
            <svg class="filter-input-icon" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <path d="M21 21l-4.35-4.35" />
            </svg>
            <input
              v-model="filters.charmQ"
              type="search"
              class="filter-input"
              :placeholder="t('charms.search')"
              autocomplete="off"
            />
            <button
              v-if="filters.charmQ"
              type="button"
              class="filter-input-clear"
              @click="filters.charmQ = ''"
            >
              ✕
            </button>
          </div>

          <div class="filter-status-bar">
            <span class="filter-count tabular-nums" aria-live="polite">
              {{ t('common.showing', { shown: filteredCharms.length, total: sunderAndEndgameItems.length }) }}
            </span>

            <button
              v-if="hasActiveFilters"
              type="button"
              class="obs-chip obs-chip--reset"
              @click="resetFilters"
            >
              {{ t('common.clear') }}
            </button>
          </div>
        </div>
      </div>

      <!-- Inline Quick-Jump Tag Cloud -->
      <div v-if="filteredCharms.length > 0" class="jump-cloud">
        <span class="jump-cloud-label">{{ t('common.jumpIndex') }}</span>
        <button
          v-for="c in filteredCharms"
          :key="`jump-${c.id}`"
          type="button"
          class="jump-tag"
          @click="$emit('jump-slug', c.id)"
        >
          {{ isZH ? c.nameTW : c.name }}
        </button>
      </div>

      <!-- 3-Zone Horizontal Data Cards -->
      <div v-if="filteredCharms.length > 0" class="card-stack">
        <article
          v-for="c in filteredCharms"
          :id="c.id"
          :key="c.id"
          class="entity-card"
          :class="{ 'entity-card--pulsing': pulsedSlug === c.id }"
        >
          <div class="entity-header">
            <div class="entity-title-group">
              <h2 class="entity-title">
                {{ isZH ? c.nameTW : c.name }}
                <span class="entity-canonical">({{ isZH ? c.name : c.nameTW }})</span>
              </h2>
              <span v-if="c.category === 'colossal-jewel' || c.category === 'renewed'" class="scope-badge">RotW</span>
              <span v-if="c.legacyTW" class="legacy-badge">{{ c.legacyTW }}</span>
            </div>

            <div class="entity-actions">
              <CopyAnchorButton :slug="c.id" />
            </div>
          </div>

          <div class="entity-body">
            <!-- Zone 1: Visual Well -->
            <div class="entity-well" :class="`charm-well--${c.element}`">
              <svg viewBox="0 0 28 28" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true">
                <polygon points="14 2 24 10 14 26 4 10" fill="rgba(199, 179, 119, 0.08)" />
                <path d="M10 10l6 6-3 6" />
              </svg>
              <span class="well-elem">{{ c.element.toUpperCase() }}</span>
            </div>

            <!-- Zone 2: Baseline Specs -->
            <div class="entity-specs">
              <div class="spec-kv">
                <span class="spec-key">{{ t('common.level') }}</span>
                <span class="spec-val">Lv {{ c.level }}</span>
              </div>
              <div class="spec-kv">
                <span class="spec-key">{{ t('charms.size') }}</span>
                <span class="spec-val">{{ c.size }}</span>
              </div>
              <div class="spec-kv">
                <span class="spec-key">{{ t('charms.source') }}</span>
                <span class="spec-val">{{ c.dropSource[langKey] }}</span>
              </div>
            </div>

            <!-- Zone 3: Positive Modifiers + Scoped Drawbacks -->
            <div class="entity-mods">
              <StatLine
                v-for="(m, idx) in c.mods[langKey]"
                :key="`m-${idx}`"
                :text="m"
              />
              <StatLine
                v-for="(p, idx) in c.penalties[langKey]"
                :key="`p-${idx}`"
                :text="p"
                variant="danger"
              />
            </div>
          </div>

          <div class="entity-footer">
            <div class="footer-meta">
              <span>Type: {{ c.category.toUpperCase() }}</span>
              <span>·</span>
              <span>Element: {{ c.element.toUpperCase() }}</span>
            </div>
          </div>
        </article>
      </div>

      <div v-else class="zero-state">
        <p class="zero-state-title">{{ t('common.zeroTitle') }}</p>
        <p class="zero-state-desc">{{ t('common.zeroDesc') }}</p>
        <button type="button" class="zero-reset-btn" @click="resetFilters">
          {{ t('common.clear') }}
        </button>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { sunderAndEndgameItems } from '../data/charmsAndEndgame.js'
import { useI18n } from '../composables/useI18n.js'
import StatLine from './StatLine.vue'
import CopyAnchorButton from './CopyAnchorButton.vue'

const { filters, pulsedSlug = '' } = defineProps({
  filters: { type: Object, required: true },
  pulsedSlug: { type: String, default: '' },
})

defineEmits(['go-home', 'jump-slug'])

const { t, isZH, langKey } = useI18n()

const charmCategories = [
  { value: 'all', labelKey: 'charms.cat.all', glyph: '⊞' },
  { value: 'sunder', labelKey: 'charms.cat.sunder', glyph: '⚡' },
  { value: 'renewed', labelKey: 'charms.cat.renewed', glyph: '✦' },
  { value: 'unique-charm', labelKey: 'charms.cat.unique-charm', glyph: '🔥' },
  { value: 'colossal-jewel', labelKey: 'charms.cat.colossal-jewel', glyph: '💎' },
]

const filteredCharms = computed(() => {
  const q = filters.charmQ.trim().toLowerCase()
  return sunderAndEndgameItems.filter((c) => {
    if (filters.charmCat !== 'all' && c.category !== filters.charmCat) return false
    if (!q) return true
    return (
      c.name.toLowerCase().includes(q) ||
      c.nameTW.includes(q) ||
      c.legacyTW.toLowerCase().includes(q) ||
      c.mods.zh.some((m) => m.toLowerCase().includes(q)) ||
      c.mods.en.some((m) => m.toLowerCase().includes(q)) ||
      c.penalties.zh.some((p) => p.toLowerCase().includes(q))
    )
  })
})

const hasActiveFilters = computed(
  () => filters.charmQ.trim() !== '' || filters.charmCat !== 'all',
)

function resetFilters() {
  filters.charmQ = ''
  filters.charmCat = 'all'
}
</script>

<style scoped>
.well-elem {
  font-size: 10px;
  font-weight: 600;
  color: var(--text-muted);
}

.charm-well--cold {
  color: #74c0fc;
}

.charm-well--fire {
  color: #ff6b6b;
}

.charm-well--lightning {
  color: #f1c40f;
}

.charm-well--poison {
  color: #2ecc71;
}

.charm-well--magic {
  color: #b197fc;
}
</style>
