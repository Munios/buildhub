import { Link } from 'react-router'
import {
  ArrowUpRight,
  ArrowRight,
  BookOpen,
  Map,
  CodeXml,
  GitCommitHorizontal,
  SlidersHorizontal,
} from 'lucide-react'

export const repo = 'https://github.com/Munios/buildhub'
export const resources = [
  {
    title: 'Repositorio',
    Icon: CodeXml,
    url: repo,
    description: 'Código fuente en GitHub',
    tone: 'violet',
  },
  {
    title: 'Documentación',
    Icon: BookOpen,
    url: repo + '/tree/main/docs',
    description: 'Guías y decisiones técnicas',
    tone: 'blue',
  },
  {
    title: 'Hoja de ruta',
    Icon: Map,
    url: repo + '/blob/main/docs/ROADMAP.md',
    description: 'Próximos hitos del proyecto',
    tone: 'green',
  },
]
const changes = [
  ['3c2a0f9', 'Pruebas de interfaz y controles de calidad'],
  ['c941037', 'Despliegue automático en GitHub Pages'],
  ['0bb3279', 'Primera pantalla de BuildHub'],
]

export function Home() {
  return (
    <>
      <section className="hero">
        <div className="status">
          <i />
          En desarrollo
        </div>
        <h1>
          Build<span>Hub</span>
        </h1>
        <p lang="en">Imagine. Build. Explore.</p>
        <Link className="primary" to="/ajustes">
          <SlidersHorizontal />
          Personalizar
          <ArrowRight />
        </Link>
      </section>
      <h2>Accesos rápidos</h2>
      <div className="links">
        {resources.map(({ title, Icon, url, description, tone }) => (
          <a className="card resource" key={title} href={url}>
            <span className="badge" data-accent={tone}>
              <Icon />
            </span>
            <ArrowUpRight className="external" />
            <strong>{title}</strong>
            <p>{description}</p>
          </a>
        ))}
      </div>
      <h2>Historial de desarrollo</h2>
      <div className="card history">
        {changes.map(([id, title]) => (
          <a key={id} href={repo + '/commit/' + id}>
            <GitCommitHorizontal />
            {title}
            <code>{id}</code>
            <ArrowUpRight />
          </a>
        ))}
      </div>
    </>
  )
}
