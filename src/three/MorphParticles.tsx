import { useRef, useMemo, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const PARTICLE_COUNT = 4000;

export default function MorphParticles() {
  const pointsRef = useRef();

  // Generate target geometries
  const { positions, targets } = useMemo(() => {
    // Current positions array
    const positions = new Float32Array(PARTICLE_COUNT * 3);
    
    // Target 1: Sphere (Hero)
    const target1 = new Float32Array(PARTICLE_COUNT * 3);
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const phi = Math.acos(-1 + (2 * i) / PARTICLE_COUNT);
      const theta = Math.sqrt(PARTICLE_COUNT * Math.PI) * phi;
      const r = 3 + Math.random() * 0.5; // Slight variation
      
      target1[i * 3] = r * Math.cos(theta) * Math.sin(phi);
      target1[i * 3 + 1] = r * Math.sin(theta) * Math.sin(phi);
      target1[i * 3 + 2] = r * Math.cos(phi);
      
      // Initialize current positions to target1
      positions[i * 3] = target1[i * 3];
      positions[i * 3 + 1] = target1[i * 3 + 1];
      positions[i * 3 + 2] = target1[i * 3 + 2];
    }

    // Target 2: Torus Knot (About)
    const target2 = new Float32Array(PARTICLE_COUNT * 3);
    const torusKnot = new THREE.TorusKnotGeometry(2.5, 0.8, 100, 16);
    torusKnot.computeBoundingBox();
    const sampler2 = new THREE.Mesh(torusKnot);
    
    // Fallback simple distribution for TorusKnot if MeshSurfaceSampler isn't imported
    const tkPos = torusKnot.attributes.position.array;
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      // Pick a random vertex from the geometry
      const idx = Math.floor(Math.random() * (tkPos.length / 3)) * 3;
      target2[i * 3] = tkPos[idx] + (Math.random() - 0.5) * 0.2;
      target2[i * 3 + 1] = tkPos[idx + 1] + (Math.random() - 0.5) * 0.2;
      target2[i * 3 + 2] = tkPos[idx + 2] + (Math.random() - 0.5) * 0.2;
    }

    // Target 3: Box/Grid (Projects)
    const target3 = new Float32Array(PARTICLE_COUNT * 3);
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      target3[i * 3] = (Math.random() - 0.5) * 8;
      target3[i * 3 + 1] = (Math.random() - 0.5) * 8;
      target3[i * 3 + 2] = (Math.random() - 0.5) * 8;
    }

    return { positions, targets: [target1, target2, target3] };
  }, []);

  // Shared state for the morph target index
  const state = useRef({
    targetIndex: 0,
    progress: 0, // 0 to 1 between targets
  });

  useEffect(() => {
    // Setup ScrollTriggers for morphing
    // We map scroll progress (0 to 1) to our target indices
    const numTargets = targets.length;
    
    ScrollTrigger.create({
      trigger: "#app-content",
      start: "top top",
      end: "bottom bottom",
      scrub: 1, // Smooth scrubbing
      onUpdate: (self) => {
        // total progress * (numTargets - 1) gives us a value like 1.5
        const rawIndex = self.progress * (numTargets - 1);
        state.current.targetIndex = Math.floor(rawIndex);
        state.current.progress = rawIndex % 1;
        
        // Handle edge case at 100% scroll
        if (state.current.targetIndex >= numTargets - 1) {
          state.current.targetIndex = numTargets - 2;
          state.current.progress = 1;
        }
      }
    });

    return () => ScrollTrigger.getAll().forEach(t => t.kill());
  }, [targets.length]);

  useFrame((ctx, delta) => {
    if (!pointsRef.current) return;

    const positionsArray = pointsRef.current.geometry.attributes.position.array;
    const { targetIndex, progress } = state.current;
    
    const currentTarget = targets[targetIndex];
    const nextTarget = targets[targetIndex + 1];

    // Mouse interaction parameters
    const mouse = new THREE.Vector2(
      (ctx.pointer.x * ctx.viewport.width) / 2,
      (ctx.pointer.y * ctx.viewport.height) / 2
    );

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const i3 = i * 3;
      
      // Interpolate between current target and next target
      let targetX = currentTarget[i3] + (nextTarget[i3] - currentTarget[i3]) * progress;
      let targetY = currentTarget[i3 + 1] + (nextTarget[i3 + 1] - currentTarget[i3 + 1]) * progress;
      let targetZ = currentTarget[i3 + 2] + (nextTarget[i3 + 2] - currentTarget[i3 + 2]) * progress;
      
      // Add subtle noise/floating
      const time = ctx.clock.getElapsedTime();
      targetY += Math.sin(time * 2 + i) * 0.05;
      
      // Mouse repulsion
      const px = positionsArray[i3];
      const py = positionsArray[i3 + 1];
      
      const dx = px - mouse.x;
      const dy = py - mouse.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      
      if (dist < 2) {
        const force = (2 - dist) / 2;
        targetX += dx * force * 0.5;
        targetY += dy * force * 0.5;
      }

      // Smoothly move current position to target position
      positionsArray[i3] += (targetX - positionsArray[i3]) * 4 * delta;
      positionsArray[i3 + 1] += (targetY - positionsArray[i3 + 1]) * 4 * delta;
      positionsArray[i3 + 2] += (targetZ - positionsArray[i3 + 2]) * 4 * delta;
    }

    pointsRef.current.geometry.attributes.position.needsUpdate = true;
    
    // Slow rotation
    pointsRef.current.rotation.y += 0.05 * delta;
    pointsRef.current.rotation.x = Math.sin(ctx.clock.elapsedTime * 0.2) * 0.2;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={PARTICLE_COUNT}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        color="var(--3d-particle-color)" // This respects our CSS variables!
        transparent
        opacity={0.6}
        sizeAttenuation={true}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}
