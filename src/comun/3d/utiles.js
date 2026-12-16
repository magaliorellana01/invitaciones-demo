import * as THREE from 'three'

export const cl = (x) => Math.min(1, Math.max(0, x))
export const suave = (x) => x * x * (3 - 2 * x)
export const grados = THREE.MathUtils.degToRad

export function textura(lienzo, { color = false } = {}) {
  const t = new THREE.CanvasTexture(lienzo)
  t.colorSpace = color ? THREE.SRGBColorSpace : THREE.NoColorSpace
  t.anisotropy = 8
  return t
}

export const materialesDe = (g) => {
  const out = []
  g.traverse((o) => {
    if (o.material) out.push(...[].concat(o.material))
  })
  return out
}

// Libera geometrías, materiales y texturas de una escena.
export function liberarEscena(escena) {
  escena.traverse((o) => {
    o.geometry?.dispose()
    for (const m of [].concat(o.material ?? [])) {
      for (const v of Object.values(m)) if (v?.isTexture) v.dispose()
      m.dispose()
    }
  })
}
