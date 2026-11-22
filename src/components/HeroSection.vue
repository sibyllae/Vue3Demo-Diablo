<template>
  <section class="hero" id="hero">
    <div class="hero-aura" aria-hidden="true"></div>

    <div class="container hero-layout">
      <div class="hero-main">
        <span class="hero-eyebrow animate-in">{{ t('hero.eyebrow') }}</span>

        <h1 class="hero-title animate-in delay-1">
          <span class="hero-title-line">{{ t('hero.title1') }}</span>
          <span class="hero-title-accent">{{ t('hero.title2') }}</span>
        </h1>

        <p class="hero-subtitle animate-in delay-2">
          {{ t('hero.subtitle') }}
        </p>

        <div class="hero-actions animate-in delay-3">
          <a href="#runes" class="btn-primary">
            {{ t('hero.cta') }}
            <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </a>
          <a href="#cube" class="btn-secondary">
            {{ t('hero.ctaSecondary') }}
          </a>
        </div>
      </div>

      <!-- 2026 Bento Summary Grid -->
      <div class="hero-bento animate-in delay-2">
        <a href="#runes" class="bento-card bento-card--gold">
          <div class="bento-top">
            <span class="bento-metric tabular-nums">{{ totalRunes }}</span>
            <span class="bento-arrow" aria-hidden="true">↗</span>
          </div>
          <h2 class="bento-title">{{ t('hero.statRunes') }}</h2>
          <p class="bento-desc">{{ t('hero.statRunesDesc') }}</p>
        </a>

        <a href="#runewords" class="bento-card bento-card--crimson">
          <div class="bento-top">
            <span class="bento-metric tabular-nums">{{ totalRunewords }}</span>
            <span class="bento-arrow" aria-hidden="true">↗</span>
          </div>
          <h2 class="bento-title">{{ t('hero.statRunewords') }}</h2>
          <p class="bento-desc">{{ t('hero.statRunewordsDesc') }}</p>
        </a>

        <a href="#cube" class="bento-card">
          <div class="bento-top">
            <span class="bento-metric tabular-nums">{{ totalCubeRecipes }}</span>
            <span class="bento-arrow" aria-hidden="true">↗</span>
          </div>
          <h2 class="bento-title">{{ t('hero.statCube') }}</h2>
          <p class="bento-desc">{{ t('hero.statCubeDesc') }}</p>
        </a>

        <button type="button" class="bento-card bento-card--action" @click="$emit('focus-search')">
          <div class="bento-top">
            <kbd class="bento-kbd">/</kbd>
            <span class="bento-arrow" aria-hidden="true">⌘</span>
          </div>
          <h2 class="bento-title">{{ t('hero.statShortcut') }}</h2>
          <p class="bento-desc">{{ t('hero.statShortcutDesc') }}</p>
        </button>
      </div>
    </div>
  </section>
</template>

<script setup>
import { useI18n } from '../composables/useI18n.js'

const {
  totalRunes = 33,
  totalRunewords = 98,
  totalCubeRecipes = 16,
} = defineProps({
  totalRunes: { type: Number, default: 33 },
  totalRunewords: { type: Number, default: 98 },
  totalCubeRecipes: { type: Number, default: 16 },
})

defineEmits(['focus-search'])

const { t } = useI18n()
</script>

<style scoped>
.hero {
  position: relative;
  padding: calc(var(--header-height) + 4.5rem) 0 var(--space-2xl);
  overflow: hidden;
}

.hero-aura {
  position: absolute;
  inset: -10% 0 auto 0;
  height: 520px;
  pointer-events: none;
  background:
    radial-gradient(ellipse 55% 60% at 30% 35%, rgba(160, 28, 38, 0.2), transparent 70%),
    radial-gradient(ellipse 45% 50% at 75% 30%, rgba(212, 175, 55, 0.12), transparent 70%);
  filter: blur(20px);
}

.hero-layout {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: 1.05fr 1fr;
  gap: var(--space-xl);
  align-items: center;
}

.hero-eyebrow {
  display: inline-flex;
  align-items: center;
  padding: 5px 12px;
  border-radius: var(--radius-pill);
  font-size: 0.74rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  color: var(--color-gold-bright);
  background: rgba(212, 175, 55, 0.1);
  border: 1px solid rgba(212, 175, 55, 0.28);
  margin-bottom: var(--space-md);
}

.hero-title {
  font-family: var(--font-display);
  font-weight: 900;
  line-height: 1.1;
  margin-bottom: var(--space-md);
}

.hero-title-line {
  display: block;
  font-size: clamp(2.1rem, 4.8vw, 3.6rem);
  color: var(--color-text-primary);
  letter-spacing: 0.06em;
}

.hero-title-accent {
  display: block;
  margin-top: 6px;
  font-size: clamp(1.5rem, 3.4vw, 2.5rem);
  letter-spacing: 0.1em;
  background: linear-gradient(125deg, var(--color-gold), var(--color-gold-glow), var(--color-gold));
  background-size: 200% auto;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  animation: shimmer 5s ease-in-out infinite;
}

.hero-subtitle {
  font-size: clamp(0.98rem, 1.5vw, 1.12rem);
  color: var(--color-text-secondary);
  max-width: 520px;
  margin-bottom: var(--space-lg);
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-sm);
}

.btn-primary {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 12px 24px;
  border-radius: var(--radius-pill);
  font-weight: 700;
  font-size: 0.94rem;
  color: #0b0907;
  background: linear-gradient(135deg, var(--color-gold-bright), var(--color-gold));
  box-shadow: 0 6px 24px rgba(212, 175, 55, 0.28);
  transition: transform var(--transition-fast), box-shadow var(--transition-fast);
}

.btn-primary:hover {
  color: #0b0907;
  transform: translateY(-2px);
  box-shadow: 0 10px 30px rgba(212, 175, 55, 0.4);
}

.btn-secondary {
  display: inline-flex;
  align-items: center;
  padding: 12px 22px;
  border-radius: var(--radius-pill);
  font-weight: 600;
  font-size: 0.92rem;
  color: var(--color-text-primary);
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid var(--color-border);
  transition: border-color var(--transition-fast), background var(--transition-fast);
}

.btn-secondary:hover {
  border-color: var(--color-border-hover);
  background: rgba(212, 175, 55, 0.08);
}

/* Bento Grid */
.hero-bento {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-md);
}

.bento-card {
  display: flex;
  flex-direction: column;
  text-align: left;
  padding: var(--space-lg);
  border-radius: var(--radius-lg);
  background: var(--color-bg-card);
  border: 1px solid var(--color-border-subtle);
  box-shadow: var(--specular-top), var(--shadow-sm);
  backdrop-filter: blur(14px);
  transition:
    transform var(--transition-normal),
    border-color var(--transition-normal),
    background var(--transition-normal);
}

.bento-card:hover {
  transform: translateY(-3px);
  border-color: var(--color-border-hover);
  background: var(--color-bg-card-hover);
}

.bento-card--gold {
  border-color: rgba(212, 175, 55, 0.26);
  background: linear-gradient(145deg, rgba(212, 175, 55, 0.1), rgba(18, 18, 28, 0.78));
}

.bento-card--crimson {
  border-color: rgba(180, 40, 56, 0.3);
  background: linear-gradient(145deg, rgba(140, 24, 38, 0.14), rgba(18, 18, 28, 0.78));
}

.bento-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: var(--space-sm);
}

.bento-metric {
  font-family: var(--font-display);
  font-size: 2rem;
  font-weight: 900;
  line-height: 1;
  color: var(--color-gold-bright);
}

.bento-card--crimson .bento-metric {
  color: var(--color-red-bright);
}

.bento-kbd {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 34px;
  height: 34px;
  padding: 0 10px;
  border-radius: var(--radius-sm);
  font-family: monospace;
  font-size: 1rem;
  font-weight: 700;
  color: var(--color-gold-bright);
  background: rgba(212, 175, 55, 0.12);
  border: 1px solid var(--color-border-hover);
}

.bento-arrow {
  color: var(--color-text-muted);
  font-size: 0.95rem;
  transition: transform var(--transition-fast), color var(--transition-fast);
}

.bento-card:hover .bento-arrow {
  color: var(--color-gold-bright);
  transform: translate(2px, -2px);
}

.bento-title {
  font-size: 1rem;
  font-weight: 700;
  color: var(--color-text-primary);
  margin-bottom: 4px;
}

.bento-desc {
  font-size: 0.8rem;
  color: var(--color-text-secondary);
  line-height: 1.45;
}

@media (max-width: 960px) {
  .hero-layout {
    grid-template-columns: 1fr;
    gap: var(--space-xl);
  }
}

@media (max-width: 520px) {
  .hero {
    padding-top: calc(var(--header-height) + 2.5rem);
  }

  .hero-bento {
    grid-template-columns: 1fr;
  }
}
</style>
