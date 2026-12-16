import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import CatalogoCategoria from './paginas/CatalogoCategoria.jsx'
import CatalogoPlan from './paginas/CatalogoPlan.jsx'
import Demo from './paginas/Demo.jsx'
import NoEncontrado from './paginas/NoEncontrado.jsx'
import './styles/base.css'
import './styles/catalogo.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/estandar" replace />} />
        <Route path="/:plan" element={<CatalogoPlan />} />
        <Route path="/:plan/:categoria" element={<CatalogoCategoria />} />
        <Route path="/:plan/:categoria/:tema" element={<Demo />} />
        <Route path="*" element={<NoEncontrado />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
