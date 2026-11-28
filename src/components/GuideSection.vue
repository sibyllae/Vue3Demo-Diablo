<template>
  <section class="view-shell" id="breakpoints-top">
    <div class="container">
      <div class="view-topbar">
        <div>
          <h1 class="obs-section-heading">{{ t('bp.title') }}</h1>
          <p class="obs-section-desc">{{ t('bp.desc') }}</p>
        </div>
      </div>

      <!-- Mode Tabs -->
      <div class="subcat-grid" role="tablist">
        <button
          type="button"
          class="subcat-tile"
          :class="{ active: filters.bpTab === 'frames' }"
          @click="filters.bpTab = 'frames'"
        >
          <D2Icon name="breakpoints" :size="15" />
          <span>{{ t('bp.tabFrames') }}</span>
        </button>
        <button
          type="button"
          class="subcat-tile"
          :class="{ active: filters.bpTab === 'systems' }"
          @click="filters.bpTab = 'systems'"
        >
          <D2Icon name="grimoire" :size="15" />
          <span>{{ t('bp.tabSystems') }}</span>
        </button>
      </div>

      <template v-if="filters.bpTab === 'frames'">
        <!-- 8-Class Sanctuary Roster Bar -->
        <div class="filter-panel">
          <div class="class-roster">
            <button
              v-for="cls in classBreakpoints"
              :key="cls.id"
              type="button"
              class="class-plaque"
              :class="{ active: filters.bpClass === cls.id }"
              @click="filters.bpClass = cls.id"
            >
              <span class="class-name">{{ cls.name[langKey] }}</span>
              <span v-if="cls.badge" class="scope-badge">{{ cls.badge }}</span>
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
                    <span>{{ row.pct }}%</span>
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
                    <span>{{ row.pct }}%</span>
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
            {{ t('charms.cat.colossal-jewel') }} →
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
import D2Icon from './D2Icon.vue'

const { filters } = defineProps({
  filters: { type: Object, required: true },
})

defineEmits(['view-colossal-jewels'])

const { t, langKey } = useI18n()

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
.class-roster {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 6px;
}

@media (min-width: 640px) {
  .class-roster {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}

.class-plaque {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 8px 10px;
  background: #100d0a;
  border: 1px solid var(--border-strong);
  border-radius: var(--radius-sm);
  font-family: var(--font-serif);
  font-size: 13px;
  font-weight: 700;
  color: var(--text-secondary);
  transition: border-color var(--transition-fast), color var(--transition-fast), background-color var(--transition-fast);
}

.class-plaque:hover {
  border-color: var(--border-gold);
  color: var(--text-primary);
}

.class-plaque.active {
  background: linear-gradient(180deg, #2b1d14 0%, #17100b 100%);
  border-color: var(--d2-unique);
  color: var(--d2-unique-bright);
  box-shadow: inset 0 -2px 0 var(--crimson-seal);
}

.class-note {
  font-size: 13px;
  color: var(--text-secondary);
  padding-top: 8px;
  border-top: 1px solid var(--border-subtle);
}

.bp-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 14px;
}

@media (min-width: 768px) {
  .bp-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

.bp-card-head {
  padding: 10px 14px;
  font-family: var(--font-serif);
  font-size: 13.5px;
  font-weight: 700;
  color: var(--d2-unique-bright);
  background: linear-gradient(180deg, #211912 0%, #14100b 100%);
  border-bottom: 1px solid var(--border-strong);
}

.pct-col {
  font-weight: 700;
  color: var(--d2-craft);
  display: flex;
  align-items: center;
  gap: 6px;
}

.sys-body {
  padding: 13px 16px;
  font-size: 13.5px;
  color: var(--text-secondary);
  line-height: 1.6;
}

.systems-bridge {
  margin-top: 16px;
  display: flex;
  justify-content: center;
}
</style>
