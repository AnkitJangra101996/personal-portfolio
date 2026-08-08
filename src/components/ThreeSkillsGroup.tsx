import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text, Float, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { skills } from '../data';

gsap.registerPlugin(ScrollTrigger);

export default function ThreeSkillsGroup() {
  const groupRef = useRef<THREE.Group>(null);

  // Generate spherical coordinates for skills using Fibonacci sphere
  const skillsWithPositions = useMemo(() => {
    const items = [];
    const radius = 3.5;
    const phi = Math.PI * (3 - Math.sqrt(5)); // golden angle
    
    for (let i = 0; i < skills.length; i++) {
      const y = 1 - (i / (skills.length - 1)) * 2; // y goes from 1 to -1
      const r = Math.sqrt(1 - y * y); // radius at y
      const theta = phi * i; // golden angle increment
      
      const x = Math.cos(theta) * r;
      const z = Math.sin(theta) * r;
      
      // Calculate position
      const position = new THREE.Vector3(x * radius, y * radius, z * radius);
      
      items.push({
        ...skills[i],
        position,
      });
    }
    return items;
  }, []);

  useGSAP(() => {
    if (!groupRef.current) return;
    
    // Rotate the entire galaxy based on scroll
    gsap.to(groupRef.current.rotation, {
      y: Math.PI * 2,
      x: Math.PI * 0.5,
      ease: "none",
      scrollTrigger: {
        trigger: "#skills",
        start: "top bottom",
        end: "bottom top",
        scrub: 1,
      }
    });
  });

  useFrame(() => {
    if (groupRef.current) {
      // Gentle constant rotation for the idle state
      groupRef.current.rotation.y += 0.001;
      groupRef.current.rotation.z += 0.0005;
    }
  });

  return (
    <>
      <OrbitControls enableZoom={false} enablePan={false} autoRotate={false} />
      <group ref={groupRef}>
        {skillsWithPositions.map((skill, index) => {
          // Determine color based on index to create a nice gradient effect
          const color = new THREE.Color().setHSL((index / skills.length) * 0.5 + 0.5, 0.8, 0.6);
          
          return (
            <Float
              key={skill.name}
              speed={1.5}
              rotationIntensity={0.5}
              floatIntensity={1}
            >
              <Text
                position={skill.position}
                fontSize={skill.level * 0.1} // Scale font based on skill level (out of 10)
                color={color}
                anchorX="center"
                anchorY="middle"
                outlineWidth={0.03}
                outlineColor="#000000"
                material-toneMapped={false} // Make colors pop
              >
                {skill.name}
              </Text>
            </Float>
          );
        })}
      </group>
    </>
  );
}
