<template>
  <footer class="sanctuary-footer">
    <div class="container footer-row">
      <div class="footer-seal">
        <span class="seal-diamond" aria-hidden="true">◆</span>
        <span>{{ t('footer.note') }}</span>
      </div>
      <a
        href="https://github.com/sibyllae/Vue3Demo-Diablo"
        target="_blank"
        rel="noopener noreferrer"
        class="footer-gh"
      >
        GitHub Source
      </a>
    </div>
  </footer>
</template>

<script setup>
import { useI18n } from '../composables/useI18n.js'

const { t } = useI18n()
</script>

<style scoped>
.sanctuary-footer {
  border-top: 1px solid var(--border-strong);
  background: linear-gradient(180deg, #0e0b09 0%, #070605 100%);
  padding: 16px 0 calc(16px + env(safe-area-inset-bottom, 0px));
  font-size: 11.5px;
  color: var(--text-muted);
}

.footer-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.footer-seal {
  display: flex;
  align-items: center;
  gap: 8px;
}

.seal-diamond {
  color: var(--crimson-seal);
  font-size: 10px;
}

.footer-gh {
  font-family: var(--font-display);
  font-size: 11px;
  letter-spacing: 0.06em;
  color: var(--text-secondary);
}

.footer-gh:hover {
  color: var(--d2-unique-bright);
}
</style>
