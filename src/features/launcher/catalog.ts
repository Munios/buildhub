import data from '../../data/projects.json'
import allowed from '../../data/allowed-demos.json'
import examples from '../../data/examples.json'

export const statuses = {
  done: 'Terminado',
  development: 'En desarrollo',
  prototype: 'Prototipo',
  idea: 'Idea futura',
}
export type Project = {
  id: string
  name: string
  description: string
  category: string
  status: keyof typeof statuses
  tags: string[]
  technologies: string[]
  languages: string[]
  goal: string
  instructions: string
  limitations: string
  featured?: boolean
  example?: boolean
  updatedAt?: string
  cover?: string
  repository?: string
  demo?: { url: string; embeddable: boolean }
}

const slug = /^[a-z0-9]+(-[a-z0-9]+)*$/
const https = (url: string) => {
  try {
    const target = new URL(url)
    return (
      target.protocol === 'https:' &&
      !target.username &&
      !target.password &&
      target.href === url
    )
  } catch {
    return false
  }
}

function valid(p: Project) {
  if (
    !p ||
    typeof p.id !== 'string' ||
    typeof p.status !== 'string' ||
    !slug.test(p.id) ||
    !Object.hasOwn(statuses, p.status)
  )
    return false
  if (
    ![
      p.id,
      p.status,
      p.name,
      p.description,
      p.category,
      p.goal,
      p.instructions,
      p.limitations,
    ].every((v) => typeof v === 'string' && v.trim())
  )
    return false
  if (
    ![p.tags, p.technologies, p.languages].every(
      (items) =>
        Array.isArray(items) &&
        items.length > 0 &&
        items.every((s) => typeof s === 'string' && s.trim()),
    )
  )
    return false
  if (
    ![p.featured, p.example].every(
      (value) => value === undefined || typeof value === 'boolean',
    )
  )
    return false
  if (p.updatedAt !== undefined) {
    if (
      typeof p.updatedAt !== 'string' ||
      !/^\d{4}-\d{2}-\d{2}$/.test(p.updatedAt) ||
      !Number.isFinite(Date.parse(p.updatedAt)) ||
      new Date(p.updatedAt).toISOString().slice(0, 10) !== p.updatedAt
    )
      return false
  }
  if (
    p.cover !== undefined &&
    (typeof p.cover !== 'string' ||
      !/^(examples|covers)\/[a-z0-9-]+\.(svg|png|webp|jpg)$/.test(p.cover))
  )
    return false
  if (
    p.repository !== undefined &&
    (typeof p.repository !== 'string' ||
      !https(p.repository) ||
      !p.repository.startsWith('https://github.com/'))
  )
    return false
  if (p.demo === undefined) return true
  if (
    !p.demo ||
    p.status === 'idea' ||
    typeof p.demo.embeddable !== 'boolean' ||
    typeof p.demo.url !== 'string'
  )
    return false
  // El catálogo no concede por sí solo permisos a una URL externa.
  return p.example
    ? p.demo.url === 'examples/' + p.id + '.html'
    : https(p.demo.url) && (allowed as string[]).includes(p.demo.url)
}

export function parseCatalog(input: unknown): Project[] {
  if (!Array.isArray(input)) throw new Error('El catálogo debe ser una lista')
  const ids = new Set<string>()
  return input.map((item, index) => {
    if (!valid(item) || ids.has(item.id))
      throw new Error('Proyecto no válido o repetido en la posición ' + index)
    ids.add(item.id)
    return item
  })
}
const projects = parseCatalog(data)
// Las demos de prueba desaparecen automáticamente al dar de alta el primer proyecto.
export const catalog = projects.length ? projects : parseCatalog(examples)
export function demoUrl(project: Project) {
  if (!project.demo) return
  return project.example
    ? import.meta.env.BASE_URL + project.demo.url
    : project.demo.url
}
