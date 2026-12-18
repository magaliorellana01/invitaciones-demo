import { DIMENSIONES, MARGEN_SOMBRA, OVALO } from '../composicion.js'

// Recorte con su sombra (assets/<nombre>-sombra.webp, que mide el recorte + un margen por lado). Va dentro de un contenedor
// posicionado; children se dibuja entre la sombra y el recorte (la foto dentro del marco ovalado).
export function Recorte({ recorte, assets, children, diferida = false }) {
  const dim = DIMENSIONES[recorte]
  const m = MARGEN_SOMBRA[recorte] ?? MARGEN_SOMBRA.default
  const imagen = assets[recorte]
  const sombra = assets[`${recorte}Sombra`]
  if (!imagen) return null
  return (
    <>
      {sombra && (
        <img
          className="eb-obj__sombra"
          src={sombra}
          alt=""
          width={dim[0] + 2 * m}
          height={dim[1] + 2 * m}
          style={{ left: `${(-m / dim[0]) * 100}%`, top: `${(-m / dim[1]) * 100}%`, width: `${((dim[0] + 2 * m) / dim[0]) * 100}%` }}
          loading={diferida ? 'lazy' : undefined}
          decoding="async"
        />
      )}
      {children}
      <img className="eb-obj__img" src={imagen} alt="" width={dim[0]} height={dim[1]} loading={diferida ? 'lazy' : undefined} decoding="async" />
    </>
  )
}

// Adorno de sección: objeto del collage sin texto, decorativo (aria-hidden, sin foco). Su posición, ancho y rotación van por CSS
// (clase propia en secciones/base.css); recorte: nombre del asset.
export default function Adorno({ recorte, assets, clase = '', foto = false }) {
  if (!assets[recorte]) return null
  return (
    <span className={`eb-adorno ${clase}`} data-aparece aria-hidden="true">
      <Recorte recorte={recorte} assets={assets} diferida>
        {foto && assets.fotoCorriendo && (
          <img
            className="eb-oval-foto"
            src={assets.fotoCorriendo}
            alt=""
            width="522"
            height="690"
            style={{ left: `${OVALO.x}%`, top: `${OVALO.y}%`, width: `${OVALO.ancho}%`, height: `${OVALO.alto}%` }}
            loading="lazy"
            decoding="async"
          />
        )}
      </Recorte>
    </span>
  )
}
