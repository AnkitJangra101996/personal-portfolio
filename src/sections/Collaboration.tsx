import SectionWrapper, { FadeIn } from '../components/SectionWrapper';
import { Users, Lightbulb, MessageSquare } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { smoothScrollTo } from "@/lib/utils";

export default function Collaboration() {
  return (
    <SectionWrapper id="collaboration" className="py-24 bg-card/30 rounded-3xl my-12 border border-border">
      <div className="max-w-4xl mx-auto text-center px-6">
        <FadeIn>
          <div className="text-primary font-semibold tracking-widest uppercase mb-4 text-sm">
            Let's build together
          </div>
          <h2 className="text-[clamp(2rem,5vw,3.5rem)] font-extrabold mb-6 tracking-tight">
            Collaboration & Advice
          </h2>
          <p className="text-muted-foreground text-lg mb-12 max-w-2xl mx-auto leading-relaxed">
            I'm always open to discussing new projects, creative ideas, or opportunities to be part of your visions. If you need technical advice, code review, or just want to brainstorm, my inbox is open!
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12 text-left">
          <FadeIn delay={0.2} className="p-6 bg-background rounded-2xl border border-border shadow-sm hover:shadow-md hover:border-primary/50 transition-all">
            <Users className="w-10 h-10 text-primary mb-4" />
            <h3 className="text-xl font-bold mb-2">Project Collaboration</h3>
            <p className="text-muted-foreground">Looking for a technical partner? Let's build something amazing together.</p>
          </FadeIn>
          <FadeIn delay={0.4} className="p-6 bg-background rounded-2xl border border-border shadow-sm hover:shadow-md hover:border-primary/50 transition-all">
            <Lightbulb className="w-10 h-10 text-primary mb-4" />
            <h3 className="text-xl font-bold mb-2">Technical Advice</h3>
            <p className="text-muted-foreground">Stuck on a problem or need architecture guidance? I'd love to help you out.</p>
          </FadeIn>
          <FadeIn delay={0.6} className="p-6 bg-background rounded-2xl border border-border shadow-sm hover:shadow-md hover:border-primary/50 transition-all">
            <MessageSquare className="w-10 h-10 text-primary mb-4" />
            <h3 className="text-xl font-bold mb-2">Casual Chat</h3>
            <p className="text-muted-foreground">Grab a virtual coffee and talk about tech, careers, or the latest frameworks.</p>
          </FadeIn>
        </div>

        <FadeIn delay={0.8}>
          <Button asChild size="lg" className="px-8 py-6 text-lg rounded-full shadow-lg cursor-pointer">
            <a href="#contact" onClick={(e) => { e.preventDefault(); smoothScrollTo('#contact', 1200); }}>
              Let's Talk
            </a>
          </Button>
        </FadeIn>
      </div>
    </SectionWrapper>
  );
}
