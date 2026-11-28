<template>
  <header class="sanctuary-header">
    <!-- Row 1: Sanctuary Crown Bar -->
    <div class="crown-bar">
      <div class="container crown-inner">
        <div class="crown-left">
          <button
            type="button"
            class="mobile-icon-btn"
            :aria-expanded="drawerOpen"
            :aria-controls="drawerId"
            :aria-label="t('header.menuToggle')"
            @click="drawerOpen = !drawerOpen"
          >
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
              <path v-if="!drawerOpen" d="M4 7h16M4 12h16M4 17h16" />
              <path v-else d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>

          <a
            href="./"
            class="brand-crest"
            @click.prevent="selectView('home')"
          >
            <img :src="logoUrl" alt="" class="brand-emblem" width="28" height="28" />
            <span class="brand-titles">
              <span class="brand-main">{{ t('brand.name') }}</span>
              <span class="brand-sub">{{ t('brand.sub') }}</span>
            </span>
          </a>
        </div>

        <!-- Horadric Global Search Trigger (`Q`) -->
        <button
          type="button"
          class="horadric-search-btn"
          @click="$emit('open-search')"
        >
          <D2Icon name="search" :size="15" class="search-lens" />
          <span class="search-placeholder">{{ t('header.searchPill') }}</span>
          <kbd class="search-kbd">Q</kbd>
        </button>

        <!-- Right Controls: Live Stash Indicator + Lang + Mobile Search -->
        <div class="crown-right">
          <button
            type="button"
            class="stash-quick-btn tabular-nums"
            :class="{ active: activeView === 'matcher' }"
            @click="selectView('matcher')"
          >
            <D2Icon name="stash" :size="15" class="stash-quick-icon" />
            <span class="stash-quick-label">{{ t('header.stashBadge') }}</span>
            <span class="stash-quick-count">{{ ownedCount }}/33</span>
            <span v-if="craftableCount > 0" class="stash-ready-dot" :title="`${craftableCount} craftable`">
              {{ craftableCount }}
            </span>
          </button>

          <button type="button" class="lang-seal-btn" @click="toggleLocale">
            {{ t('lang.toggle') }}
          </button>

          <button
            type="button"
            class="mobile-icon-btn mobile-search-btn"
            :aria-label="t('header.searchPill')"
            @click="$emit('open-search')"
          >
            <D2Icon name="search" :size="18" />
          </button>
        </div>
      </div>
    </div>

    <!-- Row 2: Persistent Horadric Navigation Dock (1-Click to Any Section on Desktop & Mobile!) -->
    <nav class="horadric-dock" :aria-label="t('brand.name')">
      <div class="container dock-track">
        <button
          v-for="tab in navTabs"
          :key="tab.id"
          type="button"
          class="dock-tab"
          :class="{ active: activeView === tab.id }"
          @click="selectView(tab.id)"
        >
          <D2Icon :name="tab.icon" :size="14" class="dock-tab-icon" />
          <span>{{ t(tab.labelKey) }}</span>
        </button>
      </div>
    </nav>

    <!-- Slide-Over Full Tome Index Drawer (Mobile Auxiliary) -->
    <div v-if="drawerOpen" class="drawer-backdrop" @click="drawerOpen = false">
      <nav
        :id="drawerId"
        class="drawer-panel"
        :aria-label="t('brand.name')"
        @click.stop
      >
        <div class="drawer-head">
          <span class="drawer-brand">{{ t('brand.name') }}</span>
          <button type="button" class="lang-seal-btn" @click="toggleLocale">
            {{ t('lang.toggle') }}
          </button>
        </div>

        <div class="drawer-list">
          <button
            v-for="tab in navTabs"
            :key="`dr-${tab.id}`"
            type="button"
            class="drawer-item"
            :class="{ active: activeView === tab.id }"
            @click="selectView(tab.id)"
          >
            <D2Icon :name="tab.icon" :size="16" class="drawer-item-icon" />
            <div class="drawer-item-copy">
              <span class="drawer-item-title">{{ t(tab.labelKey) }}</span>
              <span v-if="tab.id !== 'home'" class="drawer-item-sub">{{ t(`${tab.labelKey}.sub`) }}</span>
            </div>
          </button>
        </div>
      </nav>
    </div>
  </header>
</template>

<script setup>
import { ref, onMounted, onUnmounted, useId } from 'vue'
import { useI18n } from '../composables/useI18n.js'
import logoUrl from '../assets/logo.svg'
import D2Icon from './D2Icon.vue'

defineProps({
  activeView: { type: String, default: 'home' },
  ownedCount: { type: Number, default: 0 },
  craftableCount: { type: Number, default: 0 },
})

const emit = defineEmits(['select-view', 'open-search'])

const { t, toggleLocale } = useI18n()
const drawerId = useId()
const drawerOpen = ref(false)

const navTabs = [
  { id: 'home', labelKey: 'nav.home', icon: 'tome' },
  { id: 'runewords', labelKey: 'nav.runewords', icon: 'weapon' },
  { id: 'matcher', labelKey: 'nav.matcher', icon: 'stash' },
  { id: 'runes', labelKey: 'nav.runes', icon: 'jewel' },
  { id: 'bases', labelKey: 'nav.bases', icon: 'shield' },
  { id: 'charms', labelKey: 'nav.charms', icon: 'sunder' },
  { id: 'cube', labelKey: 'nav.cube', icon: 'cube' },
  { id: 'breakpoints', labelKey: 'nav.breakpoints', icon: 'breakpoints' },
  { id: 'mercs', labelKey: 'nav.mercs', icon: 'mercs' },
  { id: 'farming', labelKey: 'nav.farming', icon: 'farming' },
  { id: 'translations', labelKey: 'nav.translations', icon: 'translations' },
]

function selectView(id) {
  drawerOpen.value = false
  emit('select-view', id)
}

function onKeydown(e) {
  if (e.key === 'Escape') {
    drawerOpen.value = false
  }
}

onMounted(() => {
  window.addEventListener('keydown', onKeydown)
})

onUnmounted(() => {
  window.removeEventListener('keydown', onKeydown)
})
</script>

<style scoped>
.sanctuary-header {
  position: sticky;
  top: 0;
  z-index: 130;
  background: #0d0a08;
  border-bottom: 1px solid var(--border-strong);
  box-shadow: 0 6px 24px rgba(0, 0, 0, 0.72);
}

.crown-bar {
  height: 52px;
  background: linear-gradient(180deg, #18130e 0%, #0f0c09 100%);
  border-bottom: 1px solid var(--border-subtle);
}

.crown-inner {
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.crown-left {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
}

.brand-crest {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  color: var(--d2-unique);
  min-width: 0;
}

.brand-crest:hover .brand-main {
  color: var(--d2-unique-bright);
}

.brand-emblem {
  width: 28px;
  height: 28px;
  flex-shrink: 0;
  filter: drop-shadow(0 2px 6px rgba(0, 0, 0, 0.8));
}

.brand-titles {
  display: flex;
  flex-direction: column;
  line-height: 1.1;
}

.brand-main {
  font-family: var(--font-serif);
  font-size: 15.5px;
  font-weight: 700;
  color: var(--d2-unique);
  letter-spacing: 0.03em;
  white-space: nowrap;
  transition: color var(--transition-fast);
}

.brand-sub {
  font-family: var(--font-display);
  font-size: 9.5px;
  font-weight: 600;
  color: var(--text-muted);
  letter-spacing: 0.14em;
  white-space: nowrap;
}

.horadric-search-btn {
  display: none;
}

@media (min-width: 768px) {
  .horadric-search-btn {
    flex: 1 1 280px;
    max-width: 460px;
    height: 34px;
    padding: 0 10px 0 12px;
    display: inline-flex;
    align-items: center;
    gap: 8px;
    background: var(--bg-abyss);
    border: 1px solid var(--border-strong);
    border-radius: var(--radius-sm);
    box-shadow: inset 0 2px 5px rgba(0, 0, 0, 0.75);
    color: var(--text-secondary);
    font-size: 12.5px;
    transition: border-color var(--transition-fast), color var(--transition-fast);
  }

  .horadric-search-btn:hover {
    border-color: var(--border-gold);
    color: var(--text-primary);
  }
}

.search-lens {
  color: var(--d2-unique);
}

.search-placeholder {
  flex: 1;
  text-align: left;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.search-kbd {
  padding: 1px 6px;
  font-family: var(--font-display);
  font-size: 11px;
  font-weight: 700;
  color: var(--d2-unique);
  background: #17130e;
  border: 1px solid var(--border-strong);
  border-radius: 2px;
}

.crown-right {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;
}

.stash-quick-btn {
  height: 32px;
  padding: 0 10px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  font-weight: 600;
  color: var(--text-secondary);
  background: linear-gradient(180deg, #1b1510 0%, #110d0a 100%);
  border: 1px solid var(--border-strong);
  border-radius: var(--radius-sm);
  transition: border-color var(--transition-fast), color var(--transition-fast);
}

.stash-quick-btn:hover,
.stash-quick-btn.active {
  border-color: var(--d2-craft);
  color: var(--text-primary);
}

.stash-quick-icon {
  color: var(--d2-craft);
}

@media (max-width: 639px) {
  .stash-quick-label,
  .brand-sub {
    display: none;
  }
}

.stash-quick-count {
  color: var(--d2-craft);
  font-weight: 700;
}

.stash-ready-dot {
  padding: 0 5px;
  font-size: 10.5px;
  font-weight: 700;
  color: #071409;
  background: var(--d2-set);
  border-radius: 2px;
}

.lang-seal-btn {
  height: 32px;
  padding: 0 9px;
  font-family: var(--font-serif);
  font-size: 12px;
  font-weight: 700;
  color: var(--d2-unique);
  background: #15110d;
  border: 1px solid var(--border-strong);
  border-radius: var(--radius-sm);
  transition: border-color var(--transition-fast), color var(--transition-fast);
}

.lang-seal-btn:hover {
  border-color: var(--d2-unique);
  color: var(--d2-unique-bright);
}

.mobile-icon-btn {
  width: 38px;
  height: 38px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--d2-unique);
  border: 1px solid transparent;
  border-radius: var(--radius-sm);
}

.mobile-icon-btn:hover {
  background: var(--bg-surface-hover);
  border-color: var(--border-subtle);
}

@media (min-width: 1024px) {
  .crown-left .mobile-icon-btn {
    display: none;
  }
}

@media (min-width: 768px) {
  .mobile-search-btn {
    display: none;
  }
}

/* Row 2: Persistent Horadric Navigation Dock */
.horadric-dock {
  height: 41px;
  background: #0a0806;
  overflow-x: auto;
  scrollbar-width: none;
}

.horadric-dock::-webkit-scrollbar {
  display: none;
}

.dock-track {
  height: 100%;
  display: flex;
  align-items: stretch;
  gap: 2px;
}

.dock-tab {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 0 11px;
  font-size: 12.5px;
  font-weight: 600;
  color: var(--text-secondary);
  white-space: nowrap;
  border-bottom: 2px solid transparent;
  transition: color var(--transition-fast), background-color var(--transition-fast), border-color var(--transition-fast);
}

.dock-tab-icon {
  color: var(--text-muted);
  transition: color var(--transition-fast);
}

.dock-tab:hover {
  color: var(--text-primary);
  background: rgba(199, 179, 119, 0.05);
}

.dock-tab:hover .dock-tab-icon {
  color: var(--d2-unique);
}

.dock-tab.active {
  color: var(--d2-unique-bright);
  background: linear-gradient(180deg, rgba(158, 36, 24, 0.16) 0%, rgba(199, 179, 119, 0.08) 100%);
  border-bottom-color: var(--crimson-bright);
}

.dock-tab.active .dock-tab-icon {
  color: var(--d2-unique-bright);
}

/* Mobile Drawer */
.drawer-backdrop {
  position: fixed;
  inset: 52px 0 0 0;
  background: rgba(0, 0, 0, 0.76);
  z-index: 150;
}

.drawer-panel {
  width: min(310px, 88vw);
  height: 100%;
  background: #100d0a;
  border-right: 1px solid var(--border-gold);
  padding: 14px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.drawer-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-bottom: 10px;
  border-bottom: 1px solid var(--border-subtle);
}

.drawer-brand {
  font-family: var(--font-serif);
  font-size: 14px;
  font-weight: 700;
  color: var(--d2-unique);
}

.drawer-list {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.drawer-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 9px 10px;
  border: 1px solid transparent;
  border-radius: var(--radius-sm);
  text-align: left;
}

.drawer-item:hover {
  background: var(--bg-surface-hover);
  border-color: var(--border-subtle);
}

.drawer-item.active {
  background: linear-gradient(90deg, rgba(158, 36, 24, 0.24) 0%, rgba(26, 21, 17, 0.9) 100%);
  border-color: var(--border-gold);
}

.drawer-item-icon {
  color: var(--d2-unique);
}

.drawer-item-copy {
  display: flex;
  flex-direction: column;
  gap: 1px;
}

.drawer-item-title {
  font-size: 13.5px;
  font-weight: 600;
  color: var(--text-primary);
}

.drawer-item-sub {
  font-size: 11px;
  color: var(--text-muted);
}
</style>
