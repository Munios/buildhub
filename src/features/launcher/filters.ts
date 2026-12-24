import { statuses, type Project } from './catalog'

export type Facet = 'category' | 'technology' | 'status'
export type Rule = { facet: Facet; value: string; exclude: boolean }
export const initialFilters = {
  query: '',
  rules: [] as Rule[],
  requireAll: true,
  order: 'name',
  onlyFavorites: false,
}

export function normalize(value: string) {
  return value.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '')
}

export function filterProjects(
  items: Project[],
  filters: typeof initialFilters,
  favorites: string[],
) {
  const terms = normalize(filters.query).trim().split(/\s+/)
  const groups = (['category', 'technology', 'status'] as const).map(
    (facet) => {
      const rules = filters.rules.filter((r) => r.facet === facet)
      return {
        facet,
        positive: rules.filter((r) => !r.exclude),
        negative: rules.filter((r) => r.exclude),
      }
    },
  )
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
        groups.every(({ facet, positive, negative }) => {
          const matches = (rule: Rule) =>
            facet === 'technology'
              ? p.technologies.includes(rule.value)
              : p[facet] === rule.value
          if (negative.some(matches)) return false
          if (!positive.length) return true
          return facet === 'technology' && filters.requireAll
            ? positive.every(matches)
            : positive.some(matches)
        })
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
