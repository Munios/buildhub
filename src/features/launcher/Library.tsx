import { useState } from 'react'
import { Link } from 'react-router'
import {
  Search,
  CalendarDays,
  Star,
  X,
  SearchX,
  ArrowDownAZ,
  LayoutGrid,
} from 'lucide-react'
import { catalog, statuses, type Project } from './catalog'
import { filterProjects, initialFilters } from './filters'

import { FilterMenu, displayValue } from './FilterMenu'

export function Cover({ project }: { project: Project }) {
  return (
    <img
      className="cover"
      alt=""
      src={import.meta.env.BASE_URL + (project.cover ?? 'buildhub.svg')}
    />
  )
}

const storageKey = 'buildhub:favorites:v1'
function readFavorites(): string[] {
  try {
    const ids: unknown = JSON.parse(localStorage.getItem(storageKey) ?? '[]')
    if (Array.isArray(ids))
      return catalog.filter((p) => ids.includes(p.id)).map((p) => p.id)
  } catch {
    /* En modo privado se puede continuar en memoria. */
  }
  return []
}

export function Library({
  active,
  onSelect,
}: {
  active?: string
  onSelect: () => void
}) {
  const [filters, setFilters] = useState(initialFilters)

  const [favorites, setFavorites] = useState(readFavorites)
  const [temporary, setTemporary] = useState(false)
  const results = filterProjects(catalog, filters, favorites)

  function toggle(id: string) {
    const next = favorites.includes(id)
      ? favorites.filter((item) => item !== id)
      : [...favorites, id]
    setFavorites(next)
    try {
      localStorage.setItem(storageKey, JSON.stringify(next))
      setTemporary(false)
    } catch {
      setTemporary(true)
    }
  }
  return (
    <section className="library" aria-label="Catálogo de proyectos">
      <div className="library-tools">
        <div className="query">
          <div className="searchbox">
            <Search />
            <input
              type="search"
              aria-label="Buscar proyectos"
              placeholder="Buscar proyectos..."
              value={filters.query}
              onChange={(event) =>
                setFilters({ ...filters, query: event.target.value })
              }
            />
          </div>
          <FilterMenu filters={filters} update={setFilters} />
        </div>
        {filters.rules.length > 0 && (
          <div className="chips">
            {filters.rules.map((rule) => (
              <button
                key={rule.facet + rule.value}
                className={rule.exclude ? 'negative' : ''}
                onClick={() =>
                  setFilters({
                    ...filters,
                    rules: filters.rules.filter((r) => r !== rule),
                  })
                }
              >
                {rule.exclude ? 'Sin ' : ''}
                {displayValue(rule.facet, rule.value)}
                <X />
              </button>
            ))}
            <button onClick={() => setFilters(initialFilters)}>Limpiar</button>
          </div>
        )}
        <div className="segments">
          <button
            aria-pressed={!filters.onlyFavorites}
            onClick={() => setFilters({ ...filters, onlyFavorites: false })}
          >
            <LayoutGrid />
            Todos
          </button>
          <button
            aria-pressed={filters.onlyFavorites}
            onClick={() => setFilters({ ...filters, onlyFavorites: true })}
          >
            <Star />
            Favoritos
          </button>
        </div>
        {temporary && (
          <p role="status">
            Los favoritos solo se conservarán mientras estés aquí.
          </p>
        )}
      </div>
      <div className="order">
        <span aria-live="polite">
          {results.length} {results.length === 1 ? 'proyecto' : 'proyectos'}
        </span>
        <button
          title="Cambiar orden"
          onClick={() =>
            setFilters({
              ...filters,
              order: filters.order === 'name' ? 'date' : 'name',
            })
          }
        >
          {filters.order === 'name' ? (
            <>
              <ArrowDownAZ />
              Nombre
            </>
          ) : (
            <>
              <CalendarDays />
              Recientes
            </>
          )}
        </button>
      </div>
      <div className="entries">
        {results.map((p) => {
          const starred = favorites.includes(p.id)
          return (
            <article
              className="entry"
              key={p.id}
              data-selected={active === p.id}
            >
              <Link
                to={'/proyectos/' + p.id}
                aria-current={active === p.id ? 'page' : undefined}
                onClick={onSelect}
              >
                <Cover project={p} />
                <div className="entry-details">
                  <strong>{p.name}</strong>
                  <span className="category-name">{p.category}</span>
                  <div className="tags">
                    {p.technologies.map((tag) => (
                      <span key={tag} data-tech={tag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                  <span className="state" data-status={p.status}>
                    {statuses[p.status]}
                    {p.example && ' · Ejemplo'}
                  </span>
                </div>
              </Link>
              <button
                aria-label={'Favorito · ' + p.name}
                aria-pressed={starred}
                onClick={() => toggle(p.id)}
              >
                <Star fill={starred ? 'currentColor' : 'none'} />
              </button>
            </article>
          )
        })}
        {!results.length && (
          <div className="nothing">
            <SearchX />
            <strong>
              {!catalog.length
                ? 'Catálogo vacío'
                : filters.onlyFavorites && !favorites.length
                  ? 'Todavía no tienes favoritos'
                  : 'Sin resultados'}
            </strong>
            <p>
              {!catalog.length
                ? 'Aquí aparecerán los proyectos disponibles.'
                : filters.onlyFavorites && !favorites.length
                  ? 'Pulsa la estrella de un proyecto para guardarlo.'
                  : 'Prueba otra búsqueda o cambia los filtros.'}
            </p>
            {!!catalog.length && (
              <button onClick={() => setFilters(initialFilters)}>
                Ver todos los proyectos
              </button>
            )}
          </div>
        )}
      </div>
    </section>
  )
}
