import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Sparkles } from '@react-three/drei'
import * as THREE from 'three'
import { WebGLBoundary } from '@/components/3d/WebGLBoundary'

function DiamondSculpture() {
  const groupRef = useRef<THREE.Group>(null)
  const ring1Ref = useRef<THREE.Mesh>(null)
  const ring2Ref = useRef<THREE.Mesh>(null)
  const ring3Ref = useRef<THREE.Mesh>(null)

  // Procedural brilliant-cut faceted diamond geometry
  const diamondGeo = useMemo(() => {
    const geo = new THREE.OctahedronGeometry(1.35, 1)
    return geo
  }, [])

  const wireframeGeo = useMemo(() => {
    return new THREE.EdgesGeometry(diamondGeo, 1)
  }, [diamondGeo])

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05)
    if (groupRef.current) {
      const targetX = state.pointer.y * 0.18
      const targetY = state.pointer.x * 0.25 + state.clock.elapsedTime * 0.14
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        targetX,
        dt * 3,
      )
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetY,
        dt * 3,
      )
    }
    if (ring1Ref.current) ring1Ref.current.rotation.z += dt * 0.22
    if (ring2Ref.current) ring2Ref.current.rotation.x -= dt * 0.18
    if (ring3Ref.current) ring3Ref.current.rotation.y += dt * 0.15
  })

  return (
    <Float speed={1.4} rotationIntensity={0.2} floatIntensity={0.45}>
      <group ref={groupRef}>
        {/* Inner dark obsidian-gold faceted core */}
        <mesh geometry={diamondGeo} scale={[1, 1.22, 1]}>
          <meshPhysicalMaterial
            color="#1A150B"
            emissive="#4A3810"
            emissiveIntensity={0.35}
            metalness={0.88}
            roughness={0.14}
            clearcoat={1}
            clearcoatRoughness={0.08}
            reflectivity={1}
            flatShading
          />
        </mesh>

        {/* Crisp metallic gold facet edges */}
        <lineSegments geometry={wireframeGeo} scale={[1.005, 1.225, 1.005]}>
          <lineBasicMaterial color="#F3D98B" transparent opacity={0.65} />
        </lineSegments>

        {/* Precision orbital gold rings */}
        <mesh ref={ring1Ref} rotation={[Math.PI / 3, 0.2, 0]}>
          <torusGeometry args={[2.15, 0.018, 16, 120]} />
          <meshStandardMaterial
            color="#D4AF37"
            metalness={0.95}
            roughness={0.18}
            emissive="#D4AF37"
            emissiveIntensity={0.2}
          />
        </mesh>

        <mesh ref={ring2Ref} rotation={[-Math.PI / 4, Math.PI / 5, 0]}>
          <torusGeometry args={[2.5, 0.012, 16, 120]} />
          <meshStandardMaterial
            color="#F3D98B"
            metalness={0.92}
            roughness={0.2}
            transparent
            opacity={0.75}
          />
        </mesh>

        <mesh ref={ring3Ref} rotation={[Math.PI / 2.2, -Math.PI / 6, 0]}>
          <torusGeometry args={[2.85, 0.009, 12, 120]} />
          <meshStandardMaterial
            color="#9A7D25"
            metalness={0.9}
            roughness={0.25}
            transparent
            opacity={0.55}
          />
        </mesh>
      </group>
    </Float>
  )
}

export function HeroDiamondScene() {
  return (
    <WebGLBoundary>
      <div className="pointer-events-none h-full w-full select-none" aria-hidden="true">
        <Canvas
          dpr={[1, 1.75]}
          camera={{ position: [0, 0, 6.8], fov: 42 }}
          gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
        >
          <ambientLight intensity={0.45} />
          <directionalLight position={[5, 6, 5]} intensity={2.4} color="#F3D98B" />
          <directionalLight position={[-5, -4, -3]} intensity={1.1} color="#D4AF37" />
          <pointLight position={[0, 2.5, 3]} intensity={1.8} color="#FFF0C2" />

          <DiamondSculpture />

          <Sparkles
            count={42}
            scale={[7, 5, 4]}
            size={1.6}
            speed={0.25}
            opacity={0.45}
            color="#F3D98B"
          />
        </Canvas>
      </div>
    </WebGLBoundary>
  )
}
