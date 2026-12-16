function NotFoundPage() {
  return (
    <div className="app-shell">
      <section className="welcome" aria-labelledby="not-found-title">
        <p className="eyebrow">ERRO 404</p>
        <h1 id="not-found-title">Página não encontrada</h1>
        <p className="intro">
          O endereço acessado não corresponde a uma página do BookExplorer.
        </p>
      </section>
    </div>
  )
}

export default NotFoundPage
