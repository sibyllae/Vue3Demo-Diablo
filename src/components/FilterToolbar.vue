<template>
  <div class="filter-dock">
    <div class="search-row">
      <div class="search-box">
        <svg class="search-icon" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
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
  window.addEventListener('keydown', onGlobalKey)
})

onUnmounted(() => {
  window.removeEventListener('keydown', onGlobalKey)
})
</script>

<style scoped>
.filter-dock {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 14px 16px;
  margin-bottom: var(--space-lg);
  border-radius: var(--radius-md);
  background: var(--color-bg-elevated);
  border: 1px solid var(--color-border);
  box-shadow: var(--specular-top), var(--shadow-sm);
}

.search-row {
  display: flex;
  align-items: center;
  gap: 12px;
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
  left: 12px;
  color: var(--color-text-muted);
  pointer-events: none;
}

.search-field {
  width: 100%;
  padding: 9px 84px 9px 36px;
  font-size: 0.9rem;
  color: var(--color-text-primary);
  background: var(--color-bg-recessed);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  outline: none;
  transition: border-color var(--transition-fast);
}

.search-field::placeholder {
  color: var(--color-text-muted);
}

.search-field:focus {
  border-color: var(--color-gold);
}

.clear-btn {
  position: absolute;
  right: 8px;
  width: 24px;
  height: 24px;
  border-radius: var(--radius-sm);
  font-size: 0.75rem;
  color: var(--color-text-secondary);
  background: #1e1914;
  border: 1px solid var(--color-border);
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.clear-btn:hover {
  color: var(--color-text-primary);
  border-color: var(--color-border-hover);
}

.shortcut-badge {
  position: absolute;
  right: 10px;
  padding: 2px 7px;
  border-radius: 2px;
  font-size: 0.72rem;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  color: var(--color-text-muted);
  background: #16120e;
  border: 1px solid var(--color-border);
  pointer-events: none;
}

.result-count {
  font-size: 0.8rem;
  font-weight: 500;
  color: var(--color-text-secondary);
  white-space: nowrap;
}

.filters-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding-top: 12px;
  border-top: 1px solid var(--color-border-subtle);
}

@media (max-width: 600px) {
  .shortcut-badge {
    display: none;
  }

  .search-field {
    padding-right: 36px;
  }
}
</style>
