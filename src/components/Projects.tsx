
import { Github } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { projectsData } from '@/utils/projectUtils';
import { ProjectCard } from './ProjectCard';

/**
 * Projects component - displays a grid of project cards
 * Follows single responsibility principle by focusing only on layout and data mapping
 *
 * @returns JSX.Element - The rendered projects section
 */
const Projects: React.FC = () => {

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
              <ProjectCard key={project.id} project={project} />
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
