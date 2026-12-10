import './App.css'
import { Route, Routes } from 'react-router'
import BookDetailsPage from './pages/BookDetailsPage'
import HomePage from './pages/HomePage'
import NotFoundPage from './pages/NotFoundPage'
import ShelfPage from './pages/ShelfPage'

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/estante" element={<ShelfPage />} />
      <Route path="/livro/:workId" element={<BookDetailsPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}

export default App
