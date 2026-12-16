import { Outlet } from 'react-router'
import Header from './Header'
import Navigation from './Navigation'

function AppLayout() {
  return (
    <div className="app-layout">
      <Header />
      <div className="app-layout__body">
        <Navigation />
        <main className="app-layout__main">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default AppLayout
