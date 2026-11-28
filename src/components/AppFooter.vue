<template>
  <footer class="obs-footer">
    <div class="container footer-row">
      <span>{{ t('footer.note') }}</span>
      <a
        href="https://github.com/sibyllae/Vue3Demo-Diablo"
        target="_blank"
        rel="noopener noreferrer"
        class="footer-gh"
      >
        GitHub
      </a>
    </div>
  </footer>
</template>

<script setup>
import { useI18n } from '../composables/useI18n.js'

const { t } = useI18n()
</script>

<style scoped>
.obs-footer {
  border-top: 1px solid var(--border-subtle);
  background: var(--bg-surface);
  padding: 14px 0 calc(14px + env(safe-area-inset-bottom, 0px));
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

.footer-gh {
  color: var(--text-secondary);
}

.footer-gh:hover {
  color: var(--text-primary);
}
</style>
