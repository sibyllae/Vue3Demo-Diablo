<template>
  <svg
    viewBox="0 0 24 24"
    :width="size"
    :height="size"
    fill="none"
    stroke="currentColor"
    stroke-width="1.65"
    stroke-linecap="round"
    stroke-linejoin="round"
    class="d2-icon"
    aria-hidden="true"
  >
    <!-- All / Horadric Diamond Grid -->
    <template v-if="name === 'all' || name === 'tome'">
      <polygon points="12 2.5 21.5 12 12 21.5 2.5 12" />
      <polygon points="12 7.5 16.5 12 12 16.5 7.5 12" />
    </template>

    <!-- Sword / Weapon -->
    <template v-else-if="name === 'weapon' || name === 'melee'">
      <path d="M18.5 3.5L20.5 5.5 9.5 16.5 7.5 14.5z" />
      <path d="M5.5 12.5l6 6M6.5 17.5L3.5 20.5M14.5 7.5l2 2" />
    </template>

    <!-- Body Armor -->
    <template v-else-if="name === 'armor'">
      <path d="M8 4l4 2 4-2 4 3-2 4v9H6v-9L4 7l4-3z" />
      <path d="M12 6v14M8.5 11h7" />
    </template>

    <!-- Great Helm / Crown -->
    <template v-else-if="name === 'helm'">
      <path d="M5 13a7 7 0 0 1 14 0v6l-4-2-3 2-3-2-4 2v-6z" />
      <path d="M9 13h6M12 6v9" />
    </template>

    <!-- Heraldic / Monarch Shield -->
    <template v-else-if="name === 'shield'">
      <path d="M12 3l8 3v5.5c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6l8-3z" />
      <polygon points="12 7.5 15 11.5 12 15.5 9 11.5" />
    </template>

    <!-- Polearm / Halberd -->
    <template v-else-if="name === 'polearm'">
      <path d="M5 20L19 4" />
      <path d="M15 4h5v5l-4 2-3-3 2-4z" />
      <path d="M13 11l4 2" />
    </template>

    <!-- Bow & Katar -->
    <template v-else-if="name === 'bow' || name === 'missile-dagger'">
      <path d="M6 4c8 2 12 6 14 14" />
      <path d="M6 4l14 14M5 19L17 7" />
    </template>

    <!-- Warlock Grimoire -->
    <template v-else-if="name === 'grimoire' || name === 'helm-grimoire'">
      <path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3V4z" />
      <path d="M8 4v16M12 9l2.5 2.5L12 14 9.5 11.5z" />
    </template>

    <!-- Horadric Cube -->
    <template v-else-if="name === 'cube'">
      <path d="M12 2.5l8.5 4.8v9.4L12 21.5l-8.5-4.8V7.3L12 2.5z" />
      <path d="M12 12l8.5-4.7M12 12v9.5M12 12L3.5 7.3" />
      <circle cx="12" cy="12" r="2" />
    </template>

    <!-- Horadric Stash Chest -->
    <template v-else-if="name === 'stash' || name === 'matcher'">
      <path d="M3.5 8.5h17v11h-17z" />
      <path d="M3.5 8.5L6 4.5h12l2.5 4M10 12h4v3h-4z" />
    </template>

    <!-- Sunder / Lightning -->
    <template v-else-if="name === 'sunder' || name === 'lightning'">
      <path d="M13 2.5L5.5 13h5.5l-2 8.5L18.5 11H13l0-8.5z" />
    </template>

    <!-- Hellfire Torch / Fire -->
    <template v-else-if="name === 'torch' || name === 'fire' || name === 'unique-charm'">
      <path d="M12 3c2.5 3.5 5 6 5 9.5a5 5 0 0 1-10 0C7 9 9.5 6.5 12 3z" />
      <path d="M12 10c1 1.5 2 2.5 2 4a2 2 0 0 1-4 0c0-1.5 1-2.5 2-4z" />
    </template>

    <!-- Cold / Frost -->
    <template v-else-if="name === 'cold'">
      <path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9" />
    </template>

    <!--Colossal Jewel / Facet -->
    <template v-else-if="name === 'jewel' || name === 'colossal-jewel' || name === 'renewed'">
      <polygon points="12 2.5 19.5 9 12 21.5 4.5 9" />
      <path d="M4.5 9h15M12 2.5L9.5 9 12 21.5 14.5 9z" />
    </template>

    <!-- Crafted Flame Anvil -->
    <template v-else-if="name === 'crafted'">
      <path d="M4 15h16l-2 5H6l-2-5zM7 15v-3h10v3M12 4l3 4-3 4-3-4z" />
    </template>

    <!-- Upgrade / Ascend Arrow -->
    <template v-else-if="name === 'upgrade'">
      <path d="M12 19V5M6.5 10.5L12 5l5.5 5.5M6 21h12" />
    </template>

    <!-- Breakpoint Hourglass -->
    <template v-else-if="name === 'breakpoints' || name === 'frames'">
      <path d="M6 3h12M6 21h12M7 3c0 5 5 6.5 5 9s-5 4-5 9M17 3c0 5-5 6.5-5 9s5 4 5 9" />
    </template>

    <!-- Mercenary Desert Spear & Shield -->
    <template v-else-if="name === 'mercs'">
      <path d="M4 20L19 5M15 4h5v5" />
      <path d="M6 7l5 2v4c0 2.5-2 4.5-5 5.5-3-1-5-3-5-5.5V9l5-2z" transform="translate(8, 5) scale(0.7)" />
    </template>

    <!-- Pandemonium Red Portal / Farming -->
    <template v-else-if="name === 'farming'">
      <ellipse cx="12" cy="12" rx="6.5" ry="9" />
      <path d="M12 6c2.5 2.5 2.5 9.5 0 12M9.5 9c-1.5 2-1.5 4 0 6M14.5 9c1.5 2 1.5 4 0 6" />
    </template>

    <!-- Lexicon / Scroll -->
    <template v-else-if="name === 'translations'">
      <path d="M6 4h11a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" />
      <path d="M8.5 9h7M8.5 13h7M8.5 17h4.5" />
    </template>

    <!-- Grid View Icon -->
    <template v-else-if="name === 'grid'">
      <rect x="3.5" y="3.5" width="7" height="7" rx="1" />
      <rect x="13.5" y="3.5" width="7" height="7" rx="1" />
      <rect x="3.5" y="13.5" width="7" height="7" rx="1" />
      <rect x="13.5" y="13.5" width="7" height="7" rx="1" />
    </template>

    <!-- Table View Icon -->
    <template v-else-if="name === 'table'">
      <rect x="3.5" y="4.5" width="17" height="15" rx="1" />
      <path d="M3.5 9.5h17M3.5 14.5h17M9.5 4.5v15" />
    </template>

    <!-- Search Lens -->
    <template v-else-if="name === 'search'">
      <circle cx="11" cy="11" r="7" />
      <path d="M20.5 20.5l-4.2-4.2" />
    </template>

    <!-- Default Horadric Star -->
    <template v-else>
      <polygon points="12 3 14.8 9.2 21 12 14.8 14.8 12 21 9.2 14.8 3 12 9.2 9.2" />
    </template>
  </svg>
</template>

<script setup>
defineProps({
  name: { type: String, default: 'star' },
  size: { type: [Number, String], default: 16 },
})
</script>

<style scoped>
.d2-icon {
  flex-shrink: 0;
}
</style>
