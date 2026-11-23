<template>
  <section class="section" id="guide">
    <div class="container">
      <div class="section-header">
        <h2 class="section-title">{{ t('guide.title') }}</h2>
        <p class="section-subtitle">{{ t('guide.subtitle') }}</p>
      </div>

      <div class="sub-tabs" role="tablist">
        <button
          type="button"
          role="tab"
          :aria-selected="activeTab === 'breakpoints'"
          class="sub-tab"
          :class="{ active: activeTab === 'breakpoints' }"
          @click="activeTab = 'breakpoints'"
        >
          {{ t('guide.tabBreakpoints') }}
        </button>
        <button
          type="button"
          role="tab"
          :aria-selected="activeTab === 'systems'"
          class="sub-tab"
          :class="{ active: activeTab === 'systems' }"
          @click="activeTab = 'systems'"
        >
          {{ t('guide.tabSystems') }}
        </button>
      </div>

      <!-- 8-Class Breakpoints -->
      <div v-if="activeTab === 'breakpoints'" class="bp-shell card">
        <div class="pill-group">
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
                {{ stat }}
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
.bp-shell {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.bp-note {
  font-size: 0.84rem;
  color: var(--color-text-secondary);
  padding: 9px 12px;
  border-radius: 2px;
  background: var(--color-bg-recessed);
  border-left: 2px solid var(--color-gold);
}

.bp-tables {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
}

.bp-table-card {
  padding: 12px 14px;
  border-radius: 2px;
  background: var(--color-bg-recessed);
  border: 1px solid var(--color-border-subtle);
}

.bp-table-title {
  font-size: 0.84rem;
  font-weight: 700;
  color: var(--color-gold-bright);
  margin-bottom: 8px;
}

.bp-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.82rem;
}

.bp-table th,
.bp-table td {
  padding: 6px 8px;
  text-align: left;
  border-bottom: 1px solid var(--color-border-subtle);
}

.bp-table tbody tr:nth-child(even) {
  background: rgba(255, 232, 190, 0.02);
}

.bp-table tbody tr:hover {
  background: rgba(184, 155, 98, 0.07);
}

.bp-table th {
  color: var(--color-text-muted);
  font-size: 0.74rem;
  font-weight: 600;
}

.pct-cell {
  font-weight: 700;
  color: var(--color-rune-bright);
}

.systems-wrap {
  display: flex;
  flex-direction: column;
  gap: var(--space-xl);
}

.highlights-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(270px, 1fr));
  gap: 12px;
}

.highlight-card {
  display: flex;
  flex-direction: column;
  gap: 7px;
}

.sys-badge {
  align-self: flex-start;
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.05em;
  padding: 1px 7px;
  border-radius: 2px;
  color: #e4a57c;
  background: rgba(140, 48, 28, 0.16);
  border: 1px solid rgba(185, 86, 52, 0.45);
}

.sys-title {
  font-family: var(--font-display);
  font-size: 0.98rem;
  font-weight: 700;
  color: var(--color-gold-bright);
}

.sys-summary {
  font-size: 0.82rem;
  color: var(--color-text-secondary);
  line-height: 1.55;
}

.jewels-header {
  padding-bottom: 10px;
  border-bottom: 1px solid var(--color-border-subtle);
}

.jewels-heading {
  font-family: var(--font-display);
  font-size: 1.2rem;
  color: var(--color-gold-bright);
}

.jewels-sub {
  font-size: 0.82rem;
  color: var(--color-text-secondary);
  margin-top: 3px;
}

.jewels-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
  gap: 12px;
}

.jewel-card {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.jewel-head {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding-bottom: 8px;
  border-bottom: 1px solid var(--color-border-subtle);
}

.jewel-name {
  font-family: var(--font-display);
  font-size: 0.98rem;
  font-weight: 700;
  color: var(--color-gold-bright);
}

.jewel-boss {
  font-size: 0.74rem;
  color: var(--color-red-bright);
}

.jewel-stats {
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-size: 0.8rem;
  color: var(--color-magic);
  line-height: 1.45;
}

@media (max-width: 768px) {
  .bp-tables,
  .jewels-grid {
    grid-template-columns: 1fr;
  }
}
</style>
