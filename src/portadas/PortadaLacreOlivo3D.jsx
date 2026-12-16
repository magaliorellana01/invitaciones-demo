import { useEffect, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { fechaCorta } from '../utils/fechas.js'
import {
  aleatorio,
  cargarImagen,
  dibujarCinta,
  dibujarFrente,
  dibujarPapel,
  dibujarSello,
  esperarFuentes,
  leerColores,
} from './texturas.js'

const FOV = 30
const DIST = 6
const T = 0.012 // grosor de la tarjeta (alto de la tarjeta = 1)
const CINTA_Y = -0.245
const CINTA_ALTO = 0.075
const CINTA_GROSOR = 0.006
const R_SELLO = 0.088
const MAX_GRADOS = 4

const cl = (x) => Math.min(1, Math.max(0, x))
const suave = (x) => x * x * (3 - 2 * x)
const grados = THREE.MathUtils.degToRad

const esAndroid = () => /Android/i.test(navigator.userAgent)

function textura(lienzo, { color = false } = {}) {
  const t = new THREE.CanvasTexture(lienzo)
  t.colorSpace = color ? THREE.SRGBColorSpace : THREE.NoColorSpace
  t.anisotropy = 8
  return t
}

function geometriaSello() {
  const rand = aleatorio(31)
  const f = Array.from({ length: 4 }, () => rand() * Math.PI * 2)
  const pts = []
  const n = 120
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2
    const r =
      R_SELLO *
      (1 + 0.05 * Math.sin(3 * a + f[0]) + 0.035 * Math.sin(5 * a + f[1]) + 0.022 * Math.sin(8 * a + f[2]) + 0.01 * Math.sin(13 * a + f[3]))
    pts.push(new THREE.Vector2(Math.cos(a) * r, Math.sin(a) * r))
  }
  const forma = new THREE.Shape(pts)
  return new THREE.ExtrudeGeometry(forma, {
    depth: 0.012,
    bevelEnabled: true,
    bevelThickness: 0.008,
    bevelSize: 0.008,
    bevelSegments: 5,
    curveSegments: 1,
    steps: 1,
  })
}

const materialesDe = (g) => {
  const out = []
  g.traverse((o) => {
    if (o.material) out.push(...[].concat(o.material))
  })
  return out
}

function Mundo({ rec, abierta, reducido, onListo }) {
  const { size, invalidate } = useThree()
  const { c, A } = rec

  const par = useRef()
  const bisagra = useRef()
  const sello = useRef()
  const cintaI = useRef()
  const cintaD = useRef()
  const ramas = useRef([])
  const tul = useRef()
  const ini = useRef(null)
  const cuadros = useRef(0)
  const avisado = useRef(false)
  const objetivo = useRef({ x: 0, y: 0 })
  const beta0 = useRef(null)

  const visAlto = 2 * DIST * Math.tan(grados(FOV) / 2)
  const asp = size.width / size.height
  const escala = visAlto * Math.min(0.94, (0.94 * asp) / A)

  // Paralaje: mouse/táctil en todos lados, giroscopio solo en Android
  useEffect(() => {
    if (reducido) return undefined
    const max = grados(MAX_GRADOS)
    const alMover = (e) => {
      objetivo.current.y = (e.clientX / window.innerWidth - 0.5) * 2 * max
      objetivo.current.x = (e.clientY / window.innerHeight - 0.5) * 2 * max
    }
    const alGirar = (e) => {
      if (e.beta == null || e.gamma == null) return
      if (beta0.current == null) beta0.current = e.beta
      objetivo.current.y = THREE.MathUtils.clamp(e.gamma / 30, -1, 1) * max
      objetivo.current.x = THREE.MathUtils.clamp((e.beta - beta0.current) / 30, -1, 1) * max
    }
    window.addEventListener('pointermove', alMover, { passive: true })
    if (esAndroid()) window.addEventListener('deviceorientation', alGirar, { passive: true })
    return () => {
      window.removeEventListener('pointermove', alMover)
      window.removeEventListener('deviceorientation', alGirar)
    }
  }, [reducido])

  const geoSello = rec.geoSello

  useFrame((st, dt) => {
    cuadros.current += 1
    if (reducido && cuadros.current < 3) invalidate()
    if (cuadros.current >= 3 && !avisado.current) {
      avisado.current = true
      onListo()
    }
    const t = st.clock.elapsedTime
    const p = par.current
    if (!reducido) {
      const k = 1 - Math.exp(-dt * 4)
      p.rotation.y += (objetivo.current.y - p.rotation.y) * k
      p.rotation.x += (objetivo.current.x - p.rotation.x) * k
      p.position.y = Math.sin(t * 1.1) * 0.006
      p.rotation.z = Math.sin(t * 0.8) * 0.004
    }
    if (!abierta) return

    if (ini.current == null) {
      ini.current = t
      const todos = [sello.current, cintaI.current, cintaD.current, ...ramas.current, tul.current]
      for (const g of todos) {
        if (!g) continue
        for (const m of materialesDe(g)) {
          m.transparent = true
          m.alphaTest = 0
          m.needsUpdate = true
        }
      }
    }
    const s = t - ini.current
    const opacidad = (g, o) => {
      if (!g) return
      for (const m of materialesDe(g)) m.opacity = o
      g.visible = o > 0.01
    }

    // 0–0,7 s: el sello se despega
    const ps = suave(cl(s / 0.7))
    sello.current.position.z = T / 2 + CINTA_GROSOR + 0.008 + ps * 0.9
    sello.current.rotation.z = ps * 0.7
    sello.current.rotation.x = ps * 0.35
    opacidad(sello.current, 1 - ps)

    // 0,3–1 s: las dos mitades de la cinta se deslizan y se desvanecen
    const pc = suave(cl((s - 0.3) / 0.7))
    cintaI.current.position.x = -pc * A * 0.75
    cintaD.current.position.x = pc * A * 0.75
    opacidad(cintaI.current, 1 - pc)
    opacidad(cintaD.current, 1 - pc)

    // 0,8–2 s: la tarjeta se abre con bisagra a la izquierda; las ramas se alejan
    const pt = suave(cl((s - 0.8) / 1.2))
    bisagra.current.rotation.y = -pt * grados(110)
    ramas.current.forEach((g) => {
      if (!g) return
      const d = g.userData.dir
      g.position.x = g.userData.x0 + d[0] * pt * 0.7
      g.position.y = g.userData.y0 + d[1] * pt * 0.7
      opacidad(g, 1 - pt)
    })
    opacidad(tul.current, 0.7 * (1 - pt))
  })

  return (
    <>
      <color attach="background" args={[c.fondo2]} />
      <hemisphereLight args={[c.fondo, c.beige, 0.9]} />
      <directionalLight
        color={c.fondo}
        position={[-1.6, 2.6, 3.2]}
        intensity={2.4}
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-radius={5}
        shadow-bias={-0.0004}
        shadow-normalBias={0.01}
        shadow-camera-left={-2}
        shadow-camera-right={2}
        shadow-camera-top={2}
        shadow-camera-bottom={-2}
        shadow-camera-near={0.5}
        shadow-camera-far={10}
      />
      <group ref={par}>
        <group scale={escala}>
          {/* Tarjeta con bisagra en el borde izquierdo */}
          <group ref={bisagra} position={[-A / 2, 0, 0]}>
            <mesh position={[A / 2, 0, 0]} castShadow receiveShadow>
              <boxGeometry args={[A, 1, T]} />
              <meshStandardMaterial attach="material-0" map={rec.dorso} roughness={0.95} />
              <meshStandardMaterial attach="material-1" map={rec.dorso} roughness={0.95} />
              <meshStandardMaterial attach="material-2" map={rec.dorso} roughness={0.95} />
              <meshStandardMaterial attach="material-3" map={rec.dorso} roughness={0.95} />
              <meshStandardMaterial
                attach="material-4"
                map={rec.frente.color}
                bumpMap={rec.frente.bump}
                bumpScale={1.5}
                roughnessMap={rec.frente.rm}
                metalnessMap={rec.frente.rm}
                roughness={1}
                metalness={1}
              />
              <meshStandardMaterial attach="material-5" map={rec.dorso} roughness={0.95} />
            </mesh>
          </group>

          {/* Cinta de satén, en dos mitades que se tocan en el centro */}
          <group position={[0, CINTA_Y, T / 2 + CINTA_GROSOR / 2]} rotation={[0, 0, 0.045]}>
            {[-1, 1].map((lado) => (
              <group key={lado} ref={lado < 0 ? cintaI : cintaD}>
                <mesh position={[(lado * (A / 2 + 0.02)) / 2, 0, 0]} castShadow receiveShadow>
                  <boxGeometry args={[A / 2 + 0.02, CINTA_ALTO, CINTA_GROSOR]} />
                  <meshPhysicalMaterial
                    map={rec.cinta}
                    roughness={0.3}
                    metalness={0}
                    sheen={1}
                    sheenRoughness={0.35}
                    sheenColor={c.textoClaro}
                    anisotropy={0.5}
                  />
                </mesh>
              </group>
            ))}
          </group>

          {/* Sello de lacre */}
          <group ref={sello} position={[0, CINTA_Y, T / 2 + CINTA_GROSOR + 0.008]}>
            <mesh geometry={geoSello} castShadow receiveShadow>
              <meshPhysicalMaterial
                attach="material-0"
                color={c.olivaOscuro}
                roughness={0.5}
                metalness={0}
                clearcoat={0.35}
                clearcoatRoughness={0.4}
                bumpMap={rec.selloBump}
                bumpScale={2.5}
              />
              <meshPhysicalMaterial
                attach="material-1"
                color={c.olivaOscuro}
                roughness={0.45}
                clearcoat={0.3}
                clearcoatRoughness={0.4}
              />
            </mesh>
          </group>

          {/* Ramas en las esquinas, a distintas profundidades */}
          {rec.ramas.map((r, i) => {
            const [ex, ey] = r.esq
            const ancho = A * r.ancho
            const alto = ancho * r.relacion
            const x0 = ex * (A / 2 - ancho * r.entra)
            const y0 = ey * (0.5 - alto * r.entra)
            return (
              <group
                key={r.nombre}
                ref={(g) => {
                  ramas.current[i] = g
                  if (g) g.userData = { x0, y0, dir: [ex, ey] }
                }}
                position={[x0, y0, r.z]}
                rotation={[0, 0, r.rot]}
              >
                <mesh castShadow={r.z > 0}>
                  <planeGeometry args={[ancho, alto]} />
                  <meshStandardMaterial map={r.tex} alphaTest={0.4} side={THREE.DoubleSide} roughness={0.9} />
                </mesh>
              </group>
            )
          })}

          {rec.tul && (
            <group ref={tul} position={[A * 0.12, 0.3, 0.09]} rotation={[0, 0, grados(24)]}>
              <mesh>
                <planeGeometry args={[A * 0.9, A * 0.9 * rec.tul.relacion]} />
                <meshBasicMaterial map={rec.tul.tex} transparent opacity={0.7} depthWrite={false} />
              </mesh>
            </group>
          )}
        </group>
      </group>
    </>
  )
}

export default function PortadaLacreOlivo3D({ evento, tema, abierta, reducido, onListo, onError }) {
  const ref = useRef(null)
  const [rec, setRec] = useState(null)
  const entorno = useRef([])

  useEffect(() => {
    let cancelado = false
    const liberables = []
    ;(async () => {
      try {
        const c = leerColores(ref.current)
        await esperarFuentes(c)
        const nombresRama = ['rama-1', 'rama-2', 'rama-3']
        const [imgPapel, imgTul, ...imgRamas] = await Promise.all([
          cargarImagen(tema.assets.papel),
          cargarImagen(tema.assets.tul),
          ...nombresRama.map((n) => cargarImagen(tema.assets[n])),
        ])
        if (cancelado) return

        const caja = ref.current.getBoundingClientRect()
        const A = THREE.MathUtils.clamp(caja.width / caja.height, 0.4, 0.8)
        const H = 2048
        const W = Math.round(H * A)
        const conector = tema.textos.conector
        const fecha = fechaCorta(evento.fecha)

        const f = dibujarFrente({ papel: imgPapel, c, evento, conector, fecha, W, H })
        const frente = {
          color: textura(f.color, { color: true }),
          bump: textura(f.bump),
          rm: textura(f.rm),
        }
        const lDorso = document.createElement('canvas')
        lDorso.width = lDorso.height = 1024
        dibujarPapel(lDorso.getContext('2d'), 1024, 1024, imgPapel, c, 19)
        const dorso = textura(lDorso, { color: true })

        const s = dibujarSello(c, evento)
        const selloBump = textura(s.lienzo)
        selloBump.wrapS = selloBump.wrapT = THREE.ClampToEdgeWrapping
        // Los UV de la cara superior del extruido son las coordenadas de la forma
        selloBump.repeat.set(1 / (2 * R_SELLO * (s.S / 2 / s.rho)), 1 / (2 * R_SELLO * (s.S / 2 / s.rho)))
        selloBump.offset.set(0.5, 0.5)
        const geoSello = geometriaSello()

        const cinta = textura(dibujarCinta(c), { color: true })

        const confRamas = [
          { esq: [-1, 1], z: 0.06, ancho: 0.62, entra: 0.18, rot: 0 },
          { esq: [1, -1], z: 0.05, ancho: 0.62, entra: 0.18, rot: Math.PI },
          { esq: [-1, 1], z: -0.03, ancho: 0.75, entra: 0, rot: 0.15 },
        ]
        const ramas = []
        imgRamas.forEach((img, i) => {
          if (!img) return
          const tex = new THREE.Texture(img)
          tex.colorSpace = THREE.SRGBColorSpace
          tex.anisotropy = 8
          tex.needsUpdate = true
          liberables.push(tex)
          ramas.push({ ...confRamas[i], nombre: nombresRama[i], tex, relacion: img.naturalHeight / img.naturalWidth })
        })
        let tul = null
        if (imgTul) {
          const tex = new THREE.Texture(imgTul)
          tex.colorSpace = THREE.SRGBColorSpace
          tex.needsUpdate = true
          liberables.push(tex)
          tul = { tex, relacion: imgTul.naturalHeight / imgTul.naturalWidth }
        }

        liberables.push(frente.color, frente.bump, frente.rm, dorso, selloBump, cinta, geoSello)
        setRec({ c, A, frente, dorso, selloBump, geoSello, cinta, ramas, tul })
      } catch (e) {
        if (!cancelado) onError(e)
      }
    })()
    return () => {
      cancelado = true
      liberables.forEach((o) => o.dispose())
    }
  }, [evento, tema, onError])

  useEffect(() => {
    const e = entorno
    return () => e.current.forEach((o) => o.dispose())
  }, [])

  return (
    <div ref={ref} className="portada__canvas" aria-hidden="true">
      {rec && (
        <Canvas
          dpr={[1, 2]}
          shadows="percentage"
          frameloop={reducido ? 'demand' : 'always'}
          camera={{ fov: FOV, position: [0, 0, DIST], near: 0.1, far: 20 }}
          gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping, outputColorSpace: THREE.SRGBColorSpace }}
          onCreated={({ gl, scene }) => {
            // Entorno procedural (sin descargas) para que foil, cinta y lacre reflejen luz
            const sala = new RoomEnvironment()
            const pmrem = new THREE.PMREMGenerator(gl)
            const rt = pmrem.fromScene(sala, 0.04)
            scene.environment = rt.texture
            scene.environmentIntensity = 0.45
            gl.toneMappingExposure = 1.35
            entorno.current = [rt, pmrem, sala]
            gl.domElement.addEventListener('webglcontextlost', (e) => {
              e.preventDefault()
              onError(new Error('WebGL: contexto perdido'))
            })
          }}
        >
          <Mundo rec={rec} abierta={abierta} reducido={reducido} onListo={onListo} />
        </Canvas>
      )}
    </div>
  )
}
