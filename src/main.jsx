import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import Demo from './paginas/Demo.jsx'
import NoEncontrado from './paginas/NoEncontrado.jsx'
import './styles/base.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/demo/lacre-olivo/estandar" replace />} />
        <Route path="/demo/:tema/:plan" element={<Demo />} />
        <Route path="*" element={<NoEncontrado />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
