import './App.css'
import { Route, Routes } from 'react-router'
import AppLayout from './components/layout/AppLayout'
import BookDetailsPage from './pages/BookDetailsPage'
import HomePage from './pages/HomePage'
import NotFoundPage from './pages/NotFoundPage'
import ShelfPage from './pages/ShelfPage'

function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/estante" element={<ShelfPage />} />
        <Route path="/livro/:workId" element={<BookDetailsPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}

export default App
