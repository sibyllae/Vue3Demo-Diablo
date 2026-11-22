/**
 * Diablo II: Resurrected — Essential Horadric Cube Recipes
 * Restores the missing 合成配方 (Cube Recipes) section with bilingual data.
 */

export const cubeRecipes = [
  {
    id: 'socket-weapon',
    category: 'socket',
    title: { zh: '普通武器打洞（隨機 1–6 洞）', en: 'Add Sockets to Normal Weapon' },
    ingredients: {
      zh: ['普通（白色）武器', 'Ral (#8)', 'Amn (#11)', '完美紫寶石'],
      en: ['Normal Weapon', 'Ral (#8)', 'Amn (#11)', 'Perfect Amethyst'],
    },
    result: {
      zh: '依底材最大孔數隨機產生 1–6 洞（無法用於超強/劣質底材）',
      en: 'Adds 1–6 random sockets capped by item max sockets (non-superior only)',
    },
  },
  {
    id: 'socket-armor',
    category: 'socket',
    title: { zh: '普通盔甲打洞（隨機 1–4 洞）', en: 'Add Sockets to Normal Body Armor' },
    ingredients: {
      zh: ['普通（白色）盔甲', 'Tal (#7)', 'Thul (#10)', '完美黃寶石'],
      en: ['Normal Body Armor', 'Tal (#7)', 'Thul (#10)', 'Perfect Topaz'],
    },
    result: {
      zh: '依底材最大孔數隨機產生 1–4 洞（無法用於超強/劣質底材）',
      en: 'Adds 1–4 random sockets capped by item max sockets (non-superior only)',
    },
  },
  {
    id: 'socket-helm',
    category: 'socket',
    title: { zh: '普通頭盔打洞（隨機 1–3 洞）', en: 'Add Sockets to Normal Helm' },
    ingredients: {
      zh: ['普通（白色）頭盔', 'Ral (#8)', 'Thul (#10)', '完美藍寶石'],
      en: ['Normal Helm', 'Ral (#8)', 'Thul (#10)', 'Perfect Sapphire'],
    },
    result: {
      zh: '依底材最大孔數隨機產生 1–3 洞（無法用於超強/劣質底材）',
      en: 'Adds 1–3 random sockets capped by item max sockets (non-superior only)',
    },
  },
  {
    id: 'socket-shield',
    category: 'socket',
    title: { zh: '普通盾牌打洞（隨機 1–4 洞）', en: 'Add Sockets to Normal Shield' },
    ingredients: {
      zh: ['普通（白色）盾牌', 'Tal (#7)', 'Amn (#11)', '完美紅寶石'],
      en: ['Normal Shield', 'Tal (#7)', 'Amn (#11)', 'Perfect Ruby'],
    },
    result: {
      zh: '依底材最大孔數隨機產生 1–4 洞（無法用於超強/劣質底材）',
      en: 'Adds 1–4 random sockets capped by item max sockets (non-superior only)',
    },
  },
  {
    id: 'unsocket',
    category: 'utility',
    title: { zh: '清空已鑲嵌裝備插槽', en: 'Unsocket / Destroy Socketed Items' },
    ingredients: {
      zh: ['任何已鑲嵌裝備', 'Hel (#15)', '回城捲軸'],
      en: ['Any Socketed Item', 'Hel (#15)', 'Scroll of Town Portal'],
    },
    result: {
      zh: '摧毀插槽內的符文/寶石/珠寶，保留乾淨的底材重新製作符文之語',
      en: 'Destroys socketed runes/gems/jewels and cleanly preserves the base item',
    },
  },
  {
    id: 'upgrade-unique-armor-excep',
    category: 'upgrade',
    title: { zh: '暗金防具升級：普通 → 擴展級', en: 'Upgrade Unique Armor: Normal → Exceptional' },
    ingredients: {
      zh: ['普通級暗金防具', 'Tal (#7)', 'Shael (#13)', '完美鑽石'],
      en: ['Normal Unique Armor', 'Tal (#7)', 'Shael (#13)', 'Perfect Diamond'],
    },
    result: {
      zh: '提升基礎防禦與力量/等級需求（如法師之拳、蛇魔法師之皮前置）',
      en: 'Upgrades base item tier to Exceptional (raises base defense & requirements)',
    },
  },
  {
    id: 'upgrade-unique-armor-elite',
    category: 'upgrade',
    title: { zh: '暗金防具升級：擴展 → 菁英級', en: 'Upgrade Unique Armor: Exceptional → Elite' },
    ingredients: {
      zh: ['擴展級暗金防具', 'Ko (#18)', 'Lem (#20)', '完美鑽石'],
      en: ['Exceptional Unique Armor', 'Ko (#18)', 'Lem (#20)', 'Perfect Diamond'],
    },
    result: {
      zh: '將擴展級暗金升級為菁英級（如蛇魔法師之皮、泰坦的復仇盾/飾金盾）',
      en: 'Upgrades Exceptional Unique Armor to Elite (e.g. Skin of the Vipermagi, HoZ)',
    },
  },
  {
    id: 'upgrade-unique-weapon-elite',
    category: 'upgrade',
    title: { zh: '暗金武器升級：擴展 → 菁英級', en: 'Upgrade Unique Weapon: Exceptional → Elite' },
    ingredients: {
      zh: ['擴展級暗金武器', 'Lum (#17)', 'Pul (#21)', '完美綠寶石'],
      en: ['Exceptional Unique Weapon', 'Lum (#17)', 'Pul (#21)', 'Perfect Emerald'],
    },
    result: {
      zh: '將擴展級暗金武器升級為菁英級（如無形泰坦的復仇、肋骨粉碎者）',
      en: 'Upgrades Exceptional Unique Weapon to Elite (e.g. Eth Titan’s Revenge, Ribcracker)',
    },
  },
  {
    id: 'caster-amulet',
    category: 'craft',
    title: { zh: '手工施法者護身符（橘裝）', en: 'Crafted Caster Amulet' },
    ingredients: {
      zh: ['藍色魔法護身符', 'Ral (#8)', '任何珠寶', '完美紫寶石'],
      en: ['Magic Amulet', 'Ral (#8)', 'Any Jewel', 'Perfect Amethyst'],
    },
    result: {
      zh: '固定詞綴：+5-10% 快速施法、+4-10% 法力恢復、+10-20 法力（目標 2/20 護身符）',
      en: 'Fixed mods: +5-10% FCR, Regen Mana 4-10%, +10-20 Mana (+ up to 4 random affixes)',
    },
  },
  {
    id: 'reroll-grand-charm',
    category: 'craft',
    title: { zh: '重洗大型護身符（洗技能板）', en: 'Reroll Magic Charm (Skiller GC)' },
    ingredients: {
      zh: ['高物等藍色大型護身符（如恐懼地帶/巴爾）', '任意 3 顆完美寶石'],
      en: ['High-iLvl Magic Grand Charm (TZ / Baal)', 'Any 3 Perfect Gems'],
    },
    result: {
      zh: '重新隨機產生詞綴，有機會洗出 +1 技能與 +41-45 生命特大護身符',
      en: 'Rerolls magic affixes — capable of rolling +1 Skill & +41-45 Life Grand Charms',
    },
  },
  {
    id: 'token-absolution',
    category: 'utility',
    title: { zh: '赦免徽章（免費洗點）', en: 'Token of Absolution (Respec)' },
    ingredients: {
      zh: ['痛苦精華（安達利爾/督瑞爾）', '憎恨精華（墨菲斯托）', '恐懼精華（暗黑破壞神）', '毀滅精華（巴爾）'],
      en: ['Twisted Essence of Suffering', 'Charged Essence of Hatred', 'Burning Essence of Terror', 'Festering Essence of Destruction'],
    },
    result: {
      zh: '合成赦免徽章，右鍵點擊即可重置角色屬性點與技能點',
      en: 'Creates Token of Absolution to reset all Stat and Skill points',
    },
  },
  {
    id: 'repair-weapon',
    category: 'utility',
    title: { zh: '修復武器耐久與充能', en: 'Repair & Recharge Weapon' },
    ingredients: {
      zh: ['非無形武器', 'Ort (#9)', '任意碎裂寶石'],
      en: ['Non-Ethereal Weapon', 'Ort (#9)', 'Any Chipped Gem'],
    },
    result: {
      zh: '完全修復武器耐久度並補滿聚氣次數（節省高昂金幣修理費）',
      en: 'Fully repairs weapon durability and restores skill charges',
    },
  },
  {
    id: 'upgrade-set-weapon-elite',
    category: 'upgrade',
    title: { zh: '套裝武器升級：擴展 → 菁英級 (2.4+)', en: 'Upgrade Set Weapon: Exceptional → Elite (2.4+)' },
    ingredients: {
      zh: ['擴展級綠色套裝武器', 'Lum (#17)', 'Pul (#21)', '完美綠寶石'],
      en: ['Exceptional Set Weapon', 'Lum (#17)', 'Pul (#21)', 'Perfect Emerald'],
    },
    result: {
      zh: '將擴展級套裝武器升級為菁英級底材（如奧爾達斯的韻律等）',
      en: 'Upgrades Exceptional Set Weapon to Elite base tier while keeping set modifiers',
    },
  },
  {
    id: 'upgrade-set-armor-elite',
    category: 'upgrade',
    title: { zh: '套裝防具升級：擴展 → 菁英級 (2.4+)', en: 'Upgrade Set Armor: Exceptional → Elite (2.4+)' },
    ingredients: {
      zh: ['擴展級綠色套裝防具', 'Ko (#18)', 'Lem (#20)', '完美鑽石'],
      en: ['Exceptional Set Armor', 'Ko (#18)', 'Lem (#20)', 'Perfect Diamond'],
    },
    result: {
      zh: '將擴展級套裝防具升級為菁英級（如塔拉夏腰帶/死亡之網套裝配件提升防禦或藥水格數）',
      en: 'Upgrades Exceptional Set Armor to Elite base tier (raises base defense / belt slots)',
    },
  },
  {
    id: 'rotw-renewed-elemental-sunder',
    category: 'craft',
    title: { zh: '術士君臨：甦醒元素破免護身符 (RotW)', en: 'RotW: Renewed Elemental Sunder Charms' },
    ingredients: {
      zh: ['潛伏元素破免板（冰/火/電/毒/物）', '對應符文 (Lum/Io/Fal/Ko/Pul)', '對應完美寶石', '對應方位世界之石碎片'],
      en: ['Latent Elemental/Physical Sunder Charm', 'Matched Rune (Lum/Io/Fal/Ko/Pul)', 'Matched Perfect Gem', 'Regional Worldstone Shard'],
    },
    result: {
      zh: '冰(Lum+藍+東)/電(Fal+黃+南)/火(Io+紅+深)/毒(Ko+綠+西)/物(Pul+紫+北)，將潛伏板覺醒為 Renewed 版本',
      en: 'Cold(Lum+Sap+E) / Light(Fal+Top+S) / Fire(Io+Rub+D) / Poison(Ko+Eme+W) / Phys(Pul+Ame+N)',
    },
  },
  {
    id: 'rotw-renewed-black-cleft',
    category: 'craft',
    title: { zh: '術士君臨：甦醒黑色裂口（魔法破免）(RotW)', en: 'RotW: Renewed Black Cleft (Magic Sunder)' },
    ingredients: {
      zh: ['潛伏黑色裂口 (Latent Black Cleft)', 'Mal (#23)', '完美鑽石', '南/北/深層世界之石碎片'],
      en: ['Latent Black Cleft', 'Mal (#23)', 'Perfect Diamond', 'South + North + Deep Worldstone Shards'],
    },
    result: {
      zh: '合成強化版 Renewed Black Cleft（角色物品欄/個人倉庫同時只能持有一塊甦醒破免板）',
      en: 'Upgrades Latent Black Cleft into Renewed Black Cleft (limit 1 Renewed Sunder carried)',
    },
  },
]
