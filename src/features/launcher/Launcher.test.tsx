// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, expect, test, vi } from 'vitest'
import { App } from '../../app/App'
import { catalog, parseCatalog } from './catalog'
import { filterProjects, initialFilters } from './filters'

// Las pruebas de interacción siempre usan las mismas demos, sin depender del portfolio.
vi.mock('../../data/projects.json', () => ({ default: [] }))

test('el catálogo editorial también pasa la validación', async () => {
  const { default: entries } = await vi.importActual<{ default: unknown }>(
    '../../data/projects.json',
  )
  expect(parseCatalog(entries)).toEqual(entries)
})

afterEach(() => {
  cleanup()
  history.replaceState(null, '', '/')
  vi.restoreAllMocks()
  localStorage.removeItem('buildhub:favorites:v1')
})

function openLauncher(id = '') {
  history.replaceState(null, '', '/buildhub/#/proyectos' + id)
  return render(<App />)
}

test('el catálogo rechaza IDs duplicados, destinos no aprobados y fechas imposibles', () => {
  const first = catalog[0]
  expect(() => parseCatalog([first, first])).toThrow()
  for (const change of [
    { id: '../test' },
    { tags: [null] },
    { updatedAt: '2026-02-31' },
    { status: 'idea' },
    { cover: '../private.svg' },
    { repository: 'javascript:alert(1)' },
    { demo: { url: 'examples/../private.html', embeddable: true } },
    { example: false, demo: { url: 'https://example.org/', embeddable: true } },
    { example: false, demo: { url: 'http://example.org/', embeddable: false } },
  ]) {
    expect(() => parseCatalog([{ ...first, ...change }])).toThrow()
  }
})

test('búsqueda sin tildes y orden por fecha con valores ausentes al final', () => {
  const items = [
    { ...catalog[0], name: 'B', updatedAt: undefined },
    { ...catalog[0], name: 'A', updatedAt: '2025-01-01' },
    { ...catalog[0], name: 'C', updatedAt: '2026-01-01' },
  ]
  expect(
    filterProjects(
      items,
      { ...initialFilters, order: 'date', query: 'DISEÑO codigo' },
      [],
    ).map((p) => p.name),
  ).toEqual(['C', 'A', 'B'])
})

test('combina búsqueda, etiquetas y filtros. Limpiar restaura la lista', () => {
  openLauncher()
  fireEvent.change(screen.getByRole('searchbox'), {
    target: { value: 'DIBUJO' },
  })
  fireEvent.click(screen.getByRole('button', { name: 'Filtros' }))
  const click = (name: string) =>
    fireEvent.click(screen.getByRole('button', { name }))
  click('Incluir Diseño')
  click('Tecnología')
  click('Incluir CSS Grid')
  click('Estado')
  click('Incluir Prototipo')
  expect(screen.getAllByRole('article')).toHaveLength(1)
  expect(screen.getByRole('link', { name: /Pixel/ })).toBeTruthy()
  click('Excluir Prototipo')
  fireEvent.keyDown(document, { key: 'Escape' })
  expect(screen.queryByRole('dialog')).toBeNull()
  expect(screen.getByText('Sin resultados')).toBeTruthy()
  fireEvent.click(screen.getByRole('button', { name: 'Limpiar' }))
  expect(screen.getAllByRole('article')).toHaveLength(catalog.length)
})

test('una tarjeta abre un único visor aislado y filtrar no lo reinicia', async () => {
  const { container } = openLauncher()
  fireEvent.click(screen.getByRole('link', { name: /Aurora/ }))
  const frame = await screen.findByTitle('Aurora')
  expect(frame.getAttribute('sandbox')).toBe('allow-scripts')
  expect(frame.getAttribute('src')).toBe(
    import.meta.env.BASE_URL + 'examples/aurora.html',
  )
  expect(
    screen
      .getByRole('link', { name: 'Abrir en otra pestaña' })
      .getAttribute('rel'),
  ).toContain('noopener')
  expect(screen.getByRole('button', { name: 'Ver ficha' })).toBeTruthy()
  fireEvent.change(screen.getByRole('searchbox'), {
    target: { value: 'Bosque' },
  })
  expect(screen.getByTitle('Aurora')).toBe(frame)
  const confirm = vi
    .spyOn(window, 'confirm')
    .mockReturnValueOnce(false)
    .mockReturnValueOnce(true)
  const reload = screen.getByRole('button', { name: 'Recargar aplicación' })
  fireEvent.click(reload)
  expect(screen.getByTitle('Aurora')).toBe(frame)
  fireEvent.click(reload)
  expect(screen.getByTitle('Aurora')).not.toBe(frame)
  expect(confirm).toHaveBeenCalledTimes(2)
  fireEvent.click(screen.getByRole('link', { name: /Bosque/ }))
  await screen.findByTitle('Bosque')
  expect(container.querySelectorAll('iframe')).toHaveLength(1)
})
test('un favorito se puede guardar, filtrar y eliminar tras volver', () => {
  localStorage.setItem('buildhub:favorites:v1', '{')
  const page = openLauncher()
  fireEvent.click(screen.getByRole('button', { name: 'Favorito · Pixel' }))
  page.unmount()
  openLauncher()
  fireEvent.click(screen.getByRole('button', { name: 'Favoritos' }))
  expect(screen.getAllByRole('article')).toHaveLength(1)
  fireEvent.click(screen.getByRole('button', { name: 'Favorito · Pixel' }))
  expect(screen.getByText('Todavía no tienes favoritos')).toBeTruthy()
})
test('una ruta no reconocida nunca se usa como URL del visor', () => {
  const { container } = openLauncher('/desconocido')
  expect(container.querySelector('iframe')).toBeNull()
  expect(screen.getByText('Proyecto no encontrado')).toBeTruthy()
})
test('sin integración solo se ofrece la apertura externa y sin URL se conserva la ficha', () => {
  const p = catalog[0]
  const original = p.demo!
  try {
    p.demo = { ...original, embeddable: false }
    const page = openLauncher('/' + p.id)
    expect(page.container.querySelector('iframe')).toBeNull()
    expect(screen.getByText('Apertura externa')).toBeTruthy()
    page.unmount()
    p.demo = undefined
    openLauncher('/' + p.id)
    expect(screen.getByRole('button', { name: 'Ver ficha' })).toBeTruthy()
    expect(
      screen.queryByRole('link', { name: 'Abrir en otra pestaña' }),
    ).toBeNull()
  } finally {
    p.demo = original
  }
})
test('tecnologías obligatorias, alternativas y veto sin asignar etiquetas ficticias', () => {
  const rules = ['HTML', 'CSS', 'JavaScript'].map((value) => ({
    facet: 'technology' as const,
    value,
    exclude: false,
  }))
  const filters = {
    ...initialFilters,
    rules: [...rules, { ...rules[0], value: 'SVG', exclude: true }],
  }
  expect(filterProjects(catalog, filters, []).map((p) => p.id)).not.toContain(
    'bosque',
  )
  expect(filterProjects(catalog, filters, []).map((p) => p.id)).toContain(
    'aurora',
  )
  filters.rules.push({ ...rules[0], value: 'Rust' })
  expect(filterProjects(catalog, filters, [])).toHaveLength(0)
  expect(
    filterProjects(catalog, { ...filters, requireAll: false }, []).length,
  ).toBeGreaterThan(0)
})

test('una tecnología de prueba se puede buscar, incluir y excluir sin perder el visor', () => {
  openLauncher('/nebula')
  const frame = screen.getByTitle('Nébula')
  const click = (name: string) =>
    fireEvent.click(screen.getByRole('button', { name }))
  click('Filtros')
  click('Tecnología')
  fireEvent.change(
    screen.getByRole('searchbox', { name: 'Buscar tecnología' }),
    { target: { value: 'rust' } },
  )
  click('Incluir Rust')
  expect(screen.getByText('Sin resultados')).toBeTruthy()
  click('Excluir Rust')
  expect(screen.getAllByRole('article')).toHaveLength(catalog.length)
  fireEvent.pointerDown(document.body)
  expect(screen.queryByRole('dialog')).toBeNull()
  expect(screen.getByText('Sin Rust')).toBeTruthy()
  expect(screen.getByTitle('Nébula')).toBe(frame)
})

test('el teclado ajusta el catálogo y el doble clic restaura su ancho', () => {
  openLauncher()
  const separator = screen.getByRole('separator', {
    name: 'Ancho del catálogo',
  })
  fireEvent.keyDown(separator, { key: 'ArrowRight' })
  expect(separator.getAttribute('aria-valuenow')).toBe('376')
  fireEvent.doubleClick(separator)
  expect(separator.getAttribute('aria-valuenow')).toBe('360')
})
