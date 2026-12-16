import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import Categoria from './paginas/Categoria.jsx'
import Demo from './paginas/Demo.jsx'
import NoEncontrado from './paginas/NoEncontrado.jsx'
import './styles/base.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/casamiento/lacre-olivo/estandar" replace />} />
        <Route path="/:categoria/:tema/:plan" element={<Demo />} />
        <Route path="/:categoria" element={<Categoria />} />
        <Route path="*" element={<NoEncontrado />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
