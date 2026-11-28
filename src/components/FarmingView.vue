<template>
  <section class="view-shell" id="farming-top">
    <div class="container farming-stack">
      <div class="view-topbar">
        <div>
          <h1 class="obs-section-heading">{{ t('farming.title') }}</h1>
          <p class="obs-section-desc">{{ t('farming.desc') }}</p>
        </div>
      </div>

      <!-- Filter by Zero Native Monster Immunity -->
      <div class="filter-panel">
        <div class="filter-search-row">
          <span class="filter-group-label">{{ t('farming.noImmuneFilter') }}</span>
          <div class="chip-row">
            <button
              v-for="opt in immuneFilters"
              :key="opt.value"
              type="button"
              class="obs-chip"
              :class="{ active: filters.farmNoImmune === opt.value }"
              @click="filters.farmNoImmune = opt.value"
            >
              {{ t(opt.labelKey) }}
            </button>
          </div>
        </div>
      </div>

      <!-- Alvl 85 & Terror Farming Areas Matrix -->
      <div class="obs-table-wrap">
        <table class="obs-table tabular-nums">
          <thead>
            <tr>
              <th>Act / Alvl</th>
              <th>Sanctuary Zone</th>
              <th>Native Immunities</th>
              <th>Recommended Builds & Drop Notes</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="z in filteredZones"
              :id="z.id"
              :key="z.id"
              :class="{
                'obs-row--diff': z.immunities.length === 0 || z.id === 'zone-stony-tomb' || z.id === 'zone-ancient-tunnels',
                'row-pulsing': pulsedSlug === z.id,
              }"
            >
              <td class="act-cell">
                <strong class="act-roman">{{ z.act }}</strong>
                <span class="alvl-sub">Alvl {{ z.alvl }}</span>
              </td>
              <td>
                <div class="zone-title">{{ isZH ? z.nameTW : z.nameEN }}</div>
                <div class="zone-sub">{{ isZH ? `${z.nameEN} · ${z.waypoint.zh}` : z.waypoint.en }}</div>
              </td>
              <td>
                <div class="imm-badges">
                  <span v-if="z.immunities.length === 0" class="imm-tag imm-tag--none">Zero Immune</span>
                  <span
                    v-for="imm in z.immunities"
                    :key="imm"
                    class="imm-tag"
                    :class="`imm-tag--${imm}`"
                  >
                    {{ imm.toUpperCase() }}
                  </span>
                </div>
              </td>
              <td class="zone-notes">
                <div class="zone-builds">{{ z.bestBuilds[langKey] }}</div>
                <div class="zone-desc">{{ z.note[langKey] }}</div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Pandemonium Event (Uber Tristram Hellfire Torch) 5-Step Tome -->
      <div class="uber-section">
        <h2 class="obs-section-heading">{{ t('farming.uberTitle') }}</h2>
        <div class="obs-table-wrap">
          <table class="obs-table tabular-nums">
            <thead>
              <tr>
                <th>Stage / Relic</th>
                <th>Sanctuary Location</th>
                <th>Boss</th>
                <th>Mechanics & Tactical Notes</th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="(u, idx) in uberChecklist"
                :key="u.step"
                :class="{ 'obs-row--diff': idx >= 3 }"
              >
                <td class="uber-step">{{ u.step }}</td>
                <td>{{ u.location[langKey] }}</td>
                <td class="uber-boss">{{ u.boss[langKey] }}</td>
                <td>{{ u.dropAndTip[langKey] }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { farmingZones, uberChecklist } from '../data/mercsAndFarming.js'
import { useI18n } from '../composables/useI18n.js'

const { filters, pulsedSlug = '' } = defineProps({
  filters: { type: Object, required: true },
  pulsedSlug: { type: String, default: '' },
})

const { t, isZH, langKey } = useI18n()

const immuneFilters = [
  { value: 'all', labelKey: 'farming.allZones' },
  { value: 'cold', labelKey: 'farming.noCold' },
  { value: 'fire', labelKey: 'farming.noFire' },
  { value: 'lightning', labelKey: 'farming.noLight' },
  { value: 'poison', labelKey: 'farming.noPoison' },
  { value: 'magic', labelKey: 'farming.noMagic' },
]

const filteredZones = computed(() => {
  if (filters.farmNoImmune === 'all') return farmingZones
  return farmingZones.filter((z) => !z.immunities.includes(filters.farmNoImmune))
})
</script>

<style scoped>
.farming-stack {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.act-cell {
  white-space: nowrap;
}

.act-roman {
  font-family: var(--font-display);
  color: var(--d2-unique);
}

.alvl-sub {
  display: block;
  font-size: 11px;
  color: var(--text-muted);
}

.zone-title {
  font-family: var(--font-serif);
  font-weight: 700;
  color: var(--d2-unique-bright);
}

.zone-sub {
  font-size: 11.5px;
  color: var(--text-muted);
}

.imm-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}

.imm-tag {
  font-family: var(--font-display);
  font-size: 10px;
  font-weight: 700;
  padding: 2px 6px;
  border-radius: 2px;
  background: #090806;
  border: 1px solid var(--border-subtle);
}

.imm-tag--none {
  color: var(--d2-set);
  border-color: rgba(40, 217, 62, 0.45);
}

.imm-tag--cold {
  color: #6ec4ff;
  border-color: rgba(110, 196, 255, 0.35);
}

.imm-tag--fire {
  color: #f06048;
  border-color: rgba(240, 96, 72, 0.35);
}

.imm-tag--lightning {
  color: #f2da58;
  border-color: rgba(242, 218, 88, 0.35);
}

.imm-tag--poison {
  color: #36db52;
  border-color: rgba(54, 219, 82, 0.35);
}

.imm-tag--physical {
  color: #d9c59a;
  border-color: rgba(217, 197, 154, 0.35);
}

.imm-tag--magic {
  color: #b492ff;
  border-color: rgba(180, 146, 255, 0.35);
}

.zone-builds {
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 2px;
}

.zone-desc {
  font-size: 12px;
  color: var(--text-secondary);
}

.uber-section {
  margin-top: 8px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.uber-step {
  font-family: var(--font-serif);
  font-weight: 700;
  color: var(--d2-unique);
  white-space: nowrap;
}

.uber-boss {
  font-family: var(--font-serif);
  font-weight: 700;
  color: var(--d2-danger);
  white-space: nowrap;
}

.row-pulsing {
  outline: 2px solid var(--d2-unique);
}
</style>
