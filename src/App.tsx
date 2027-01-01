import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import TodoPage from './pages/TodoPage'
import AboutPage from './pages/AboutPage'
import FetchPage from './pages/FetchPage'

function App() {
  return (
    <BrowserRouter>
      <div className="mx-auto max-w-xl p-6">
        <nav className="mb-6 flex gap-4">
          <Link to="/" className="font-medium text-gray-600 hover:text-primary">
            待办
          </Link>
          <Link to="/about" className="font-medium text-gray-600 hover:text-primary">
            关于
          </Link>
          <Link to="/fetch" className="font-medium text-gray-600 hover:text-primary">
            联网待办
          </Link>
        </nav>

        <Routes>
          <Route path="/" element={<TodoPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/fetch" element={<FetchPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App
