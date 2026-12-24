import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { Search, X, ArrowUpRight } from 'lucide-react'
import { catalog } from '../features/launcher/catalog'
import {
  filterProjects,
  initialFilters,
  normalize,
} from '../features/launcher/filters'

export function QuickSearch({
  pages,
}: {
  pages: { label: string; path: string }[]
}) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [query, search] = useState('')
  function open() {
    search('')
    dialog.current?.showModal()
    dialog.current?.querySelector('input')?.focus()
  }
  useEffect(() => {
    function shortcut(e: KeyboardEvent) {
      if (
        (e.ctrlKey || e.metaKey) &&
        e.key.toLowerCase() === 'k' &&
        !document.querySelector('dialog[open],:fullscreen') &&
        !(e.target as HTMLElement)?.closest?.(
          'input,textarea,[contenteditable]',
        )
      ) {
        e.preventDefault()
        open()
      }
    }
    document.addEventListener('keydown', shortcut)
    return () => document.removeEventListener('keydown', shortcut)
  }, [])
  const hits = [
    ...pages.filter((p) =>
      normalize(p.label).includes(normalize(query.trim())),
    ),
    ...filterProjects(catalog, { ...initialFilters, query }, []).map((p) => ({
      label: p.name,
      path: '/proyectos/' + p.id,
    })),
  ]
  return (
    <>
      <button className="quick" aria-label="Buscar en BuildHub" onClick={open}>
        <Search />
        <span>Buscar en BuildHub…</span>
        <kbd>Ctrl K</kbd>
      </button>
      <dialog
        className="quick-box"
        ref={dialog}
        aria-label="Buscar en BuildHub"
      >
        <div>
          <Search />
          <input
            placeholder="Buscar páginas y proyectos…"
            aria-label="Páginas y proyectos"
            type="search"
            value={query}
            onChange={(e) => search(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') dialog.current?.querySelector('a')?.click()
            }}
          />
          <button
            aria-label="Cerrar búsqueda"
            onClick={() => dialog.current?.close()}
          >
            <X />
          </button>
        </div>
        {hits.map((p) => (
          <Link
            key={p.path}
            to={p.path}
            onClick={() => dialog.current?.close()}
          >
            {p.label}
            <ArrowUpRight />
          </Link>
        ))}
        {!hits.length && <p>Sin resultados</p>}
      </dialog>
    </>
  )
}
