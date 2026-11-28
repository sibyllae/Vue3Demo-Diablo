---
name: obsidian-lookup-uiux
description: Design system and interaction architecture for low-glare, dark-mode, high-density companion reference Web Apps and fast-lookup databases. Use when designing or building multi-facet filterable catalogs, structured entity cards, keyboard-first quick search modals, icon-grid launchpads, comparative reference tables, or mobile-first PWA utility handbooks.
---

# Obsidian Lookup UI/UX Design System

A specialized UI/UX architecture for **second-screen companion tools and high-density reference Web Apps**. Engineered for scenarios where users need to locate, filter, cross-reference, and verify dense structured data in under one second—both on wide desktop monitors and one-handed mobile screens in low-light environments.

---

## 1. Core Design Philosophy

Apply these five foundational principles to all architectural, visual, and interaction decisions:

1. **Utility Above the Fold (Zero Editorial Fluff):** Treat the application as a precision instrument, never a marketing landing page. Eliminate full-bleed hero banners, carousels, welcome interstitials, and decorative prose. Expose actionable navigation and search immediately on load.
2. **Sub-Second Visual Scannability:** Replace prose paragraphs with structured spatial zones, semantic color encoding, tabular numerals, and dual-key labeling (`Primary Label (Secondary / Canonical Key)`). Users should parse an entity's identity, baseline specs, and exceptions in a single glance.
3. **Zero-Reload Instant Responsiveness:** Execute filtering, sorting, tab switching, and fuzzy search instantaneously on the client (or via optimistic local indexing). Never force full page reloads during iterative lookup workflows.
4. **Dual-Mode Ergonomics:**
   * **Desktop:** Keyboard-first command flow (single-key global search trigger, keyboard list navigation) paired with horizontal multi-column data density.
   * **Mobile / PWA:** Thumb-zone ergonomics, compact 3-column icon launchpads, quick-jump anchor indices, and standalone-mode navigation aids.
5. **Relational Discoverability:** Every atomic element (ingredient, dependency, category tag, or base template) should act as a contextual bridge that jumps directly to related composite views with filters pre-applied.

---

## 2. Design Token Architecture

Define and consume these CSS custom properties (or equivalent Tailwind theme tokens) consistently across the application:

```css
:root {
  /* ----------------------------------------
   * 1. Surface Luminance Ramp (Low-Glare Dark)
   * Avoid pure #000000 canvas to prevent OLED smear & text halation.
   * ---------------------------------------- */
  --bg-canvas: #121212;            /* Primary viewport background */
  --bg-surface: #1c1c1c;           /* Cards, filter bars, header shell */
  --bg-surface-elevated: #242424;  /* Interactive tiles, dropdowns, modals */
  --bg-surface-hover: #2c2c2c;     /* Hover state for clickable tiles & rows */
  --bg-media-well: #0e0e0e;        /* Recessed container for thumbnails/icons */

  /* ----------------------------------------
   * 2. Hairline Borders & Structural Accents
   * Use crisp 1px borders instead of blurred drop shadows.
   * ---------------------------------------- */
  --border-subtle: #2b2b2b;        /* Card dividers, table gridlines */
  --border-strong: #3e3e3e;        /* Inputs, inactive chips, modal frames */
  --border-active: #5c7cfa;        /* Selected filter chip or active category tile */
  --focus-ring: rgba(92, 124, 250, 0.45);

  /* Section Left Accent Bars (3px solid left border on section headers) */
  --accent-section-primary: #d94848;   /* Primary navigation / core catalog groups */
  --accent-section-secondary: #26a69a; /* Sub-category headers / reference utilities */

  /* ----------------------------------------
   * 3. Typography & Semantic Data Palette
   * Map domain tiers/statuses to distinct, non-clashing hues.
   * ---------------------------------------- */
  --text-primary: #e8e8e8;         /* Main readable text (never harsh #ffffff) */
  --text-secondary: #a6a6a6;       /* Spec keys, secondary labels, timestamps */
  --text-muted: #6e6e6e;           /* Technical metadata, IDs, footer hints */

  --semantic-highlight: #c7b377;   /* Primary / featured entity titles */
  --semantic-attribute: #748ffc;   /* Structured modifiers, attributes, deep links */
  --semantic-group: #2ecc71;       /* Collection / grouped set indicators */
  --semantic-warning: #f1c40f;     /* Scoped constraints, limited/conditional flags */
  --semantic-range: #e6b85c;       /* Variable min-max numeric bounds inside text */
  --semantic-danger: #ff6b6b;      /* Negative modifiers, penalties, deprecated flags */
  --semantic-diff-bg: rgba(241, 196, 15, 0.14); /* Row highlight for delta tables */

  /* ----------------------------------------
   * 4. Spacing, Radius & Motion
   * ---------------------------------------- */
  --radius-sm: 4px;                /* Chips, badges, compact buttons */
  --radius-md: 6px;                /* Data cards, icon tiles, inputs */
  --radius-lg: 10px;               /* Modals, floating drawers */
  --header-height: 52px;
  --transition-fast: 120ms cubic-bezier(0.2, 0, 0, 1);
  --transition-normal: 180ms cubic-bezier(0.2, 0, 0, 1);
}
```

### Typography & Numeric Rules
* **Font Stack:** Use crisp, neutral system sans-serif stacks optimized for CJK + Latin optical alignment (`"Noto Sans TC", "PingFang TC", "Inter", system-ui, -apple-system, sans-serif`). Strictly prohibit decorative, serif-heavy, or stylized display fonts inside dense data rows.
* **Scale:**
  * Section Header: `16px`–`18px`, `font-weight: 600`, paired with a `3px` left accent bar and `10px` left padding.
  * Entity Card Title: `15px`–`16px`, `font-weight: 600`.
  * Data Specs & Attributes: `13px`–`14px`, `line-height: 1.55`.
  * Technical Footer & Micro-Badges: `11px`–`12px`, `color: var(--text-muted)`.
* **Tabular Numerals:** Always enforce `font-variant-numeric: tabular-nums;` on data tables, numeric ranges, indexed badges, and specification columns so vertical numbers align cleanly.
* **Dual-Key Formatting:** When entities carry both localized and canonical/English identifiers, display them inline as `Localized Name (Canonical Name)` and format compact indexed tokens as structured 3-part badges (`Label` · `Code` · `#Index`).

---

## 3. Responsive Breakpoints & Layout Grid

Design mobile-first (`375px` baseline) and expand density horizontally as viewport width increases:

| Breakpoint | Target Device | Launchpad Grid | Data Card Layout | Header Navigation |
| :--- | :--- | :--- | :--- | :--- |
| `< 640px` | Mobile (Portrait) | 3 columns | Single-column stacked (Media + Title row, then Specs, then Modifiers) | 3-slot bar: Drawer trigger / Brand / Search icon |
| `640px – 1023px` | Tablet / Landscape | 4 columns | 2-zone split (Media + Specs left, Modifiers right) | Compact bar + Slide-over menu + Search trigger |
| `>= 1024px` | Desktop / Second Screen | 5–6 columns | Full 3-zone horizontal card (Media Well / Base Specs / Modifiers) | Brand + Visible `Search (Q)` pill + Direct links |

---

## 4. Signature Component Specifications

### A. Minimal Persistent App Shell
* Keep the sticky top navigation bar to `52px` height with `1px solid var(--border-subtle)` bottom border.
* **Desktop:** Left brand wordmark, prominent search pill explicitly showing the single-key hint (`搜尋 (Q)` or `Search (Q)`), and clean grouped dropdown/drawer links.
* **Mobile:** Left hamburger menu button, centered wordmark, right search icon button—all minimum `44px × 44px` touch targets.

### B. Zero-Fluff Icon Launchpad (Home / Hub View)
* Partition navigation into 2–3 clear mental buckets (e.g., **Core Catalogs** vs. **Reference Tables & Calculators**).
* Precede each bucket with a `3px` vertical left accent bar (`--accent-section-primary` or `--accent-section-secondary`).
* Render destinations as uniform dark icon tiles (`--bg-surface`, subtle `1px` border, elevating to `--bg-surface-hover` on pointer hover) combining a high-contrast visual glyph/sprite with a concise, optionally color-coded label underneath.

### C. Visual Sub-Category Switcher
* Place a compact grid of visual icon/silhouette tiles directly above long catalog lists so users switch sub-types in one click rather than opening nested select menus.
* Active tile styling: `background: rgba(92, 124, 250, 0.14); border-color: var(--border-active);`.
* Provide immediate sub-group anchor links underneath when a category contains distinct sub-tiers.

### D. 3-Zone Horizontal Data Card (Primary Entity Unit)
Never force desktop users to read narrow, vertically centered walls of attributes. Structure every entity card as follows:

1. **Card Header Strip:**
   * **Left:** Semantic-colored entity title (`Localized Name (Canonical Name)`) + optional scope badge (e.g., `Beta`, `Limited`, `Deprecated` in `--semantic-warning`).
   * **Right:** Compact one-click anchor copy button (`連結` / `Copy Link`). Clicking copies the full deep-link URL (`#entity-slug`) and swaps the label inline to `已複製` / `Copied` for `1800ms` with fixed min-width to prevent layout shift.
2. **Card Body (3-Column Desktop Grid: `88px | minmax(200px, 1fr) | minmax(280px, 1.5fr)`):**
   * **Zone 1 — Visual Well:** Recessed dark box (`--bg-media-well`) with `1px solid var(--border-subtle)`, centered asset preserving aspect ratio without cropping.
   * **Zone 2 — Baseline Specs:** Scannable key-value pairs (prerequisites, physical/structural specs, baseline metrics). Highlight variable base ranges in `--semantic-range`.
   * **Zone 3 — Structured Modifiers / Effects:** Bullet-prefixed (`⬩`) attribute rows styled in `--semantic-attribute`. Parse and wrap dynamic numeric ranges (e.g., `15–30%`, `+(2–5)`) in `<span>` tags colored with `--semantic-range`. When an entity behaves differently by context/target, group attributes under concise bold sub-headers (`Context A:`, `Context B:`, `Shared:`).
3. **Card Footer Bar:**
   * Separated by a `1px solid var(--border-subtle)` top divider.
   * **Left:** Low-emphasis technical metadata in `--text-muted` (internal IDs, tier codes, version introduced).
   * **Right:** Optional lightweight annotation/comment drawer counter (`12 notes`).

### E. Multi-Facet Combinatorial Filter Bar + Inline Jump Index
Mandatory for any dataset exceeding 15 items with multiple intersecting attributes:

1. **Stackable Toggle Chip Groups:** Expose high-frequency filter dimensions upfront as compact multi-select chips (e.g., Category, Sub-type, Capacity/Slots, Scope/Version).
2. **Constraint Mode Switcher:** When filtering by required components or thresholds, provide an explicit mode toggle (e.g., `Exact Required Match` vs. `Up to Max Tier / Budget`) so users can query both strict dependencies and availability ceilings.
3. **Live Result Count & One-Click Reset:** Display `Showing X / Y` dynamically via an `aria-live="polite"` region; reveal a compact `Reset Filters` button whenever any filter is active.
4. **Inline Quick-Jump Tag Cloud:** Directly between the filter controls and the full card stack, render a dense wrapped list of all currently matching entity names as clickable anchor links. Clicking any name smoothly scrolls directly to that card and briefly pulses its border (`--border-active`).
5. **Mobile Filter Elevator (`直達電梯`):** On mobile viewports, display a subtle floating button to jump back up to the filter panel or quick-jump index once scrolled past 1.5 viewport heights.

### F. Keyboard-First Global Search Modal (`Q`)
* **Global Key Binding:** Listen for `keydown` (`key.toLowerCase() === 'q'` with no modifier keys pressed) to open the search overlay and focus the input immediately.
* **Input Guard (Mandatory):** Ignore the `Q` trigger whenever `document.activeElement` is an `<input>`, `<textarea>`, `<select>`, or has `isContentEditable === true`. Also support `/` and `Ctrl/Cmd + K` as secondary muscle-memory aliases.
* **Multi-Field Fuzzy Index:** Match simultaneously against:
  1. Primary localized name
  2. Canonical / English name
  3. Legacy aliases, abbreviations, or former translations
  4. Parent/base template names (searching a base category surfaces derived entities)
  5. Key attribute keywords (when applicable)
* **Full Keyboard Traversal:** `↑` / `↓` moves active selection with auto-scroll into view, `Enter` navigates directly to the item's deep-link anchor, and `Esc` closes the modal and restores focus.

### G. Cross-Linking & Diff-Highlighted Reference Tables
* **Contextual Filter Deep-Linking:** Persist active filter states in URL query parameters (`?cat=a&slots=4&req=token-x`). Clicking an atomic component inside a detail view should navigate directly to the composite catalog URL pre-filtered by that component.
* **Delta-Only Highlighting in Comparison / Mapping Tables:** When displaying version mappings, legacy-to-new terminology tables, or breakpoint matrices, always render the **complete dataset** in a predictable order, but apply `--semantic-diff-bg` highlight styling **exclusively to entries that changed** or meet critical thresholds.

### H. Mobile PWA Ergonomics
* Configure `manifest.json` with `"display": "standalone"`, `"background_color": "#121212"`, and `"theme_color": "#121212"`.
* Respect mobile notches and gesture bars via `env(safe-area-inset-bottom)`.
* **Standalone Back-Navigation Aid:** Detect standalone launch via `window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone`. When active (and browser back chrome is hidden), render a translucent floating **Back (`←`)** button in the bottom-right thumb zone (`right: 16px; bottom: calc(20px + env(safe-area-inset-bottom))`).

---

## 5. Interaction Edge Cases & Resilience

* **Zero-Result Filter State:** Never show a blank void. Render a compact centered dark card explaining which active filters produced zero matches, paired with a single primary button to clear constraints.
* **Clipboard Fallback:** For the card deep-link copy action, attempt `navigator.clipboard.writeText(url)` first and gracefully fall back to a hidden selectable input when running in restricted HTTP/webview contexts.
* **Deep-Link Scroll Offset:** Apply `scroll-margin-top: calc(var(--header-height) + 16px);` to every anchor-targeted entity card so smooth-scrolling never tucks the card header behind the sticky navbar.
* **Reduced Motion:** Wrap smooth scrolling and highlight pulse animations inside `@media (prefers-reduced-motion: no-preference)` checks.

---

## 6. Implementation Workflow (SOP)

Execute these six steps in sequence when building or refactoring an interface with this skill:

1. **Audit & Prune Information Architecture:** Separate user tasks into **Browsable Entity Catalogs** (cards + filters) vs. **Static Cheat Sheets** (tables + calculators). Strip out any decorative landing-page bloat.
2. **Map Domain Semantics to Tokens:** Assign the domain's real entity tiers, modifier types, warnings, and metadata fields to the Section 2 CSS variables before writing component markup.
3. **Scaffold Shell & Search First:** Build the `52px` persistent header, responsive navigation drawer, URL-synced router, and the `Q`-triggered global search modal with input-focus guards.
4. **Build Core Views:**
   * Implement the Icon Launchpad home view.
   * Implement the 3-Zone Horizontal Data Card with copyable `#slug` anchors and tabular numerals.
   * Implement the Multi-Facet Filter Bar + Inline Quick-Jump Tag Cloud synced with `URLSearchParams`.
5. **Wire Cross-Links & Reference Tables:** Connect atomic items to pre-filtered composite views and style comparative tables with `tabular-nums` and diff-only row highlights.
6. **Verify Mobile (`375px`) & Standalone PWA Behavior:** Stress-test narrow screens for zero horizontal overflow, verify 3-column icon grid balance, and test the standalone floating back button.

---

## 7. Pattern Selection Decision Matrix

| Data Characteristic / User Intent | Mandated UI Pattern |
| :--- | :--- |
| Choosing between 6–20 distinct tools or databases | **Icon Launchpad Grid** (sectioned with 3px left accent bars) |
| Switching between 4–15 sub-types inside a catalog | **Visual Sub-Category Icon Picker** (single-click active ring) |
| Inspecting entities with visuals + base specs + variable modifiers | **3-Zone Horizontal Data Card** (stacks cleanly on mobile) |
| Querying datasets by 3+ intersecting constraints | **Stackable Toggle Chips + Constraint Mode Toggle + Inline Jump Cloud** |
| Comparing thresholds, breakpoints, or old-vs-new mappings | **Compact Striped Dark Table** (`tabular-nums` + diff-only highlights) |
| Jumping straight to a known item by partial name or alias | **Keyboard-First Global Search Modal (`Q`)** |

---

## 8. Strict Anti-Patterns

* **DO NOT** place marketing hero banners, oversized illustrations, or multi-paragraph welcome copy above core lookup tools.
* **DO NOT** pair pure `#000000` backgrounds with pure `#FFFFFF` body text; maintain low-glare obsidian surfaces (`#121212` / `#1C1C1C`) and soft off-white ink (`#E8E8E8`).
* **DO NOT** hide primary filter controls inside collapsed accordions on desktop viewports; keep high-frequency toggle chips immediately visible and clickable.
* **DO NOT** rely on heavy blurred drop shadows to convey hierarchy in dark mode; rely on luminance stepping and crisp `1px` hairline borders.
* **DO NOT** allow `Q` or `/` global shortcuts to hijack typing inside form inputs, search fields, or comment boxes.
* **DO NOT** let smooth-scroll anchor links land with the target card's title hidden underneath the fixed header.

---

## 9. Pre-Delivery Verification Checklist

Validate every item before considering the interface complete:

- [ ] **Keyboard Ergonomics:** Pressing `Q` outside text fields opens and focuses global search; typing inside any input does not trigger it; `↑`/`↓`/`Enter`/`Esc` all work seamlessly.
- [ ] **Visual Low-Glare Contrast:** Text meets WCAG AA contrast against `#121212` and `#1C1C1C` without pure-white glare; borders are crisp `1px` hairlines.
- [ ] **Numeric Clarity:** All tables, metrics, and variable ranges use `tabular-nums`, and dynamic min–max rolls stand out via `--semantic-range`.
- [ ] **Deep-Link Integrity:** Clicking a card's copy button copies the exact `#slug` URL, displays non-shifting inline feedback, and visiting that URL scrolls cleanly below the sticky header.
- [ ] **Instant Multi-Facet Filtering:** Toggling any combination of filter chips updates both the inline quick-jump tag cloud and card list instantaneously, syncs to URL query parameters, and provides a clean zero-result recovery state.
- [ ] **Mobile `375px` & PWA Polish:** Zero horizontal scrollbars at `375px`, launchpad holds a balanced 3-column grid, cards stack legibly, and standalone PWA mode surfaces the bottom-right back button.