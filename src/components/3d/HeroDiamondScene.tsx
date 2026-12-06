import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Sparkles } from '@react-three/drei'
import * as THREE from 'three'
import { WebGLBoundary } from '@/components/3d/WebGLBoundary'

function GoldenDiamondWithOrbits() {
  const diamondGroupRef = useRef<THREE.Group>(null)
  const orbit1Ref = useRef<THREE.Group>(null)
  const orbit2Ref = useRef<THREE.Group>(null)
  const orbit3Ref = useRef<THREE.Group>(null)

  const { crownGeo, girdleGeo, pavilionGeo, crownEdges, pavilionEdges } =
    useMemo(() => {
      const facets = 12
      const crown = new THREE.CylinderGeometry(0.62, 1.05, 0.38, facets, 1)
      const girdle = new THREE.CylinderGeometry(1.06, 1.06, 0.06, facets, 1)
      const pavilion = new THREE.ConeGeometry(1.05, 1.24, facets, 1)

      return {
        crownGeo: crown,
        girdleGeo: girdle,
        pavilionGeo: pavilion,
        crownEdges: new THREE.EdgesGeometry(crown, 1),
        pavilionEdges: new THREE.EdgesGeometry(pavilion, 1),
      }
    }, [])

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05)

    if (diamondGroupRef.current) {
      const targetX = 0.14 + state.pointer.y * 0.2
      const targetY = state.pointer.x * 0.28 + state.clock.elapsedTime * 0.28
      diamondGroupRef.current.rotation.x = THREE.MathUtils.lerp(
        diamondGroupRef.current.rotation.x,
        targetX,
        dt * 3,
      )
      diamondGroupRef.current.rotation.y = THREE.MathUtils.lerp(
        diamondGroupRef.current.rotation.y,
        targetY,
        dt * 3,
      )
    }

    if (orbit1Ref.current) orbit1Ref.current.rotation.z += dt * 0.42
    if (orbit2Ref.current) orbit2Ref.current.rotation.z -= dt * 0.34
    if (orbit3Ref.current) orbit3Ref.current.rotation.z += dt * 0.26
  })

  return (
    <Float speed={1.4} rotationIntensity={0.14} floatIntensity={0.42}>
      <group scale={0.96}>
        {/* Brilliant-Cut Royal Golden Diamond */}
        <group ref={diamondGroupRef} position={[0, 0.16, 0]}>
          {/* Crown (Upper Facets) */}
          <mesh geometry={crownGeo} position={[0, 0.22, 0]}>
            <meshPhysicalMaterial
              color="#F5CA58"
              emissive="#A67414"
              emissiveIntensity={0.42}
              metalness={0.88}
              roughness={0.14}
              clearcoat={1}
              clearcoatRoughness={0.06}
              reflectivity={1}
              flatShading
            />
          </mesh>
          <lineSegments geometry={crownEdges} position={[0, 0.22, 0]} scale={1.004}>
            <lineBasicMaterial color="#FFF3C4" transparent opacity={0.72} />
          </lineSegments>

          {/* Girdle */}
          <mesh geometry={girdleGeo} position={[0, 0, 0]}>
            <meshStandardMaterial
              color="#FFD970"
              emissive="#B8860B"
              emissiveIntensity={0.35}
              metalness={0.92}
              roughness={0.12}
              flatShading
            />
          </mesh>

          {/* Pavilion (Lower Tapered Facets) */}
          <mesh
            geometry={pavilionGeo}
            position={[0, -0.65, 0]}
            rotation={[Math.PI, 0, 0]}
          >
            <meshPhysicalMaterial
              color="#D4AF37"
              emissive="#8F630D"
              emissiveIntensity={0.4}
              metalness={0.9}
              roughness={0.15}
              clearcoat={1}
              clearcoatRoughness={0.08}
              reflectivity={1}
              flatShading
            />
          </mesh>
          <lineSegments
            geometry={pavilionEdges}
            position={[0, -0.65, 0]}
            rotation={[Math.PI, 0, 0]}
            scale={1.004}
          >
            <lineBasicMaterial color="#F3D98B" transparent opacity={0.62} />
          </lineSegments>
        </group>

        {/* Orbit 1: Primary Royal Gold Ring + Orbiting Gem Node */}
        <group rotation={[Math.PI / 2.7, 0.28, 0]}>
          <group ref={orbit1Ref}>
            <mesh>
              <torusGeometry args={[1.95, 0.02, 16, 128]} />
              <meshStandardMaterial
                color="#F3D98B"
                emissive="#D4AF37"
                emissiveIntensity={0.38}
                metalness={0.95}
                roughness={0.14}
              />
            </mesh>
            <mesh position={[1.95, 0, 0]}>
              <octahedronGeometry args={[0.085, 0]} />
              <meshStandardMaterial
                color="#FFF3C4"
                emissive="#F3D98B"
                emissiveIntensity={0.8}
                metalness={0.7}
                roughness={0.1}
              />
            </mesh>
          </group>
        </group>

        {/* Orbit 2: Cross-Tilted Gold Ring + Orbiting Gold Node */}
        <group rotation={[-Math.PI / 3.2, -0.42, 0.3]}>
          <group ref={orbit2Ref}>
            <mesh>
              <torusGeometry args={[2.32, 0.015, 16, 128]} />
              <meshStandardMaterial
                color="#D4AF37"
                emissive="#9A7D25"
                emissiveIntensity={0.32}
                metalness={0.94}
                roughness={0.18}
                transparent
                opacity={0.85}
              />
            </mesh>
            <mesh position={[-2.32, 0, 0]}>
              <sphereGeometry args={[0.065, 16, 16]} />
              <meshStandardMaterial
                color="#FFD970"
                emissive="#D4AF37"
                emissiveIntensity={0.75}
                metalness={0.9}
                roughness={0.12}
              />
            </mesh>
          </group>
        </group>

        {/* Orbit 3: Outer Fine Gold Halo */}
        <group rotation={[Math.PI / 2.1, 0.72, -0.25]}>
          <group ref={orbit3Ref}>
            <mesh>
              <torusGeometry args={[2.68, 0.011, 14, 128]} />
              <meshStandardMaterial
                color="#F3D98B"
                emissive="#B8860B"
                emissiveIntensity={0.28}
                metalness={0.92}
                roughness={0.2}
                transparent
                opacity={0.65}
              />
            </mesh>
            <mesh position={[0, 2.68, 0]}>
              <octahedronGeometry args={[0.07, 0]} />
              <meshStandardMaterial
                color="#FFF3C4"
                emissive="#D4AF37"
                emissiveIntensity={0.7}
                metalness={0.85}
                roughness={0.12}
              />
            </mesh>
          </group>
        </group>
      </group>
    </Float>
  )
}

export function HeroDiamondScene() {
  return (
    <WebGLBoundary>
      <div className="pointer-events-none h-full w-full select-none" aria-hidden="true">
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0, 0, 6.2], fov: 42 }}
          gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
        >
          <ambientLight intensity={0.7} />
          <directionalLight position={[5, 7, 5]} intensity={3.0} color="#FFF4CC" />
          <directionalLight position={[-5, -3, 4]} intensity={1.8} color="#FFD86B" />
          <directionalLight position={[0, -5, -4]} intensity={1.2} color="#D4AF37" />
          <pointLight position={[0, 2.5, 3.5]} intensity={2.4} color="#FFEBA8" />

          <GoldenDiamondWithOrbits />

          <Sparkles
            count={24}
            scale={[6.5, 4.5, 4]}
            size={1.8}
            speed={0.28}
            opacity={0.55}
            color="#F3D98B"
          />
        </Canvas>
      </div>
    </WebGLBoundary>
  )
}
