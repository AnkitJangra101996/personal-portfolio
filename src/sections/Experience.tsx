import SectionWrapper, { FadeIn } from '../components/SectionWrapper';
import { experience } from '../data';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export default function Experience() {
  return (
    <SectionWrapper id="experience">
      <FadeIn>
        <h2 className="text-[clamp(2rem,4vw,3rem)] font-bold mb-16 text-center">
          Experience
        </h2>
      </FadeIn>

      <div className="relative max-w-4xl mx-auto">
        {/* Vertical Line */}
        <div className="absolute top-0 bottom-0 left-[20px] md:left-1/2 w-0.5 bg-border -translate-x-1/2 z-0" />

        <div className="flex flex-col gap-12">
          {experience.map((item, index) => {
            const isEven = index % 2 === 0;
            const Icon = item.icon;
            
            return (
              <FadeIn key={item.id} delay={index * 0.2}>
                <div 
                  className={`flex flex-col md:flex-row items-start md:items-center gap-8 relative z-10 ${
                    isEven ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Content Card */}
                  <div className={`flex-1 flex w-full pl-[50px] md:pl-0 ${isEven ? 'md:justify-end' : 'md:justify-start'}`}>
                    <Card className="w-full md:max-w-[400px] bg-card/80 backdrop-blur-md border-border shadow-xs">
                      <CardHeader className="pb-2">
                        <div className="text-primary font-semibold text-sm mb-2">
                          {item.duration}
                        </div>
                        <CardTitle className="text-xl">{item.role}</CardTitle>
                        <CardDescription className="text-base font-medium">
                          {item.company}
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <p className="text-muted-foreground text-sm leading-relaxed">
                          {item.description}
                        </p>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Center Node */}
                  <div className="absolute left-[20px] md:static md:left-auto w-10 h-10 rounded-full bg-background border-2 border-primary flex items-center justify-center shrink-0 shadow-[0_0_15px_rgba(var(--primary),0.3)] z-20 -translate-x-1/2 md:translate-x-0 mt-6 md:mt-0">
                    <Icon className="h-4 w-4 text-primary" />
                  </div>

                  {/* Empty space for the other side */}
                  <div className="flex-1 hidden md:block" />
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </SectionWrapper>
  );
}
