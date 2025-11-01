import { useRef, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Text3D, Center } from '@react-three/drei';
import * as THREE from 'three';

// Floating Shield Component
function FloatingShield() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      // Subtle floating animation
      meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.2;
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.2;
    }
  });

  return (
    <mesh ref={meshRef}>
      <torusGeometry args={[1, 0.4, 16, 100]} />
      <meshStandardMaterial
        color="#687FE5"
        emissive="#687FE5"
        emissiveIntensity={0.2}
        roughness={0.3}
        metalness={0.8}
      />
    </mesh>
  );
}

// Orbiting Particles
function OrbitingParticles() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.3;
    }
  });

  const particles = [];
  for (let i = 0; i < 8; i++) {
    const angle = (i / 8) * Math.PI * 2;
    const x = Math.cos(angle) * 2.5;
    const z = Math.sin(angle) * 2.5;
    particles.push({ x, z });
  }

  return (
    <group ref={groupRef}>
      {particles.map((pos, i) => (
        <mesh key={i} position={[pos.x, 0, pos.z]}>
          <sphereGeometry args={[0.1, 16, 16]} />
          <meshStandardMaterial
            color={i % 2 === 0 ? '#EBD6FB' : '#FCD8CD'}
            emissive={i % 2 === 0 ? '#EBD6FB' : '#FCD8CD'}
            emissiveIntensity={0.3}
          />
        </mesh>
      ))}
    </group>
  );
}

// Loading Fallback
function LoadingFallback() {
  return (
    <Center>
      <Text3D font="/fonts/inter_bold.json" size={0.5} height={0.1}>
        Loading...
        <meshStandardMaterial color="#687FE5" />
      </Text3D>
    </Center>
  );
}

// Main Hero3D Component
const Hero3D = () => {
  // Check for reduced motion preference
  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion) {
    // Static fallback for reduced motion
    return (
      <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-phish-pink to-phish-lavender rounded-2xl">
        <div className="text-8xl">🛡️</div>
      </div>
    );
  }

  return (
    <div className="w-full h-full min-h-[400px]" aria-label="3D security visualization">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 50 }}
        className="cursor-grab active:cursor-grabbing"
      >
        <Suspense fallback={<LoadingFallback />}>
          {/* Lighting */}
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} intensity={1} />
          <pointLight position={[-10, -10, -10]} intensity={0.5} color="#EBD6FB" />

          {/* 3D Objects */}
          <FloatingShield />
          <OrbitingParticles />

          {/* Controls - very subtle */}
          <OrbitControls
            enableZoom={false}
            enablePan={false}
            maxPolarAngle={Math.PI / 2}
            minPolarAngle={Math.PI / 2}
            autoRotate
            autoRotateSpeed={0.5}
          />
        </Suspense>
      </Canvas>
    </div>
  );
};

export default Hero3D;
