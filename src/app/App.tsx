import { useEffect, useRef, useState } from 'react'
import { HashRouter, Link, useLocation } from 'react-router'
import { Appearance, defaults, themes } from './Appearance'
import { Home, resources } from './Home'
import {
  ArrowUpRight,
  House,
  Menu,
  PanelLeft,
  Settings,
  X,
  LayoutGrid,
} from 'lucide-react'
import { Launcher } from '../features/launcher/Launcher'

const pages = [
  { path: '/', label: 'Inicio', Icon: House },
  { path: '/proyectos', label: 'Proyectos', Icon: LayoutGrid },
  { path: '/ajustes', label: 'Ajustes', Icon: Settings },
]

export function App() {
  return (
    <HashRouter>
      <Layout />
    </HashRouter>
  )
}

function Layout() {
  const { pathname: path } = useLocation()
  const projectRoute = /^\/proyectos(?:\/([a-z0-9-]+))?\/?$/.exec(path)
  const page = pages.find(
    (item) => item.path === (projectRoute ? '/proyectos' : path),
  )
  const title = page?.label ?? 'Página no encontrada'
  const [settings, change] = useState(defaults)
  const normalNavigation = useState(false)
  const launcherNavigation = useState(true)
  const [collapsed, collapse] = projectRoute
    ? launcherNavigation
    : normalNavigation
  const drawer = useRef<HTMLDialogElement>(null)
  const main = useRef<HTMLElement>(null)
  const themeIndex = themes.findIndex((t) => t.value === settings.theme)
  const { Icon: ThemeIcon, label } = themes[themeIndex]
  const next = themes[(themeIndex + 1) % themes.length]

  useEffect(() => {
    document.title = title + ' · BuildHub'
    // Al enfocar un bloque largo, el navegador puede ocultar la cabecera.
    document.documentElement.scrollTop = 0
    main.current?.focus({ preventScroll: true })
  }, [title])

  const navigation = (
    <>
      <Link
        className="brand"
        to="/"
        aria-label="BuildHub"
        onClick={() => drawer.current?.open && drawer.current.close()}
      >
        <img
          src={import.meta.env.BASE_URL + 'buildhub.svg'}
          alt=""
          width="34"
          height="34"
        />
        <span>
          Build<span>Hub</span>
        </span>
      </Link>
      <nav aria-label="Principal">
        {pages.map(({ path, label, Icon }) => (
          <Link
            key={path}
            aria-label={label}
            title={label}
            to={path}
            aria-current={page?.path === path ? 'page' : undefined}
            onClick={() => drawer.current?.open && drawer.current.close()}
          >
            <Icon />
            <span>{label}</span>
          </Link>
        ))}
        <hr />
        <small>Recursos</small>
        {resources.map(({ title, url, Icon }) => (
          <a key={url} href={url} aria-label={title} title={title}>
            <Icon />
            <span>{title}</span>
            <ArrowUpRight className="external" />
          </a>
        ))}
      </nav>
    </>
  )
  return (
    <div
      className="shell"
      data-theme={settings.theme}
      data-density={settings.density}
      data-accent={settings.accent}
      data-collapsed={collapsed}
    >
      <aside>{navigation}</aside>
      <dialog aria-label="Menú" ref={drawer}>
        <button
          aria-label="Cerrar menú"
          onClick={() => drawer.current?.open && drawer.current.close()}
        >
          <X />
        </button>
        {navigation}
      </dialog>
      <div className="workspace">
        <header>
          <button
            className="desktop"
            aria-expanded={!collapsed}
            aria-label={
              collapsed ? 'Expandir barra lateral' : 'Plegar barra lateral'
            }
            onClick={() => collapse(!collapsed)}
          >
            <PanelLeft />
          </button>
          <button
            className="mobile"
            aria-label="Abrir menú"
            onClick={() => drawer.current?.showModal()}
          >
            <Menu />
          </button>
          <strong>{title}</strong>
          <button
            className="theme"
            aria-label={'Tema actual ' + label + '. Cambiar a ' + next.label}
            title={'Cambiar a ' + next.label}
            onClick={() => change({ ...settings, theme: next.value })}
          >
            <ThemeIcon />
            <span>{label}</span>
          </button>
          <Link aria-label="Abrir ajustes" to="/ajustes">
            <Settings />
          </Link>
        </header>
        <main
          tabIndex={-1}
          ref={main}
          className={projectRoute ? 'launcher' : undefined}
        >
          {path === '/' ? (
            <Home />
          ) : projectRoute ? (
            <Launcher id={projectRoute[1]} />
          ) : path === '/ajustes' ? (
            <Appearance settings={settings} change={change} />
          ) : (
            <>
              <h1>{title}</h1>
              <Link className="primary" to="/">
                Volver a Inicio
              </Link>
            </>
          )}
        </main>
      </div>
    </div>
  )
}
