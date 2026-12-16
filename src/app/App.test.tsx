// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, expect, test } from 'vitest'
import { App } from './App'

afterEach(() => {
  cleanup()
  history.replaceState(null, '', '/')
})

test('BuildHub es el encabezado principal de la página', () => {
  render(<App />)

  // El color de Hub separa el nombre en dos nodos de texto.
  const heading = screen.getByRole('heading', {
    level: 1,
    name: /^Build\s?Hub$/,
  })
  expect(heading.textContent).toBe('BuildHub')
})

test('Ajustes aplica las preferencias y permite restaurar los valores iniciales', () => {
  history.replaceState(null, '', '/buildhub/#/ajustes')
  const { container } = render(<App />)
  const shell = container.querySelector<HTMLElement>('.shell')!
  const initial = { theme: 'system', accent: 'violet', density: 'balanced' }
  expect(shell.dataset).toMatchObject(initial)
  for (const name of ['Oscuro', 'Azul', 'Compacta']) {
    fireEvent.click(screen.getByRole('radio', { name }))
  }
  expect(shell.dataset).toMatchObject({
    theme: 'dark',
    accent: 'blue',
    density: 'compact',
  })
  fireEvent.click(screen.getByRole('button', { name: 'Restablecer ajustes' }))
  expect(shell.dataset).toMatchObject(initial)
})

test('una ruta desconocida ofrece un enlace funcional a Inicio', async () => {
  history.replaceState(null, '', '/buildhub/#/desconocida')
  render(<App />)
  fireEvent.click(screen.getByRole('link', { name: 'Volver a Inicio' }))
  await screen.findByRole('heading', { level: 1, name: /^Build\s?Hub$/ })
  expect(location.pathname).toBe('/buildhub/')
  expect(document.activeElement).toBe(screen.getByRole('main'))
})
