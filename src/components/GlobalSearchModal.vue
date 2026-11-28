<template>
  <dialog
    ref="dialogEl"
    class="q-search-modal"
    :aria-label="t('search.modalTitle')"
    @cancel.prevent="closeModal"
    @click="onBackdropClick"
  >
    <div class="modal-shell" @click.stop>
      <div class="modal-input-bar">
        <svg class="modal-search-icon" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
          <circle cx="11" cy="11" r="7" />
          <path d="M21 21l-4.35-4.35" />
        </svg>

        <input
          ref="searchInput"
          v-model="query"
          type="search"
          class="modal-input"
          :placeholder="t('search.placeholder')"
          autocomplete="off"
          @keydown="onInputKeydown"
        />

        <button
          type="button"
          class="modal-esc-btn"
          @click="closeModal"
        >
          ESC
        </button>
      </div>

      <div ref="listEl" class="modal-results" role="listbox">
        <template v-if="matchedItems.length > 0">
          <button
            v-for="(item, idx) in matchedItems"
            :key="item.uid"
            type="button"
            role="option"
            :aria-selected="idx === activeIndex"
            :data-idx="idx"
            class="result-row"
            :class="{ active: idx === activeIndex }"
            @mouseenter="activeIndex = idx"
            @click="activateItem(item)"
          >
            <div class="result-main">
              <span class="result-cat-badge" :class="`result-cat--${item.kind}`">
                {{ item.kindLabel[langKey] }}
              </span>
              <span class="result-title">
                {{ isZH ? `${item.titleZH} (${item.titleEN})` : `${item.titleEN} (${item.titleZH})` }}
              </span>
              <span v-if="item.legacyHint" class="result-alias">
                {{ t('search.matchedAlias') }}{{ item.legacyHint }}
              </span>
            </div>
            <span class="result-sub tabular-nums">{{ item.sub[langKey] }}</span>
          </button>
        </template>

        <div v-else class="modal-empty">
          {{ t('search.empty', { query }) }}
        </div>
      </div>

      <footer class="modal-footer">
        <span>{{ t('search.hintKeys') }}</span>
        <span class="tabular-nums">{{ matchedItems.length }} items</span>
      </footer>
    </div>
  </dialog>
</template>

<script setup>
import { ref, computed, watch, nextTick, onMounted, onUnmounted, useTemplateRef } from 'vue'
import { runes } from '../data/runes.js'
import { runewords } from '../data/runewords.js'
import { baseItems } from '../data/baseItems.js'
import { sunderAndEndgameItems } from '../data/charmsAndEndgame.js'
import { craftedRecipes } from '../data/craftedItems.js'
import { cubeRecipes } from '../data/cubeRecipes.js'
import { translationEntries, aliasByEnglishName } from '../data/translations.js'
import { mercenaries, farmingZones } from '../data/mercsAndFarming.js'
import { makeSlug } from '../utils/formatters.js'
import { useI18n } from '../composables/useI18n.js'

const open = defineModel('open', { type: Boolean, default: false })
const emit = defineEmits(['navigate'])

const { t, isZH, langKey } = useI18n()
const dialogEl = useTemplateRef('dialogEl')
const inputEl = useTemplateRef('searchInput')
const listEl = useTemplateRef('listEl')

const query = ref('')
const activeIndex = ref(0)
let previousFocus = null

// Build unified multi-field search index across all reference databases
const searchIndex = computed(() => {
  const entries = []

  // 1. Runewords (98)
  for (const rw of runewords) {
    const tr = aliasByEnglishName.get(rw.name.toLowerCase())
    const slug = makeSlug('rw', rw.name)
    const aliases = tr ? [tr.legacyTW, ...(tr.aliases || [])] : []
    entries.push({
      uid: `rw-${rw.id}`,
      kind: 'rw',
      kindLabel: { zh: '符文之語', en: 'Runeword' },
      titleZH: rw.nameTW,
      titleEN: rw.name,
      legacyHint: tr?.changed ? tr.legacyTW : (tr?.aliases?.[0] || ''),
      sub: {
        zh: `${rw.sockets}洞 ${rw.itemTypes.zh.join('/')} · ${rw.runes.join('+')} · Lv${rw.level}`,
        en: `${rw.sockets}S ${rw.itemTypes.en.join('/')} · ${rw.runes.join('+')} · Lv${rw.level}`,
      },
      view: 'runewords',
      slug,
      preset: { rwQ: '', rwCat: 'all', rwSockets: 'all', rwPatch: 'all', rwRune: 'all', rwUncollected: false },
      haystack: [
        rw.name,
        rw.nameTW,
        ...aliases,
        ...rw.runes,
        ...rw.itemTypes.zh,
        ...rw.itemTypes.en,
        ...rw.properties.zh,
        ...rw.properties.en,
      ]
        .join(' ')
        .toLowerCase(),
      primaryKeys: [rw.name.toLowerCase(), rw.nameTW.toLowerCase(), ...aliases.map((a) => a.toLowerCase())],
    })
  }

  // 2. Runes (33)
  for (const r of runes) {
    const tr = aliasByEnglishName.get(r.name.toLowerCase())
    const slug = makeSlug('rune', r.name)
    const aliases = [`#${r.id}`, `${r.id}#`, `${r.id}號`, ...(tr ? [tr.legacyTW, ...(tr.aliases || [])] : [])]
    entries.push({
      uid: `rune-${r.id}`,
      kind: 'rune',
      kindLabel: { zh: `符文 #${String(r.id).padStart(2, '0')}`, en: `Rune #${String(r.id).padStart(2, '0')}` },
      titleZH: r.nameTW,
      titleEN: r.name,
      legacyHint: tr?.changed ? tr.legacyTW : `#${r.id}`,
      sub: {
        zh: `Lv${r.level} · 武:${r.weapon.zh} / 防:${r.armor.zh}`,
        en: `Lv${r.level} · Wep: ${r.weapon.en}`,
      },
      view: 'runes',
      slug,
      preset: { runeQ: '', runeTier: 'all', runeUncollected: false },
      haystack: [r.name, r.nameTW, ...aliases, r.weapon.zh, r.weapon.en, r.armor.zh, r.shield.zh].join(' ').toLowerCase(),
      primaryKeys: [r.name.toLowerCase(), r.nameTW.toLowerCase(), `#${r.id}`, `${r.id}#`],
    })
  }

  // 3. Base Items
  for (const b of baseItems) {
    entries.push({
      uid: b.id,
      kind: 'base',
      kindLabel: { zh: '底材孔數', en: 'Base Item' },
      titleZH: b.nameTW,
      titleEN: b.name,
      legacyHint: b.legacyTW !== b.nameTW ? b.legacyTW : '',
      sub: {
        zh: `最多 ${b.maxSockets} 洞 · 力 ${b.reqStr} · ${b.baseStat.zh}`,
        en: `Max ${b.maxSockets}S · Str ${b.reqStr} · ${b.baseStat.en}`,
      },
      view: 'bases',
      slug: b.id,
      preset: { baseQ: '', baseCat: 'all', baseSockets: 'all' },
      haystack: [b.name, b.nameTW, b.legacyTW, ...b.recommendedRunewords, ...b.props.zh, ...b.props.en].join(' ').toLowerCase(),
      primaryKeys: [b.name.toLowerCase(), b.nameTW.toLowerCase(), b.legacyTW.toLowerCase()],
    })
  }

  // 4. Sunder Charms, Unique Charms & Colossal Jewels
  for (const c of sunderAndEndgameItems) {
    entries.push({
      uid: c.id,
      kind: 'charm',
      kindLabel: { zh: '護符/珠寶', en: 'Charm/Jewel' },
      titleZH: c.nameTW,
      titleEN: c.name,
      legacyHint: c.legacyTW,
      sub: {
        zh: `Lv${c.level} · ${c.size} · ${c.penalties.zh[0]}`,
        en: `Lv${c.level} · ${c.size}`,
      },
      view: 'charms',
      slug: c.id,
      preset: { charmQ: '', charmCat: 'all' },
      haystack: [c.name, c.nameTW, c.legacyTW, ...c.mods.zh, ...c.mods.en, ...c.penalties.zh].join(' ').toLowerCase(),
      primaryKeys: [c.name.toLowerCase(), c.nameTW.toLowerCase(), c.legacyTW.toLowerCase()],
    })
  }

  // 5. Crafted Items & Cube Recipes
  for (const cr of craftedRecipes) {
    entries.push({
      uid: cr.id,
      kind: 'cube',
      kindLabel: { zh: '手工橘裝', en: 'Crafted' },
      titleZH: cr.nameTW,
      titleEN: cr.name,
      legacyHint: `${cr.rune} (#${cr.runeId}) + ${cr.gem.zh}`,
      sub: {
        zh: `${cr.bases.zh} · ${cr.fixedMods.zh.join(' / ')}`,
        en: `${cr.bases.en} · ${cr.fixedMods.en.join(' / ')}`,
      },
      view: 'cube',
      slug: cr.id,
      preset: { cubeTab: 'crafted', craftSeries: 'all' },
      haystack: [cr.name, cr.nameTW, cr.rune, cr.bases.zh, cr.bases.en, cr.targetRoll.zh, ...cr.fixedMods.zh].join(' ').toLowerCase(),
      primaryKeys: [cr.name.toLowerCase(), cr.nameTW.toLowerCase()],
    })
  }

  for (const cb of cubeRecipes) {
    entries.push({
      uid: `cube-${cb.id}`,
      kind: 'cube',
      kindLabel: { zh: '方塊配方', en: 'Cube' },
      titleZH: cb.title.zh,
      titleEN: cb.title.en,
      legacyHint: '',
      sub: {
        zh: cb.ingredients.zh.join(' + '),
        en: cb.ingredients.en.join(' + '),
      },
      view: 'cube',
      slug: `cube-${cb.id}`,
      preset: { cubeTab: 'recipes', cubeCat: 'all' },
      haystack: [cb.title.zh, cb.title.en, ...cb.ingredients.zh, ...cb.ingredients.en, cb.result.zh].join(' ').toLowerCase(),
      primaryKeys: [cb.title.zh.toLowerCase(), cb.title.en.toLowerCase()],
    })
  }

  // 6. Uniques / Sets / Terms from Translation Table (those without dedicated catalog cards)
  for (const tr of translationEntries) {
    if (tr.category === 'unique' || tr.category === 'set' || tr.category === 'term') {
      entries.push({
        uid: tr.id,
        kind: 'trans',
        kindLabel: { zh: '譯名對照', en: 'Terminology' },
        titleZH: tr.d2rTW,
        titleEN: tr.en,
        legacyHint: tr.legacyTW,
        sub: tr.note,
        view: 'translations',
        slug: tr.id,
        preset: { transQ: '', transCat: 'all', transOnlyChanged: false },
        haystack: [tr.en, tr.d2rTW, tr.legacyTW, ...(tr.aliases || []), tr.note.zh, tr.note.en].join(' ').toLowerCase(),
        primaryKeys: [tr.en.toLowerCase(), tr.d2rTW.toLowerCase(), tr.legacyTW.toLowerCase(), ...(tr.aliases || []).map((a) => a.toLowerCase())],
      })
    }
  }

  // 7. Mercenaries & Farming Zones
  for (const m of mercenaries) {
    entries.push({
      uid: m.id,
      kind: 'guide',
      kindLabel: { zh: '傭兵指南', en: 'Mercenary' },
      titleZH: m.name.zh,
      titleEN: m.name.en,
      legacyHint: '米山 / 羅格 / 狂亂蠻',
      sub: m.aura,
      view: 'mercs',
      slug: m.id,
      preset: {},
      haystack: [m.name.zh, m.name.en, m.aura.zh, m.summary.zh, '米山', ...m.bisGear, ...m.budgetGear].join(' ').toLowerCase(),
      primaryKeys: [m.name.zh.toLowerCase(), m.name.en.toLowerCase()],
    })
  }

  for (const z of farmingZones) {
    entries.push({
      uid: z.id,
      kind: 'guide',
      kindLabel: { zh: '85打寶區', en: 'Alvl 85' },
      titleZH: z.nameTW,
      titleEN: z.nameEN,
      legacyHint: z.legacyTW,
      sub: z.note,
      view: 'farming',
      slug: z.id,
      preset: { farmNoImmune: 'all' },
      haystack: [z.nameTW, z.legacyTW, z.nameEN, z.bestBuilds.zh, z.note.zh].join(' ').toLowerCase(),
      primaryKeys: [z.nameTW.toLowerCase(), z.legacyTW.toLowerCase(), z.nameEN.toLowerCase()],
    })
  }

  return entries
})

const matchedItems = computed(() => {
  const raw = query.value.trim().toLowerCase()
  if (!raw) {
    // Show curated high-frequency quick picks when modal first opens
    return searchIndex.value.slice(0, 14)
  }

  const terms = raw.split(/\s+/).filter(Boolean)
  const scored = []

  for (const item of searchIndex.value) {
    if (!terms.every((term) => item.haystack.includes(term))) continue
    let score = 0
    for (const pk of item.primaryKeys) {
      if (pk === raw) score += 100
      else if (pk.startsWith(raw)) score += 50
      else if (pk.includes(raw)) score += 25
    }
    scored.push({ item, score })
  }

  scored.sort((a, b) => b.score - a.score)
  return scored.slice(0, 30).map((s) => s.item)
})

watch(query, () => {
  activeIndex.value = 0
})

function scrollActiveIntoView() {
  nextTick(() => {
    const el = listEl.value?.querySelector(`[data-idx="${activeIndex.value}"]`)
    el?.scrollIntoView({ block: 'nearest' })
  })
}

function onInputKeydown(e) {
  const len = matchedItems.value.length
  if (e.key === 'ArrowDown') {
    e.preventDefault()
    if (len > 0) {
      activeIndex.value = (activeIndex.value + 1) % len
      scrollActiveIntoView()
    }
  } else if (e.key === 'ArrowUp') {
    e.preventDefault()
    if (len > 0) {
      activeIndex.value = (activeIndex.value - 1 + len) % len
      scrollActiveIntoView()
    }
  } else if (e.key === 'Enter') {
    e.preventDefault()
    const target = matchedItems.value[activeIndex.value]
    if (target) activateItem(target)
  }
}

function activateItem(item) {
  closeModal()
  emit('navigate', {
    view: item.view,
    preset: item.preset,
    slug: item.slug,
  })
}

function closeModal() {
  open.value = false
}

function onBackdropClick(e) {
  if (e.target === dialogEl.value) {
    closeModal()
  }
}

watch(open, async (isOpen) => {
  const dlg = dialogEl.value
  if (!dlg) return
  if (isOpen) {
    previousFocus = document.activeElement
    if (!dlg.open) dlg.showModal()
    await nextTick()
    inputEl.value?.focus()
    inputEl.value?.select()
  } else {
    if (dlg.open) dlg.close()
    if (previousFocus && typeof previousFocus.focus === 'function') {
      previousFocus.focus()
    }
  }
})

// Mandatory Global Key Listener (`Q`, `/`, `Ctrl/Cmd+K`) with Strict Input Focus Guard
function onGlobalKeydown(e) {
  const active = document.activeElement
  const tag = active?.tagName
  const isInputFocused =
    tag === 'INPUT' ||
    tag === 'TEXTAREA' ||
    tag === 'SELECT' ||
    active?.isContentEditable === true

  // Ctrl/Cmd + K works everywhere
  if ((e.ctrlKey || e.metaKey) && !e.altKey && e.key.toLowerCase() === 'k') {
    e.preventDefault()
    open.value = !open.value
    return
  }

  if (open.value || isInputFocused) return

  // Single-key `Q` or `/` with zero modifiers
  if (!e.ctrlKey && !e.metaKey && !e.altKey && (e.key.toLowerCase() === 'q' || e.key === '/')) {
    e.preventDefault()
    open.value = true
  }
}

onMounted(() => {
  window.addEventListener('keydown', onGlobalKeydown)
})

onUnmounted(() => {
  window.removeEventListener('keydown', onGlobalKeydown)
})
</script>

<style scoped>
.q-search-modal {
  margin: 6vh auto auto;
  width: min(680px, calc(100vw - 24px));
  padding: 0;
  background: var(--bg-surface-elevated);
  color: var(--text-primary);
  border: 1px solid var(--border-strong);
  border-radius: var(--radius-lg);
}

.q-search-modal::backdrop {
  background: rgba(0, 0, 0, 0.72);
}

.modal-shell {
  display: flex;
  flex-direction: column;
  max-height: 82vh;
}

.modal-input-bar {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 14px;
  border-bottom: 1px solid var(--border-subtle);
  background: var(--bg-surface);
}

.modal-search-icon {
  color: var(--semantic-attribute);
  flex-shrink: 0;
}

.modal-input {
  flex: 1;
  min-width: 0;
  border: none;
  outline: none;
  background: transparent;
  font-size: 15px;
  color: var(--text-primary);
}

.modal-input::placeholder {
  color: var(--text-muted);
}

.modal-esc-btn {
  padding: 3px 7px;
  font-family: var(--font-mono);
  font-size: 11px;
  color: var(--text-secondary);
  background: var(--bg-surface-elevated);
  border: 1px solid var(--border-strong);
  border-radius: var(--radius-sm);
}

.modal-results {
  overflow-y: auto;
  padding: 6px;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.result-row {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 3px;
  padding: 8px 10px;
  border-radius: var(--radius-md);
  border: 1px solid transparent;
  text-align: left;
  transition: background-color var(--transition-fast), border-color var(--transition-fast);
}

.result-row.active {
  background: var(--active-tile-bg);
  border-color: var(--border-active);
}

.result-main {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px 8px;
}

.result-cat-badge {
  font-size: 11px;
  font-weight: 600;
  padding: 1px 6px;
  border-radius: var(--radius-sm);
  background: var(--bg-media-well);
  border: 1px solid var(--border-subtle);
  color: var(--text-secondary);
}

.result-cat--rw {
  color: var(--semantic-highlight);
}

.result-cat--rune,
.result-cat--cube {
  color: var(--semantic-craft);
}

.result-cat--base {
  color: var(--semantic-attribute);
}

.result-cat--charm {
  color: var(--semantic-warning);
}

.result-title {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-primary);
}

.result-alias {
  font-size: 11.5px;
  color: var(--semantic-warning);
}

.result-sub {
  font-size: 12px;
  color: var(--text-secondary);
  line-height: 1.4;
}

.modal-empty {
  padding: 28px 16px;
  text-align: center;
  font-size: 13px;
  color: var(--text-secondary);
}

.modal-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 14px;
  border-top: 1px solid var(--border-subtle);
  background: var(--bg-surface);
  font-size: 11.5px;
  color: var(--text-muted);
}
</style>
