<template>
  <header class="app-header">
    <div class="container header-inner">
      <a
        href="#runes"
        class="header-brand"
        @click.prevent="$emit('select-tab', 'runes')"
      >
        <img :src="logoUrl" alt="D2R Logo" class="header-logo" width="28" height="28" />
        <span class="header-title">{{ t('brand.name') }}</span>
      </a>

      <nav class="header-nav" role="tablist" :aria-label="t('brand.name')">
        <button
          v-for="item in navItems"
          :key="item.id"
          type="button"
          role="tab"
          :aria-selected="activeTab === item.id"
          class="nav-tab"
          :class="{ active: activeTab === item.id }"
          @click="$emit('select-tab', item.id)"
        >
          <span>{{ t(item.labelKey) }}</span>
          <span
            v-if="counts[item.id] != null"
            class="nav-count tabular-nums"
            :class="{ 'nav-count--highlight': item.id === 'matcher' && counts[item.id] > 0 }"
          >
            {{ counts[item.id] }}
          </span>
        </button>
      </nav>

      <div class="header-actions">
        <a
          href="https://github.com/sibyllae/Vue3Demo-Diablo"
          target="_blank"
          rel="noopener noreferrer"
          class="icon-btn"
          aria-label="GitHub Repository"
        >
          <svg viewBox="0 0 16 16" width="15" height="15" fill="currentColor" aria-hidden="true">
            <path
              d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0016 8c0-4.42-3.58-8-8-8z"
            />
          </svg>
        </a>

        <button type="button" class="lang-toggle" @click="toggleLocale">
          {{ t('lang.toggle') }}
        </button>

        <button
          type="button"
          class="mobile-menu-btn"
          :class="{ active: mobileOpen }"
          :aria-expanded="mobileOpen"
          :aria-controls="mobileNavId"
          :aria-label="t('nav.menuToggle')"
          @click="mobileOpen = !mobileOpen"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </div>

    <Transition name="slide-down">
      <nav v-if="mobileOpen" :id="mobileNavId" class="mobile-nav">
        <div class="container mobile-nav-inner">
          <button
            v-for="item in navItems"
            :key="item.id"
            type="button"
            class="mobile-nav-link"
            :class="{ active: activeTab === item.id }"
            @click="onSelectMobile(item.id)"
          >
            <span>{{ t(item.labelKey) }}</span>
            <span v-if="counts[item.id] != null" class="nav-count tabular-nums">
              {{ counts[item.id] }}
            </span>
          </button>
        </div>
      </nav>
    </Transition>
  </header>
</template>

<script setup>
import { ref, onMounted, onUnmounted, useId } from 'vue'
import { useI18n } from '../composables/useI18n.js'
import logoUrl from '../assets/logo.svg'

const { activeTab = 'runes', counts = {} } = defineProps({
  activeTab: { type: String, default: 'runes' },
  counts: { type: Object, default: () => ({}) },
})

const emit = defineEmits(['select-tab'])

const { t, toggleLocale } = useI18n()
const mobileNavId = useId()
const mobileOpen = ref(false)

const navItems = [
  { id: 'runes', labelKey: 'nav.runes' },
  { id: 'runewords', labelKey: 'nav.runewords' },
  { id: 'matcher', labelKey: 'nav.matcher' },
  { id: 'cube', labelKey: 'nav.cube' },
  { id: 'guide', labelKey: 'nav.guide' },
]

const onSelectMobile = (id) => {
  mobileOpen.value = false
  emit('select-tab', id)
}

const onKeydown = (e) => {
  if (e.key === 'Escape' && mobileOpen.value) {
    mobileOpen.value = false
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
.app-header {
  position: sticky;
  top: 0;
  z-index: 100;
  background: #100d0b;
  border-bottom: 1px solid var(--color-border);
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.72);
}

.header-inner {
  display: flex;
  align-items: stretch;
  justify-content: space-between;
  gap: var(--space-md);
  height: var(--header-height);
}

.header-brand {
  display: flex;
  align-items: center;
  gap: 10px;
  color: var(--color-gold-bright);
  min-width: 0;
  flex-shrink: 0;
}

.header-logo {
  width: 28px;
  height: 28px;
  border-radius: 2px;
  border: 1px solid var(--color-border-hover);
  background: var(--color-bg-recessed);
  padding: 2px;
  flex-shrink: 0;
}

.header-title {
  font-family: var(--font-display);
  font-size: 1rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  white-space: nowrap;
}

.header-nav {
  display: flex;
  align-items: stretch;
  gap: 2px;
  height: 100%;
}

.nav-tab {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 0 14px;
  font-size: 0.86rem;
  font-weight: 500;
  color: var(--color-text-secondary);
  transition: color var(--transition-fast), background-color var(--transition-fast);
  white-space: nowrap;
}

.nav-tab:hover {
  color: var(--color-text-primary);
  background: rgba(255, 232, 190, 0.03);
}

.nav-tab.active {
  color: var(--color-gold-glow);
  font-weight: 700;
  background: rgba(184, 155, 98, 0.06);
}

.nav-tab.active::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: -1px;
  height: 2px;
  background: var(--color-gold);
}

.nav-count {
  font-size: 0.7rem;
  font-weight: 600;
  color: var(--color-text-muted);
  background: var(--color-bg-recessed);
  border: 1px solid var(--color-border-subtle);
  padding: 1px 5px;
  border-radius: 2px;
  line-height: 1.3;
}

.nav-tab.active .nav-count {
  color: var(--color-gold-bright);
  border-color: var(--color-border);
}

.nav-count--highlight {
  color: var(--color-set);
  border-color: var(--color-set-border);
  background: var(--color-set-bg);
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}

.icon-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
  border-radius: var(--radius-sm);
  color: var(--color-text-secondary);
  background: var(--color-bg-recessed);
  border: 1px solid var(--color-border);
  transition: color var(--transition-fast), border-color var(--transition-fast);
}

.icon-btn:hover {
  color: var(--color-gold-bright);
  border-color: var(--color-border-hover);
}

.lang-toggle {
  height: 30px;
  padding: 0 10px;
  border-radius: var(--radius-sm);
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.05em;
  color: var(--color-gold-bright);
  background: var(--color-bg-recessed);
  border: 1px solid var(--color-border);
  transition: border-color var(--transition-fast), background-color var(--transition-fast);
}

.lang-toggle:hover {
  border-color: var(--color-gold);
  background: #1c1712;
}

.mobile-menu-btn {
  display: none;
  flex-direction: column;
  justify-content: center;
  gap: 4px;
  width: 32px;
  height: 30px;
  padding: 6px;
  border-radius: var(--radius-sm);
  background: var(--color-bg-recessed);
  border: 1px solid var(--color-border);
}

.mobile-menu-btn span {
  display: block;
  width: 100%;
  height: 1.5px;
  background: var(--color-gold);
  transition: transform var(--transition-fast), opacity var(--transition-fast);
}

.mobile-menu-btn.active span:nth-child(1) {
  transform: translateY(5.5px) rotate(45deg);
}

.mobile-menu-btn.active span:nth-child(2) {
  opacity: 0;
}

.mobile-menu-btn.active span:nth-child(3) {
  transform: translateY(-5.5px) rotate(-45deg);
}

.mobile-nav {
  background: #120f0c;
  border-top: 1px solid var(--color-border-subtle);
  border-bottom: 1px solid var(--color-border);
}

.mobile-nav-inner {
  display: flex;
  flex-direction: column;
  padding-top: 8px;
  padding-bottom: 10px;
  gap: 2px;
}

.mobile-nav-link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 12px;
  border-radius: var(--radius-sm);
  color: var(--color-text-secondary);
  font-size: 0.9rem;
  font-weight: 500;
  text-align: left;
}

.mobile-nav-link.active {
  color: var(--color-gold-glow);
  font-weight: 700;
  background: rgba(184, 155, 98, 0.1);
  border-left: 2px solid var(--color-gold);
}

.slide-down-enter-active,
.slide-down-leave-active {
  transition: opacity 0.16s var(--ease-out), transform 0.16s var(--ease-out);
}

.slide-down-enter-from,
.slide-down-leave-to {
  opacity: 0;
  transform: translateY(-4px);
}

@media (max-width: 860px) {
  .header-nav {
    display: none;
  }

  .mobile-menu-btn {
    display: flex;
  }
}
</style>
