<template>
  <section class="view-shell" id="breakpoints-top">
    <div class="container">
      <div class="view-topbar">
        <div>
          <h1 class="obs-section-heading obs-section-heading--secondary">{{ t('bp.title') }}</h1>
          <p class="obs-section-desc">{{ t('bp.desc') }}</p>
        </div>
        <button type="button" class="hub-back-btn" @click="$emit('go-home')">
          ← {{ t('brand.hub') }}
        </button>
      </div>

      <div class="subcat-grid" role="tablist">
        <button
          type="button"
          class="subcat-tile"
          :class="{ active: filters.bpTab === 'frames' }"
          @click="filters.bpTab = 'frames'"
        >
          <span>⏱ {{ t('bp.tabFrames') }}</span>
        </button>
        <button
          type="button"
          class="subcat-tile"
          :class="{ active: filters.bpTab === 'systems' }"
          @click="filters.bpTab = 'systems'"
        >
          <span>✦ {{ t('bp.tabSystems') }}</span>
        </button>
      </div>

      <template v-if="filters.bpTab === 'frames'">
        <div class="filter-panel">
          <div class="chip-row">
            <button
              v-for="cls in classBreakpoints"
              :key="cls.id"
              type="button"
              class="obs-chip"
              :class="{ active: filters.bpClass === cls.id }"
              @click="filters.bpClass = cls.id"
            >
              {{ cls.name[langKey] }}
            </button>
          </div>
          <p class="class-note">{{ activeClass.note[langKey] }}</p>
        </div>

        <div class="bp-grid">
          <div class="obs-table-wrap">
            <div class="bp-card-head">{{ t('bp.fcr') }}</div>
            <table class="obs-table tabular-nums">
              <thead>
                <tr>
                  <th>FCR %</th>
                  <th>{{ t('bp.frames') }}</th>
                </tr>
              </thead>
              <tbody>
                <tr
                  v-for="row in activeClass.fcr"
                  :key="`fcr-${row.pct}`"
                  :class="{ 'obs-row--diff': isTarget('fcr', row.pct) }"
                >
                  <td class="pct-col">
                    {{ row.pct }}%
                    <span v-if="isTarget('fcr', row.pct)" class="scope-badge">{{ t('bp.targetBadge') }}</span>
                  </td>
                  <td>{{ row.frames }} f</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div class="obs-table-wrap">
            <div class="bp-card-head">{{ t('bp.fhr') }}</div>
            <table class="obs-table tabular-nums">
              <thead>
                <tr>
                  <th>FHR %</th>
                  <th>{{ t('bp.frames') }}</th>
                </tr>
              </thead>
              <tbody>
                <tr
                  v-for="row in activeClass.fhr"
                  :key="`fhr-${row.pct}`"
                  :class="{ 'obs-row--diff': isTarget('fhr', row.pct) }"
                >
                  <td class="pct-col">
                    {{ row.pct }}%
                    <span v-if="isTarget('fhr', row.pct)" class="scope-badge">{{ t('bp.targetBadge') }}</span>
                  </td>
                  <td>{{ row.frames }} f</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div class="obs-table-wrap">
            <div class="bp-card-head">{{ t('bp.fbr') }}</div>
            <table class="obs-table tabular-nums">
              <thead>
                <tr>
                  <th>FBR %</th>
                  <th>{{ t('bp.frames') }}</th>
                </tr>
              </thead>
              <tbody>
                <tr
                  v-for="row in activeClass.fbr"
                  :key="`fbr-${row.pct}`"
                  :class="{ 'obs-row--diff': isTarget('fbr', row.pct) }"
                >
                  <td class="pct-col">{{ row.pct }}%</td>
                  <td>{{ row.frames }} f</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </template>

      <template v-else>
        <div class="card-stack">
          <article
            v-for="sys in newSystemsHighlights"
            :key="sys.id"
            class="entity-card"
          >
            <div class="entity-header">
              <div class="entity-title-group">
                <h2 class="entity-title">{{ sys.title[langKey] }}</h2>
                <span class="scope-badge">{{ sys.tag }}</span>
              </div>
            </div>
            <div class="sys-body">
              <p>{{ sys.summary[langKey] }}</p>
            </div>
          </article>
        </div>

        <div class="systems-bridge">
          <button
            type="button"
            class="zero-reset-btn"
            @click="$emit('view-colossal-jewels')"
          >
            💎 {{ t('charms.cat.colossal-jewel') }} →
          </button>
        </div>
      </template>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { classBreakpoints, newSystemsHighlights } from '../data/breakpointsAndEndgame.js'
import { useI18n } from '../composables/useI18n.js'

const { filters } = defineProps({
  filters: { type: Object, required: true },
})

defineEmits(['go-home', 'view-colossal-jewels'])

const { t, langKey } = useI18n()

// Critical meta thresholds highlighted via `--semantic-diff-bg`
const META_TARGETS = {
  warlock: { fcr: [75, 125], fhr: [56, 86], fbr: [32, 52] },
  sorceress: { fcr: [63, 105], fhr: [60, 86], fbr: [48] },
  paladin: { fcr: [75, 125], fhr: [48, 86], fbr: [32] },
  necromancer: { fcr: [75, 125], fhr: [56, 86], fbr: [32, 52] },
  assassin: { fcr: [65, 102], fhr: [48, 86], fbr: [32] },
  barbarian: { fcr: [63, 105], fhr: [48, 86], fbr: [42] },
  amazon: { fcr: [68, 99], fhr: [52, 86], fbr: [32] },
  druid: { fcr: [99, 163], fhr: [63, 99], fbr: [32, 52] },
}

const activeClass = computed(
  () => classBreakpoints.find((c) => c.id === filters.bpClass) ?? classBreakpoints[0],
)

function isTarget(stat, pct) {
  return META_TARGETS[activeClass.value.id]?.[stat]?.includes(pct) ?? false
}
</script>

<style scoped>
.class-note {
  font-size: 13px;
  color: var(--text-secondary);
  padding-top: 6px;
  border-top: 1px solid var(--border-subtle);
}

.bp-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 12px;
}

@media (min-width: 768px) {
  .bp-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

.bp-card-head {
  padding: 9px 12px;
  font-size: 13px;
  font-weight: 600;
  color: var(--semantic-highlight);
  background: var(--bg-surface-elevated);
  border-bottom: 1px solid var(--border-subtle);
}

.pct-col {
  font-weight: 600;
  color: var(--semantic-craft);
  display: flex;
  align-items: center;
  gap: 6px;
}

.sys-body {
  padding: 12px 14px;
  font-size: 13.5px;
  color: var(--text-secondary);
}

.systems-bridge {
  margin-top: 16px;
  display: flex;
  justify-content: center;
}
</style>
