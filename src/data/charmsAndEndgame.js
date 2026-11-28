/**
 * Diablo II: Resurrected — Sunder Charms (6 Classic + RotW Renewed),
 * Iconic Endgame Unique Charms (Annihilus, Hellfire Torch, Gheed's), and Colossal Ancient Jewels.
 */
import { colossalJewels } from './breakpointsAndEndgame.js'

export const sunderAndEndgameItems = [
  // --- 6 Classic Sunder Charms (破免護身符) ---
  {
    id: 'charm-cold-rupture',
    category: 'sunder',
    element: 'cold',
    name: 'Cold Rupture',
    nameTW: '冰寒裂縫',
    legacyTW: '破冰板 / 冰寒裂口',
    level: 75,
    size: '1x3 特大護身符 (GC)',
    dropSource: { zh: '地獄難度「恐怖地帶 (TZ)」冠軍/金怪/頭目掉落', en: 'Hell Terror Zone Champion / Unique / Boss monsters' },
    mods: {
      zh: [
        '破除怪物冰寒免疫（強制將免疫怪物冰抗壓至 95%）',
        '搭配女巫「冰冷專精」、無限靈氣或冰寶即可將怪物冰抗扣至負數，冰法一板通刷全圖',
      ],
      en: [
        'Monster Cold Immunity is Sundered (caps immune monster Cold Res at 95%)',
        'Synergizes massively with Sorceress Cold Mastery, Infinity, and Rainbow Facets',
      ],
    },
    penalties: {
      zh: ['冰寒抗性 -70% 至 -90%（越接近 -70% 越極品）'],
      en: ['Cold Resist -70% to -90% (closer to -70% is better)'],
    },
  },
  {
    id: 'charm-crack-heavens',
    category: 'sunder',
    element: 'lightning',
    name: 'Crack of the Heavens',
    nameTW: '天堂裂痕',
    legacyTW: '破電板 / 天堂裂擊',
    level: 75,
    size: '1x3 特大護身符 (GC)',
    dropSource: { zh: '地獄難度「恐怖地帶 (TZ)」冠軍/金怪/頭目掉落', en: 'Hell Terror Zone Champion / Unique / Boss monsters' },
    mods: {
      zh: [
        '破除怪物閃電免疫（強制將免疫怪物電抗壓至 95%）',
        '電標馬、新星女巫、武學刺客必備核心！破免後注意信念靈氣與降低抵抗對破免怪僅剩 1/5 效率，而裝備「-敵電抗」（格利風、新月、自持無限）享 100% 完整效率',
      ],
      en: [
        'Monster Lightning Immunity is Sundered (sets immune monster Light Res to 95%)',
        'Mandatory for Javazon & Nova Sorc; note Conviction works at 1/5 effectiveness post-Sunder while -Enemy Light Res (Griffon’s, Crescent Moon, self-Infinity) works at 100%',
      ],
    },
    penalties: {
      zh: ['閃電抗性 -70% 至 -90%（建議撐高電抗或配雷神之力防電魂）'],
      en: ['Lightning Resist -70% to -90% (stack Light Res against Burning Souls)'],
    },
  },
  {
    id: 'charm-flame-rift',
    category: 'sunder',
    element: 'fire',
    name: 'Flame Rift',
    nameTW: '烈焰裂縫',
    legacyTW: '破火板 / 火焰裂隙',
    level: 75,
    size: '1x3 特大護身符 (GC)',
    dropSource: { zh: '地獄難度「恐怖地帶 (TZ)」冠軍/金怪/頭目掉落', en: 'Hell Terror Zone Champion / Unique / Boss monsters' },
    mods: {
      zh: [
        '破除怪物火焰免疫（強制將免疫怪物火抗壓至 95%）',
        '搭配「搖曳之焰 (Flickering Flame)」（自帶抵抗火焰靈氣剛好抵消扣抗！）、鳳凰盾、服從或混沌火系術士極為強勢',
      ],
      en: [
        'Monster Fire Immunity is Sundered (sets immune monster Fire Res to 95%)',
        'Flickering Flame’s Resist Fire Aura completely offsets the self Fire Res penalty while shredding enemy Fire Res',
      ],
    },
    penalties: {
      zh: ['火焰抗性 -70% 至 -90%'],
      en: ['Fire Resist -70% to -90%'],
    },
  },
  {
    id: 'charm-rotting-fissure',
    category: 'sunder',
    element: 'poison',
    name: 'Rotting Fissure',
    nameTW: '腐敗裂痕',
    legacyTW: '破毒板 / 腐爛裂跡',
    level: 75,
    size: '1x3 特大護身符 (GC)',
    dropSource: { zh: '地獄難度「恐怖地帶 (TZ)」冠軍/金怪/頭目掉落', en: 'Hell Terror Zone Champion / Unique / Boss monsters' },
    mods: {
      zh: [
        '破除怪物毒素免疫（強制將免疫怪物毒抗壓至 95%）',
        '搭配死靈「死亡之網 (-40~50% 敵毒抗)」、塔格奧三件套 (-25% 敵毒抗) 與降低抵抗詛咒徹底融化毒免怪',
      ],
      en: [
        'Monster Poison Immunity is Sundered (sets immune monster Poison Res to 95%)',
        'Combines with Death’s Web (-40–50% Enemy Poison Res), Trang-Oul 3-piece, and Lower Resist',
      ],
    },
    penalties: {
      zh: ['毒素抗性 -70% 至 -90%（可搭配祈禱+治癒頭傭兵秒解毒素）'],
      en: ['Poison Resist -70% to -90% (easily mitigated with Cure helm Mercenary)'],
    },
  },
  {
    id: 'charm-bone-break',
    category: 'sunder',
    element: 'physical',
    name: 'The Bone Break',
    nameTW: '碎骨',
    legacyTW: '破物板 / 分筋裂骨',
    level: 75,
    size: '1x3 特大護身符 (GC)',
    dropSource: { zh: '地獄難度「恐怖地帶 (TZ)」冠軍/金怪/頭目掉落', en: 'Hell Terror Zone Champion / Unique / Boss monsters' },
    mods: {
      zh: [
        '破除怪物物理免疫（強制將實體免疫幽靈/女妖物抗壓至 95%）',
        '搭配死神喪鐘的「衰老 (-50% 物抗)」或「傷害加深 (-100% 物抗)」全額生效（詛咒對物理破免無 1/5 懲罰！）',
      ],
      en: [
        'Monster Physical Immunity is Sundered (sets immune monster Phys Res to 95%)',
        'Decrepify (-50%) and Amplify Damage (-100%) apply at FULL 100% effectiveness after Bone Break!',
      ],
    },
    penalties: {
      zh: ['承受物理傷害增加 +10% 至 +30%（+10% 為頂值）'],
      en: ['Physical Damage Received Increased by 10% to 30% (10% is perfect roll)'],
    },
  },
  {
    id: 'charm-black-cleft',
    category: 'sunder',
    element: 'magic',
    name: 'The Black Cleft',
    nameTW: '漆黑裂縫',
    legacyTW: '破魔板 / 黑色裂口',
    level: 75,
    size: '1x3 特大護身符 (GC)',
    dropSource: { zh: '地獄難度「恐怖地帶 (TZ)」冠軍/金怪/頭目掉落', en: 'Hell Terror Zone Champion / Unique / Boss monsters' },
    mods: {
      zh: [
        '破除怪物魔法免疫（強制將魔免怪如巴爾第二波不死怪魔抗壓至 95%）',
        '《術士君臨 (RotW)》異能/深淵魔法流術士（搭配降魔抗魔典與看守者之光珠寶）大幅提升此板出場率！',
      ],
      en: [
        'Monster Magic Immunity is Sundered (sets immune monster Magic Res to 95%)',
        'Massively buffed in value by Reign of the Warlock’s -Enemy Magic Res Grimoires and Guardian’s Light Jewel!',
      ],
    },
    penalties: {
      zh: ['魔法抗性 -45% 至 -65%（-45% 為頂值）'],
      en: ['Magic Resist -45% to -65% (-45% is perfect roll)'],
    },
  },

  // --- RotW Renewed Sunder Charms (術士君臨：甦醒破免護身符) ---
  {
    id: 'charm-renewed-sunder',
    category: 'renewed',
    element: 'all',
    name: 'Renewed Sunder Charms',
    nameTW: '甦醒破免護身符系列',
    legacyTW: '覺醒破免板 (RotW)',
    level: 80,
    size: '1x3 特大護身符 · 全身限帶 1 塊',
    dropSource: { zh: '赫拉迪姆方塊覺醒：潛伏破免板 + 指定符文 + 完美寶石 + 方位世界之石碎片', en: 'Cube Awakening: Latent Sunder + Matched Rune + PGem + Worldstone Shard' },
    mods: {
      zh: [
        '保留對應屬性破免效果，並隨機附加正面戰鬥詞綴（如最大生命、打擊恢復、技能傷害加成）與較溫和的扣抗幅度',
        '配方對照：冰(Lum+藍+東) · 電(Fal+黃+南) · 火(Io+紅+深) · 毒(Ko+綠+西) · 物(Pul+紫+北) · 魔(Mal+鑽+南北深)',
      ],
      en: [
        'Upgrades Latent Sunder Charms in Reign of the Warlock with bonus offensive/defensive affixes',
        'Cube Recipes: Cold(Lum+Sap+E) · Light(Fal+Top+S) · Fire(Io+Rub+D) · Poison(Ko+Eme+W) · Phys(Pul+Ame+N) · Magic(Mal+Dia+S/N/D)',
      ],
    },
    penalties: {
      zh: ['角色背包與個人倉庫同時最多僅能持有 1 塊「甦醒 (Renewed)」破免護身符'],
      en: ['Strict Unique-Carry limit: max 1 Renewed Sunder Charm in character inventory/personal stash'],
    },
  },

  // --- Iconic Endgame Unique Charms (終局三大暗金護身符) ---
  {
    id: 'charm-annihilus',
    category: 'unique-charm',
    element: 'all',
    name: 'Annihilus',
    nameTW: '毀滅',
    legacyTW: '毀滅小護身符 (黑毛 / Anni)',
    level: 70,
    size: '1x1 小型護身符 · 限帶 1 顆',
    dropSource: { zh: '擊敗「地表暗黑破壞神 (Diablo Clone / 超級迪亞布羅)」100% 掉落', en: '100% drop from Uber Diablo (Diablo Clone)' },
    mods: {
      zh: [
        '+1 所有技能等級',
        '+(10–20) 所有屬性（力量/敏捷/體力/精力）',
        '所有抗性 +(10–20)%',
        '獲得經驗值 +(5–10)%（衝 99 級與全職業畢業必備）',
      ],
      en: [
        '+1 to All Skills',
        '+(10–20) to All Attributes',
        'All Resistances +(10–20)',
        '+(5–10)% to Experience Gained',
      ],
    },
    penalties: {
      zh: ['唯一攜帶限制：背包內已有 1 顆時無法直接撿起地上第 2 顆（需先放回共享倉庫頁）'],
      en: ['Unique Carry: place existing Annihilus in Shared Stash tab before picking up a new drop'],
    },
  },
  {
    id: 'charm-hellfire-torch',
    category: 'unique-charm',
    element: 'fire',
    name: 'Hellfire Torch',
    nameTW: '地獄火炬',
    legacyTW: '地獄火炬 (Torch)',
    level: 75,
    size: '1x2 大型護身符 · 限帶 1 顆',
    dropSource: { zh: '通關「紅門超級崔斯特姆」擊敗墨菲斯托、巴爾、迪亞布羅三王掉落', en: '100% drop from Pandemonium Event (Uber Tristram)' },
    mods: {
      zh: [
        '+3 隨機單一職業技能等級（8 職業之一，含術士火炬）',
        '+(10–20) 所有屬性',
        '所有抗性 +(10–20)%',
        '攻擊時 5% 機率施放 10 級火焰風暴 / +8 光明範圍 / 等級 30 九頭蛇（10 次聚氣）',
      ],
      en: [
        '+3 to Random Class Skill Levels (1 of 8 classes including Warlock)',
        '+(10–20) to All Attributes',
        'All Resistances +(10–20)',
        '5% CtC Lv 10 Firestorm on Striking / +8 Light Radius / Lv 30 Hydra (10 Charges)',
      ],
    },
    penalties: {
      zh: ['唯一攜帶限制：角色身上限帶 1 支火炬（可放入共享倉庫分頁存放多支）'],
      en: ['Unique Carry: limit 1 in inventory; extra Torches can be stored in Shared Stash tabs'],
    },
  },
  {
    id: 'charm-gheeds-fortune',
    category: 'unique-charm',
    element: 'physical',
    name: "Gheed's Fortune",
    nameTW: '基德的運氣',
    legacyTW: '吉得的運氣 (基德板)',
    level: 62,
    size: '1x3 特大護身符 · 限帶 1 塊',
    dropSource: { zh: '惡夢後期與地獄難度怪物掉落（安達利爾、崔凡克議會高機率）', en: 'World drop from Nightmare Act 3+ & Hell (high odds at Andariel & Travincal)' },
    mods: {
      zh: [
        '+(80–160)% 怪物掉落額外金幣 (GF)',
        '+(20–40)% 更佳機率取得魔法裝備 (MF)',
        '降低所有商人價格 10–15%（賭博洗手工項鍊/頭環省錢必備！）',
      ],
      en: [
        '+(80–160)% Extra Gold from Monsters',
        '+(20–40)% Better Chance of Getting Magic Items',
        'Reduces All Vendor Prices 10–15% (essential before gambling sessions!)',
      ],
    },
    penalties: {
      zh: ['唯一攜帶限制：背包內限放 1 塊'],
      en: ['Unique Carry: limit 1 in inventory'],
    },
  },

  // --- 6 Colossal Ancient Jewels (巨像先祖傳奇珠寶) ---
  ...colossalJewels.map((j) => ({
    id: `jewel-${j.id}`,
    category: 'colossal-jewel',
    element: j.element,
    name: j.name.en,
    nameTW: j.name.zh.replace(/\s*\([^)]+\)$/, ''),
    legacyTW: 'RotW 巨像先祖珠寶',
    level: 75,
    size: '1x1 傳奇珠寶 · 全身限裝 1 顆',
    dropSource: j.boss,
    mods: j.stats,
    penalties: {
      zh: ['如同暗金護符限制，全身所有裝備插槽合計最多僅能鑲嵌裝備 1 顆巨像先祖珠寶'],
      en: ['Limit 1 Colossal Jewel equipped across all gear slots on a character'],
    },
  })),
]
