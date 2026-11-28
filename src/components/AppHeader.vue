<template>
  <header class="obs-header">
    <div class="container header-bar">
      <!-- Mobile Left: Drawer Trigger (>= 44x44px touch target) -->
      <button
        type="button"
        class="mobile-icon-btn"
        :aria-expanded="drawerOpen"
        :aria-controls="drawerId"
        :aria-label="t('header.menuToggle')"
        @click="drawerOpen = !drawerOpen"
      >
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
          <path v-if="!drawerOpen" d="M4 7h16M4 12h16M4 17h16" />
          <path v-else d="M6 6l12 12M18 6L6 18" />
        </svg>
      </button>

      <!-- Brand Wordmark (Clicks directly to Zero-Fluff Launchpad Hub) -->
      <a
        href="./"
        class="brand-link"
        @click.prevent="selectView('home')"
      >
        <img :src="logoUrl" alt="" class="brand-glyph" width="22" height="22" />
        <span class="brand-text">{{ t('brand.name') }}</span>
      </a>

      <!-- Desktop Prominent Search (Q) Pill -->
      <button
        type="button"
        class="desktop-search-pill"
        @click="$emit('open-search')"
      >
        <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
          <circle cx="11" cy="11" r="7" />
          <path d="M21 21l-4.35-4.35" />
        </svg>
        <span class="search-pill-text">{{ t('header.searchPill') }}</span>
        <kbd class="search-pill-kbd">Q</kbd>
      </button>

      <!-- Desktop Direct Navigation Links -->
      <nav class="desktop-nav" :aria-label="t('brand.name')">
        <button
          v-for="item in primaryLinks"
          :key="item.id"
          type="button"
          class="desktop-nav-btn"
          :class="{ active: activeView === item.id }"
          @click="selectView(item.id)"
        >
          {{ t(item.labelKey) }}
        </button>

        <!-- Compact Reference More Menu -->
        <div ref="moreWrap" class="more-dropdown-wrap">
          <button
            type="button"
            class="desktop-nav-btn"
            :class="{ active: isSecondaryActive || moreOpen }"
            :aria-expanded="moreOpen"
            @click="moreOpen = !moreOpen"
          >
            <span>{{ t('header.references') }}</span>
            <svg viewBox="0 0 20 20" width="13" height="13" fill="currentColor" aria-hidden="true">
              <path d="M5.5 7.5L10 12l4.5-4.5" stroke="currentColor" stroke-width="1.8" fill="none" />
            </svg>
          </button>

          <div v-if="moreOpen" class="more-menu">
            <button
              v-for="item in secondaryLinks"
              :key="item.id"
              type="button"
              class="more-menu-item"
              :class="{ active: activeView === item.id }"
              @click="selectView(item.id)"
            >
              <span>{{ t(item.labelKey) }}</span>
              <span class="more-menu-sub">{{ t(`${item.labelKey}.sub`) }}</span>
            </button>
          </div>
        </div>
      </nav>

      <!-- Right Controls: Lang Toggle + Mobile Search Trigger (>= 44x44px) -->
      <div class="header-right">
        <button type="button" class="lang-btn" @click="toggleLocale">
          {{ t('lang.toggle') }}
        </button>

        <button
          type="button"
          class="mobile-icon-btn"
          :aria-label="t('header.searchPill')"
          @click="$emit('open-search')"
        >
          <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="M21 21l-4.35-4.35" />
          </svg>
        </button>
      </div>
    </div>

    <!-- Responsive Slide-Over Navigation Drawer (Mobile & Tablet) -->
    <div v-if="drawerOpen" class="drawer-backdrop" @click="drawerOpen = false">
      <nav
        :id="drawerId"
        class="drawer-panel"
        :aria-label="t('brand.name')"
        @click.stop
      >
        <div class="drawer-head">
          <button type="button" class="drawer-hub-btn" @click="selectView('home')">
            ⊞ {{ t('nav.home') }}
          </button>
          <button type="button" class="lang-btn" @click="toggleLocale">
            {{ t('lang.toggle') }}
          </button>
        </div>

        <div class="drawer-group">
          <p class="drawer-heading drawer-heading--primary">{{ t('hub.bucketCatalogs') }}</p>
          <button
            v-for="item in catalogLinks"
            :key="item.id"
            type="button"
            class="drawer-item"
            :class="{ active: activeView === item.id }"
            @click="selectView(item.id)"
          >
            <span>{{ t(item.labelKey) }}</span>
          </button>
        </div>

        <div class="drawer-group">
          <p class="drawer-heading drawer-heading--secondary">{{ t('hub.bucketTools') }}</p>
          <button
            v-for="item in toolLinks"
            :key="item.id"
            type="button"
            class="drawer-item"
            :class="{ active: activeView === item.id }"
            @click="selectView(item.id)"
          >
            <span>{{ t(item.labelKey) }}</span>
          </button>
        </div>
      </nav>
    </div>
  </header>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted, useId, useTemplateRef } from 'vue'
import { useI18n } from '../composables/useI18n.js'
import logoUrl from '../assets/logo.svg'

const { activeView = 'home' } = defineProps({
  activeView: { type: String, default: 'home' },
})

const emit = defineEmits(['select-view', 'open-search'])

const { t, toggleLocale } = useI18n()
const drawerId = useId()
const drawerOpen = ref(false)
const moreOpen = ref(false)
const moreWrap = useTemplateRef('moreWrap')

const catalogLinks = [
  { id: 'runes', labelKey: 'nav.runes' },
  { id: 'runewords', labelKey: 'nav.runewords' },
  { id: 'bases', labelKey: 'nav.bases' },
  { id: 'charms', labelKey: 'nav.charms' },
  { id: 'cube', labelKey: 'nav.cube' },
]

const toolLinks = [
  { id: 'matcher', labelKey: 'nav.matcher' },
  { id: 'translations', labelKey: 'nav.translations' },
  { id: 'breakpoints', labelKey: 'nav.breakpoints' },
  { id: 'mercs', labelKey: 'nav.mercs' },
  { id: 'farming', labelKey: 'nav.farming' },
]

const primaryLinks = catalogLinks
const secondaryLinks = toolLinks

const isSecondaryActive = computed(() =>
  secondaryLinks.some((item) => item.id === activeView),
)

const selectView = (id) => {
  drawerOpen.value = false
  moreOpen.value = false
  emit('select-view', id)
}

const onDocClick = (e) => {
  if (moreOpen.value && moreWrap.value && !moreWrap.value.contains(e.target)) {
    moreOpen.value = false
  }
}

const onKeydown = (e) => {
  if (e.key === 'Escape') {
    drawerOpen.value = false
    moreOpen.value = false
  }
}

onMounted(() => {
  document.addEventListener('click', onDocClick)
  window.addEventListener('keydown', onKeydown)
})

onUnmounted(() => {
  document.removeEventListener('click', onDocClick)
  window.removeEventListener('keydown', onKeydown)
})
</script>

<style scoped>
.obs-header {
  position: sticky;
  top: 0;
  z-index: 120;
  height: var(--header-height);
  background: var(--bg-surface);
  border-bottom: 1px solid var(--border-subtle);
}

.header-bar {
  height: 100%;
  display: grid;
  grid-template-columns: 44px 1fr 44px;
  align-items: center;
  gap: 8px;
}

@media (max-width: 639px) {
  .header-right .lang-btn {
    display: none;
  }
}

@media (min-width: 640px) and (max-width: 1023px) {
  .header-bar {
    grid-template-columns: 44px 1fr auto;
  }
}

.brand-link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  color: var(--text-primary);
  font-weight: 600;
  font-size: 15px;
  min-width: 0;
}

.brand-link:hover {
  color: var(--semantic-highlight);
}

.brand-glyph {
  width: 22px;
  height: 22px;
  border-radius: var(--radius-sm);
  flex-shrink: 0;
}

.brand-text {
  white-space: nowrap;
}

.mobile-icon-btn {
  width: 44px;
  height: 44px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--text-primary);
  border-radius: var(--radius-md);
  transition: background-color var(--transition-fast);
}

.mobile-icon-btn:hover {
  background: var(--bg-surface-hover);
}

.desktop-search-pill,
.desktop-nav {
  display: none;
}

.header-right {
  display: flex;
  align-items: center;
  gap: 4px;
}

.lang-btn {
  height: 30px;
  padding: 0 9px;
  font-size: 12px;
  font-weight: 600;
  color: var(--text-secondary);
  background: var(--bg-surface-elevated);
  border: 1px solid var(--border-strong);
  border-radius: var(--radius-sm);
  transition: border-color var(--transition-fast), color var(--transition-fast);
}

.lang-btn:hover {
  color: var(--text-primary);
  border-color: var(--border-active);
}

/* Desktop >= 1024px: Brand + Prominent Search (Q) Pill + Direct Links */
@media (min-width: 1024px) {
  .header-bar {
    display: flex;
    justify-content: space-between;
    gap: 12px;
  }

  .mobile-icon-btn {
    display: none;
  }

  .brand-link {
    justify-content: flex-start;
    flex-shrink: 0;
  }

  .desktop-search-pill {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    height: 34px;
    padding: 0 10px 0 12px;
    min-width: 180px;
    background: var(--bg-media-well);
    border: 1px solid var(--border-strong);
    border-radius: var(--radius-md);
    color: var(--text-secondary);
    font-size: 13px;
    transition: border-color var(--transition-fast), color var(--transition-fast), background-color var(--transition-fast);
  }

  .desktop-search-pill:hover {
    border-color: var(--border-active);
    color: var(--text-primary);
    background: var(--bg-surface-elevated);
  }

  .search-pill-text {
    flex: 1;
    text-align: left;
    white-space: nowrap;
  }

  .search-pill-kbd {
    padding: 1px 6px;
    font-family: var(--font-mono);
    font-size: 11px;
    font-weight: 600;
    color: var(--semantic-highlight);
    background: var(--bg-surface);
    border: 1px solid var(--border-strong);
    border-radius: var(--radius-sm);
  }

  .desktop-nav {
    display: flex;
    align-items: center;
    gap: 2px;
    margin-left: auto;
  }

  .desktop-nav-btn {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    height: 34px;
    padding: 0 10px;
    font-size: 13px;
    font-weight: 500;
    color: var(--text-secondary);
    border-radius: var(--radius-sm);
    border: 1px solid transparent;
    transition: background-color var(--transition-fast), color var(--transition-fast), border-color var(--transition-fast);
    white-space: nowrap;
  }

  .desktop-nav-btn:hover {
    color: var(--text-primary);
    background: var(--bg-surface-hover);
  }

  .desktop-nav-btn.active {
    color: var(--text-primary);
    font-weight: 600;
    background: var(--active-tile-bg);
    border-color: var(--border-active);
  }
}

.more-dropdown-wrap {
  position: relative;
}

.more-menu {
  position: absolute;
  right: 0;
  top: calc(100% + 6px);
  width: 248px;
  padding: 6px;
  background: var(--bg-surface-elevated);
  border: 1px solid var(--border-strong);
  border-radius: var(--radius-lg);
  display: flex;
  flex-direction: column;
  gap: 2px;
  z-index: 150;
}

.more-menu-item {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 1px;
  padding: 7px 10px;
  border-radius: var(--radius-sm);
  font-size: 13px;
  font-weight: 500;
  color: var(--text-primary);
  text-align: left;
  transition: background-color var(--transition-fast);
}

.more-menu-item:hover {
  background: var(--bg-surface-hover);
}

.more-menu-item.active {
  background: var(--active-tile-bg);
  color: var(--semantic-highlight);
}

.more-menu-sub {
  font-size: 11px;
  color: var(--text-muted);
}

/* Slide-over Drawer */
.drawer-backdrop {
  position: fixed;
  inset: var(--header-height) 0 0 0;
  background: rgba(0, 0, 0, 0.65);
  z-index: 140;
}

.drawer-panel {
  width: min(300px, 86vw);
  height: 100%;
  background: var(--bg-surface);
  border-right: 1px solid var(--border-strong);
  padding: 14px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.drawer-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-bottom: 10px;
  border-bottom: 1px solid var(--border-subtle);
}

.drawer-hub-btn {
  padding: 6px 12px;
  font-size: 13px;
  font-weight: 600;
  color: var(--text-primary);
  background: var(--bg-surface-elevated);
  border: 1px solid var(--border-strong);
  border-radius: var(--radius-sm);
}

.drawer-group {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.drawer-heading {
  font-size: 12px;
  font-weight: 600;
  color: var(--text-secondary);
  border-left: 3px solid var(--accent-section-primary);
  padding-left: 8px;
  margin-bottom: 4px;
}

.drawer-heading--secondary {
  border-left-color: var(--accent-section-secondary);
}

.drawer-item {
  min-height: 40px;
  padding: 8px 10px;
  border-radius: var(--radius-sm);
  font-size: 14px;
  color: var(--text-secondary);
  text-align: left;
  display: flex;
  align-items: center;
}

.drawer-item:hover {
  background: var(--bg-surface-hover);
  color: var(--text-primary);
}

.drawer-item.active {
  background: var(--active-tile-bg);
  border: 1px solid var(--border-active);
  color: var(--text-primary);
  font-weight: 600;
}
</style>
