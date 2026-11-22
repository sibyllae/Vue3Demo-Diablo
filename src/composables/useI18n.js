/**
 * Bilingual i18n composable (zh-TW / en) using Vue 3.5+ Composition API
 * Supports template interpolation, readonly state, and document metadata sync.
 */
import { ref, computed, watch, readonly, inject } from 'vue'

const LOCALE_KEY = 'd2r-locale'
const I18N_SYMBOL = Symbol('d2r-i18n')

const translations = {
  'zh-TW': {
    'meta.title': 'D2R 攻略網 — 暗黑破壞神 II：獄火重生',
    'brand.name': 'D2R 攻略網',
    // Navigation
    'nav.runes': '符文一覽',
    'nav.runewords': '符文之語',
    'nav.matcher': '配裝計算',
    'nav.cube': '合成配方',
    'nav.guide': '檔位與新制',
    'nav.menuToggle': '切換導覽選單',
    // Hero
    'hero.eyebrow': 'SANCTUARY ARCHIVE · REIGN OF THE WARLOCK',
    'hero.title1': '暗黑破壞神 II',
    'hero.title2': '獄火重生',
    'hero.subtitle': '符文、符文之語與赫拉迪姆方塊合成完整資料庫',
    'hero.cta': '開始探索資料庫',
    'hero.ctaSecondary': '查看方塊公式',
    'hero.statRunes': '完整符文',
    'hero.statRunesDesc': 'El #1 → Zod #33 三部位效果',
    'hero.statRunewords': '精選符文之語',
    'hero.statRunewordsDesc': '含 2.4 / 2.6 與 2026 術士君臨 (RotW)',
    'hero.statCube': '方塊合成配方',
    'hero.statCubeDesc': '符文升級、打洞、套裝/破免板升級',
    'hero.statShortcut': '快捷搜尋',
    'hero.statShortcutDesc': '雙語即時篩選 · 支援 / 快捷鍵',
    // Filters & Common
    'common.all': '全部',
    'common.clear': '清除篩選',
    'common.results': '共 {count} 筆結果',
    'common.searchShortcut': '按 / 搜尋',
    'common.close': '關閉',
    'common.level': '等級',
    // Runes section
    'runes.title': '符文一覽',
    'runes.subtitle': '聖休亞瑞的 33 顆符文（El → Zod），點擊卡片可查看方塊升級路徑與相關符文之語',
    'runes.search': '搜尋符文名稱、編號或效果（如：Ber、傳送、致命）...',
    'runes.empty': '沒有找到符合條件的符文',
    'runes.tier.all': '全部階級',
    'runes.tier.low': '低階 (#1–11)',
    'runes.tier.mid': '中階 (#12–22)',
    'runes.tier.high': '高階 (#23–33)',
    'runes.slot.weapon': '武器',
    'runes.slot.armor': '防具',
    'runes.slot.shield': '盾牌',
    'runes.inspect': '查看詳情與升級',
    // Rune Detail Modal
    'runeModal.effectsTitle': '鑲嵌效果',
    'runeModal.cubeTitle': '赫拉迪姆方塊升級',
    'runeModal.upgradeFrom': '由上一階合成',
    'runeModal.upgradeTo': '升級為下一階',
    'runeModal.noGem': '無需寶石',
    'runeModal.maxTier': '已是最高階符文（Zod #33）',
    'runeModal.usedIn': '使用此符文的符文之語 ({count})',
    'runeModal.noRunewords': '目前收錄的符文之語暫未使用此符文',
    'runeModal.filterByRune': '在符文之語區篩選「{rune}」',
    // Runewords section
    'runewords.title': '符文之語',
    'runewords.subtitle': '按鑲嵌順序將符文放入對應孔數的白色／灰色底材，釋放強大詞綴',
    'runewords.search': '搜尋符文之語、符文或屬性（如：Enigma、傳送、Jah、4 洞）...',
    'runewords.empty': '沒有找到符合條件的符文之語',
    'runewords.details': '查看詞綴屬性',
    'runewords.hideDetails': '收合詞綴屬性',
    'runewords.expandAll': '全部展開',
    'runewords.collapseAll': '全部收合',
    'runewords.sockets': '{count} 洞',
    'runewords.socketAll': '全部孔數',
    'runewords.cat.all': '全部類型',
    'runewords.cat.weapon': '武器',
    'runewords.cat.armor': '盔甲',
    'runewords.cat.helm': '頭盔',
    'runewords.cat.shield': '盾牌',
    'runewords.patchAll': '全部版本',
    'runewords.onlyUncollected': '僅顯示未收集',
    'runewords.activeRuneFilter': '正在篩選包含符文：',
    // Chronicle
    'chronicle.label': '編年史進度',
    'chronicle.mark': '標記為已收集',
    'chronicle.collected': '已收集',
    // Matcher
    'matcher.title': '我的符文配裝計算機',
    'matcher.subtitle': '點選倉庫目前擁有的符文，即時列出「可直接製作」或「只差 1 顆符文」的符文之語（自動儲存）',
    'matcher.selectedCount': '已選取 {count} 種符文',
    'matcher.presetLow': '低階 (#1–11)',
    'matcher.presetMid': '低+中階 (#1–22)',
    'matcher.tabCraftable': '可直接製作 ({count})',
    'matcher.tabAlmost': '只差 1 顆符文 ({count})',
    'matcher.emptyPick': '請點選上方你目前擁有的符文，立即計算可製作的符文之語。',
    'matcher.noneCraftable': '目前勾選的符文尚無法完整組成任何符文之語，可切換分頁查看「只差 1 顆」的目標。',
    'matcher.noneAlmost': '目前沒有只差 1 顆符文的目標。',
    'matcher.missingOne': '缺 {rune}',
    // Guide & Breakpoints
    'guide.title': '8 職業檔位表 & 2026 新制總覽',
    'guide.subtitle': '收錄第 8 職業「術士」在內的 FCR / FHR / FBR 幀數表，與《術士君臨》/ 3.4 新系統亮點',
    'guide.tabBreakpoints': '8 職業檔位速查',
    'guide.tabSystems': '《術士君臨》& 3.4 新系統',
    'guide.fcrLabel': '快速施法速度',
    'guide.fhrLabel': '快速打擊恢復',
    'guide.fbrLabel': '快速格擋速度',
    'guide.frames': '幀數 (Frames)',
    'guide.colossalTitle': '巨像先祖專屬：6 顆傳奇珠寶 (Colossal Jewels)',
    'guide.colossalSub': '需要等級 75｜全角色同時僅能裝備 1 顆｜掉落種類取決於最後擊殺的先祖',
    // Cube section
    'cube.title': '赫拉迪姆方塊合成配方',
    'cube.subtitle': '符文升級鏈與高頻實用打洞、裝備升級、洗護符公式',
    'cube.tab.recipes': '常用實用配方',
    'cube.tab.upgrades': '33 符文升級總表',
    'cube.cat.all': '全部配方',
    'cube.cat.socket': '裝備打洞',
    'cube.cat.upgrade': '暗金升級',
    'cube.cat.craft': '手工與洗裝',
    'cube.cat.utility': '拆符與工具',
    'cube.ingredients': '合成材料',
    'cube.result': '合成結果',
    'cube.upgradeRule': '1–20 號為「3 顆符文」升級（10 號起需搭碎裂/裂開寶石）；21 號起只需「2 顆符文」+ 寶石。',
    // Footer
    'footer.tagline': '暗黑破壞神 II：獄火重生 — 完整符文與合成攻略資料庫',
    'footer.copy': '遊戲內容與商標版權歸 Blizzard Entertainment 所有。本站為開源社群攻略。',
    'footer.backToTop': '回到頂部',
    'lang.toggle': 'EN',
  },
  en: {
    'meta.title': 'D2R Guide — Diablo II: Resurrected Database',
    'brand.name': 'D2R Guide',
    // Navigation
    'nav.runes': 'Runes',
    'nav.runewords': 'Runewords',
    'nav.matcher': 'Matcher',
    'nav.cube': 'Cube Recipes',
    'nav.guide': 'Breakpoints & 3.x',
    'nav.menuToggle': 'Toggle navigation menu',
    // Hero
    'hero.eyebrow': 'SANCTUARY ARCHIVE · REIGN OF THE WARLOCK',
    'hero.title1': 'Diablo II',
    'hero.title2': 'Resurrected',
    'hero.subtitle': 'Complete Runes, Runewords & Horadric Cube Reference',
    'hero.cta': 'Explore Database',
    'hero.ctaSecondary': 'Cube Recipes',
    'hero.statRunes': 'Complete Runes',
    'hero.statRunesDesc': 'El #1 → Zod #33 Weapon / Armor / Shield',
    'hero.statRunewords': 'Curated Runewords',
    'hero.statRunewordsDesc': 'Includes 2.4 / 2.6 & 2026 Reign of the Warlock',
    'hero.statCube': 'Cube Formulas',
    'hero.statCubeDesc': 'Rune upgrades, socketing, Set & Sunder upgrades',
    'hero.statShortcut': 'Instant Filter',
    'hero.statShortcutDesc': 'Bilingual search · Press / to focus',
    // Filters & Common
    'common.all': 'All',
    'common.clear': 'Reset Filters',
    'common.results': '{count} results',
    'common.searchShortcut': 'Press /',
    'common.close': 'Close',
    'common.level': 'Req Lv',
    // Runes section
    'runes.title': 'Runes',
    'runes.subtitle': 'All 33 Sanctuary runes (El → Zod). Click any rune card for Cube upgrade paths and matching Runewords.',
    'runes.search': 'Search rune name, number, or effect (e.g., Ber, Teleport, Deadly)...',
    'runes.empty': 'No matching runes found',
    'runes.tier.all': 'All Tiers',
    'runes.tier.low': 'Low (#1–11)',
    'runes.tier.mid': 'Mid (#12–22)',
    'runes.tier.high': 'High (#23–33)',
    'runes.slot.weapon': 'Weapon',
    'runes.slot.armor': 'Armor',
    'runes.slot.shield': 'Shield',
    'runes.inspect': 'Details & Cube',
    // Rune Detail Modal
    'runeModal.effectsTitle': 'Socket Effects',
    'runeModal.cubeTitle': 'Horadric Cube Upgrade',
    'runeModal.upgradeFrom': 'Upgraded From',
    'runeModal.upgradeTo': 'Upgrades Into',
    'runeModal.noGem': 'No gem needed',
    'runeModal.maxTier': 'Highest tier rune (Zod #33)',
    'runeModal.usedIn': 'Runewords Using This Rune ({count})',
    'runeModal.noRunewords': 'No indexed runewords use this rune yet',
    'runeModal.filterByRune': 'Filter Runewords by {rune}',
    // Runewords section
    'runewords.title': 'Runewords',
    'runewords.subtitle': 'Insert runes in exact order into non-magical socketed bases with the matching socket count.',
    'runewords.search': 'Search runeword, rune, or stat (e.g., Enigma, Teleport, Jah)...',
    'runewords.empty': 'No matching runewords found',
    'runewords.details': 'Show Stats',
    'runewords.hideDetails': 'Hide Stats',
    'runewords.expandAll': 'Expand All',
    'runewords.collapseAll': 'Collapse All',
    'runewords.sockets': '{count}S',
    'runewords.socketAll': 'Any Sockets',
    'runewords.cat.all': 'All Bases',
    'runewords.cat.weapon': 'Weapons',
    'runewords.cat.armor': 'Armor',
    'runewords.cat.helm': 'Helms',
    'runewords.cat.shield': 'Shields',
    'runewords.activeRuneFilter': 'Filtering by Rune:',
    // Cube section
    'cube.title': 'Horadric Cube Recipes',
    'cube.subtitle': 'Complete rune transmutation chain plus essential socketing, upgrading, and crafting recipes.',
    'cube.tab.recipes': 'Essential Recipes',
    'cube.tab.upgrades': '33 Rune Upgrade Table',
    'cube.cat.all': 'All Recipes',
    'cube.cat.socket': 'Socketing',
    'cube.cat.upgrade': 'Item Upgrades',
    'cube.cat.craft': 'Crafting & Reroll',
    'cube.cat.utility': 'Utility',
    'cube.ingredients': 'Ingredients',
    'cube.result': 'Result',
    'cube.upgradeRule': 'Runes #1–20 require 3 runes (+ Chipped/Flawed gem from #10); Runes #21–32 require 2 runes + gem.',
    'runewords.patchAll': 'All Patches',
    'runewords.onlyUncollected': 'Uncollected Only',
    // Chronicle
    'chronicle.label': 'Chronicle',
    'chronicle.mark': 'Toggle collected',
    'chronicle.collected': 'Collected',
    // Matcher
    'matcher.title': 'My Runes Matcher',
    'matcher.subtitle': 'Select the runes in your stash to find Runewords you can craft right now or are 1 rune away from (saved locally).',
    'matcher.selectedCount': '{count} runes selected',
    'matcher.presetLow': 'Low (#1–11)',
    'matcher.presetMid': 'Low+Mid (#1–22)',
    'matcher.tabCraftable': 'Craftable Now ({count})',
    'matcher.tabAlmost': '1 Rune Away ({count})',
    'matcher.emptyPick': 'Select any runes above to calculate craftable Runewords.',
    'matcher.noneCraftable': 'No full matches yet — check the "1 Rune Away" tab for near targets.',
    'matcher.noneAlmost': 'No Runewords are currently 1 rune away.',
    'matcher.missingOne': 'Need {rune}',
    // Guide & Breakpoints
    'guide.title': 'Class Breakpoints & Patch 3.x Guide',
    'guide.subtitle': 'FCR / FHR / FBR frame tables for all 8 classes (including Warlock) plus Reign of the Warlock & 3.4 highlights.',
    'guide.tabBreakpoints': '8-Class Breakpoints',
    'guide.tabSystems': 'Reign of the Warlock & 3.4',
    'guide.fcrLabel': 'Faster Cast Rate',
    'guide.fhrLabel': 'Faster Hit Recovery',
    'guide.fbrLabel': 'Faster Block Rate',
    'guide.frames': 'Frames',
    'guide.colossalTitle': 'Colossal Ancients: 6 Unique Jewels',
    'guide.colossalSub': 'Req Lv 75 · Limit 1 equipped per character · Drop depends on the last Ancient defeated',
    // Footer
    'footer.tagline': 'Diablo II: Resurrected — Complete Runes, Runewords & Cube Database',
    'footer.copy': 'Game content is the property of Blizzard Entertainment. Fan-made open-source reference.',
    'footer.backToTop': 'Back to Top',
    'lang.toggle': '繁中',
  },
}

function readStoredLocale() {
  try {
    const saved = window.localStorage.getItem(LOCALE_KEY)
    return saved === 'en' || saved === 'zh-TW' ? saved : 'zh-TW'
  } catch {
    return 'zh-TW'
  }
}

export function createI18n() {
  const locale = ref(readStoredLocale())

  const isZH = computed(() => locale.value === 'zh-TW')
  const langKey = computed(() => (isZH.value ? 'zh' : 'en'))

  const t = (key, params) => {
    const template = translations[locale.value]?.[key] ?? key
    if (!params) return template
    return Object.entries(params).reduce(
      (acc, [paramKey, val]) => acc.replaceAll(`{${paramKey}}`, String(val)),
      template,
    )
  }

  const toggleLocale = () => {
    locale.value = locale.value === 'zh-TW' ? 'en' : 'zh-TW'
    try {
      window.localStorage.setItem(LOCALE_KEY, locale.value)
    } catch {
      // Ignore storage quota / privacy mode errors
    }
  }

  watch(
    locale,
    (next) => {
      if (typeof document !== 'undefined') {
        document.documentElement.lang = next
        document.title = translations[next]?.['meta.title'] ?? document.title
      }
    },
    { immediate: true },
  )

  const api = {
    locale: readonly(locale),
    isZH,
    langKey,
    t,
    toggleLocale,
  }

  return {
    ...api,
    install(app) {
      app.provide(I18N_SYMBOL, api)
    },
  }
}

export function useI18n() {
  const i18n = inject(I18N_SYMBOL)
  if (!i18n) {
    throw new Error('useI18n() must be used after app.use(createI18n())')
  }
  return i18n
}
