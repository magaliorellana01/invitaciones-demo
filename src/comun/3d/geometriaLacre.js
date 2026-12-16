import * as THREE from 'three'
import { aleatorio } from './canvas.js'

// Sello de lacre: disco de borde irregular (perturbaciones suaves) con bisel.
// Cara superior = material 0, laterales = material 1.
export function geometriaLacre(radio, semilla = 31) {
  const rand = aleatorio(semilla)
  const f = Array.from({ length: 4 }, () => rand() * Math.PI * 2)
  const pts = []
  const n = 120
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2
    const r =
      radio *
      (1 + 0.05 * Math.sin(3 * a + f[0]) + 0.035 * Math.sin(5 * a + f[1]) + 0.022 * Math.sin(8 * a + f[2]) + 0.01 * Math.sin(13 * a + f[3]))
    pts.push(new THREE.Vector2(Math.cos(a) * r, Math.sin(a) * r))
  }
  return new THREE.ExtrudeGeometry(new THREE.Shape(pts), {
    depth: 0.012,
    bevelEnabled: true,
    bevelThickness: 0.008,
    bevelSize: 0.008,
    bevelSegments: 5,
    curveSegments: 1,
    steps: 1,
  })
}
