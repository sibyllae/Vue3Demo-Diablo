<template>
  <section class="view-shell" id="cube-top">
    <div class="container">
      <div class="view-topbar">
        <div>
          <h1 class="obs-section-heading">{{ t('cube.title') }}</h1>
          <p class="obs-section-desc">{{ t('cube.desc') }}</p>
        </div>
        <button type="button" class="hub-back-btn" @click="$emit('go-home')">
          ← {{ t('brand.hub') }}
        </button>
      </div>

      <!-- 3-Way Sub-View Switcher -->
      <div class="subcat-grid" role="tablist">
        <button
          type="button"
          class="subcat-tile"
          :class="{ active: filters.cubeTab === 'crafted' }"
          @click="filters.cubeTab = 'crafted'"
        >
          <span class="subcat-icon" aria-hidden="true">🔶</span>
          <span>{{ t('cube.tab.crafted') }}</span>
        </button>
        <button
          type="button"
          class="subcat-tile"
          :class="{ active: filters.cubeTab === 'recipes' }"
          @click="filters.cubeTab = 'recipes'"
        >
          <span class="subcat-icon" aria-hidden="true">❖</span>
          <span>{{ t('cube.tab.recipes') }}</span>
        </button>
        <button
          type="button"
          class="subcat-tile"
          :class="{ active: filters.cubeTab === 'upgrades' }"
          @click="filters.cubeTab = 'upgrades'"
        >
          <span class="subcat-icon" aria-hidden="true">⬆</span>
          <span>{{ t('cube.tab.upgrades') }}</span>
        </button>
      </div>

      <!-- TAB 1: 4-Series Crafted Items -->
      <template v-if="filters.cubeTab === 'crafted'">
        <!-- Crafting ilvl Rules Cheat Sheet Table -->
        <div class="obs-table-wrap rules-table-gap">
          <table class="obs-table tabular-nums">
            <thead>
              <tr>
                <th>Craft Formula / Threshold</th>
                <th>Core Rule</th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="r in craftingRules"
                :key="r.id"
                :class="{ 'obs-row--diff': r.highlight }"
              >
                <td class="rule-metric">{{ r.metric }}</td>
                <td>{{ r.rule[langKey] }}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="filter-panel">
          <div class="chip-row">
            <button
              v-for="s in seriesChips"
              :key="s.value"
              type="button"
              class="obs-chip"
              :class="{ active: filters.craftSeries === s.value }"
              @click="filters.craftSeries = s.value"
            >
              {{ t(s.labelKey) }}
            </button>
          </div>
        </div>

        <div class="jump-cloud">
          <span class="jump-cloud-label">{{ t('common.jumpIndex') }}</span>
          <button
            v-for="cr in filteredCrafted"
            :key="`jump-${cr.id}`"
            type="button"
            class="jump-tag"
            @click="$emit('jump-slug', cr.id)"
          >
            {{ isZH ? cr.nameTW : cr.name }}
          </button>
        </div>

        <div class="card-stack">
          <article
            v-for="cr in filteredCrafted"
            :id="cr.id"
            :key="cr.id"
            class="entity-card"
            :class="{ 'entity-card--pulsing': pulsedSlug === cr.id }"
          >
            <div class="entity-header">
              <div class="entity-title-group">
                <h2 class="entity-title entity-title--craft">
                  {{ isZH ? cr.nameTW : cr.name }}
                  <span class="entity-canonical">({{ isZH ? cr.name : cr.nameTW }})</span>
                </h2>
                <span v-if="cr.featured" class="scope-badge">Hot Meta</span>
              </div>
              <div class="entity-actions">
                <CopyAnchorButton :slug="cr.id" />
              </div>
            </div>

            <div class="entity-body">
              <div class="entity-well craft-well" :class="`craft-well--${cr.series}`">
                <span class="craft-gem-dot"></span>
                <span class="craft-series-tag">{{ cr.series.toUpperCase() }}</span>
              </div>

              <div class="entity-specs">
                <div class="spec-kv">
                  <span class="spec-key">Base</span>
                  <span class="spec-val">{{ cr.bases[langKey] }}</span>
                </div>
                <div class="spec-kv">
                  <span class="spec-key">Recipe</span>
                  <div class="token-strip">
                    <button
                      type="button"
                      class="rune-badge-btn"
                      @click="$emit('inspect-rune', cr.rune)"
                    >
                      {{ cr.rune }} <span class="rune-badge-idx">#{{ String(cr.runeId).padStart(2, '0') }}</span>
                    </button>
                    <span class="spec-val">+ {{ cr.gem[langKey] }} + Jewel</span>
                  </div>
                </div>
                <div class="spec-kv">
                  <span class="spec-key">Best clvl</span>
                  <span class="spec-val stat-range">{{ cr.bestClvl }}</span>
                </div>
              </div>

              <div class="entity-mods">
                <StatLine
                  v-for="(fm, idx) in cr.fixedMods[langKey]"
                  :key="idx"
                  :text="fm"
                />
                <StatLine :text="cr.targetRoll[langKey]" variant="warning" />
              </div>
            </div>
          </article>
        </div>
      </template>

      <!-- TAB 2: Essential Horadric Cube Formulas -->
      <template v-else-if="filters.cubeTab === 'recipes'">
        <div class="filter-panel">
          <div class="chip-row">
            <button
              v-for="cat in cubeCategories"
              :key="cat.value"
              type="button"
              class="obs-chip"
              :class="{ active: filters.cubeCat === cat.value }"
              @click="filters.cubeCat = cat.value"
            >
              {{ t(cat.labelKey) }}
            </button>
          </div>
        </div>

        <div class="card-stack">
          <article
            v-for="rc in filteredCubeRecipes"
            :id="`cube-${rc.id}`"
            :key="rc.id"
            class="entity-card"
            :class="{ 'entity-card--pulsing': pulsedSlug === `cube-${rc.id}` }"
          >
            <div class="entity-header">
              <div class="entity-title-group">
                <h2 class="entity-title">{{ rc.title[langKey] }}</h2>
                <span class="legacy-badge">{{ t(`cube.cat.${rc.category}`) }}</span>
              </div>
              <div class="entity-actions">
                <CopyAnchorButton :slug="`cube-${rc.id}`" />
              </div>
            </div>

            <div class="entity-body">
              <div class="entity-well">
                <span class="craft-series-tag">CUBE</span>
              </div>

              <div class="entity-specs">
                <div class="token-strip">
                  <span
                    v-for="ing in rc.ingredients[langKey]"
                    :key="ing"
                    class="obs-chip"
                  >
                    {{ ing }}
                  </span>
                </div>
              </div>

              <div class="entity-mods">
                <StatLine :text="rc.result[langKey]" />
              </div>
            </div>
          </article>
        </div>
      </template>

      <!-- TAB 3: 33 Rune Upgrade Table (Diff-Highlighted at Key Rule Transitions) -->
      <template v-else>
        <div class="obs-table-wrap">
          <table class="obs-table tabular-nums">
            <thead>
              <tr>
                <th>#</th>
                <th>Input Runes</th>
                <th>Required Gem</th>
                <th>Result Rune</th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="r in upgradableRunes"
                :key="r.id"
                :class="{ 'obs-row--diff': r.id === 10 || r.id === 21 }"
                class="clickable-row"
                @click="$emit('inspect-rune', r)"
              >
                <td class="text-muted">#{{ String(r.id).padStart(2, '0') }}</td>
                <td>
                  <strong>{{ r.cubeUpgrade.count }}×</strong>
                  {{ isZH ? `${r.nameTW} (${r.name})` : r.name }}
                </td>
                <td>
                  {{ r.cubeUpgrade.gem ? (isZH ? r.cubeUpgrade.gemTW : r.cubeUpgrade.gem) : '—' }}
                </td>
                <td class="up-result">
                  → {{ r.cubeUpgrade.nextRune }} (#{{ String(r.id + 1).padStart(2, '0') }})
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </template>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { runes } from '../data/runes.js'
import { cubeRecipes } from '../data/cubeRecipes.js'
import { craftedRecipes, craftingRules } from '../data/craftedItems.js'
import { useI18n } from '../composables/useI18n.js'
import StatLine from './StatLine.vue'
import CopyAnchorButton from './CopyAnchorButton.vue'

const { filters, pulsedSlug = '' } = defineProps({
  filters: { type: Object, required: true },
  pulsedSlug: { type: String, default: '' },
})

defineEmits(['go-home', 'jump-slug', 'inspect-rune'])

const { t, isZH, langKey } = useI18n()

const seriesChips = [
  { value: 'all', labelKey: 'cube.series.all' },
  { value: 'caster', labelKey: 'cube.series.caster' },
  { value: 'blood', labelKey: 'cube.series.blood' },
  { value: 'hitpower', labelKey: 'cube.series.hitpower' },
  { value: 'safety', labelKey: 'cube.series.safety' },
]

const cubeCategories = [
  { value: 'all', labelKey: 'cube.cat.all' },
  { value: 'socket', labelKey: 'cube.cat.socket' },
  { value: 'upgrade', labelKey: 'cube.cat.upgrade' },
  { value: 'craft', labelKey: 'cube.cat.craft' },
  { value: 'utility', labelKey: 'cube.cat.utility' },
]

const filteredCrafted = computed(() => {
  if (filters.craftSeries === 'all') return craftedRecipes
  return craftedRecipes.filter((c) => c.series === filters.craftSeries)
})

const filteredCubeRecipes = computed(() => {
  if (filters.cubeCat === 'all') return cubeRecipes
  return cubeRecipes.filter((c) => c.category === filters.cubeCat)
})

const upgradableRunes = computed(() => runes.filter((r) => r.cubeUpgrade !== null))
</script>

<style scoped>
.rules-table-gap {
  margin-bottom: 12px;
}

.rule-metric {
  font-weight: 600;
  color: var(--semantic-highlight);
  white-space: nowrap;
}

.craft-gem-dot {
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: currentColor;
}

.craft-well--caster {
  color: #b197fc;
}

.craft-well--blood {
  color: #ff6b6b;
}

.craft-well--hitpower {
  color: #74c0fc;
}

.craft-well--safety {
  color: #2ecc71;
}

.craft-series-tag {
  font-size: 11px;
  font-weight: 600;
  color: var(--text-secondary);
}

.clickable-row {
  cursor: pointer;
}

.text-muted {
  color: var(--text-muted);
}

.up-result {
  font-weight: 600;
  color: var(--semantic-craft);
}
</style>
