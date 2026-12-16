import { Monitor, Moon, Sun, RotateCcw, Check } from 'lucide-react'

export const defaults = {
  theme: 'system',
  density: 'balanced',
  accent: 'violet',
}
export type Preferences = typeof defaults
export const themes = [
  { value: 'system', label: 'Sistema', Icon: Monitor },
  { value: 'light', label: 'Claro', Icon: Sun },
  { value: 'dark', label: 'Oscuro', Icon: Moon },
]

const groups = [
  { key: 'theme', title: 'Tema', options: themes },
  {
    key: 'accent',
    title: 'Color de acento',
    options: [
      { value: 'violet', label: 'Violeta' },
      { value: 'blue', label: 'Azul' },
      { value: 'green', label: 'Verde' },
    ],
  },
  {
    key: 'density',
    title: 'Densidad',
    options: [
      { value: 'compact', label: 'Compacta' },
      { value: 'balanced', label: 'Equilibrada' },
    ],
  },
] as const

export function Appearance({
  settings,
  change,
}: {
  settings: Preferences
  change: (settings: Preferences) => void
}) {
  return (
    <>
      <h1>Ajustes</h1>
      <p>
        Personaliza la apariencia de BuildHub. Los cambios se mantienen hasta
        que recargues la página.
      </p>
      <section className="card appearance">
        {groups.map(({ key, title, options }) => (
          <fieldset key={key}>
            <legend>{title}</legend>
            <div className="options">
              {options.map((option) => (
                <label key={option.value}>
                  <input
                    type="radio"
                    name={key}
                    value={option.value}
                    checked={settings[key] === option.value}
                    onChange={() =>
                      change({ ...settings, [key]: option.value })
                    }
                  />
                  {'Icon' in option && <option.Icon />}
                  {key === 'accent' && (
                    <i className="swatch" data-accent={option.value} />
                  )}
                  {option.label}
                  <Check className="check" />
                </label>
              ))}
            </div>
          </fieldset>
        ))}
        <button className="secondary" onClick={() => change(defaults)}>
          <RotateCcw />
          Restablecer ajustes
        </button>
      </section>
    </>
  )
}
