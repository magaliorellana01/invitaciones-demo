import { useEffect, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { fechaCorta } from '../../logica/fechas.js'
import { cargarImagen, esperarFuentes, lienzo } from '../../comun/3d/canvas.js'
import { dibujarPapel } from '../../comun/3d/papel.js'
import { dibujarCinta } from '../../comun/3d/cinta.js'
import { geometriaLacre } from '../../comun/3d/geometriaLacre.js'
import { useParalaje } from '../../comun/3d/useParalaje.js'
import { cl, grados, liberarEscena, materialesDe, suave, textura } from '../../comun/3d/utiles.js'
import { CINTA_ALTO, CINTA_Y as CINTA_Y_ARRIBA, GRADOS_TAPA, LADO_SELLO, RAMAS, T_CINTA, T_SELLO, T_TAPA } from './composicion.js'
import { dibujarFrente, dibujarSello, fuentesDelTema, leerColores } from './texturas.js'

const FOV = 30
const DIST = 6
const T = 0.012 // grosor de la tarjeta (alto de la tarjeta = 1)
const CINTA_Y = 0.5 - CINTA_Y_ARRIBA
const CINTA_GROSOR = 0.006
const R_SELLO = 0.088
const MAX_GRADOS = 4

const MAX_TEXTURA = 2048
// Luces blancas y moderadas: con sRGB en salida y sin tone mapping, el papel se ve como en la imagen original
const LUZ_HEMI = 1
const LUZ_DIRECTA = 1.4
const LUZ_ENTORNO = 0.25

function texturaImagen(img) {
  const t = new THREE.Texture(img)
  t.colorSpace = THREE.SRGBColorSpace
  t.anisotropy = 8
  t.needsUpdate = true
  return t
}

// Sombra suave y difusa del sello (color del tema, con transparencia)
function dibujarSombraSello(c) {
  const S = 256
  const k = lienzo(S, S)
  const ctx = k.getContext('2d')
  ctx.shadowColor = c.texto
  ctx.shadowBlur = 36
  ctx.shadowOffsetX = S * 2
  ctx.fillStyle = c.texto
  ctx.globalAlpha = 0.55
  ctx.beginPath()
  ctx.arc(S / 2 - S * 2, S / 2, S * 0.2, 0, Math.PI * 2)
  ctx.fill()
  return k
}

function Mundo({ rec, abierta, reducido, onListo }) {
  const { size, invalidate } = useThree()
  const { c, A } = rec

  const par = useRef()
  const bisagra = useRef()
  const sello = useRef()
  const selloSombra = useRef()
  const cintaI = useRef()
  const cintaD = useRef()
  const ramas = useRef([])
  const tul = useRef()
  const ini = useRef(null)
  const cuadros = useRef(0)
  const avisado = useRef(false)
  const objetivo = useParalaje({ activo: !reducido, maxGrados: MAX_GRADOS })

  const visAlto = 2 * DIST * Math.tan(grados(FOV) / 2)
  const asp = size.width / size.height
  const escala = visAlto * Math.min(0.94, (0.94 * asp) / A)

  const geoSello = rec.geoSello

  useFrame((st, dt) => {
    cuadros.current += 1
    if (reducido && cuadros.current < 3) invalidate()
    if (cuadros.current >= 2 && !avisado.current) {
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
      const todos = [sello.current, selloSombra.current, cintaI.current, cintaD.current, ...ramas.current, tul.current]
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
    const ps = suave(cl((s - T_SELLO[0]) / (T_SELLO[1] - T_SELLO[0])))
    sello.current.position.z = T / 2 + CINTA_GROSOR + 0.008 + ps * 0.9
    sello.current.rotation.z = ps * 0.7
    sello.current.rotation.x = ps * 0.35
    opacidad(sello.current, 1 - ps)
    if (selloSombra.current) {
      selloSombra.current.scale.setScalar(1 + ps * 0.8)
      opacidad(selloSombra.current, 1 - ps)
    }

    // 0,3–1 s: las dos mitades de la cinta se deslizan y se desvanecen
    const pc = suave(cl((s - T_CINTA[0]) / (T_CINTA[1] - T_CINTA[0])))
    cintaI.current.position.x = -pc * A * 0.75
    cintaD.current.position.x = pc * A * 0.75
    opacidad(cintaI.current, 1 - pc)
    opacidad(cintaD.current, 1 - pc)

    // 0,8–2 s: la tarjeta se abre con bisagra a la izquierda; las ramas se alejan
    const pt = suave(cl((s - T_TAPA[0]) / (T_TAPA[1] - T_TAPA[0])))
    bisagra.current.rotation.y = -pt * grados(GRADOS_TAPA)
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
      <hemisphereLight args={['white', 'white', LUZ_HEMI]} />
      <directionalLight
        color="white"
        position={[-1.6, 2.6, 3.2]}
        intensity={LUZ_DIRECTA}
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

          {/* Sello de lacre: imagen con sombra suave sobre la tarjeta, o procedural con relieve */}
          {rec.selloImg ? (
            <>
              <group ref={selloSombra} position={[0.012, CINTA_Y - 0.016, T / 2 + CINTA_GROSOR + 0.002]}>
                <mesh>
                  <planeGeometry args={[LADO_SELLO * 1.5, LADO_SELLO * 1.5]} />
                  <meshBasicMaterial map={rec.selloImg.sombra} transparent depthWrite={false} />
                </mesh>
              </group>
              <group ref={sello} position={[0, CINTA_Y, T / 2 + CINTA_GROSOR + 0.008]}>
                <mesh>
                  <planeGeometry args={[LADO_SELLO, LADO_SELLO]} />
                  <meshBasicMaterial map={rec.selloImg.tex} transparent alphaTest={0.05} toneMapped={false} />
                </mesh>
              </group>
            </>
          ) : (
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
          )}

          {/* Ramas en las esquinas, a distintas profundidades */}
          {rec.ramas.map((r, i) => {
            const [ex, ey] = r.esq
            const ancho = A * r.ancho
            const alto = ancho * r.relacion
            const x0 = ex * (A / 2 - r.cx * A)
            const y0 = ey * (0.5 - r.cy)
            return (
              <group
                key={r.nombre}
                ref={(g) => {
                  ramas.current[i] = g
                  if (g) g.userData = { x0, y0, dir: [ex, ey] }
                }}
                position={[x0, y0, r.z]}
                rotation={[0, 0, grados(r.rot)]}
              >
                <mesh scale={[r.espejo ? -1 : 1, 1, 1]} castShadow={r.z > 0}>
                  <planeGeometry args={[ancho, alto]} />
                  <meshBasicMaterial map={r.tex} transparent alphaTest={0.3} side={THREE.DoubleSide} toneMapped={false} />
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

export default function Portada3D({ evento, tema, abierta, detenido, reducido, dprMax, onListo, onError }) {
  const ref = useRef(null)
  const [rec, setRec] = useState(null)
  const entorno = useRef([])
  const render = useRef(null)

  useEffect(() => {
    let cancelado = false
    const liberables = []
    ;(async () => {
      try {
        const c = leerColores(ref.current)
        await esperarFuentes(fuentesDelTema(c))
        const imagenes = await Promise.all([
          cargarImagen(tema.assets.papel),
          cargarImagen(tema.assets.tul),
          cargarImagen(tema.assets.sello),
          cargarImagen(tema.assets.cinta),
          ...RAMAS.map((r) => cargarImagen(tema.assets[r.nombre])),
        ])
        if (cancelado) return
        const [imgPapel, imgTul, imgSello, imgCinta, ...imgRamas] = imagenes

        const caja = ref.current.getBoundingClientRect()
        const A = THREE.MathUtils.clamp(caja.width / caja.height, 0.4, 0.8)
        const H = MAX_TEXTURA
        const W = Math.round(H * A)
        const conector = tema.textos.conector
        const fecha = fechaCorta(evento.fecha)

        const f = dibujarFrente({ papel: imgPapel, c, evento, conector, fecha, W, H })
        const frente = {
          color: textura(f.color, { color: true }),
          bump: textura(f.bump),
          rm: textura(f.rm),
        }
        const lDorso = lienzo(1024, 1024)
        dibujarPapel(lDorso.getContext('2d'), 1024, 1024, imgPapel, c, 19)
        const dorso = textura(lDorso, { color: true })

        // Sello: imagen (por defecto) o procedural con relieve
        const usarImagen = tema.sello3D !== 'procedural' && imgSello
        let selloImg = null
        let selloBump = null
        let geoSello = null
        if (usarImagen) {
          const tex = texturaImagen(imgSello)
          selloImg = { tex, sombra: textura(dibujarSombraSello(c), { color: true }) }
          liberables.push(tex, selloImg.sombra)
        } else {
          const s = dibujarSello(c, evento)
          selloBump = textura(s.lienzo)
          selloBump.wrapS = selloBump.wrapT = THREE.ClampToEdgeWrapping
          // Los UV de la cara superior del extruido son las coordenadas de la forma
          selloBump.repeat.set(1 / (2 * R_SELLO * (s.S / 2 / s.rho)), 1 / (2 * R_SELLO * (s.S / 2 / s.rho)))
          selloBump.offset.set(0.5, 0.5)
          geoSello = geometriaLacre(R_SELLO)
          liberables.push(selloBump, geoSello)
        }

        let cinta
        if (imgCinta) {
          cinta = texturaImagen(imgCinta)
        } else {
          cinta = textura(dibujarCinta(c), { color: true })
        }

        const ramas = []
        imgRamas.forEach((img, i) => {
          if (!img) return
          const tex = texturaImagen(img)
          liberables.push(tex)
          ramas.push({ ...RAMAS[i], tex, relacion: img.naturalHeight / img.naturalWidth })
        })
        let tul = null
        if (imgTul) {
          const tex = texturaImagen(imgTul)
          liberables.push(tex)
          tul = { tex, relacion: imgTul.naturalHeight / imgTul.naturalWidth }
        }

        liberables.push(frente.color, frente.bump, frente.rm, dorso, cinta)
        setRec({ c, A, frente, dorso, selloImg, selloBump, geoSello, cinta, ramas, tul })
      } catch (e) {
        if (!cancelado) onError(e)
      }
    })()
    return () => {
      cancelado = true
      liberables.forEach((o) => o.dispose())
    }
  }, [evento, tema, onError])

  // Al desmontar (la portada ya se abrió): se libera todo lo de la GPU
  useEffect(() => {
    const e = entorno
    const r = render
    return () => {
      if (r.current) {
        liberarEscena(r.current.scene)
        r.current.gl.dispose()
        r.current.gl.forceContextLoss()
      }
      e.current.forEach((o) => o.dispose())
    }
  }, [])

  return (
    <div ref={ref} className="lo-portada__canvas" aria-hidden="true">
      {rec && (
        <Canvas
          dpr={[1, dprMax]}
          shadows="percentage"
          frameloop={detenido ? 'never' : reducido ? 'demand' : 'always'}
          camera={{ fov: FOV, position: [0, 0, DIST], near: 0.1, far: 20 }}
          gl={{ antialias: true, toneMapping: THREE.NoToneMapping, outputColorSpace: THREE.SRGBColorSpace }}
          onCreated={({ gl, scene }) => {
            // Entorno procedural (sin descargas) para que foil, cinta y lacre reflejen luz
            const sala = new RoomEnvironment()
            const pmrem = new THREE.PMREMGenerator(gl)
            const rt = pmrem.fromScene(sala, 0.04)
            scene.environment = rt.texture
            scene.environmentIntensity = LUZ_ENTORNO
            gl.toneMappingExposure = 1
            entorno.current = [rt, pmrem, sala]
            render.current = { gl, scene }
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
