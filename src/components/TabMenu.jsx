import { useId, useRef } from 'react'

export default function TabMenu({ label, tabs, selected, onSelect, children }) {
  const id = useId()
  const buttons = useRef([])

  function handleKeyDown(event, index) {
    const nextIndex = {
      ArrowLeft: (index - 1 + tabs.length) % tabs.length,
      ArrowRight: (index + 1) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
    }[event.key]

    if (nextIndex === undefined) return

    event.preventDefault()
    onSelect(tabs[nextIndex].id)
    buttons.current[nextIndex]?.focus()
  }

  return (
    <>
      <div className="tab-menu" role="tablist" aria-label={label}>
        {tabs.map((tab, index) => (
          <button
            type="button"
            key={tab.id}
            ref={button => { buttons.current[index] = button }}
            role="tab"
            id={`${id}-tab-${tab.id}`}
            aria-controls={`${id}-panel-${tab.id}`}
            aria-selected={selected === tab.id}
            tabIndex={selected === tab.id ? 0 : -1}
            onKeyDown={event => handleKeyDown(event, index)}
            onClick={() => onSelect(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>
      {tabs.map(tab => (
        <div
          key={tab.id}
          className="tab-panel"
          id={`${id}-panel-${tab.id}`}
          role="tabpanel"
          aria-labelledby={`${id}-tab-${tab.id}`}
          tabIndex={selected === tab.id ? 0 : -1}
          hidden={selected !== tab.id}
        >
          {selected === tab.id && children}
        </div>
      ))}
    </>
  )
}
