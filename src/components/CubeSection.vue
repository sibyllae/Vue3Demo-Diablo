<template>
  <section class="view-shell" id="cube-top">
    <div class="container">
      <div class="view-topbar">
        <div>
          <h1 class="obs-section-heading">{{ t('cube.title') }}</h1>
          <p class="obs-section-desc">{{ t('cube.desc') }}</p>
        </div>
      </div>

      <!-- 3-Way Horadric Tome Switcher (Zero Emojis) -->
      <div class="subcat-grid" role="tablist">
        <button
          type="button"
          class="subcat-tile"
          :class="{ active: filters.cubeTab === 'crafted' }"
          @click="filters.cubeTab = 'crafted'"
        >
          <D2Icon name="crafted" :size="15" />
          <span>{{ t('cube.tab.crafted') }}</span>
        </button>
        <button
          type="button"
          class="subcat-tile"
          :class="{ active: filters.cubeTab === 'recipes' }"
          @click="filters.cubeTab = 'recipes'"
        >
          <D2Icon name="cube" :size="15" />
          <span>{{ t('cube.tab.recipes') }}</span>
        </button>
        <button
          type="button"
          class="subcat-tile"
          :class="{ active: filters.cubeTab === 'upgrades' }"
          @click="filters.cubeTab = 'upgrades'"
        >
          <D2Icon name="upgrade" :size="15" />
          <span>{{ t('cube.tab.upgrades') }}</span>
        </button>
      </div>

      <!-- TAB 1: 4-Series Crafted Orange Items -->
      <template v-if="filters.cubeTab === 'crafted'">
        <div class="obs-table-wrap rules-table-gap">
          <table class="obs-table tabular-nums">
            <thead>
              <tr>
                <th>Horadric Crafting Formula</th>
                <th>Core ilvl / clvl Rule</th>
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

        <!-- Authentic Crafted Orange Item Plates -->
        <div class="d2-plate-grid">
          <article
            v-for="cr in filteredCrafted"
            :id="cr.id"
            :key="cr.id"
            class="d2-item-plate"
            :class="{ 'd2-item-plate--pulsing': pulsedSlug === cr.id }"
          >
            <div class="d2-plate-toolbar">
              <div class="d2-plate-badges">
                <span class="gem-tag" :class="`gem-tag--${cr.series}`">{{ cr.series.toUpperCase() }}</span>
                <span v-if="cr.featured" class="scope-badge">Meta Craft</span>
              </div>
              <CopyAnchorButton :slug="cr.id" />
            </div>

            <div class="d2-plate-head">
              <!-- Faceted Perfect Gem SVG -->
              <svg viewBox="0 0 28 28" width="28" height="28" class="faceted-gem" :class="`faceted-gem--${cr.series}`" aria-hidden="true">
                <polygon points="14 2 24 9 20 25 8 25 4 9" fill="currentColor" fill-opacity="0.24" stroke="currentColor" stroke-width="1.6" />
                <polygon points="14 6 19 11 17 21 11 21 9 11" fill="currentColor" fill-opacity="0.45" />
              </svg>

              <h2 class="d2-item-name d2-item-name--craft">
                {{ isZH ? cr.nameTW : cr.name }}
              </h2>
              <span class="d2-item-en">{{ isZH ? cr.name : cr.nameTW }}</span>
              <div class="d2-item-basetype">{{ cr.bases[langKey] }}</div>

              <!-- Formula Strip -->
              <div class="craft-recipe-strip">
                <button
                  type="button"
                  class="rune-badge-btn"
                  @mouseenter="showRuneTooltip($event, cr.rune)"
                  @mousemove="moveTooltip($event)"
                  @mouseleave="hideTooltip"
                  @click="$emit('inspect-rune', cr.rune)"
                >
                  <RuneStoneIcon :rune-id="cr.runeId" :size="18" />
                  <span>{{ cr.rune }}</span>
                  <span class="rune-badge-idx">#{{ String(cr.runeId).padStart(2, '0') }}</span>
                </button>
                <span class="recipe-plus">+ {{ cr.gem[langKey] }} + Jewel</span>
              </div>
            </div>

            <div class="d2-plate-mods">
              <StatLine
                v-for="(fm, idx) in cr.fixedMods[langKey]"
                :key="idx"
                :text="fm"
              />
              <div class="craft-target-roll">
                <StatLine :text="cr.targetRoll[langKey]" variant="warning" />
              </div>
            </div>

            <div class="d2-plate-foot">
              <span>Best clvl: <strong class="stat-range">{{ cr.bestClvl }}</strong></span>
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
                <D2Icon name="cube" :size="28" />
              </div>

              <div class="entity-specs">
                <div class="token-strip">
                  <template v-for="(ing, iIdx) in rc.ingredients[langKey]" :key="ing">
                    <span v-if="iIdx > 0" class="recipe-plus">+</span>
                    <span class="obs-chip">{{ ing }}</span>
                  </template>
                </div>
              </div>

              <div class="entity-mods">
                <StatLine :text="rc.result[langKey]" />
              </div>
            </div>
          </article>
        </div>
      </template>

      <!-- TAB 3: 33 Rune Upgrade Ledger -->
      <template v-else>
        <div class="obs-table-wrap">
          <table class="obs-table tabular-nums">
            <thead>
              <tr>
                <th>#</th>
                <th>Input Runes</th>
                <th>Catalyst Gem</th>
                <th>Transmuted Rune</th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="r in upgradableRunes"
                :key="r.id"
                :class="{ 'obs-row--diff': r.id === 10 || r.id === 21 }"
                class="clickable-row"
                @mouseenter="showRuneTooltip($event, r)"
                @mousemove="moveTooltip($event)"
                @mouseleave="hideTooltip"
                @click="$emit('inspect-rune', r)"
              >
                <td class="text-muted">#{{ String(r.id).padStart(2, '0') }}</td>
                <td>
                  <div class="up-rune-cell">
                    <RuneStoneIcon :rune-id="r.id" :tier="r.tier" :size="22" />
                    <span>
                      <strong>{{ r.cubeUpgrade.count }}×</strong>
                      {{ isZH ? `${r.nameTW} (${r.name})` : r.name }}
                    </span>
                  </div>
                </td>
                <td>
                  {{ r.cubeUpgrade.gem ? (isZH ? r.cubeUpgrade.gemTW : r.cubeUpgrade.gem) : '—' }}
                </td>
                <td class="up-result">
                  <div class="up-rune-cell">
                    <span>→</span>
                    <RuneStoneIcon :rune-id="r.id + 1" :size="22" />
                    <span>{{ r.cubeUpgrade.nextRune }} (#{{ String(r.id + 1).padStart(2, '0') }})</span>
                  </div>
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
import { useGameTooltip } from '../composables/useGameTooltip.js'
import StatLine from './StatLine.vue'
import CopyAnchorButton from './CopyAnchorButton.vue'
import RuneStoneIcon from './RuneStoneIcon.vue'
import D2Icon from './D2Icon.vue'

const { filters, pulsedSlug = '' } = defineProps({
  filters: { type: Object, required: true },
  pulsedSlug: { type: String, default: '' },
})

defineEmits(['jump-slug', 'inspect-rune'])

const { t, isZH, langKey } = useI18n()
const { showRuneTooltip, moveTooltip, hideTooltip } = useGameTooltip()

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
  margin-bottom: 14px;
}

.rule-metric {
  font-family: var(--font-display);
  font-weight: 700;
  color: var(--d2-unique);
  white-space: nowrap;
}

.gem-tag {
  font-family: var(--font-display);
  font-size: 10px;
  font-weight: 700;
  padding: 1px 6px;
  border-radius: 2px;
  border: 1px solid var(--border-subtle);
}

.faceted-gem--caster,
.gem-tag--caster {
  color: #b78aff;
}

.faceted-gem--blood,
.gem-tag--blood {
  color: #ef5350;
}

.faceted-gem--hitpower,
.gem-tag--hitpower {
  color: #5eb8ff;
}

.faceted-gem--safety,
.gem-tag--safety {
  color: #34db59;
}

.craft-recipe-strip {
  margin-top: 6px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 6px;
}

.recipe-plus {
  font-size: 12px;
  color: var(--text-secondary);
}

.craft-target-roll {
  margin-top: 6px;
  padding-top: 6px;
  border-top: 1px dashed rgba(240, 220, 90, 0.25);
  width: 100%;
}

.clickable-row {
  cursor: pointer;
}

.up-rune-cell {
  display: inline-flex;
  align-items: center;
  gap: 7px;
}

.text-muted {
  color: var(--text-muted);
}

.up-result {
  font-weight: 700;
  color: var(--d2-craft);
}
</style>
