import SectionWrapper, { FadeIn } from '../components/SectionWrapper';
import { personalInfo, stats } from '../data';
import { Card, CardContent } from "@/components/ui/card";

export default function About() {
  return (
    <SectionWrapper id="about">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        <div>
          <FadeIn>
            <h2 className="text-[clamp(2rem,5vw,3rem)] font-bold mb-8 leading-tight">
              Bridging the gap between <span className="text-primary">design</span> and <span className="text-primary">engineering</span>.
            </h2>
          </FadeIn>
          
          <FadeIn delay={0.2}>
            <p className="text-lg text-muted-foreground mb-6">
              {personalInfo.bio}
            </p>
          </FadeIn>
          
          <FadeIn delay={0.4}>
            <p className="text-lg text-muted-foreground">
              When I'm not writing code, you'll find me exploring the latest in generative AI, 
              tweaking 3D shaders, or writing about my learnings in frontend architecture.
            </p>
          </FadeIn>
        </div>

        <div className="grid grid-cols-2 gap-6">
          {stats.map((stat, index) => (
            <FadeIn key={index} delay={0.2 + (index * 0.1)} className={index === 2 ? 'col-span-2' : ''}>
              <Card className="bg-card/50 backdrop-blur-md border-border/50 text-center h-full flex flex-col justify-center py-8">
                <CardContent className="p-0">
                  <div className="text-5xl font-extrabold text-foreground mb-2 leading-none">
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground font-medium uppercase tracking-wider">
                    {stat.label}
                  </div>
                </CardContent>
              </Card>
            </FadeIn>
          ))}
        </div>

      </div>
    </SectionWrapper>
  );
}
