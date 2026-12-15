import { useEffect, useState } from 'react'
import PreferencesPanel from './PreferencesPanel'
import { SAMPLE_PREFERENCE_CATEGORIES } from '../lib/sample-data'
import { loadPreferences, savePreferences } from '../lib/preferences-storage'

export default function PreferencesPage({ onHome }) {
  const [categories, setCategories] = useState(() => loadPreferences(SAMPLE_PREFERENCE_CATEGORIES))
  const [status, setStatus] = useState('')

  useEffect(() => {
    savePreferences(categories)
  }, [categories])

  // Returns false when there is nothing to add, so the panel can keep the typed text.
  function handleAdd(categoryId, value) {
    const label = value.trim()
    if (!label) return false
    const id = label.toLowerCase()
    const category = categories.find((entry) => entry.id === categoryId)
    if (category.items.some((item) => item.label.toLowerCase() === id)) {
      setStatus(`${label} is already on the list.`)
      return false
    }
    setCategories((current) =>
      current.map((entry) =>
        entry.id === categoryId
          ? { ...entry, items: [...entry.items, { id, label }] }
          : entry,
      ),
    )
    setStatus(`${label} added and saved.`)
    return true
  }

  function handleRemove(categoryId, itemId) {
    setCategories((current) =>
      current.map((category) =>
        category.id === categoryId
          ? { ...category, items: category.items.filter((item) => item.id !== itemId) }
          : category,
      ),
    )
  }

  return (
    <div className="flex flex-col gap-8">
      <header className="flex flex-col gap-2">
        <button
          type="button"
          onClick={onHome}
          className="w-fit text-xs font-medium uppercase tracking-wide text-muted hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
        >
          Clean Shopper
        </button>
        <h1 className="font-display text-h1 text-ink">
          Your preferences
        </h1>
      </header>

      <PreferencesPanel
        categories={categories.map((category) => ({
          label: category.label,
          items: category.items,
          onAdd: (value) => handleAdd(category.id, value),
          onRemove: (itemId) => handleRemove(category.id, itemId),
        }))}
      />

      <p role="status" className="text-xs text-ink-soft">
        {status}
      </p>
    </div>
  )
}
