import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import {
  ArrowLeft,
  ArrowUpRight,
  CircleHelp,
  CodeXml,
  ExternalLink,
  Info,
  Maximize,
  Minimize,
  PanelLeftClose,
  PanelLeftOpen,
  RotateCw,
  X,
} from 'lucide-react'
import { catalog, demoUrl, statuses, type Project } from './catalog'
import { Cover, Library } from './Library'
import './launcher.css'

function Details({ project, close }: { project: Project; close: () => void }) {
  const url = demoUrl(project)
  return (
    <>
      <div className="detail-title">
        <Cover project={project} />
        <div>
          <h2 id="project-name">{project.name}</h2>
          <span className="state" data-status={project.status}>
            {statuses[project.status]}
          </span>
        </div>
        <button aria-label="Cerrar ficha" onClick={close}>
          <X />
        </button>
      </div>
      <p>{project.description}</p>
      <dl>
        <dt>Objetivo</dt>
        <dd>{project.goal}</dd>
        <dt>Cómo se usa</dt>
        <dd>{project.instructions}</dd>
        <dt>Tecnologías</dt>
        <dd>{project.technologies.join(' · ')}</dd>
        <dt>Categoría</dt>
        <dd>{project.category}</dd>
        <dt>Idiomas</dt>
        <dd>{project.languages.join(', ')}</dd>
        <dt>Alcance y limitaciones</dt>
        <dd>{project.limitations}</dd>
        {project.updatedAt && (
          <>
            <dt>Actualización</dt>
            <dd>
              {new Date(project.updatedAt).toLocaleDateString('es', {
                dateStyle: 'long',
                timeZone: 'UTC',
              })}
            </dd>
          </>
        )}
      </dl>
      {project.example && (
        <p>
          Ejemplo interactivo creado con IA para probar el visor de BuildHub.
        </p>
      )}
      {!project.repository && !project.example && (
        <p>Sin repositorio público.</p>
      )}
      {!url && <p>Sin demo disponible.</p>}
      <div className="detail-links">
        {url && (
          <a
            className="secondary"
            target="_blank"
            rel="noopener noreferrer"
            href={url}
          >
            Abrir en otra pestaña <ArrowUpRight />
          </a>
        )}
        {project.repository && (
          <a
            className="secondary"
            target="_blank"
            rel="noopener noreferrer"
            href={project.repository}
          >
            <CodeXml />
            Código
          </a>
        )}
      </div>
    </>
  )
}

function Demo({ url, name }: { url: string; name: string }) {
  const [loading, setLoading] = useState(true)
  const [delayed, setDelayed] = useState(false)
  useEffect(() => {
    if (!loading) return
    const timer = setTimeout(() => setDelayed(true), 10000)
    return () => clearTimeout(timer)
  }, [loading])
  // load también puede dispararse si el destino rechaza la integración.
  return (
    <>
      {loading && (
        <p className="notice" role="status">
          {delayed
            ? 'La aplicación está tardando. Puedes abrirla en otra pestaña.'
            : 'Cargando aplicación…'}
        </p>
      )}
      <iframe
        key={url}
        src={url}
        title={name}
        sandbox="allow-scripts"
        referrerPolicy="no-referrer"
        onLoad={() => setLoading(false)}
      />
    </>
  )
}

export function Launcher({ id }: { id?: string }) {
  const project = catalog.find((p) => p.id === id)
  const url = project && demoUrl(project)
  const [hidden, hide] = useState(false)
  const [browsing, browse] = useState<string>()
  const [reload, restart] = useState(0)
  const [full, setFull] = useState(false)
  const viewer = useRef<HTMLElement>(null)
  const details = useRef<HTMLDialogElement>(null)
  const [expanded, expand] = useState(false)
  const [help, showHelp] = useState(false)

  useEffect(() => {
    function sync() {
      setFull(document.fullscreenElement === viewer.current)
    }
    function escape(event: KeyboardEvent) {
      if (event.key === 'Escape' && !details.current?.open) expand(false)
    }
    document.addEventListener('fullscreenchange', sync)
    document.addEventListener('keydown', escape)
    return () => {
      document.removeEventListener('fullscreenchange', sync)
      document.removeEventListener('keydown', escape)
    }
  }, [])
  async function fullscreen() {
    if (full) await document.exitFullscreen()
    else if (expanded) expand(false)
    else if (document.fullscreenEnabled && viewer.current?.requestFullscreen) {
      try {
        await viewer.current.requestFullscreen()
      } catch {
        expand(true)
      }
    } else expand(true)
  }
  const maximized = full || expanded
  const viewingList = !id || browsing === id
  useEffect(() => {
    if (!viewingList) viewer.current?.focus({ preventScroll: true })
  }, [id, viewingList])
  const screenLabel = maximized
    ? 'Salir de pantalla completa'
    : 'Pantalla completa'
  const toggleLabel = hidden ? 'Mostrar proyectos' : 'Ocultar proyectos'
  return (
    <div
      className="launcher-grid"
      data-hidden={hidden}
      data-browse={viewingList}
    >
      <Library
        active={id}
        onSelect={() => {
          browse(undefined)
          showHelp(false)
        }}
      />
      <section
        ref={viewer}
        tabIndex={-1}
        aria-label="Visor de proyectos"
        className="viewer"
        data-expanded={expanded}
      >
        <div className="viewer-tools">
          {!maximized && (
            <>
              <button
                className="toggle-library"
                title={toggleLabel}
                aria-label={toggleLabel}
                onClick={() => hide(!hidden)}
              >
                {hidden ? <PanelLeftOpen /> : <PanelLeftClose />}
              </button>
              <button
                className="back-library"
                aria-label="Volver a proyectos"
                onClick={() => {
                  browse(id)
                  requestAnimationFrame(() =>
                    (
                      document.querySelector<HTMLElement>(
                        '.entry [aria-current]',
                      ) ?? document.querySelector<HTMLElement>('.filter-toggle')
                    )?.focus(),
                  )
                }}
              >
                <ArrowLeft />
              </button>
            </>
          )}
          <h1>{project?.name ?? 'Visor de proyectos'}</h1>
          {project && (
            <>
              <button
                className="info"
                onClick={() => details.current?.showModal()}
                aria-label="Ver ficha"
                title="Ver ficha"
              >
                <Info />
                <span>Ficha</span>
              </button>
              {url && project.demo?.embeddable && (
                <button
                  title="Recargar aplicación"
                  aria-label="Recargar aplicación"
                  onClick={() => {
                    if (
                      window.confirm(
                        'Al recargar se perderán los cambios sin guardar. ¿Continuar?',
                      )
                    )
                      restart((value) => value + 1)
                  }}
                >
                  <RotateCw />
                </button>
              )}
              {url && (
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Abrir en otra pestaña"
                  title="Abrir en otra pestaña"
                >
                  <ExternalLink />
                </a>
              )}
              {url && project.demo?.embeddable && (
                <button
                  aria-label={screenLabel}
                  title={screenLabel}
                  onClick={fullscreen}
                >
                  {maximized ? <Minimize /> : <Maximize />}
                </button>
              )}
            </>
          )}
        </div>
        {!project ? (
          <div className="welcome">
            <div className="art" aria-hidden="true" />
            <h2>{id ? 'Proyecto no encontrado' : 'Elige un proyecto'}</h2>
            <p>
              {id
                ? 'Este enlace ya no corresponde a un proyecto del catálogo.'
                : 'Selecciona una tarjeta para abrir la aplicación aquí.'}
            </p>
            {id && (
              <Link className="secondary" to="/proyectos">
                Volver a proyectos
              </Link>
            )}
            {!id && hidden && (
              <button className="secondary" onClick={() => hide(false)}>
                Mostrar proyectos
              </button>
            )}
          </div>
        ) : (
          <>
            {url && project.demo?.embeddable ? (
              <Demo
                key={project.id + ':' + reload}
                name={project.name}
                url={url}
              />
            ) : (
              <div className="welcome">
                <Cover project={project} />
                <h2>{url ? 'Apertura externa' : 'Sin demo disponible'}</h2>
                <p>{project.description}</p>
                {url && (
                  <a
                    className="secondary"
                    target="_blank"
                    rel="noopener noreferrer"
                    href={url}
                  >
                    Abrir en otra pestaña <ExternalLink />
                  </a>
                )}
              </div>
            )}
            <div className="viewer-footer">
              <span className="state" data-status={project.status}>
                {statuses[project.status]}
              </span>
              {project.example && <span>Demo de ejemplo</span>}
              {url && project.demo?.embeddable && (
                <button onClick={() => showHelp(!help)} aria-expanded={help}>
                  <CircleHelp />
                  ¿No carga?
                </button>
              )}
            </div>
            {help && url && (
              <p className="notice">
                Algunas aplicaciones bloquean el visor.{' '}
                <a href={url} target="_blank" rel="noopener noreferrer">
                  Abrir en otra pestaña
                </a>
              </p>
            )}
            <dialog
              className="detail"
              ref={details}
              aria-labelledby="project-name"
            >
              <Details
                project={project}
                close={() => details.current?.close()}
              />
            </dialog>
          </>
        )}
      </section>
    </div>
  )
}
