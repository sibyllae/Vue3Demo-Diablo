<template>
  <button
    type="button"
    class="copy-anchor-btn"
    :class="{ copied }"
    @click="handleCopy"
  >
    {{ copied ? t('common.copied') : t('common.copyLink') }}
  </button>
</template>

<script setup>
import { ref, onUnmounted } from 'vue'
import { copyDeepLinkUrl } from '../utils/formatters.js'
import { useI18n } from '../composables/useI18n.js'

const { slug } = defineProps({
  slug: { type: String, required: true },
})

const emit = defineEmits(['copied'])

const { t } = useI18n()
const copied = ref(false)
let timer = null

async function handleCopy() {
  const ok = await copyDeepLinkUrl(slug)
  if (ok) {
    copied.value = true
    emit('copied', slug)
    if (timer) clearTimeout(timer)
    timer = setTimeout(() => {
      copied.value = false
    }, 1800)
  }
}

onUnmounted(() => {
  if (timer) clearTimeout(timer)
})
</script>
