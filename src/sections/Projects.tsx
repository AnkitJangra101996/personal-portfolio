import { useState, useEffect } from 'react';
import SectionWrapper, { FadeIn } from '../components/SectionWrapper';
import { projects as fallbackProjects } from '../data';
import { supabase } from '../lib/supabase';
import { ExternalLink } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { Project } from '../types';

export default function Projects() {
  const [projectsData, setProjectsData] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProjects() {
      try {
        const { data, error } = await supabase
          .from('projects')
          .select('*')
          .order('created_at', { ascending: false });

        if (error || !data || data.length === 0) {
          console.warn('Supabase projects fetch failed or empty, falling back to static data.', error);
          setProjectsData(fallbackProjects);
        } else {
          // Map DB schema back to the expected Project type
          const mappedProjects: Project[] = data.map(row => ({
            id: row.id,
            title: row.title,
            description: row.description,
            image: row.image,
            tech: row.tech,
            featured: row.featured,
            links: {
              github: row.github_link || '#',
              live: row.live_link || '#'
            }
          }));
          setProjectsData(mappedProjects);
        }
      } catch (err) {
        console.error('Error fetching projects:', err);
        setProjectsData(fallbackProjects);
      } finally {
        setLoading(false);
      }
    }

    fetchProjects();
  }, []);

  return (
    <SectionWrapper id="projects">
      <FadeIn>
        <h2 className="text-[clamp(2rem,4vw,3rem)] font-bold mb-4 text-center">
          Selected Works
        </h2>
        <p className="text-center text-muted-foreground mb-16 max-w-2xl mx-auto">
          A collection of projects showcasing my expertise in frontend development, 3D graphics, and A/B testing.
        </p>
      </FadeIn>

      {loading ? (
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projectsData.map((project, index) => (
            <FadeIn key={project.id} delay={index * 0.1} className={project.featured ? "md:col-span-2" : ""}>
              <Card className="h-full flex flex-col bg-card/60 backdrop-blur-xs border-border/50 overflow-hidden group hover:border-primary/50 transition-colors duration-300">
                <div className={`flex flex-col ${project.featured ? 'md:flex-row' : ''} h-full`}>
                  <div className={`relative overflow-hidden ${project.featured ? 'md:w-1/2 h-64 md:h-auto' : 'h-56'}`}>
                    <div
                      className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                      style={{ backgroundImage: `url(${project.image})` }}
                    />
                    {/* Subtle overlay for dark mode readability */}
                    <div className="absolute inset-0 bg-black/10 dark:bg-black/40 group-hover:bg-transparent transition-colors duration-500" />
                  </div>

                  <div className={`flex flex-col grow ${project.featured ? 'md:w-1/2 p-2' : ''}`}>
                    <CardHeader>
                      <div className="flex justify-between items-start mb-2">
                        <CardTitle className="text-2xl">{project.title}</CardTitle>
                        <div className="flex gap-3">
                          <a href={project.links.github} className="text-muted-foreground hover:text-foreground transition-colors" aria-label="GitHub">
                            <FaGithub size={20} />
                          </a>
                          <a href={project.links.live} className="text-muted-foreground hover:text-foreground transition-colors" aria-label="Live Site">
                            <ExternalLink size={20} />
                          </a>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="grow">
                      <CardDescription className="text-base text-muted-foreground leading-relaxed">
                        {project.description}
                      </CardDescription>
                    </CardContent>
                    <CardFooter className="pt-4 flex flex-wrap gap-2">
                      {project.tech.map(t => (
                        <Badge key={t} variant="secondary" className="bg-secondary/50 hover:bg-secondary">
                          {t}
                        </Badge>
                      ))}
                    </CardFooter>
                  </div>
                </div>
              </Card>
            </FadeIn>
          ))}
        </div>
      )}
    </SectionWrapper>
  );
}
