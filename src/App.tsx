import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import SystemPage from './pages/SystemPage'
import './styles/global.css'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/system/:id" element={<SystemPage />} />
      </Routes>
    </BrowserRouter>
  )
}
