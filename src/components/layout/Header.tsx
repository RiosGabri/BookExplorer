import { Link } from 'react-router'

function Header() {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link className="site-header__brand" to="/" aria-label="BookExplorer - início">
          <span className="site-header__mark" aria-hidden="true">
            B
          </span>
          <span className="site-header__wordmark">BookExplorer</span>
        </Link>
        <p className="site-header__tagline">
          Descubra histórias. Organize leituras.
        </p>
      </div>
    </header>
  )
}

export default Header
