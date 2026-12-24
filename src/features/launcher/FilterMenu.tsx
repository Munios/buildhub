import { useEffect, useRef, useState } from 'react'
import { Ban, Check, SlidersHorizontal, X } from 'lucide-react'
import extras from '../../data/test-technologies.json'
import { catalog, statuses, type Project } from './catalog'
import { initialFilters, normalize, type Facet, type Rule } from './filters'

const labels = {
  category: 'Categoría',
  technology: 'Tecnología',
  status: 'Estado',
}
const facets = Object.keys(labels) as Facet[]
const options = {
  category: [...new Set(catalog.map((p) => p.category))].sort(),
  technology: [
    ...new Set([...catalog.flatMap((p) => p.technologies), ...extras]),
  ].sort(),
  status: Object.keys(statuses),
}
export function displayValue(facet: Facet, value: string) {
  return facet === 'status' ? statuses[value as Project['status']] : value
}
type Filters = typeof initialFilters
export function FilterMenu({
  filters,
  update,
}: {
  filters: Filters
  update: (value: Filters) => void
}) {
  const [open, setOpen] = useState(false)
  const [facet, choose] = useState<Facet>('category')
  const [search, find] = useState('')
  const root = useRef<HTMLDivElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const { rules } = filters
  function close() {
    setOpen(false)
    trigger.current?.focus()
  }
  useEffect(() => {
    if (!open) return
    function outside(e: Event) {
      if (!root.current?.contains(e.target as Node)) setOpen(false)
    }
    function blur() {
      setOpen(false)
    }
    function escape(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setOpen(false)
        trigger.current?.focus()
      }
    }
    document.addEventListener('pointerdown', outside)
    document.addEventListener('focusin', outside)
    document.addEventListener('keydown', escape)
    window.addEventListener('blur', blur)
    return () => {
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('focusin', outside)
      document.removeEventListener('keydown', escape)
      window.removeEventListener('blur', blur)
    }
  }, [open])
  function toggle(value: string, exclude: boolean) {
    const current = rules.find((r) => r.facet === facet && r.value === value)
    const next: Rule[] = rules.filter((r) => r !== current)
    if (current?.exclude !== exclude) next.push({ facet, value, exclude })
    update({ ...filters, rules: next })
  }
  const visible = options[facet].filter((v) =>
    normalize(displayValue(facet, v)).includes(normalize(search.trim())),
  )
  return (
    <div ref={root} className="filter-anchor">
      <button
        className="filter-toggle"
        ref={trigger}
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => {
          find('')
          setOpen(!open)
        }}
      >
        <SlidersHorizontal />
        Filtros{rules.length > 0 && <b>{rules.length}</b>}
      </button>
      {open && (
        <div
          role="dialog"
          aria-label="Filtros de proyectos"
          className="filter-menu"
        >
          <div className="filter-heading">
            <strong>Filtros</strong>
            <button aria-label="Cerrar filtros" onClick={close}>
              <X />
            </button>
          </div>
          <div className="filter-tabs">
            {facets.map((key) => (
              <button
                key={key}
                aria-pressed={key === facet}
                onClick={() => {
                  choose(key)
                  find('')
                }}
              >
                {labels[key]}
              </button>
            ))}
          </div>
          {facet === 'technology' && (
            <>
              <input
                type="search"
                aria-label="Buscar tecnología"
                placeholder="Buscar tecnología…"
                value={search}
                onChange={(e) => find(e.target.value)}
              />
              <div className="match-mode">
                Coincidir con{' '}
                {['Todas', 'Alguna'].map((name, i) => (
                  <button
                    key={name}
                    aria-pressed={filters.requireAll === (i === 0)}
                    onClick={() => update({ ...filters, requireAll: i === 0 })}
                  >
                    {name}
                  </button>
                ))}
              </div>
            </>
          )}
          <div className="legend">
            <span>Incluir</span>
            <span>Excluir</span>
          </div>
          <div className="filter-options">
            {visible.map((value) => {
              const rule = rules.find(
                (r) => r.facet === facet && r.value === value,
              )
              const count = catalog.filter((p) =>
                facet === 'technology'
                  ? p.technologies.includes(value)
                  : p[facet] === value,
              ).length
              const name = displayValue(facet, value)
              return (
                <div className="choice" key={value}>
                  <button
                    aria-pressed={rule?.exclude === false}
                    aria-label={'Incluir ' + name}
                    onClick={() => toggle(value, false)}
                  >
                    <span>{rule?.exclude === false && <Check />}</span>
                    {name}
                    <em>{count}</em>
                  </button>
                  <button
                    className="negative"
                    title={'Excluir ' + name}
                    aria-pressed={!!rule?.exclude}
                    aria-label={'Excluir ' + name}
                    onClick={() => toggle(value, true)}
                  >
                    <Ban />
                  </button>
                </div>
              )
            })}
            {!visible.length && <p>Sin coincidencias</p>}
          </div>
          <div className="filter-actions">
            <button
              onClick={() =>
                update({ ...filters, rules: [], requireAll: true })
              }
            >
              Limpiar filtros
            </button>
            <button onClick={close}>Listo</button>
          </div>
        </div>
      )}
    </div>
  )
}
