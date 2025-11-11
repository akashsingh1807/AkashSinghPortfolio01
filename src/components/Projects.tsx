
import { ArrowUpRight, Github } from 'lucide-react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { projectsData, fallbackImage } from '@/utils/projectUtils';
import { useNavigate } from 'react-router-dom';

const Projects = () => {
  const navigate = useNavigate();

  return (
      <section id="projects" className="section bg-muted/10 overflow-hidden">
        <div className="relative">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_left,rgba(var(--muted),0.3),transparent_70%)]" />

          <div className="mb-16 max-w-2xl">
            <h2 className="text-sm uppercase tracking-wider text-muted-foreground mb-4 animate-on-scroll">
              Selected Work
            </h2>
            <h3 className="text-4xl md:text-5xl font-bold tracking-tight mb-8 animate-on-scroll">
              Products I Have Worked On
            </h3>
            <p className="text-muted-foreground text-lg leading-relaxed animate-on-scroll">
              A showcase of my recent work in software development and engineering solutions.
              Each project represents a unique challenge and solution.
              <span className="block text-sm mt-2 text-muted-foreground/70 italic">
                Some projects are in collaboration with or inspired by other developers' work, with proper attribution.
              </span>
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projectsData.map((project) => (
                <div key={project.id} className="group">
                  <Card 
                    className="bg-transparent backdrop-blur-sm border-border/30 hover:border-border hover:shadow-lg overflow-hidden transition-all duration-300 flex flex-col h-full relative cursor-pointer"
                    onClick={() => navigate(`/project/${project.id}`)}
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                    <div className="aspect-video overflow-hidden relative">
                      <img
                          src={project.image}
                          alt={project.title}
                          className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                          loading="lazy"
                          decoding="async"
                          onError={(e) => {
                            const target = e.target as HTMLImageElement;
                            target.src = fallbackImage;
                          }}
                      />
                      <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </div>

                    <CardHeader className="relative z-10">
                      <CardTitle className="text-xl tracking-tight group-hover:text-primary transition-colors duration-300">{project.title}</CardTitle>
                      <CardDescription className="text-sm leading-relaxed line-clamp-3">{project.description}</CardDescription>
                    </CardHeader>

                    <CardContent className="flex-grow relative z-10">
                      <div className="flex flex-wrap gap-2">
                        {project.tags.map((tag) => (
                            <Badge key={tag} variant="secondary" className="font-medium text-xs hover:bg-primary hover:text-primary-foreground transition-colors cursor-default">
                              {tag}
                            </Badge>
                        ))}
                      </div>
                      {project.attribution && (
                          <p className="text-xs text-muted-foreground mt-4 italic">
                            {project.attribution}
                          </p>
                      )}
                    </CardContent>

                    <CardFooter className="flex justify-between pt-0 space-x-2 relative z-10">
                      <div className="w-1/2">
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="w-full group/btn transition-transform hover:scale-105" 
                          onClick={(e) => {
                            e.stopPropagation();
                            window.open(project.githubUrl, '_blank');
                          }}
                        >
                          <Github className="h-4 w-4 mr-2 group-hover/btn:rotate-12 transition-transform" />
                          Code
                        </Button>
                      </div>
                      <div className="w-1/2">
                        <Button 
                          size="sm" 
                          className="w-full group/btn transition-transform hover:scale-105"
                          onClick={(e) => {
                            e.stopPropagation();
                            window.open(project.liveUrl, '_blank');
                          }}
                        >
                          <span>Demo</span>
                          <ArrowUpRight className="h-4 w-4 ml-2 transition-transform group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1" />
                        </Button>
                      </div>
                    </CardFooter>
                  </Card>
                </div>
            ))}
          </div>

          <div className="text-center mt-16">
            <Button variant="outline" size="lg" asChild className="group relative overflow-hidden transition-transform hover:scale-105">
              <a
                  href="https://github.com/Akashsingh01"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2"
              >
                <Github className="h-5 w-5 relative z-10 group-hover:rotate-12 transition-transform" />
                <span className="relative z-10">View Original Projects on GitHub</span>
              </a>
            </Button>
          </div>
        </div>
      </section>
  );
};

export default Projects;
