export function App() {
  return (
    <main>
      <div className="brand">
        <img
          className="brand-mark"
          src={`${import.meta.env.BASE_URL}buildhub.svg`}
          width="160"
          height="160"
          alt=""
        />
        <h1>
          Build<span>Hub</span>
        </h1>
        <p className="tagline" lang="en">
          Imagine. Build. Explore.
        </p>
      </div>
      <p className="status">En desarrollo</p>
    </main>
  )
}
