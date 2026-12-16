import { Link, useLocation } from 'react-router'

function Navigation() {
  const { pathname } = useLocation()
  const isExploring = pathname === '/' || pathname.startsWith('/livro/')
  const isShelf = pathname === '/estante'

  return (
    <nav className="primary-navigation" aria-label="Navegação principal">
      <Link
        className={`primary-navigation__link${isExploring ? ' is-active' : ''}`}
        to="/"
        aria-current={isExploring ? 'page' : undefined}
      >
        Explorar
      </Link>
      <Link
        className={`primary-navigation__link${isShelf ? ' is-active' : ''}`}
        to="/estante"
        aria-current={isShelf ? 'page' : undefined}
      >
        Minha estante
      </Link>
    </nav>
  )
}

export default Navigation
