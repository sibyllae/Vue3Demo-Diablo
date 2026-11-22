<template>
  <footer class="app-footer" id="app-footer">
    <div class="footer-glow" aria-hidden="true"></div>
    <div class="container footer-inner">
      <div class="footer-brand">
        <span class="footer-logo-text">{{ t('brand.name') }}</span>
        <p class="footer-tagline">{{ t('footer.tagline') }}</p>
      </div>

      <nav class="footer-links" aria-label="Footer Navigation">
        <a href="#runes">{{ t('nav.runes') }}</a>
        <a href="#runewords">{{ t('nav.runewords') }}</a>
        <a href="#matcher">{{ t('nav.matcher') }}</a>
        <a href="#cube">{{ t('nav.cube') }}</a>
        <a href="#guide">{{ t('nav.guide') }}</a>
        <a href="#hero">{{ t('footer.backToTop') }} ↑</a>
      </nav>

      <p class="footer-copy">
        &copy; {{ currentYear }} D2R Guide · {{ t('footer.copy') }}
      </p>
    </div>
  </footer>
</template>

<script setup>
import { useI18n } from '../composables/useI18n.js'

const { t } = useI18n()
const currentYear = new Date().getFullYear()
</script>

<style scoped>
.app-footer {
  position: relative;
  padding: var(--space-2xl) 0 var(--space-xl);
  border-top: 1px solid var(--color-border-subtle);
  background: rgba(6, 6, 10, 0.7);
}

.footer-glow {
  position: absolute;
  top: 0;
  left: 15%;
  right: 15%;
  height: 1px;
  background: linear-gradient(90deg, transparent, var(--color-gold-dim), transparent);
}

.footer-inner {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: var(--space-md);
}

.footer-logo-text {
  font-family: var(--font-display);
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--color-gold-bright);
  letter-spacing: 0.08em;
}

.footer-tagline {
  font-size: 0.86rem;
  color: var(--color-text-secondary);
  margin-top: 4px;
}

.footer-links {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: var(--space-lg);
  font-size: 0.86rem;
}

.footer-links a {
  color: var(--color-text-secondary);
}

.footer-links a:hover {
  color: var(--color-gold-bright);
}

.footer-copy {
  font-size: 0.78rem;
  color: var(--color-text-muted);
}
</style>
