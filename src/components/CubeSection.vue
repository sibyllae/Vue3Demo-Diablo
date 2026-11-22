<template>
  <section class="section" id="cube">
    <div class="container">
      <div class="section-header">
        <h2 class="section-title">{{ t('cube.title') }}</h2>
        <p class="section-subtitle">{{ t('cube.subtitle') }}</p>
        <hr class="separator" />
      </div>

      <div class="cube-tabs" role="tablist">
        <button
          type="button"
          role="tab"
          :aria-selected="activeTab === 'recipes'"
          class="pill-btn"
          :class="{ active: activeTab === 'recipes' }"
          @click="activeTab = 'recipes'"
        >
          {{ t('cube.tab.recipes') }}
        </button>
        <button
          type="button"
          role="tab"
          :aria-selected="activeTab === 'upgrades'"
          class="pill-btn"
          :class="{ active: activeTab === 'upgrades' }"
          @click="activeTab = 'upgrades'"
        >
          {{ t('cube.tab.upgrades') }}
        </button>
      </div>

      <!-- Essential Recipes View -->
      <div v-if="activeTab === 'recipes'">
        <div class="pill-group cube-filter-bar">
          <button
            v-for="cat in cubeCategories"
            :key="cat.value"
            type="button"
            class="pill-btn"
            :class="{ active: cubeCategory === cat.value }"
            @click="cubeCategory = cat.value"
          >
            {{ t(cat.labelKey) }}
          </button>
        </div>

        <div class="grid-cube">
          <article
            v-for="recipe in recipes"
            :key="recipe.id"
            class="cube-card card"
          >
            <div class="cube-card-head">
              <h3 class="cube-title">{{ recipe.title[langKey] }}</h3>
              <span class="cube-cat-tag">{{ t(`cube.cat.${recipe.category}`) }}</span>
            </div>

            <div class="cube-block">
              <span class="cube-label">{{ t('cube.ingredients') }}</span>
              <div class="ingredient-list">
                <span
                  v-for="item in recipe.ingredients[langKey]"
                  :key="item"
                  class="ingredient-pill"
                >
                  {{ item }}
                </span>
              </div>
            </div>

            <div class="cube-block">
              <span class="cube-label">{{ t('cube.result') }}</span>
              <p class="cube-result">{{ recipe.result[langKey] }}</p>
            </div>
          </article>
        </div>
      </div>

      <!-- 33 Rune Upgrade Table -->
      <div v-else class="upgrade-panel card">
        <p class="upgrade-note">{{ t('cube.upgradeRule') }}</p>
        <div class="upgrade-grid">
          <button
            v-for="r in upgradableRunes"
            :key="r.id"
            type="button"
            class="upgrade-row"
            @click="$emit('inspect-rune', r)"
          >
            <span class="up-from tabular-nums">
              <span class="up-num">#{{ r.id }}</span>
              {{ r.cubeUpgrade.count }}× {{ isZH ? `${r.nameTW} (${r.name})` : r.name }}
            </span>
            <span class="up-gem">
              {{ r.cubeUpgrade.gem ? `+ ${isZH ? r.cubeUpgrade.gemTW : r.cubeUpgrade.gem}` : '—' }}
            </span>
            <span class="up-to">
              → <strong>{{ r.cubeUpgrade.nextRune }}</strong>
            </span>
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed } from 'vue'
import { runes } from '../data/runes.js'
import { useI18n } from '../composables/useI18n.js'

const cubeCategory = defineModel('category', { type: String, default: 'all' })

const { recipes = [] } = defineProps({
  recipes: {
    type: Array,
    default: () => [],
  },
})

defineEmits(['inspect-rune'])

const { t, isZH, langKey } = useI18n()
const activeTab = ref('recipes')

const cubeCategories = [
  { value: 'all', labelKey: 'cube.cat.all' },
  { value: 'socket', labelKey: 'cube.cat.socket' },
  { value: 'upgrade', labelKey: 'cube.cat.upgrade' },
  { value: 'craft', labelKey: 'cube.cat.craft' },
  { value: 'utility', labelKey: 'cube.cat.utility' },
]

const upgradableRunes = computed(() => runes.filter((r) => r.cubeUpgrade !== null))
</script>

<style scoped>
.cube-tabs {
  display: flex;
  justify-content: center;
  gap: 8px;
  margin-bottom: var(--space-lg);
}

.cube-filter-bar {
  justify-content: center;
  margin-bottom: var(--space-lg);
}

.cube-card {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.cube-card-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: var(--space-sm);
}

.cube-title {
  font-size: 1.02rem;
  font-weight: 700;
  color: var(--color-gold-bright);
  line-height: 1.35;
}

.cube-cat-tag {
  font-size: 0.72rem;
  font-weight: 600;
  color: var(--color-text-secondary);
  padding: 2px 8px;
  border-radius: var(--radius-pill);
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid var(--color-border-subtle);
  white-space: nowrap;
}

.cube-block {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.cube-label {
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.05em;
  color: var(--color-text-muted);
}

.ingredient-list {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.ingredient-pill {
  font-size: 0.78rem;
  color: var(--color-text-primary);
  background: rgba(212, 175, 55, 0.08);
  border: 1px solid var(--color-border);
  padding: 3px 9px;
  border-radius: var(--radius-sm);
}

.cube-result {
  font-size: 0.84rem;
  color: var(--color-text-secondary);
  line-height: 1.5;
}

.upgrade-panel {
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
}

.upgrade-note {
  font-size: 0.88rem;
  color: var(--color-text-secondary);
  padding: 10px 14px;
  border-radius: var(--radius-md);
  background: rgba(212, 175, 55, 0.07);
  border: 1px solid var(--color-border);
}

.upgrade-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
  gap: 8px;
}

.upgrade-row {
  display: grid;
  grid-template-columns: 1.35fr 1fr auto;
  align-items: center;
  gap: 8px;
  padding: 9px 12px;
  text-align: left;
  border-radius: var(--radius-sm);
  background: rgba(255, 255, 255, 0.025);
  border: 1px solid var(--color-border-subtle);
  font-size: 0.82rem;
  transition: border-color var(--transition-fast), background var(--transition-fast);
}

.upgrade-row:hover {
  border-color: var(--color-border-hover);
  background: rgba(212, 175, 55, 0.08);
}

.up-from {
  color: var(--color-text-primary);
  font-weight: 500;
}

.up-num {
  color: var(--color-text-muted);
  margin-right: 4px;
}

.up-gem {
  color: var(--color-text-secondary);
  font-size: 0.78rem;
}

.up-to {
  color: var(--color-gold-bright);
  white-space: nowrap;
}

@media (max-width: 600px) {
  .upgrade-grid {
    grid-template-columns: 1fr;
  }

  .upgrade-row {
    grid-template-columns: 1fr;
    gap: 4px;
  }
}
</style>
