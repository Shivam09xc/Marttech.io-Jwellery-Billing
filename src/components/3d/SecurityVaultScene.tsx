import { useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Environment, Float, Lightformer } from '@react-three/drei'
import * as THREE from 'three'
import { WebGLBoundary } from '@/components/3d/WebGLBoundary'
import { prefersReducedMotion } from '@/lib/gsap'

function VaultCore({ reducedMotion }: { reducedMotion: boolean }) {
  const outerRef = useRef<THREE.Mesh>(null)
  const innerRef = useRef<THREE.Mesh>(null)
  const haloRef = useRef<THREE.Mesh>(null)

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05)
    const speedFactor = reducedMotion ? 0.15 : 1

    if (outerRef.current) {
      outerRef.current.rotation.y += dt * 0.25 * speedFactor
      outerRef.current.rotation.x = THREE.MathUtils.damp(
        outerRef.current.rotation.x,
        state.pointer.y * 0.24,
        3.5,
        dt,
      )
    }
    if (innerRef.current) {
      innerRef.current.rotation.y -= dt * 0.35 * speedFactor
      innerRef.current.rotation.z += dt * 0.15 * speedFactor
    }
    if (haloRef.current) {
      haloRef.current.rotation.z -= dt * 0.18 * speedFactor
    }
  })

  return (
    <Float
      speed={reducedMotion ? 0 : 1.25}
      rotationIntensity={reducedMotion ? 0 : 0.18}
      floatIntensity={reducedMotion ? 0 : 0.35}
    >
      <group>
        {/* Outer interlocking cryptographic knot */}
        <mesh ref={outerRef}>
          <torusKnotGeometry args={[1.25, 0.085, 96, 16, 2, 3]} />
          <meshPhysicalMaterial
            color="#D4AF37"
            metalness={0.96}
            roughness={0.14}
            clearcoat={0.8}
            clearcoatRoughness={0.1}
            emissive="#5C440D"
            emissiveIntensity={0.22}
            envMapIntensity={1.5}
          />
        </mesh>

        {/* Inner faceted obsidian-gold vault core */}
        <mesh ref={innerRef}>
          <icosahedronGeometry args={[0.72, 0]} />
          <meshPhysicalMaterial
            color="#16130D"
            metalness={0.92}
            roughness={0.14}
            clearcoat={1}
            emissive="#D4AF37"
            emissiveIntensity={0.2}
            envMapIntensity={1.4}
            flatShading
          />
        </mesh>

        {/* Outer precision ring */}
        <mesh ref={haloRef} rotation={[Math.PI / 2.4, 0.3, 0]}>
          <torusGeometry args={[2.05, 0.014, 16, 120]} />
          <meshStandardMaterial
            color="#F3D98B"
            metalness={0.94}
            roughness={0.18}
            transparent
            opacity={0.68}
            envMapIntensity={1.3}
          />
        </mesh>
      </group>
    </Float>
  )
}

export function SecurityVaultScene() {
  const [reducedMotion] = useState(() => prefersReducedMotion())

  return (
    <WebGLBoundary>
      <div className="pointer-events-none h-full w-full select-none" aria-hidden="true">
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0, 0, 5.4], fov: 42 }}
          gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
        >
          <Environment resolution={128}>
            <Lightformer
              form="rect"
              intensity={2.2}
              color="#FFF0C2"
              position={[3, 4, 4]}
              scale={[4, 2, 1]}
              target={[0, 0, 0]}
            />
            <Lightformer
              form="rect"
              intensity={1.4}
              color="#D4AF37"
              position={[-4, -3, 2]}
              scale={[4, 2, 1]}
              target={[0, 0, 0]}
            />
          </Environment>

          <ambientLight intensity={0.35} />
          <directionalLight position={[4, 5, 5]} intensity={2.0} color="#F3D98B" />
          <directionalLight position={[-4, -3, 2]} intensity={1.1} color="#D4AF37" />
          <pointLight position={[0, 0, 3]} intensity={1.3} color="#FFF0C2" />

          <VaultCore reducedMotion={reducedMotion} />
        </Canvas>
      </div>
    </WebGLBoundary>
  )
}
