import { statuses, type Project } from './catalog'

export const initialFilters = {
  query: '',
  category: '',
  technology: '',
  status: '',
  order: 'name',
  onlyFavorites: false,
}

function normalize(value: string) {
  return value.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '')
}

export function filterProjects(
  items: Project[],
  filters: typeof initialFilters,
  favorites: string[],
) {
  const terms = normalize(filters.query).trim().split(/\s+/)
  return items
    .filter((p) => {
      const text = normalize(
        [
          p.name,
          p.description,
          p.category,
          ...p.tags,
          ...p.technologies,
          statuses[p.status],
        ].join(' '),
      )
      return (
        terms.every((term) => text.includes(term)) &&
        (!filters.onlyFavorites || favorites.includes(p.id)) &&
        (!filters.category || filters.category === p.category) &&
        (!filters.technology || p.technologies.includes(filters.technology)) &&
        (!filters.status || filters.status === p.status)
      )
    })
    .sort((a, b) => {
      if (filters.order === 'date') {
        const date = (b.updatedAt ?? '').localeCompare(a.updatedAt ?? '')
        if (date) return date
      }
      return a.name.localeCompare(b.name, 'es')
    })
}
