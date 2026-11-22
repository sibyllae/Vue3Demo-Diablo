<template>
  <header class="app-header" :class="{ 'header-scrolled': isScrolled }">
    <div class="header-shell container">
      <div class="header-pill">
        <a href="#hero" class="header-brand">
          <img :src="logoUrl" alt="D2R Logo" class="header-logo" width="36" height="36" />
          <span class="header-title">{{ t('brand.name') }}</span>
        </a>

        <nav class="header-nav" :aria-label="t('brand.name')">
          <a
            v-for="item in navItems"
            :key="item.id"
            :href="`#${item.id}`"
            class="nav-link"
            :class="{ active: activeSection === item.id }"
          >
            {{ t(item.labelKey) }}
          </a>
        </nav>

        <div class="header-actions">
          <a
            href="https://github.com/sibyllae/Vue3Demo-Diablo"
            target="_blank"
            rel="noopener noreferrer"
            class="icon-btn"
            aria-label="GitHub Repository"
          >
            <svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor" aria-hidden="true">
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
          <a
            v-for="item in navItems"
            :key="item.id"
            :href="`#${item.id}`"
            class="mobile-nav-link"
            :class="{ active: activeSection === item.id }"
            @click="mobileOpen = false"
          >
            {{ t(item.labelKey) }}
          </a>
        </nav>
      </Transition>
    </div>
  </header>
</template>

<script setup>
import { ref, onMounted, onUnmounted, useId } from 'vue'
import { useI18n } from '../composables/useI18n.js'
import logoUrl from '../assets/logo.svg'

const { t, toggleLocale } = useI18n()
const mobileNavId = useId()

const navItems = [
  { id: 'runes', labelKey: 'nav.runes' },
  { id: 'runewords', labelKey: 'nav.runewords' },
  { id: 'matcher', labelKey: 'nav.matcher' },
  { id: 'cube', labelKey: 'nav.cube' },
  { id: 'guide', labelKey: 'nav.guide' },
]

const isScrolled = ref(false)
const mobileOpen = ref(false)
const activeSection = ref('runes')

let observer = null

const onScroll = () => {
  isScrolled.value = window.scrollY > 24
}

const onKeydown = (e) => {
  if (e.key === 'Escape' && mobileOpen.value) {
    mobileOpen.value = false
  }
}

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('keydown', onKeydown)
  onScroll()

  const sections = navItems
    .map((item) => document.getElementById(item.id))
    .filter(Boolean)

  if ('IntersectionObserver' in window && sections.length > 0) {
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            activeSection.value = entry.target.id
          }
        }
      },
      { rootMargin: '-35% 0px -55% 0px' },
    )
    sections.forEach((el) => observer.observe(el))
  }
})

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('keydown', onKeydown)
  observer?.disconnect()
})
</script>

<style scoped>
.app-header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  padding-top: 12px;
  pointer-events: none;
}

.header-shell {
  pointer-events: auto;
}

.header-pill {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-md);
  height: 58px;
  padding: 0 var(--space-md);
  border-radius: var(--radius-pill);
  background: rgba(12, 12, 20, 0.55);
  border: 1px solid rgba(255, 255, 255, 0.06);
  backdrop-filter: blur(14px) saturate(1.25);
  -webkit-backdrop-filter: blur(14px) saturate(1.25);
  transition:
    background var(--transition-normal),
    border-color var(--transition-normal),
    box-shadow var(--transition-normal);
}

.header-scrolled .header-pill {
  background: rgba(10, 10, 18, 0.88);
  border-color: var(--color-border);
  box-shadow: var(--specular-top), var(--shadow-md);
}

.header-brand {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  color: var(--color-gold-bright);
  min-width: 0;
}

.header-logo {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  border: 1px solid var(--color-border-hover);
  flex-shrink: 0;
}

.header-title {
  font-family: var(--font-display);
  font-size: 1.05rem;
  font-weight: 700;
  letter-spacing: 0.05em;
  white-space: nowrap;
}

.header-nav {
  display: flex;
  align-items: center;
  gap: 4px;
}

.nav-link {
  padding: 6px 14px;
  border-radius: var(--radius-pill);
  font-size: 0.88rem;
  font-weight: 500;
  color: var(--color-text-secondary);
  transition:
    color var(--transition-fast),
    background var(--transition-fast);
}

.nav-link:hover {
  color: var(--color-text-primary);
  background: rgba(255, 255, 255, 0.05);
}

.nav-link.active {
  color: var(--color-gold-bright);
  background: rgba(212, 175, 55, 0.12);
}

.header-actions {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
}

.icon-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  color: var(--color-text-secondary);
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid var(--color-border-subtle);
  transition:
    color var(--transition-fast),
    border-color var(--transition-fast),
    background var(--transition-fast);
}

.icon-btn:hover {
  color: var(--color-gold-bright);
  border-color: var(--color-border-hover);
  background: rgba(212, 175, 55, 0.1);
}

.lang-toggle {
  padding: 5px 12px;
  border-radius: var(--radius-pill);
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  color: var(--color-gold-bright);
  background: rgba(212, 175, 55, 0.1);
  border: 1px solid var(--color-border);
  transition: all var(--transition-fast);
}

.lang-toggle:hover {
  background: rgba(212, 175, 55, 0.2);
  border-color: var(--color-border-hover);
}

.mobile-menu-btn {
  display: none;
  flex-direction: column;
  justify-content: center;
  gap: 4px;
  width: 34px;
  height: 34px;
  padding: 6px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.04);
}

.mobile-menu-btn span {
  display: block;
  width: 100%;
  height: 2px;
  background: var(--color-gold);
  border-radius: 2px;
  transition: transform var(--transition-fast), opacity var(--transition-fast);
}

.mobile-menu-btn.active span:nth-child(1) {
  transform: translateY(6px) rotate(45deg);
}

.mobile-menu-btn.active span:nth-child(2) {
  opacity: 0;
}

.mobile-menu-btn.active span:nth-child(3) {
  transform: translateY(-6px) rotate(-45deg);
}

.mobile-nav {
  margin-top: 8px;
  padding: var(--space-md);
  border-radius: var(--radius-lg);
  background: rgba(12, 12, 20, 0.95);
  border: 1px solid var(--color-border);
  backdrop-filter: blur(20px);
  display: flex;
  flex-direction: column;
  gap: 6px;
  box-shadow: var(--shadow-lg);
}

.mobile-nav-link {
  padding: 10px 14px;
  border-radius: var(--radius-md);
  color: var(--color-text-secondary);
  font-weight: 500;
}

.mobile-nav-link.active {
  color: var(--color-gold-bright);
  background: rgba(212, 175, 55, 0.12);
}

.slide-down-enter-active,
.slide-down-leave-active {
  transition: opacity 0.22s var(--ease-out), transform 0.22s var(--ease-out);
}

.slide-down-enter-from,
.slide-down-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}

@media (max-width: 768px) {
  .header-nav {
    display: none;
  }

  .mobile-menu-btn {
    display: flex;
  }
}
</style>
