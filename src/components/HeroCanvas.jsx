import { Suspense, useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Float, Sparkles } from '@react-three/drei'
import * as THREE from 'three'

const vertexShader = /* glsl */ `
  uniform float uTime;
  varying vec3 vNormalW;
  varying vec3 vViewDir;
  varying vec3 vPos;

  void main() {
    vec3 p = position;
    float wob =
      sin(p.x * 2.6 + uTime * 0.9) *
      sin(p.y * 2.2 + uTime * 1.1) *
      sin(p.z * 2.4 + uTime * 0.7);
    p += normal * wob * 0.055;

    vPos = p;
    vNormalW = normalize(normalMatrix * normal);

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    vViewDir = normalize(-mv.xyz);
    gl_Position = projectionMatrix * mv;
  }
`

const fragmentShader = /* glsl */ `
  uniform float uTime;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform vec3 uColorC;
  varying vec3 vNormalW;
  varying vec3 vViewDir;
  varying vec3 vPos;

  void main() {
    float fres = pow(1.0 - clamp(dot(normalize(vNormalW), normalize(vViewDir)), 0.0, 1.0), 2.1);

    float wave = 0.5 + 0.5 * sin(vPos.y * 1.55 + uTime * 0.55);
    vec3 col = mix(uColorA, uColorB, smoothstep(0.15, 0.95, wave));
    float wave2 = 0.5 + 0.5 * sin(vPos.x * 1.35 - uTime * 0.42);
    col = mix(col, uColorC, smoothstep(0.25, 1.0, wave2) * 0.7);

    // iridescent banding
    float band = 0.5 + 0.5 * sin((vPos.x + vPos.z) * 6.0 + uTime * 0.8);
    col += band * 0.07;

    // rim light + sheen
    col += fres * vec3(0.55, 0.62, 1.0) * 0.9;
    float sheen = pow(max(vNormalW.y, 0.0), 6.0) * 0.22;
    col += sheen;

    gl_FragColor = vec4(col, 1.0);
  }
`

function IridescentKnot({ scale = 1 }) {
  const mesh = useRef()
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uColorA: { value: new THREE.Color('#7c5cff') },
      uColorB: { value: new THREE.Color('#22d3ee') },
      uColorC: { value: new THREE.Color('#ff5ea8') },
    }),
    []
  )

  useFrame((state) => {
    uniforms.uTime.value = state.clock.elapsedTime
    if (mesh.current) {
      mesh.current.rotation.y += 0.0022
      mesh.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.22) * 0.16
    }
  })

  return (
    <mesh ref={mesh} scale={scale}>
      <torusKnotGeometry args={[1.02, 0.33, 240, 44, 2, 3]} />
      <shaderMaterial
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
      />
    </mesh>
  )
}

function Halo({ radius = 1.95, color = '#8b6dff', opacity = 0.45, tilt = 0 }) {
  const ref = useRef()
  useFrame((state) => {
    if (ref.current) ref.current.rotation.z = state.clock.elapsedTime * 0.08 + tilt
  })
  return (
    <mesh ref={ref} rotation={[Math.PI / 2.4, 0, tilt]}>
      <torusGeometry args={[radius, 0.0055, 12, 220]} />
      <meshBasicMaterial color={color} transparent opacity={opacity} />
    </mesh>
  )
}

function WireShell({ scale = 1 }) {
  const ref = useRef()
  useFrame((state) => {
    if (!ref.current) return
    ref.current.rotation.y = state.clock.elapsedTime * -0.06
    ref.current.rotation.x = state.clock.elapsedTime * 0.045
  })
  return (
    <mesh ref={ref} scale={scale}>
      <icosahedronGeometry args={[1.72, 1]} />
      <meshBasicMaterial color="#6f7dff" wireframe transparent opacity={0.14} />
    </mesh>
  )
}

function Crystal({ position, color, scale = 1, speed = 0.4 }) {
  const ref = useRef()
  useFrame((state) => {
    if (!ref.current) return
    ref.current.rotation.x = state.clock.elapsedTime * speed * 0.5
    ref.current.rotation.y = state.clock.elapsedTime * speed
  })
  return (
    <Float speed={1.1} rotationIntensity={0.3} floatIntensity={0.9}>
      <mesh ref={ref} position={position} scale={scale}>
        <octahedronGeometry args={[0.3, 0]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.55}
          metalness={0.55}
          roughness={0.18}
        />
      </mesh>
    </Float>
  )
}

function Parallax({ children }) {
  const group = useRef()
  const pointer = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const onMove = (e) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [])

  useFrame((_, delta) => {
    if (!group.current) return
    const k = Math.min(1, delta * 3)
    group.current.rotation.y += (pointer.current.x * 0.3 - group.current.rotation.y) * k
    group.current.rotation.x += (-pointer.current.y * 0.2 - group.current.rotation.x) * k
  })
  return <group ref={group}>{children}</group>
}

/** Keeps the knot on the right on desktop, centred and lifted on mobile. */
function Stage() {
  const { size, viewport } = useThree()
  const narrow = size.width < 900
  // keep the knot just inside the right edge, whatever the screen width
  const x = narrow ? 0.3 : THREE.MathUtils.clamp(viewport.width / 2 - 1.62, 1.32, 2.5)
  const y = narrow ? -0.9 : 0.45
  const scale = narrow ? 0.42 : 0.95

  return (
    <group position={[x, y, 0]}>
      <Parallax>
        <IridescentKnot scale={scale} />
        <Halo radius={1.95 * scale} tilt={0.3} />
        <Halo radius={2.35 * scale} color="#22d3ee" opacity={0.28} tilt={-0.5} />
        <WireShell scale={scale} />
        <Crystal position={[-2.1, 1.05, -0.6]} color="#22d3ee" scale={0.85} speed={0.5} />
        <Crystal position={[1.9, -1.2, -0.4]} color="#ff5ea8" scale={0.7} speed={0.65} />
        <Crystal position={[-1.6, -1.5, 0.3]} color="#ffb020" scale={0.55} speed={0.42} />
        <Crystal position={[2.2, 1.45, -1]} color="#a3e635" scale={0.5} speed={0.75} />
      </Parallax>
    </group>
  )
}

function HeroScene({ active }) {
  return (
    <Canvas
      frameloop={active ? 'always' : 'never'}
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 6.1], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      style={{ pointerEvents: 'none' }}
    >
      <ambientLight intensity={0.75} />
      <directionalLight position={[6, 8, 6]} intensity={1.1} />
      <pointLight position={[-5, 3, 4]} color="#7c5cff" intensity={55} distance={22} />
      <pointLight position={[5, -2, 3]} color="#22d3ee" intensity={42} distance={22} />
      <pointLight position={[0, 4, -4]} color="#ff5ea8" intensity={34} distance={22} />
      <Suspense fallback={null}>
        <Stage />
        <Sparkles count={80} scale={[13, 8, 6]} size={2.4} speed={0.32} color="#b7c2ff" opacity={0.65} />
      </Suspense>
    </Canvas>
  )
}

export default function HeroCanvas() {
  const host = useRef(null)
  const [active, setActive] = useState(true)
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReduced(mq.matches)
    const onChange = (e) => setReduced(e.matches)
    mq.addEventListener?.('change', onChange)
    return () => mq.removeEventListener?.('change', onChange)
  }, [])

  useEffect(() => {
    if (!host.current || typeof IntersectionObserver === 'undefined') return
    const io = new IntersectionObserver((entries) => setActive(entries[0].isIntersecting), {
      threshold: 0.02,
    })
    io.observe(host.current)
    return () => io.disconnect()
  }, [])

  return (
    <div className="hero-canvas" ref={host} aria-hidden="true">
      {!reduced && <HeroScene active={active} />}
      {reduced && <div className="hero-canvas-static" />}
    </div>
  )
}
