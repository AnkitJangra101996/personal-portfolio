import SectionWrapper, { FadeIn } from '../components/SectionWrapper';
import { skills } from '../data';
import { Badge } from "@/components/ui/badge";
import { Canvas } from '@react-three/fiber';
import { Environment } from '@react-three/drei';
import ThreeSkillsGroup from '../components/ThreeSkillsGroup';
import { Suspense } from 'react';

export default function Skills() {
  return (
    <SectionWrapper id="skills" className="min-h-screen flex items-center relative overflow-hidden my-12">
      
      {/* 3D Canvas Background for this specific section */}
      <div className="absolute inset-0 z-0 pointer-events-auto h-[120%] -top-[10%]">
        <Canvas camera={{ position: [0, 0, 8], fov: 60 }}>
          <ambientLight intensity={0.5} />
          <directionalLight position={[10, 10, 5]} intensity={1} />
          <Environment preset="city" />
          <Suspense fallback={null}>
            <ThreeSkillsGroup />
          </Suspense>
        </Canvas>
      </div>

      <div className="container mx-auto z-10 pointer-events-none relative px-6 flex justify-start">
        <div className="max-w-2xl">
          <FadeIn>
            <h2 className="text-[clamp(2.5rem,5vw,4rem)] font-extrabold mb-6 text-foreground drop-shadow-lg tracking-tight">
              Technical Arsenal
            </h2>
            <div className="bg-background/40 backdrop-blur-md p-8 rounded-3xl border border-white/10 shadow-2xl mb-12 pointer-events-auto max-w-xl">
              <p className="text-muted-foreground text-lg leading-relaxed">
                Interact with the 3D skill galaxy. Drag to explore! My expertise spans across modern frontend frameworks, creative coding, and performance optimization.
              </p>
            </div>
          </FadeIn>

          {/* Fallback list for mobile or accessibility */}
          <div className="block lg:hidden pointer-events-auto mt-8">
            <FadeIn delay={0.2}>
              <div className="flex flex-wrap gap-3">
                {skills.map(skill => (
                  <Badge key={skill.name} variant="outline" className="text-sm px-4 py-2 bg-background/80 backdrop-blur-md">
                    {skill.name}
                  </Badge>
                ))}
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
