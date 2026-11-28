/**
 * Shared formatting, deterministic slug generation, range tokenizing,
 * and resilient clipboard copy helpers (with HTTP/WebView fallback).
 */

export function makeSlug(prefix, name) {
  const clean = String(name)
    .toLowerCase()
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
  return `${prefix}-${clean}`
}

/**
 * Splits a modifier string into plain text and variable range tokens so dynamic rolls
 * (e.g. `+250-320%`, `+(10–20)`, `-70% 至 -90%`, `15–35%`, `1-50`) render in `--semantic-range`
 * without using unsafe `v-html`.
 */
const RANGE_REGEX = /([+-]?\(\d+\s*[–-]\s*\d+\)%?|[+-]?\d+%?\s*(?:[–-]|至|~)\s*[+-]?\d+%?)/g

export function tokenizeStatRanges(text) {
  if (!text) return []
  const parts = String(text).split(RANGE_REGEX)
  const result = []
  for (let i = 0; i < parts.length; i++) {
    const chunk = parts[i]
    if (!chunk) continue
    result.push({
      text: chunk,
      isRange: i % 2 === 1,
    })
  }
  return result
}

/**
 * Copies a deep-link URL to clipboard, falling back to a hidden selectable input
 * when `navigator.clipboard` is unavailable in restricted contexts.
 */
export async function copyDeepLinkUrl(slug) {
  const url = new URL(window.location.href)
  url.hash = slug ? `#${slug}` : ''
  const text = url.toString()

  if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    try {
      await navigator.clipboard.writeText(text)
      return true
    } catch {
      // Fall through to legacy textarea fallback
    }
  }

  try {
    const textarea = document.createElement('textarea')
    textarea.value = text
    textarea.setAttribute('readonly', '')
    textarea.style.position = 'fixed'
    textarea.style.top = '-9999px'
    textarea.style.opacity = '0'
    document.body.appendChild(textarea)
    textarea.select()
    const ok = document.execCommand('copy')
    document.body.removeChild(textarea)
    return ok
  } catch {
    return false
  }
}
