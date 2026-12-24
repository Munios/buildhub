import { useState } from 'react'
import { Link } from 'react-router'
import {
  Search,
  SlidersHorizontal,
  Star,
  X,
  SearchX,
  ArrowDownAZ,
  LayoutGrid,
} from 'lucide-react'
import { catalog, statuses, type Project } from './catalog'
import { filterProjects, initialFilters } from './filters'

const choices = {
  category: [...new Set(catalog.map((p) => p.category))].sort(),
  technology: [...new Set(catalog.flatMap((p) => p.technologies))].sort(),
  status: Object.keys(statuses),
}
const labels = {
  category: 'Categoría',
  technology: 'Tecnología',
  status: 'Estado',
}
const keys = Object.keys(choices) as (keyof typeof choices)[]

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
  const [expanded, expand] = useState(false)
  const [favorites, setFavorites] = useState(readFavorites)
  const [temporary, setTemporary] = useState(false)
  const results = filterProjects(catalog, filters, favorites)
  const applied = keys.filter((key) => filters[key])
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
          <button
            className="filter-toggle"
            aria-expanded={expanded}
            onClick={() => expand(!expanded)}
          >
            <SlidersHorizontal />
            Filtros
          </button>
        </div>
        {expanded && (
          <div className="facets">
            {keys.map((key) => (
              <label key={key}>
                {labels[key]}
                <select
                  value={filters[key]}
                  onChange={(e) =>
                    setFilters({ ...filters, [key]: e.target.value })
                  }
                >
                  <option value="">Cualquiera</option>
                  {choices[key].map((value) => (
                    <option key={value} value={value}>
                      {key === 'status'
                        ? statuses[value as Project['status']]
                        : value}
                    </option>
                  ))}
                </select>
              </label>
            ))}
          </div>
        )}
        {applied.length > 0 && (
          <div className="chips">
            {applied.map((key) => (
              <button
                key={key}
                onClick={() => setFilters({ ...filters, [key]: '' })}
              >
                {key === 'status'
                  ? statuses[filters.status as Project['status']]
                  : filters[key]}{' '}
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
        <ArrowDownAZ />
        <select
          aria-label="Ordenar proyectos"
          value={filters.order}
          onChange={(e) => setFilters({ ...filters, order: e.target.value })}
        >
          <option value="name">Nombre</option>
          <option value="date">Recientes</option>
        </select>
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
                  <div className="tags">
                    {p.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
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
