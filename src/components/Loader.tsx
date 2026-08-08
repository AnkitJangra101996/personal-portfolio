import { useEffect, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Icosahedron, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';
import gsap from 'gsap';

function CoreScene({ isLoaded }: { isLoaded: boolean }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<any>(null);
  
  useEffect(() => {
    if (isLoaded && meshRef.current && materialRef.current) {
      // Exit animation for the geometric core
      const tl = gsap.timeline();
      
      tl.to(meshRef.current.scale, {
        x: 0, y: 0, z: 0,
        duration: 0.8,
        ease: "back.in(1.5)"
      });
      
      tl.to(materialRef.current, {
        distort: 0,
        speed: 0,
        duration: 0.8
      }, "<");
    }
  }, [isLoaded]);

  useFrame((state) => {
    if (meshRef.current) {
      // Continuous floating and rotating animation
      meshRef.current.rotation.x = state.clock.getElapsedTime() * 0.3;
      meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.4;
      meshRef.current.position.y = Math.sin(state.clock.getElapsedTime() * 2) * 0.1;
    }
  });

  return (
    <Icosahedron args={[1.2, 4]} ref={meshRef}>
      <MeshDistortMaterial
        ref={materialRef}
        color="#3b82f6"
        emissive="#2563eb"
        emissiveIntensity={1.5}
        wireframe={true}
        distort={0.4}
        speed={3}
        toneMapped={false}
      />
    </Icosahedron>
  );
}

interface LoaderProps {
  isLoaded: boolean;
  onComplete: () => void;
}

export default function Loader({ isLoaded, onComplete }: LoaderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (isLoaded && containerRef.current && textRef.current) {
      const tl = gsap.timeline({
        onComplete: onComplete
      });
      
      // Text fades out quickly
      tl.to(textRef.current, {
        opacity: 0,
        y: -20,
        duration: 0.4,
        ease: "power2.out"
      });
      
      // Container fades out completely after the 3D core shrinks
      tl.to(containerRef.current, {
        opacity: 0,
        duration: 0.6,
        ease: "power2.inOut"
      }, "+=0.3"); 
    }
  }, [isLoaded, onComplete]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[99999] bg-background flex flex-col items-center justify-center"
    >
      <div className="w-64 h-64 relative">
        <Canvas camera={{ position: [0, 0, 4] }}>
          <ambientLight intensity={0.5} />
          <directionalLight position={[2, 2, 2]} />
          <CoreScene isLoaded={isLoaded} />
        </Canvas>
      </div>
      
      <h2 
        ref={textRef}
        className="text-primary mt-4 text-xl tracking-[0.3em] uppercase font-semibold"
      >
        Initializing
      </h2>
    </div>
  );
}
