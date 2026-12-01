import { useEffect, useRef } from 'react'
import * as THREE from 'three'

const cssVar = (name: string) => getComputedStyle(document.documentElement).getPropertyValue(name).trim() || '#888'

/**
 * A slowly turning faceted gem inside a wireframe shell and an orbit ring, drawn with three.js.
 * Colours follow the site palette (oxblood in light mode, champagne gold in dark), it leans toward
 * the cursor, pauses when off-screen, and stays still for reduced motion.
 */
export default function HeroScene({ className = '' }: { className?: string }) {
  const host = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = host.current
    if (!el) return
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' })
    } catch {
      return // no WebGL: the hero just shows without the object
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    el.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100)
    camera.position.set(0, 0, 11)

    const gemMat = new THREE.MeshStandardMaterial({ metalness: 0.75, roughness: 0.22, flatShading: true })
    const lineMat = new THREE.LineBasicMaterial({ transparent: true, opacity: 0.45 })
    const ringMat = new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.55 })
    const dotMat = new THREE.PointsMaterial({ size: 0.07, transparent: true, opacity: 0.9 })

    const group = new THREE.Group()
    const gemGeo = new THREE.IcosahedronGeometry(1.25, 0)
    const shellGeo = new THREE.IcosahedronGeometry(2.1, 1)
    const edgeGeo = new THREE.EdgesGeometry(shellGeo)
    const ringGeo = new THREE.TorusGeometry(2.9, 0.012, 8, 160)
    const gem = new THREE.Mesh(gemGeo, gemMat)
    const shell = new THREE.LineSegments(edgeGeo, lineMat)
    const dots = new THREE.Points(shellGeo, dotMat)
    const ring = new THREE.Mesh(ringGeo, ringMat)
    ring.rotation.x = Math.PI / 2.4
    group.add(gem, shell, dots, ring)
    scene.add(group)

    scene.add(new THREE.AmbientLight(0xffffff, 0.55))
    const key = new THREE.DirectionalLight(0xffffff, 2.4)
    key.position.set(3, 4, 5)
    const rim = new THREE.PointLight(0xffffff, 30, 20)
    rim.position.set(-4, -2, 3)
    scene.add(key, rim)

    const paint = () => {
      const main = new THREE.Color(cssVar('--brand-500'))
      const light = new THREE.Color(cssVar('--brand-300'))
      gemMat.color = main
      gemMat.emissive = new THREE.Color(cssVar('--brand-900'))
      lineMat.color = light
      ringMat.color = light
      dotMat.color = new THREE.Color(cssVar('--brand-400'))
      rim.color = light
    }
    paint()
    const themeWatch = new MutationObserver(paint)
    themeWatch.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })

    const size = () => {
      const { width, height } = el.getBoundingClientRect()
      if (!width || !height) return
      renderer.setSize(width, height, false)
      renderer.domElement.style.width = '100%'
      renderer.domElement.style.height = '100%'
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      renderer.render(scene, camera)
    }
    const resizeWatch = new ResizeObserver(size)
    resizeWatch.observe(el)
    size()

    const target = { x: 0, y: 0 }
    const onPointer = (e: PointerEvent) => {
      target.x = (e.clientX / window.innerWidth - 0.5) * 0.6
      target.y = (e.clientY / window.innerHeight - 0.5) * 0.4
    }
    window.addEventListener('pointermove', onPointer, { passive: true })

    let visible = true
    const viewWatch = new IntersectionObserver(([e]) => (visible = e.isIntersecting))
    viewWatch.observe(el)

    let frame = 0
    const clock = new THREE.Clock()
    const tick = () => {
      frame = requestAnimationFrame(tick)
      if (!visible) return
      const t = clock.getElapsedTime()
      gem.rotation.set(t * 0.35, t * 0.5, 0)
      shell.rotation.y = dots.rotation.y = -t * 0.12
      shell.rotation.x = dots.rotation.x = t * 0.05
      ring.rotation.z = t * 0.2
      group.rotation.x += (target.y - group.rotation.x) * 0.05
      group.rotation.y += (target.x - group.rotation.y) * 0.05
      group.position.y = Math.sin(t * 0.8) * 0.12
      renderer.render(scene, camera)
    }
    if (still) {
      gem.rotation.set(0.5, 0.6, 0)
      renderer.render(scene, camera)
    } else tick()

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', onPointer)
      themeWatch.disconnect()
      resizeWatch.disconnect()
      viewWatch.disconnect()
      ;[gemGeo, shellGeo, edgeGeo, ringGeo, gemMat, lineMat, ringMat, dotMat].forEach((x) => x.dispose())
      renderer.dispose()
      renderer.domElement.remove()
    }
  }, [])

  return <div ref={host} aria-hidden className={className} />
}
