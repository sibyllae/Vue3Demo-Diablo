<template>
  <footer class="app-footer" id="app-footer">
    <div class="container footer-inner">
      <div class="footer-brand">
        <span class="footer-logo-text">{{ t('brand.name') }}</span>
        <span class="footer-sep" aria-hidden="true">·</span>
        <span class="footer-tagline">{{ t('footer.tagline') }}</span>
      </div>

      <nav class="footer-links" aria-label="Footer Navigation">
        <button type="button" @click="$emit('select-tab', 'runes')">{{ t('nav.runes') }}</button>
        <button type="button" @click="$emit('select-tab', 'runewords')">{{ t('nav.runewords') }}</button>
        <button type="button" @click="$emit('select-tab', 'matcher')">{{ t('nav.matcher') }}</button>
        <button type="button" @click="$emit('select-tab', 'cube')">{{ t('nav.cube') }}</button>
        <button type="button" @click="$emit('select-tab', 'guide')">{{ t('nav.guide') }}</button>
      </nav>

      <p class="footer-copy">
        &copy; {{ currentYear }} D2R Guide · {{ t('footer.copy') }}
      </p>
    </div>
  </footer>
</template>

<script setup>
import { useI18n } from '../composables/useI18n.js'

defineEmits(['select-tab'])

const { t } = useI18n()
const currentYear = new Date().getFullYear()
</script>

<style scoped>
.app-footer {
  padding: var(--space-xl) 0;
  border-top: 1px solid var(--color-border);
  background: #0b0907;
}

.footer-inner {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 12px;
}

.footer-brand {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.footer-logo-text {
  font-family: var(--font-display);
  font-size: 0.96rem;
  font-weight: 700;
  color: var(--color-gold-bright);
  letter-spacing: 0.06em;
}

.footer-sep {
  color: var(--color-text-muted);
}

.footer-tagline {
  font-size: 0.82rem;
  color: var(--color-text-secondary);
}

.footer-links {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 18px;
  font-size: 0.82rem;
}

.footer-links button {
  color: var(--color-text-secondary);
  transition: color var(--transition-fast);
}

.footer-links button:hover {
  color: var(--color-gold-bright);
}

.footer-copy {
  font-size: 0.74rem;
  color: var(--color-text-muted);
}
</style>
