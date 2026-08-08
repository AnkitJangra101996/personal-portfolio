import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Stars, Text3D, Center } from '@react-three/drei';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { useRef, Suspense } from 'react';
import * as THREE from 'three';

function AsteroidField() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame(() => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.001;
      groupRef.current.rotation.x += 0.0005;
    }
  });

  return (
    <group ref={groupRef}>
      {Array.from({ length: 50 }).map((_, i) => (
        <Float
          key={i}
          speed={1}
          rotationIntensity={2}
          floatIntensity={2}
          position={[
            (Math.random() - 0.5) * 20,
            (Math.random() - 0.5) * 20,
            (Math.random() - 0.5) * 20 - 5
          ]}
        >
          <mesh>
            <dodecahedronGeometry args={[Math.random() * 0.5 + 0.1]} />
            <meshStandardMaterial color="#444" roughness={0.8} />
          </mesh>
        </Float>
      ))}
    </group>
  );
}

export default function NotFound() {
  return (
    <div className="relative w-full h-screen overflow-hidden bg-background flex flex-col items-center justify-center">
      {/* 3D Background */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <Canvas camera={{ position: [0, 0, 8], fov: 60 }}>
          <color attach="background" args={['#000']} />
          <ambientLight intensity={0.2} />
          <directionalLight position={[10, 10, 10]} intensity={2} />
          <pointLight position={[-10, -10, -10]} intensity={1} color="#3b82f6" />
          
          <Stars radius={100} depth={50} count={3000} factor={4} saturation={0} fade speed={1} />
          <Suspense fallback={null}>
            <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
              <Center>
                <Text3D
                  font="https://unpkg.com/three@0.77.0/examples/fonts/helvetiker_bold.typeface.json"
                  size={3}
                  height={0.5}
                  curveSegments={12}
                  bevelEnabled
                  bevelThickness={0.05}
                  bevelSize={0.02}
                  bevelOffset={0}
                  bevelSegments={5}
                >
                  404
                  <meshStandardMaterial color="#3b82f6" roughness={0.1} metalness={0.8} />
                </Text3D>
              </Center>
            </Float>
          </Suspense>

          <AsteroidField />
        </Canvas>
      </div>

      {/* Foreground UI */}
      <div className="relative z-10 flex flex-col items-center text-center p-6 bg-background/20 backdrop-blur-sm rounded-3xl border border-white/5">
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 tracking-wider uppercase">
          Lost in Space
        </h1>
        <p className="text-muted-foreground text-lg mb-8 max-w-md">
          The page you're looking for has drifted beyond the event horizon. Let's get you back on track.
        </p>
        <Button asChild size="lg" className="rounded-full px-8 shadow-[0_0_20px_rgba(59,130,246,0.5)] hover:shadow-[0_0_40px_rgba(59,130,246,0.8)] transition-all">
          <Link to="/">Return to Earth</Link>
        </Button>
      </div>
    </div>
  );
}
