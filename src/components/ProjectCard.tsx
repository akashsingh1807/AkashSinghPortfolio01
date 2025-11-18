import React, { memo } from 'react';
import { ArrowUpRight, Github } from 'lucide-react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ProjectType } from '@/utils/projectUtils';
import { useImageError } from '@/hooks/useImageError';
import { useProjectActions } from '@/hooks/useProjectActions';
import { fallbackImage } from '@/utils/projectUtils';

interface ProjectCardProps {
  project: ProjectType;
}

/**
 * ProjectCard component - displays individual project information
 * Follows single responsibility principle by only handling project display
 * Memoized to prevent unnecessary re-renders
 */
const ProjectCardComponent: React.FC<ProjectCardProps> = ({ project }) => {
  const { handleError } = useImageError(fallbackImage);
  const { openGithub, openLiveDemo } = useProjectActions();

  const handleGithubClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    openGithub(project.githubUrl);
  };

  const handleDemoClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    openLiveDemo(project.liveUrl);
  };

  return (
    <div className="group">
      <Card className="bg-transparent backdrop-blur-sm border-border/30 hover:border-border hover:shadow-lg overflow-hidden transition-all duration-300 flex flex-col h-full relative">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        <div className="aspect-video overflow-hidden relative">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
            loading="lazy"
            decoding="async"
            onError={handleError}
          />
          <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>

        <CardHeader className="relative z-10">
          <CardTitle className="text-xl tracking-tight group-hover:text-primary transition-colors duration-300">
            {project.title}
          </CardTitle>
          <CardDescription className="text-sm leading-relaxed line-clamp-3">
            {project.description}
          </CardDescription>
        </CardHeader>

        <CardContent className="flex-grow relative z-10">
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <Badge
                key={tag}
                variant="secondary"
                className="font-medium text-xs hover:bg-primary hover:text-primary-foreground transition-colors cursor-default"
              >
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
              onClick={handleGithubClick}
              disabled={project.githubUrl === '#'}
            >
              <Github className="h-4 w-4 mr-2 group-hover/btn:rotate-12 transition-transform" />
              Code
            </Button>
          </div>
          <div className="w-1/2">
            <Button
              size="sm"
              className="w-full group/btn transition-transform hover:scale-105"
              onClick={handleDemoClick}
              disabled={project.liveUrl === '#'}
            >
              <span>Demo</span>
              <ArrowUpRight className="h-4 w-4 ml-2 transition-transform group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1" />
            </Button>
          </div>
        </CardFooter>
      </Card>
    </div>
  );
};

// Export memoized component for performance optimization
export const ProjectCard = memo(ProjectCardComponent);