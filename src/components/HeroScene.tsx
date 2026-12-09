import { useEffect, useRef } from 'react'
import * as THREE from 'three'

/**
 * A lightweight three.js scene that orbits the hero portrait:
 * a wireframe "system" globe with glowing nodes, data packets travelling
 * along its edges, and kente-coloured blocks circling on a tilted ring.
 * Loaded lazily, paused when off-screen, and static for reduced motion.
 */
export default function HeroScene({ reducedMotion = false }: { reducedMotion?: boolean }) {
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
    renderer.domElement.setAttribute('aria-hidden', 'true')
    host.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100)
    camera.position.set(0, 0, 10)

    const gold = new THREE.Color('#e8b923')
    const green = new THREE.Color('#4fbf6a')
    const coral = new THREE.Color('#e2572c')
    const cream = new THREE.Color('#f6f3ec')

    const root = new THREE.Group()
    scene.add(root)

    // Wireframe globe
    const globeGeo = new THREE.IcosahedronGeometry(2.75, 1)
    const edges = new THREE.EdgesGeometry(globeGeo)
    const globe = new THREE.LineSegments(
      edges,
      new THREE.LineBasicMaterial({ color: gold, transparent: true, opacity: 0.42 }),
    )
    root.add(globe)

    // Nodes on unique vertices
    const pos = globeGeo.getAttribute('position')
    const seen = new Map<string, THREE.Vector3>()
    for (let i = 0; i < pos.count; i++) {
      const v = new THREE.Vector3().fromBufferAttribute(pos, i)
      seen.set(`${v.x.toFixed(3)},${v.y.toFixed(3)},${v.z.toFixed(3)}`, v)
    }
    const vertices = [...seen.values()]
    const nodeGeo = new THREE.SphereGeometry(0.058, 16, 16)
    const nodeMatA = new THREE.MeshBasicMaterial({ color: green })
    const nodeMatB = new THREE.MeshBasicMaterial({ color: gold })
    vertices.forEach((v, i) => {
      const node = new THREE.Mesh(nodeGeo, i % 3 === 0 ? nodeMatB : nodeMatA)
      node.position.copy(v)
      globe.add(node)
    })

    // Data packets travelling along edges
    const edgePos = edges.getAttribute('position')
    const edgeCount = edgePos.count / 2
    const packetGeo = new THREE.SphereGeometry(0.06, 12, 12)
    const packets = Array.from({ length: 14 }, (_, i) => {
      const mesh = new THREE.Mesh(
        packetGeo,
        new THREE.MeshBasicMaterial({ color: i % 2 ? cream : gold, transparent: true, opacity: 0.95 }),
      )
      globe.add(mesh)
      return { mesh, edge: (i * 7) % edgeCount, t: Math.random(), speed: 0.35 + Math.random() * 0.5 }
    })
    const a = new THREE.Vector3()
    const b = new THREE.Vector3()

    // Tilted ring with kente blocks
    const ring = new THREE.Group()
    ring.rotation.set(1.15, 0.2, -0.35)
    root.add(ring)
    const ringLine = new THREE.Mesh(
      new THREE.TorusGeometry(3.3, 0.008, 8, 160),
      new THREE.MeshBasicMaterial({ color: gold, transparent: true, opacity: 0.55 }),
    )
    ring.add(ringLine)

    scene.add(new THREE.AmbientLight(0xffffff, 0.75))
    const key = new THREE.DirectionalLight(0xfff3d6, 1.6)
    key.position.set(3, 4, 6)
    scene.add(key)

    const blockColors = [gold, green, coral, gold, cream, green, coral, gold, green, coral]
    const blocks = blockColors.map((color, i) => {
      const size = i % 3 === 0 ? 0.3 : 0.22
      const block = new THREE.Mesh(
        new THREE.BoxGeometry(size, size, size),
        new THREE.MeshStandardMaterial({ color, roughness: 0.35, metalness: 0.25 }),
      )
      const angle = (i / blockColors.length) * Math.PI * 2
      block.userData = { angle, spin: 0.6 + (i % 4) * 0.25 }
      ring.add(block)
      return block
    })

    function placeBlocks(time: number) {
      blocks.forEach((block) => {
        const angle = block.userData.angle + time * 0.22
        block.position.set(Math.cos(angle) * 3.3, Math.sin(angle) * 3.3, 0)
        block.rotation.x = time * block.userData.spin
        block.rotation.y = time * block.userData.spin * 0.8
      })
    }

    // Sizing
    function resize() {
      const { clientWidth: w, clientHeight: h } = host!
      if (!w || !h) return
      renderer.setSize(w, h, false)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(host)

    // Pointer parallax
    const target = { x: 0, y: 0 }
    function onPointer(event: PointerEvent) {
      target.x = (event.clientX / window.innerWidth - 0.5) * 0.5
      target.y = (event.clientY / window.innerHeight - 0.5) * 0.35
    }
    if (!reducedMotion) window.addEventListener('pointermove', onPointer, { passive: true })

    let visible = true
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
    })
    io.observe(host)

    const clock = new THREE.Clock()
    let frame = 0
    let last = 0
    function render() {
      const time = clock.getElapsedTime()
      globe.rotation.y = time * 0.12
      globe.rotation.x = Math.sin(time * 0.2) * 0.12
      root.rotation.y += (target.x - root.rotation.y) * 0.04
      root.rotation.x += (target.y - root.rotation.x) * 0.04
      placeBlocks(time)
      const dt = Math.min(time - last, 0.05)
      last = time
      packets.forEach((p) => {
        p.t += p.speed * dt * 2.2
        if (p.t >= 1) {
          p.t = 0
          p.edge = Math.floor(Math.random() * edgeCount)
        }
        a.fromBufferAttribute(edgePos, p.edge * 2)
        b.fromBufferAttribute(edgePos, p.edge * 2 + 1)
        p.mesh.position.lerpVectors(a, b, p.t)
      })
      renderer.render(scene, camera)
    }

    function loop() {
      frame = requestAnimationFrame(loop)
      if (!visible || document.hidden) return
      render()
    }

    if (reducedMotion) {
      placeBlocks(1.2)
      renderer.render(scene, camera)
    } else {
      loop()
    }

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
    }
  }, [reducedMotion])

  return <div ref={hostRef} className="hero-scene" aria-hidden="true" />
}
