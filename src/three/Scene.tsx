import { Canvas } from '@react-three/fiber';
import { Environment, Preload } from '@react-three/drei';
import FloatingShapes from './FloatingShapes';
import Particles from './Particles';
import SkillSpheres from './SkillSpheres';
import { Suspense } from 'react';

export default function Scene() {
  return (
    <div id="canvas-container">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 60 }}
        dpr={[1, 2]} // Support high DPI displays
        gl={{ antialias: true, alpha: true }}
      >
        <Suspense fallback={null}>
          {/* Lighting */}
          <ambientLight intensity={0.5} />
          <directionalLight position={[10, 10, 5]} intensity={1} />
          <Environment preset="city" />

          {/* 3D Elements */}
          <FloatingShapes />
          <Particles count={200} />
          <SkillSpheres />
          
          <Preload all />
        </Suspense>
      </Canvas>
    </div>
  );
}
