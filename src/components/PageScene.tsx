import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import type { TechnicalFigureVariant } from './TechnicalFigure'

/**
 * Small three.js scenes for the page-header orbs, one per page.
 * Each variant builds a distinct object; all share sizing, pointer
 * parallax, off-screen pausing and a static frame for reduced motion.
 */

const INK = new THREE.Color('#16382b')
const GOLD = new THREE.Color('#e8b923')
const GREEN = new THREE.Color('#3a8f4c')
const CORAL = new THREE.Color('#e2572c')

type Built = { group: THREE.Group; update: (t: number, dt: number) => void }

const solid = (color: THREE.Color, opts: Partial<THREE.MeshStandardMaterialParameters> = {}) =>
  new THREE.MeshStandardMaterial({ color, roughness: 0.4, metalness: 0.15, ...opts })
const line = (color: THREE.Color, opacity = 0.6) =>
  new THREE.LineBasicMaterial({ color, transparent: true, opacity })

function segment(a: THREE.Vector3, b: THREE.Vector3, color = INK, opacity = 0.35) {
  return new THREE.Line(new THREE.BufferGeometry().setFromPoints([a, b]), line(color, opacity))
}

function packetAlong(path: THREE.Vector3[], color: THREE.Color, size = 0.07) {
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(size, 12, 12), new THREE.MeshBasicMaterial({ color }))
  const curve = new THREE.CatmullRomCurve3(path)
  return {
    mesh,
    place(u: number) {
      mesh.position.copy(curve.getPointAt(((u % 1) + 1) % 1))
    },
  }
}

/** About: three floating layers (interface, API, data) with requests travelling between them. */
function architecture(): Built {
  const group = new THREE.Group()
  const colors = [GOLD, GREEN, INK]
  const slabs = colors.map((color, i) => {
    const slab = new THREE.Mesh(
      new THREE.BoxGeometry(2.6, 0.16, 1.7),
      solid(color, { transparent: true, opacity: i === 2 ? 0.9 : 0.85 }),
    )
    slab.position.y = 1 - i
    group.add(slab)
    const edges = new THREE.LineSegments(new THREE.EdgesGeometry(slab.geometry), line(INK, 0.5))
    slab.add(edges)
    return slab
  })
  const columns = [-0.8, 0, 0.8].map((x) => {
    group.add(segment(new THREE.Vector3(x, 1, 0), new THREE.Vector3(x, -1, 0), INK, 0.4))
    return packetAlong([new THREE.Vector3(x, 1, 0), new THREE.Vector3(x, -1, 0)], CORAL, 0.07)
  })
  columns.forEach((c) => group.add(c.mesh))
  group.rotation.set(0.45, 0.6, 0)
  return {
    group,
    update(t) {
      group.rotation.y = 0.6 + t * 0.25
      slabs.forEach((s, i) => (s.position.y = 1 - i + Math.sin(t * 1.2 + i) * 0.06))
      columns.forEach((c, i) => c.place(t * 0.45 + i / 3))
    },
  }
}

/** Services: a core block with four service nodes orbiting and linked to it. */
function services(): Built {
  const group = new THREE.Group()
  const core = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.75, 0.75), solid(GOLD))
  core.add(new THREE.LineSegments(new THREE.EdgesGeometry(core.geometry), line(INK, 0.6)))
  group.add(core)
  const ring = new THREE.Mesh(new THREE.TorusGeometry(1.45, 0.012, 8, 120), new THREE.MeshBasicMaterial({ color: INK }))
  ring.rotation.x = Math.PI / 2
  group.add(ring)
  const nodeColors = [GREEN, CORAL, GREEN, INK]
  const nodes = nodeColors.map((color) => {
    const m = new THREE.Mesh(new THREE.IcosahedronGeometry(0.22, 0), solid(color, { flatShading: true }))
    group.add(m)
    return m
  })
  const links = nodes.map(() => {
    const l = new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3()]), line(INK, 0.35))
    group.add(l)
    return l
  })
  group.rotation.x = 0.5
  return {
    group,
    update(t) {
      core.rotation.set(t * 0.5, t * 0.7, 0)
      nodes.forEach((n, i) => {
        const a = t * 0.5 + (i / nodes.length) * Math.PI * 2
        n.position.set(Math.cos(a) * 1.45, Math.sin(t + i) * 0.12, Math.sin(a) * 1.45)
        n.rotation.y = t * 1.2
        links[i].geometry.setFromPoints([new THREE.Vector3(), n.position.clone()])
      })
    },
  }
}

/** Skills: an atom of tools — a core with orbiting electrons on three tilted paths. */
function skills(): Built {
  const group = new THREE.Group()
  const core = new THREE.Mesh(new THREE.IcosahedronGeometry(0.45, 1), solid(GREEN, { flatShading: true }))
  group.add(core)
  const orbits = [0, Math.PI / 3, -Math.PI / 3].map((tilt, i) => {
    const pivot = new THREE.Group()
    pivot.rotation.set(Math.PI / 2.4, tilt, 0)
    const ring = new THREE.Mesh(new THREE.TorusGeometry(1.5, 0.01, 8, 140), new THREE.MeshBasicMaterial({ color: INK, transparent: true, opacity: 0.55 }))
    pivot.add(ring)
    const electron = new THREE.Mesh(new THREE.SphereGeometry(0.13, 16, 16), solid([GOLD, CORAL, GOLD][i]))
    pivot.add(electron)
    group.add(pivot)
    return { electron, speed: 0.9 + i * 0.35, offset: i * 2 }
  })
  return {
    group,
    update(t) {
      core.rotation.set(t * 0.4, t * 0.6, 0)
      group.rotation.y = t * 0.15
      orbits.forEach((o) => {
        const a = t * o.speed + o.offset
        o.electron.position.set(Math.cos(a) * 1.5, Math.sin(a) * 1.5, 0)
      })
    },
  }
}

/** Projects: a fanned stack of project cards drifting in space. */
function projects(): Built {
  const group = new THREE.Group()
  const colors = [GOLD, GREEN, INK, CORAL]
  const cards = colors.map((color, i) => {
    const card = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1, 0.05), solid(color, { metalness: 0.05 }))
    const face = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 0.08), new THREE.MeshBasicMaterial({ color: '#f6f3ec' }))
    face.position.set(0, 0.25, 0.03)
    const face2 = face.clone()
    face2.scale.x = 0.6
    face2.position.set(-0.24, 0.05, 0.03)
    card.add(face, face2)
    card.position.set((i - 1.5) * 0.45, (i - 1.5) * -0.18, i * 0.32 - 0.5)
    card.rotation.set(-0.15, 0.45, 0.05)
    group.add(card)
    return card
  })
  return {
    group,
    update(t) {
      cards.forEach((c, i) => {
        c.position.y = (i - 1.5) * -0.18 + Math.sin(t * 1.1 + i * 0.8) * 0.1
        c.rotation.y = 0.45 + Math.sin(t * 0.6 + i) * 0.12
      })
      group.rotation.y = Math.sin(t * 0.3) * 0.25
    },
  }
}

/** Experience: a rising helix timeline with milestones along it. */
function experience(): Built {
  const group = new THREE.Group()
  const pts: THREE.Vector3[] = []
  for (let i = 0; i <= 120; i++) {
    const u = i / 120
    const a = u * Math.PI * 4
    pts.push(new THREE.Vector3(Math.cos(a) * 0.95, u * 2.6 - 1.3, Math.sin(a) * 0.95))
  }
  const curve = new THREE.CatmullRomCurve3(pts)
  group.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 200, 0.025, 8), new THREE.MeshBasicMaterial({ color: INK })))
  const milestones = [0.08, 0.35, 0.62, 0.9].map((u, i) => {
    const m = new THREE.Mesh(new THREE.SphereGeometry(i === 3 ? 0.17 : 0.13, 18, 18), solid([GREEN, GOLD, CORAL, GOLD][i]))
    m.position.copy(curve.getPointAt(u))
    group.add(m)
    return m
  })
  const spine = segment(new THREE.Vector3(0, -1.4, 0), new THREE.Vector3(0, 1.4, 0), GOLD, 0.8)
  group.add(spine)
  const packet = packetAlong(pts, GOLD, 0.08)
  group.add(packet.mesh)
  return {
    group,
    update(t) {
      group.rotation.y = t * 0.35
      milestones.forEach((m, i) => m.scale.setScalar(1 + Math.sin(t * 2 + i) * 0.12))
      packet.place(t * 0.12)
    },
  }
}

/** YouTube: a floating screen with a play prism. */
function youtube(): Built {
  const group = new THREE.Group()
  const screen = new THREE.Mesh(new THREE.BoxGeometry(2.4, 1.5, 0.12), solid(INK))
  group.add(screen)
  const frame = new THREE.LineSegments(new THREE.EdgesGeometry(screen.geometry), line(GOLD, 0.9))
  screen.add(frame)
  const shape = new THREE.Shape()
  shape.moveTo(-0.28, -0.34)
  shape.lineTo(0.38, 0)
  shape.lineTo(-0.28, 0.34)
  shape.closePath()
  const play = new THREE.Mesh(
    new THREE.ExtrudeGeometry(shape, { depth: 0.18, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 2 }),
    solid(GOLD, { metalness: 0.3 }),
  )
  play.position.z = 0.08
  group.add(play)
  const dots = [GREEN, CORAL, GOLD].map((color) => {
    const d = new THREE.Mesh(new THREE.SphereGeometry(0.09, 14, 14), solid(color))
    group.add(d)
    return d
  })
  return {
    group,
    update(t) {
      group.rotation.y = Math.sin(t * 0.5) * 0.45
      group.rotation.x = Math.sin(t * 0.35) * 0.12
      play.scale.setScalar(1 + Math.sin(t * 2.2) * 0.06)
      dots.forEach((d, i) => {
        const a = t * 0.8 + (i * Math.PI * 2) / 3
        d.position.set(Math.cos(a) * 1.65, Math.sin(a) * 1.05, 0.4)
      })
    },
  }
}

/** Contact: two connected rings with messages travelling between them. */
function contact(): Built {
  const group = new THREE.Group()
  const ringA = new THREE.Mesh(new THREE.TorusGeometry(0.72, 0.09, 16, 80), solid(GREEN))
  const ringB = new THREE.Mesh(new THREE.TorusGeometry(0.72, 0.09, 16, 80), solid(GOLD))
  ringA.position.x = -0.55
  ringB.position.x = 0.55
  ringB.rotation.y = Math.PI / 2
  group.add(ringA, ringB)
  const path = [new THREE.Vector3(-1.6, 0.9, 0), new THREE.Vector3(0, 1.3, 0.3), new THREE.Vector3(1.6, 0.9, 0)]
  const arc = new THREE.Line(new THREE.BufferGeometry().setFromPoints(new THREE.CatmullRomCurve3(path).getPoints(40)), line(INK, 0.45))
  group.add(arc)
  const messages = [0, 0.5].map((o, i) => {
    const p = packetAlong(path, i ? CORAL : INK, 0.08)
    group.add(p.mesh)
    return { p, o }
  })
  return {
    group,
    update(t) {
      group.rotation.y = t * 0.3
      ringA.rotation.z = t * 0.4
      ringB.rotation.x = t * 0.4
      messages.forEach(({ p, o }) => p.place(t * 0.35 + o))
    },
  }
}

const builders: Record<TechnicalFigureVariant, () => Built> = {
  architecture,
  services,
  skills,
  projects,
  experience,
  youtube,
  contact,
}

export default function PageScene({ variant, reducedMotion = false }: { variant: TechnicalFigureVariant; reducedMotion?: boolean }) {
  const hostRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const host = hostRef.current
    if (!host) return
    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' })
    } catch {
      return
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setClearColor(0x000000, 0)
    host.appendChild(renderer.domElement)
    host.classList.add('is-ready')

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 50)
    camera.position.set(0, 0, 6.9)
    scene.add(new THREE.AmbientLight(0xffffff, 1.1))
    const key = new THREE.DirectionalLight(0xfff4dc, 1.6)
    key.position.set(2.5, 3.5, 5)
    scene.add(key)

    const built = builders[variant]()
    const root = new THREE.Group()
    root.add(built.group)
    scene.add(root)

    const resize = () => {
      const w = host.clientWidth
      const h = host.clientHeight
      if (!w || !h) return
      renderer.setSize(w, h, false)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(host)

    const target = { x: 0, y: 0 }
    const onPointer = (e: PointerEvent) => {
      target.x = (e.clientX / window.innerWidth - 0.5) * 0.6
      target.y = (e.clientY / window.innerHeight - 0.5) * 0.4
    }
    if (!reducedMotion) window.addEventListener('pointermove', onPointer, { passive: true })

    let visible = true
    const io = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting))
    io.observe(host)

    const clock = new THREE.Clock()
    let last = 0
    let frame = 0
    const render = () => {
      const t = clock.getElapsedTime()
      const dt = Math.min(t - last, 0.05)
      last = t
      root.rotation.y += (target.x - root.rotation.y) * 0.05
      root.rotation.x += (target.y - root.rotation.x) * 0.05
      built.update(t, dt)
      renderer.render(scene, camera)
    }
    const loop = () => {
      frame = requestAnimationFrame(loop)
      if (visible && !document.hidden) render()
    }
    if (reducedMotion) {
      built.update(1.5, 0)
      renderer.render(scene, camera)
    } else loop()

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', onPointer)
      ro.disconnect()
      io.disconnect()
      scene.traverse((obj) => {
        const mesh = obj as THREE.Mesh
        mesh.geometry?.dispose()
        const mat = mesh.material as THREE.Material | THREE.Material[] | undefined
        if (Array.isArray(mat)) mat.forEach((m) => m.dispose())
        else mat?.dispose()
      })
      renderer.dispose()
      renderer.domElement.remove()
      host.classList.remove('is-ready')
    }
  }, [variant, reducedMotion])

  return <div ref={hostRef} className="page-scene" aria-hidden="true" />
}
