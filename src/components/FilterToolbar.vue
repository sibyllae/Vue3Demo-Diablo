<template>
  <div class="filter-dock">
    <div class="search-row">
      <div class="search-box">
        <svg class="search-icon" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
          <circle cx="11" cy="11" r="7" />
          <path d="M21 21l-4.35-4.35" />
        </svg>

        <input
          :id="inputId"
          ref="searchInput"
          v-model="query"
          type="search"
          class="search-field"
          :placeholder="placeholder"
          autocomplete="off"
        />

        <button
          v-if="query"
          type="button"
          class="clear-btn"
          :aria-label="t('common.clear')"
          @click="query = ''"
        >
          ✕
        </button>
        <kbd v-else-if="enableShortcut" class="shortcut-badge">{{ t('common.searchShortcut') }}</kbd>
      </div>

      <span class="result-count tabular-nums">
        {{ t('common.results', { count: resultCount }) }}
      </span>
    </div>

    <div v-if="$slots.filters" class="filters-row">
      <slot name="filters" />
    </div>
  </div>
</template>

<script setup>
import { useId, useTemplateRef, onMounted, onUnmounted } from 'vue'
import { useI18n } from '../composables/useI18n.js'

const query = defineModel({ type: String, default: '' })

const {
  placeholder = '',
  resultCount = 0,
  enableShortcut = false,
} = defineProps({
  placeholder: { type: String, default: '' },
  resultCount: { type: Number, default: 0 },
  enableShortcut: { type: Boolean, default: false },
})

const { t } = useI18n()
const inputId = useId()
const inputEl = useTemplateRef('searchInput')

const focus = () => {
  inputEl.value?.focus()
  inputEl.value?.scrollIntoView({ behavior: 'smooth', block: 'center' })
}

defineExpose({ focus })

const onGlobalKey = (e) => {
  if (!enableShortcut) return
  const tag = document.activeElement?.tagName
  const isTyping = tag === 'INPUT' || tag === 'TEXTAREA' || document.activeElement?.isContentEditable
  if (e.key === '/' && !isTyping) {
    e.preventDefault()
    focus()
  } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault()
    focus()
  }
}

onMounted(() => {
  if (enableShortcut) {
    window.addEventListener('keydown', onGlobalKey)
  }
})

onUnmounted(() => {
  if (enableShortcut) {
    window.removeEventListener('keydown', onGlobalKey)
  }
})
</script>

<style scoped>
.filter-dock {
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
  padding: var(--space-md);
  margin-bottom: var(--space-xl);
  border-radius: var(--radius-lg);
  background: var(--color-bg-elevated);
  border: 1px solid var(--color-border-subtle);
  box-shadow: var(--specular-top), var(--shadow-sm);
  backdrop-filter: blur(14px);
}

.search-row {
  display: flex;
  align-items: center;
  gap: var(--space-md);
  flex-wrap: wrap;
}

.search-box {
  position: relative;
  flex: 1 1 320px;
  display: flex;
  align-items: center;
}

.search-icon {
  position: absolute;
  left: 14px;
  color: var(--color-text-muted);
  pointer-events: none;
}

.search-field {
  width: 100%;
  padding: 11px 92px 11px 42px;
  font-size: 0.95rem;
  color: var(--color-text-primary);
  background: rgba(8, 8, 14, 0.75);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  outline: none;
  transition: border-color var(--transition-fast), box-shadow var(--transition-fast);
}

.search-field::placeholder {
  color: var(--color-text-muted);
}

.search-field:focus {
  border-color: var(--color-gold);
  box-shadow: 0 0 0 3px rgba(212, 175, 55, 0.14);
}

.clear-btn {
  position: absolute;
  right: 10px;
  width: 26px;
  height: 26px;
  border-radius: 50%;
  font-size: 0.78rem;
  color: var(--color-text-secondary);
  background: rgba(255, 255, 255, 0.08);
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.clear-btn:hover {
  color: var(--color-text-primary);
  background: rgba(255, 255, 255, 0.16);
}

.shortcut-badge {
  position: absolute;
  right: 12px;
  padding: 2px 8px;
  border-radius: var(--radius-sm);
  font-size: 0.74rem;
  font-family: inherit;
  color: var(--color-text-muted);
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid var(--color-border-subtle);
  pointer-events: none;
}

.result-count {
  font-size: 0.84rem;
  font-weight: 500;
  color: var(--color-text-secondary);
  padding: 6px 12px;
  border-radius: var(--radius-pill);
  background: rgba(255, 255, 255, 0.04);
}

.filters-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-sm);
  padding-top: var(--space-sm);
  border-top: 1px solid var(--color-border-subtle);
}

@media (max-width: 600px) {
  .shortcut-badge {
    display: none;
  }

  .search-field {
    padding-right: 38px;
  }
}
</style>
