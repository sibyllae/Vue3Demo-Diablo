<template>
  <section class="section" id="guide">
    <div class="container">
      <div class="section-header">
        <h2 class="section-title">{{ t('guide.title') }}</h2>
        <p class="section-subtitle">{{ t('guide.subtitle') }}</p>
        <hr class="separator" />
      </div>

      <div class="guide-tabs" role="tablist">
        <button
          type="button"
          role="tab"
          :aria-selected="activeTab === 'breakpoints'"
          class="pill-btn"
          :class="{ active: activeTab === 'breakpoints' }"
          @click="activeTab = 'breakpoints'"
        >
          {{ t('guide.tabBreakpoints') }}
        </button>
        <button
          type="button"
          role="tab"
          :aria-selected="activeTab === 'systems'"
          class="pill-btn"
          :class="{ active: activeTab === 'systems' }"
          @click="activeTab = 'systems'"
        >
          {{ t('guide.tabSystems') }}
        </button>
      </div>

      <!-- 8-Class Breakpoints -->
      <div v-if="activeTab === 'breakpoints'" class="bp-shell card">
        <div class="pill-group bp-class-bar">
          <button
            v-for="cls in classBreakpoints"
            :key="cls.id"
            type="button"
            class="pill-btn"
            :class="{ active: selectedClassId === cls.id }"
            @click="selectedClassId = cls.id"
          >
            {{ cls.name[langKey] }}
          </button>
        </div>

        <p class="bp-note">{{ activeClass.note[langKey] }}</p>

        <div class="bp-tables">
          <div class="bp-table-card">
            <h3 class="bp-table-title">FCR · {{ t('guide.fcrLabel') }}</h3>
            <table class="bp-table tabular-nums">
              <thead>
                <tr>
                  <th>FCR %</th>
                  <th>{{ t('guide.frames') }}</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="row in activeClass.fcr" :key="row.pct">
                  <td class="pct-cell">{{ row.pct }}%</td>
                  <td>{{ row.frames }}</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div class="bp-table-card">
            <h3 class="bp-table-title">FHR · {{ t('guide.fhrLabel') }}</h3>
            <table class="bp-table tabular-nums">
              <thead>
                <tr>
                  <th>FHR %</th>
                  <th>{{ t('guide.frames') }}</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="row in activeClass.fhr" :key="row.pct">
                  <td class="pct-cell">{{ row.pct }}%</td>
                  <td>{{ row.frames }}</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div class="bp-table-card">
            <h3 class="bp-table-title">FBR · {{ t('guide.fbrLabel') }}</h3>
            <table class="bp-table tabular-nums">
              <thead>
                <tr>
                  <th>FBR %</th>
                  <th>{{ t('guide.frames') }}</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="row in activeClass.fbr" :key="row.pct">
                  <td class="pct-cell">{{ row.pct }}%</td>
                  <td>{{ row.frames }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <!-- Reign of the Warlock / 3.4 Systems & Colossal Jewels -->
      <div v-else class="systems-wrap">
        <div class="highlights-grid">
          <article
            v-for="item in newSystemsHighlights"
            :key="item.id"
            class="highlight-card card"
          >
            <span class="sys-badge">{{ item.tag }}</span>
            <h3 class="sys-title">{{ item.title[langKey] }}</h3>
            <p class="sys-summary">{{ item.summary[langKey] }}</p>
          </article>
        </div>

        <div class="jewels-header">
          <h3 class="jewels-heading">{{ t('guide.colossalTitle') }}</h3>
          <p class="jewels-sub">{{ t('guide.colossalSub') }}</p>
        </div>

        <div class="jewels-grid">
          <article
            v-for="jewel in colossalJewels"
            :key="jewel.id"
            class="jewel-card card"
          >
            <div class="jewel-head">
              <h4 class="jewel-name">{{ jewel.name[langKey] }}</h4>
              <span class="jewel-boss">{{ jewel.boss[langKey] }}</span>
            </div>
            <ul class="jewel-stats">
              <li v-for="stat in jewel.stats[langKey]" :key="stat">
                ✦ {{ stat }}
              </li>
            </ul>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed } from 'vue'
import {
  classBreakpoints,
  colossalJewels,
  newSystemsHighlights,
} from '../data/breakpointsAndEndgame.js'
import { useI18n } from '../composables/useI18n.js'

const { t, langKey } = useI18n()
const activeTab = ref('breakpoints')
const selectedClassId = ref('warlock')

const activeClass = computed(
  () => classBreakpoints.find((c) => c.id === selectedClassId.value) ?? classBreakpoints[0],
)
</script>

<style scoped>
.guide-tabs {
  display: flex;
  justify-content: center;
  gap: 8px;
  margin-bottom: var(--space-lg);
}

.bp-shell {
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
}

.bp-class-bar {
  justify-content: center;
}

.bp-note {
  text-align: center;
  font-size: 0.88rem;
  color: var(--color-text-secondary);
  padding: 10px 14px;
  border-radius: var(--radius-md);
  background: rgba(212, 175, 55, 0.07);
  border: 1px solid var(--color-border);
}

.bp-tables {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--space-md);
}

.bp-table-card {
  padding: var(--space-md);
  border-radius: var(--radius-md);
  background: rgba(255, 255, 255, 0.025);
  border: 1px solid var(--color-border-subtle);
}

.bp-table-title {
  font-size: 0.88rem;
  font-weight: 700;
  color: var(--color-gold-bright);
  margin-bottom: var(--space-sm);
}

.bp-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.84rem;
}

.bp-table th,
.bp-table td {
  padding: 6px 8px;
  text-align: left;
  border-bottom: 1px solid var(--color-border-subtle);
}

.bp-table th {
  color: var(--color-text-muted);
  font-size: 0.76rem;
}

.pct-cell {
  font-weight: 700;
  color: var(--color-text-primary);
}

.systems-wrap {
  display: flex;
  flex-direction: column;
  gap: var(--space-xl);
}

.highlights-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(265px, 1fr));
  gap: var(--space-md);
}

.highlight-card {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.sys-badge {
  align-self: flex-start;
  font-size: 0.7rem;
  font-weight: 700;
  padding: 2px 9px;
  border-radius: var(--radius-pill);
  color: #e4b8ff;
  background: rgba(168, 85, 247, 0.18);
  border: 1px solid rgba(192, 132, 252, 0.4);
}

.sys-title {
  font-size: 1rem;
  font-weight: 700;
  color: var(--color-gold-bright);
}

.sys-summary {
  font-size: 0.84rem;
  color: var(--color-text-secondary);
  line-height: 1.55;
}

.jewels-header {
  text-align: center;
}

.jewels-heading {
  font-family: var(--font-display);
  font-size: 1.35rem;
  color: var(--color-gold-bright);
}

.jewels-sub {
  font-size: 0.86rem;
  color: var(--color-text-secondary);
  margin-top: 4px;
}

.jewels-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
  gap: var(--space-md);
}

.jewel-card {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.jewel-head {
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.jewel-name {
  font-size: 0.98rem;
  font-weight: 700;
  color: var(--color-gold-bright);
}

.jewel-boss {
  font-size: 0.76rem;
  color: #ff9ba8;
}

.jewel-stats {
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-size: 0.8rem;
  color: var(--color-text-secondary);
}

@media (max-width: 768px) {
  .bp-tables,
  .jewels-grid {
    grid-template-columns: 1fr;
  }
}
</style>
