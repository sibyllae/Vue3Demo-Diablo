<template>
  <section class="view-shell" id="farming-top">
    <div class="container farming-stack">
      <div class="view-topbar">
        <div>
          <h1 class="obs-section-heading obs-section-heading--secondary">{{ t('farming.title') }}</h1>
          <p class="obs-section-desc">{{ t('farming.desc') }}</p>
        </div>
        <button type="button" class="hub-back-btn" @click="$emit('go-home')">
          ← {{ t('brand.hub') }}
        </button>
      </div>

      <!-- Filter by Missing Monster Immunity -->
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

      <!-- Alvl 85 & Top Farming Areas Matrix -->
      <div class="obs-table-wrap">
        <table class="obs-table tabular-nums">
          <thead>
            <tr>
              <th>Act / Alvl</th>
              <th>Zone</th>
              <th>Immunities</th>
              <th>Recommended Builds & Highlights</th>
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
                <strong>{{ z.act }}</strong>
                <span class="alvl-sub">Lv {{ z.alvl }}</span>
              </td>
              <td>
                <div class="zone-title">{{ isZH ? z.nameTW : z.nameEN }}</div>
                <div class="zone-sub">{{ isZH ? `${z.nameEN} · ${z.waypoint.zh}` : z.waypoint.en }}</div>
              </td>
              <td>
                <div class="imm-badges">
                  <span v-if="z.immunities.length === 0" class="imm-tag imm-tag--none">None ✓</span>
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

      <!-- Pandemonium Event (Uber Tristram Hellfire Torch) 5-Step Cheat Sheet -->
      <div class="uber-section">
        <h2 class="obs-section-heading">{{ t('farming.uberTitle') }}</h2>
        <div class="obs-table-wrap">
          <table class="obs-table tabular-nums">
            <thead>
              <tr>
                <th>Step / Item</th>
                <th>Location</th>
                <th>Boss</th>
                <th>Strategy & Mechanics</th>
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

defineEmits(['go-home'])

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
  gap: 14px;
}

.act-cell {
  white-space: nowrap;
}

.alvl-sub {
  display: block;
  font-size: 11px;
  color: var(--text-muted);
}

.zone-title {
  font-weight: 600;
  color: var(--semantic-highlight);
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
  font-size: 10.5px;
  font-weight: 600;
  padding: 1px 6px;
  border-radius: var(--radius-sm);
  background: var(--bg-media-well);
  border: 1px solid var(--border-subtle);
}

.imm-tag--none {
  color: var(--semantic-group);
  border-color: rgba(46, 204, 113, 0.4);
}

.imm-tag--cold {
  color: #74c0fc;
}

.imm-tag--fire {
  color: #ff6b6b;
}

.imm-tag--lightning {
  color: #f1c40f;
}

.imm-tag--poison {
  color: #2ecc71;
}

.imm-tag--physical {
  color: #e6b85c;
}

.imm-tag--magic {
  color: #b197fc;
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
  margin-top: 12px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.uber-step {
  font-weight: 600;
  color: var(--semantic-highlight);
  white-space: nowrap;
}

.uber-boss {
  font-weight: 600;
  color: var(--semantic-danger);
  white-space: nowrap;
}

.row-pulsing {
  outline: 2px solid var(--border-active);
}
</style>
