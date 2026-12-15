// Preferences are saved in the visitor's own browser. The app has no accounts, so a
// shared database row would let one visitor change what everyone else sees.
const STORAGE_KEY = 'clean-shopper-preferences'

export function loadPreferences(defaults) {
  try {
    const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY))
    return defaults.map((category) =>
      Array.isArray(saved?.[category.id])
        ? { ...category, items: saved[category.id] }
        : category,
    )
  } catch {
    return defaults
  }
}

export function savePreferences(categories) {
  try {
    const items = Object.fromEntries(categories.map((category) => [category.id, category.items]))
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  } catch {
    // Storage can be blocked or full. The list still works until the page closes.
  }
}
