// @vitest-environment jsdom
import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, expect, test } from 'vitest'
import { App } from './App'

afterEach(cleanup)

test('BuildHub es el encabezado principal de la página', () => {
  render(<App />)

  // El color de Hub separa el nombre en dos nodos de texto.
  const heading = screen.getByRole('heading', {
    level: 1,
    name: /^Build\s?Hub$/,
  })
  expect(heading.textContent).toBe('BuildHub')
})
