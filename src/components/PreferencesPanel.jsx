import Button from './Button'
import PreferenceTag from './PreferenceTag'

function handleSubmit(event, onAdd) {
  event.preventDefault()
  const form = event.currentTarget
  if (onAdd(new FormData(form).get('item'))) form.reset()
}

export default function PreferencesPanel({ categories }) {
  return (
    <div className="flex flex-col gap-6">
      {categories.map((category) => (
        <div key={category.label} className="flex flex-col gap-3">
          <h2 className="text-xs font-semibold uppercase tracking-wide text-muted">
            {category.label}
          </h2>
          {category.items.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {category.items.map((item) => (
                <PreferenceTag
                  key={item.id}
                  label={item.label}
                  onRemove={
                    category.onRemove
                      ? () => category.onRemove(item.id)
                      : undefined
                  }
                />
              ))}
            </div>
          ) : (
            <p className="text-xs text-ink-soft">Nothing saved yet.</p>
          )}
          {category.onAdd && (
            <form
              onSubmit={(event) => handleSubmit(event, category.onAdd)}
              className="flex max-w-sm items-center gap-2"
            >
              <input
                name="item"
                type="text"
                maxLength={40}
                aria-label={`Add to ${category.label}`}
                placeholder="Type to add"
                className="min-w-0 flex-1 rounded-pill border border-muted bg-panel px-4 py-2 text-sm text-ink placeholder:text-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
              />
              <Button variant="secondary" type="submit">
                Add
              </Button>
            </form>
          )}
        </div>
      ))}
    </div>
  )
}
