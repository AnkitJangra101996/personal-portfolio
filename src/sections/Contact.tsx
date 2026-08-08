import SectionWrapper, { FadeIn } from '../components/SectionWrapper';
import { personalInfo } from '../data';
import { Mail } from 'lucide-react';
import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa';
import { Button } from "@/components/ui/button";

export default function Contact() {
  return (
    <SectionWrapper id="contact" className="pb-32">
      <div className="max-w-2xl mx-auto text-center">
        <FadeIn>
          <div className="text-primary font-semibold tracking-widest uppercase mb-4 text-sm">
            What's Next?
          </div>
          <h2 className="text-[clamp(2.5rem,6vw,4rem)] font-extrabold mb-6 tracking-tight">
            Get In Touch
          </h2>
        </FadeIn>

        <FadeIn delay={0.2}>
          <p className="text-muted-foreground text-lg mb-12 leading-relaxed">
            I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
          </p>
        </FadeIn>

        <FadeIn delay={0.4}>
          <Button asChild size="lg" className="px-8 py-6 text-lg mb-16 rounded-full shadow-[0_0_20px_rgba(var(--primary),0.3)] hover:shadow-[0_0_30px_rgba(var(--primary),0.5)] transition-all">
            <a href={`mailto:${personalInfo.email}`}>
              Say Hello
            </a>
          </Button>
        </FadeIn>

        <FadeIn delay={0.6}>
          <div className="flex justify-center gap-6">
            <SocialLink href={personalInfo.social.github} icon={<FaGithub className="w-6 h-6" />} label="GitHub" />
            <SocialLink href={personalInfo.social.linkedin} icon={<FaLinkedin className="w-6 h-6" />} label="LinkedIn" />
            {/* <SocialLink href={personalInfo.social.twitter} icon={<FaTwitter className="w-6 h-6" />} label="Twitter" /> */}
            <SocialLink href={`mailto:${personalInfo.email}`} icon={<Mail className="w-6 h-6" />} label="Email" />
          </div>
        </FadeIn>
      </div>
    </SectionWrapper>
  );
}

function SocialLink({ href, icon, label }) {
  return (
    <a 
      href={href} 
      target="_blank" 
      rel="noreferrer" 
      aria-label={label}
      className="flex items-center justify-center w-14 h-14 rounded-full bg-card border border-border text-muted-foreground hover:text-primary hover:-translate-y-1 hover:shadow-lg transition-all duration-300"
    >
      {icon}
    </a>
  );
}
