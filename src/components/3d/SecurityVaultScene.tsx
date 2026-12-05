import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import * as THREE from 'three'
import { WebGLBoundary } from '@/components/3d/WebGLBoundary'

function VaultCore() {
  const outerRef = useRef<THREE.Mesh>(null)
  const innerRef = useRef<THREE.Mesh>(null)
  const haloRef = useRef<THREE.Mesh>(null)

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05)
    if (outerRef.current) {
      outerRef.current.rotation.y += dt * 0.25
      outerRef.current.rotation.x = THREE.MathUtils.lerp(
        outerRef.current.rotation.x,
        state.pointer.y * 0.22,
        dt * 2.5,
      )
    }
    if (innerRef.current) {
      innerRef.current.rotation.y -= dt * 0.35
      innerRef.current.rotation.z += dt * 0.15
    }
    if (haloRef.current) {
      haloRef.current.rotation.z -= dt * 0.18
    }
  })

  return (
    <Float speed={1.2} rotationIntensity={0.18} floatIntensity={0.35}>
      <group>
        {/* Outer interlocking cryptographic knot */}
        <mesh ref={outerRef}>
          <torusKnotGeometry args={[1.25, 0.085, 160, 24, 2, 3]} />
          <meshStandardMaterial
            color="#D4AF37"
            metalness={0.94}
            roughness={0.18}
            emissive="#5C440D"
            emissiveIntensity={0.25}
          />
        </mesh>

        {/* Inner faceted obsidian-gold vault core */}
        <mesh ref={innerRef}>
          <icosahedronGeometry args={[0.72, 0]} />
          <meshStandardMaterial
            color="#16130D"
            metalness={0.9}
            roughness={0.15}
            emissive="#D4AF37"
            emissiveIntensity={0.18}
            flatShading
          />
        </mesh>

        {/* Outer precision ring */}
        <mesh ref={haloRef} rotation={[Math.PI / 2.4, 0.3, 0]}>
          <torusGeometry args={[2.05, 0.014, 16, 100]} />
          <meshStandardMaterial
            color="#F3D98B"
            metalness={0.92}
            roughness={0.2}
            transparent
            opacity={0.65}
          />
        </mesh>
      </group>
    </Float>
  )
}

export function SecurityVaultScene() {
  return (
    <WebGLBoundary>
      <div className="pointer-events-none h-full w-full select-none" aria-hidden="true">
        <Canvas
          dpr={[1, 1.75]}
          camera={{ position: [0, 0, 5.4], fov: 42 }}
          gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
        >
          <ambientLight intensity={0.4} />
          <directionalLight position={[4, 5, 5]} intensity={2.2} color="#F3D98B" />
          <directionalLight position={[-4, -3, 2]} intensity={1.1} color="#D4AF37" />
          <pointLight position={[0, 0, 3]} intensity={1.4} color="#FFF0C2" />

          <VaultCore />
        </Canvas>
      </div>
    </WebGLBoundary>
  )
}
