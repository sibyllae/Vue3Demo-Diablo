<template>
  <section class="view-shell" id="charms-top">
    <div class="container">
      <div class="view-topbar">
        <div>
          <h1 class="obs-section-heading">{{ t('charms.title') }}</h1>
          <p class="obs-section-desc">{{ t('charms.desc') }}</p>
        </div>
      </div>

      <!-- Category Tabs (Zero Emojis) -->
      <div class="subcat-grid" role="tablist">
        <button
          v-for="cat in charmCategories"
          :key="cat.value"
          type="button"
          class="subcat-tile"
          :class="{ active: filters.charmCat === cat.value }"
          @click="filters.charmCat = cat.value"
        >
          <D2Icon :name="cat.icon" :size="15" />
          <span>{{ t(cat.labelKey) }}</span>
        </button>
      </div>

      <!-- Search Filter Bar -->
      <div class="filter-panel">
        <div class="filter-search-row">
          <div class="filter-input-wrap">
            <D2Icon name="search" :size="15" class="filter-input-icon" />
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

      <!-- Quick-Jump Cloud -->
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

      <!-- Authentic D2R Unique Charm & Jewel Plates -->
      <div v-if="filteredCharms.length > 0" class="d2-plate-grid">
        <article
          v-for="c in filteredCharms"
          :id="c.id"
          :key="c.id"
          class="d2-item-plate"
          :class="{ 'd2-item-plate--pulsing': pulsedSlug === c.id }"
        >
          <div class="d2-plate-toolbar">
            <div class="d2-plate-badges">
              <span class="elem-pill" :class="`elem-pill--${c.element}`">
                {{ c.element.toUpperCase() }}
              </span>
              <span v-if="c.category === 'colossal-jewel' || c.category === 'renewed'" class="scope-badge">RotW</span>
              <span v-if="c.legacyTW" class="legacy-badge">{{ c.legacyTW }}</span>
            </div>

            <CopyAnchorButton :slug="c.id" />
          </div>

          <div class="d2-plate-head">
            <div class="charm-crest" :class="`charm-crest--${c.element}`">
              <D2Icon :name="elementIcon(c)" :size="24" />
            </div>
            <h2 class="d2-item-name">
              {{ isZH ? c.nameTW : c.name }}
            </h2>
            <span class="d2-item-en">{{ isZH ? c.name : c.nameTW }}</span>
            <div class="d2-item-basetype">{{ c.size }}</div>
            <div class="d2-req-line tabular-nums">{{ t('common.level') }}: {{ c.level }}</div>
          </div>

          <div class="d2-plate-mods d2-plate-mods--left charm-mods-body">
            <StatLine
              v-for="(m, idx) in c.mods[langKey]"
              :key="`m-${idx}`"
              :text="m"
            />
            <div v-if="c.penalties[langKey]?.length" class="penalty-box">
              <StatLine
                v-for="(p, idx) in c.penalties[langKey]"
                :key="`p-${idx}`"
                :text="p"
                variant="danger"
              />
            </div>
          </div>

          <div class="d2-plate-foot">
            <span>{{ c.dropSource[langKey] }}</span>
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
import D2Icon from './D2Icon.vue'

const { filters, pulsedSlug = '' } = defineProps({
  filters: { type: Object, required: true },
  pulsedSlug: { type: String, default: '' },
})

defineEmits(['jump-slug'])

const { t, isZH, langKey } = useI18n()

const charmCategories = [
  { value: 'all', labelKey: 'charms.cat.all', icon: 'all' },
  { value: 'sunder', labelKey: 'charms.cat.sunder', icon: 'sunder' },
  { value: 'renewed', labelKey: 'charms.cat.renewed', icon: 'renewed' },
  { value: 'unique-charm', labelKey: 'charms.cat.unique-charm', icon: 'unique-charm' },
  { value: 'colossal-jewel', labelKey: 'charms.cat.colossal-jewel', icon: 'colossal-jewel' },
]

function elementIcon(c) {
  if (c.category === 'colossal-jewel') return 'jewel'
  if (c.element === 'cold') return 'cold'
  if (c.element === 'fire') return 'fire'
  if (c.element === 'lightning') return 'lightning'
  return 'sunder'
}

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
.charm-crest {
  width: 38px;
  height: 38px;
  border-radius: 3px;
  background: #0a0806;
  border: 1px solid var(--border-strong);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 3px;
  color: var(--d2-unique);
}

.charm-crest--cold,
.elem-pill--cold {
  color: #6ec4ff;
  border-color: rgba(110, 196, 255, 0.35);
}

.charm-crest--fire,
.elem-pill--fire {
  color: #f06048;
  border-color: rgba(240, 96, 72, 0.38);
}

.charm-crest--lightning,
.elem-pill--lightning {
  color: #f2da58;
  border-color: rgba(242, 218, 88, 0.38);
}

.charm-crest--poison,
.elem-pill--poison {
  color: #36db52;
  border-color: rgba(54, 219, 82, 0.38);
}

.charm-crest--magic,
.elem-pill--magic {
  color: #b492ff;
  border-color: rgba(180, 146, 255, 0.38);
}

.elem-pill {
  font-family: var(--font-display);
  font-size: 10px;
  font-weight: 700;
  padding: 1px 6px;
  border-radius: 2px;
  background: rgba(10, 8, 6, 0.9);
  border: 1px solid var(--border-subtle);
  color: var(--d2-unique);
}

.charm-mods-body {
  gap: 7px;
}

.penalty-box {
  width: 100%;
  margin-top: 4px;
  padding: 6px 9px;
  background: rgba(158, 36, 24, 0.12);
  border: 1px solid rgba(226, 76, 76, 0.35);
  border-radius: 2px;
}
</style>
