import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Github, ExternalLink, Calendar, Users, Target, CheckCircle2, Code2, Lightbulb } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { projectsData, fallbackImage } from '@/utils/projectUtils';
import { useEffect } from 'react';

const ProjectDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  
  const project = projectsData.find(p => p.id === Number(id));

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Project Not Found</h1>
          <Button onClick={() => navigate('/')}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Home
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header Navigation */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between">
          <Button variant="ghost" onClick={() => navigate('/')} className="gap-2">
            <ArrowLeft className="h-4 w-4" />
            Back to Portfolio
          </Button>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" asChild>
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                <Github className="h-4 w-4 mr-2" />
                View Code
              </a>
            </Button>
            <Button size="sm" asChild>
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="h-4 w-4 mr-2" />
                Live Demo
              </a>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container py-12 md:py-20">
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="space-y-6">
            <div>
              <Link to="/" className="text-sm text-muted-foreground hover:text-primary transition-colors mb-4 inline-block">
                ← Back to Projects
              </Link>
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
                {project.title}
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                {project.description}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <Badge key={tag} variant="secondary" className="text-sm px-3 py-1">
                  {tag}
                </Badge>
              ))}
            </div>

            {project.attribution && (
              <p className="text-sm text-muted-foreground italic border-l-2 border-primary pl-4">
                {project.attribution}
              </p>
            )}
          </div>

          <div className="relative aspect-video rounded-lg overflow-hidden shadow-2xl border">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.src = fallbackImage;
              }}
            />
          </div>
        </div>
      </section>

      <Separator />

      {/* Project Details Section */}
      <section className="container py-12 md:py-16">
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Overview */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5 text-primary" />
                  Project Overview
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h3 className="font-semibold text-lg mb-2">What It Was</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    This project started as a challenge to address specific business needs in the industry. 
                    The initial state involved legacy systems with limited scalability, manual processes, 
                    and fragmented data management. The existing solution was unable to meet the growing 
                    demands of modern users and lacked integration capabilities.
                  </p>
                </div>
                <Separator />
                <div>
                  <h3 className="font-semibold text-lg mb-2">What I Built</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    I developed a comprehensive solution leveraging modern technologies and best practices. 
                    The new system features a microservices architecture, RESTful APIs, cloud-native deployment, 
                    and enhanced security measures. The solution provides seamless integration, real-time data 
                    processing, and an intuitive user interface that significantly improves the user experience.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Key Features */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-primary" />
                  Key Features & Achievements
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <div>
                      <span className="font-semibold">Scalable Architecture:</span>
                      <span className="text-muted-foreground"> Implemented microservices architecture that can handle 10x traffic increase</span>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <div>
                      <span className="font-semibold">Performance Optimization:</span>
                      <span className="text-muted-foreground"> Reduced API response time by 60% through caching and query optimization</span>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <div>
                      <span className="font-semibold">Security Enhancement:</span>
                      <span className="text-muted-foreground"> Implemented OAuth 2.0, JWT authentication, and data encryption at rest and in transit</span>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <div>
                      <span className="font-semibold">Cloud Integration:</span>
                      <span className="text-muted-foreground"> Deployed on AWS/Azure with auto-scaling, load balancing, and disaster recovery</span>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <div>
                      <span className="font-semibold">CI/CD Pipeline:</span>
                      <span className="text-muted-foreground"> Automated testing and deployment reducing release time by 70%</span>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <div>
                      <span className="font-semibold">User Experience:</span>
                      <span className="text-muted-foreground"> Redesigned UI/UX resulting in 40% increase in user engagement</span>
                    </div>
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Technical Implementation */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Code2 className="h-5 w-5 text-primary" />
                  Technical Implementation
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-semibold mb-2">Backend Architecture</h4>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    Built with Java/Spring Boot using microservices pattern. Implemented RESTful APIs with 
                    proper versioning, error handling, and documentation using Swagger/OpenAPI. Used Hibernate 
                    for ORM with optimized queries and connection pooling.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Database Design</h4>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    Utilized PostgreSQL/MySQL with normalized schema design. Implemented database indexing, 
                    partitioning, and replication for high availability. Used Redis for caching frequently 
                    accessed data.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">DevOps & Deployment</h4>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    Containerized applications using Docker and orchestrated with Kubernetes. Set up CI/CD 
                    pipelines with Jenkins/GitHub Actions. Implemented monitoring with Prometheus and Grafana.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Challenges & Solutions */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Lightbulb className="h-5 w-5 text-primary" />
                  Challenges & Solutions
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="border-l-2 border-primary pl-4 space-y-2">
                  <h4 className="font-semibold">Challenge: Legacy System Migration</h4>
                  <p className="text-muted-foreground text-sm">
                    <span className="font-medium">Solution:</span> Implemented a phased migration approach with 
                    parallel running systems, comprehensive data validation, and rollback mechanisms to ensure 
                    zero downtime during transition.
                  </p>
                </div>
                <div className="border-l-2 border-primary pl-4 space-y-2">
                  <h4 className="font-semibold">Challenge: Performance Bottlenecks</h4>
                  <p className="text-muted-foreground text-sm">
                    <span className="font-medium">Solution:</span> Conducted thorough performance profiling, 
                    implemented database query optimization, added caching layers, and introduced asynchronous 
                    processing for heavy operations.
                  </p>
                </div>
                <div className="border-l-2 border-primary pl-4 space-y-2">
                  <h4 className="font-semibold">Challenge: Scalability Requirements</h4>
                  <p className="text-muted-foreground text-sm">
                    <span className="font-medium">Solution:</span> Redesigned architecture to use microservices, 
                    implemented horizontal scaling with load balancers, and utilized cloud-native services for 
                    auto-scaling based on demand.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Project Info */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Project Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start gap-3">
                  <Calendar className="h-5 w-5 text-muted-foreground mt-0.5" />
                  <div>
                    <p className="text-sm font-medium">Timeline</p>
                    <p className="text-sm text-muted-foreground">6-12 months</p>
                  </div>
                </div>
                <Separator />
                <div className="flex items-start gap-3">
                  <Users className="h-5 w-5 text-muted-foreground mt-0.5" />
                  <div>
                    <p className="text-sm font-medium">Team Size</p>
                    <p className="text-sm text-muted-foreground">5-10 members</p>
                  </div>
                </div>
                <Separator />
                <div className="flex items-start gap-3">
                  <Code2 className="h-5 w-5 text-muted-foreground mt-0.5" />
                  <div>
                    <p className="text-sm font-medium">My Role</p>
                    <p className="text-sm text-muted-foreground">Senior Software Engineer</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Technologies Used */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Technologies Used</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <Badge key={tag} variant="outline" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Quick Links */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Quick Links</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button variant="outline" className="w-full justify-start" asChild>
                  <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                    <Github className="h-4 w-4 mr-2" />
                    View Source Code
                  </a>
                </Button>
                <Button variant="outline" className="w-full justify-start" asChild>
                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="h-4 w-4 mr-2" />
                    Live Demo
                  </a>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Related Projects */}
      <section className="container py-12 md:py-16 border-t">
        <h2 className="text-3xl font-bold mb-8">More Projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {projectsData
            .filter(p => p.id !== project.id)
            .slice(0, 3)
            .map((relatedProject) => (
              <Card 
                key={relatedProject.id} 
                className="group cursor-pointer hover:shadow-lg transition-all duration-300"
                onClick={() => navigate(`/project/${relatedProject.id}`)}
              >
                <div className="aspect-video overflow-hidden">
                  <img
                    src={relatedProject.image}
                    alt={relatedProject.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.src = fallbackImage;
                    }}
                  />
                </div>
                <CardHeader>
                  <CardTitle className="text-lg group-hover:text-primary transition-colors">
                    {relatedProject.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {relatedProject.description}
                  </p>
                </CardContent>
              </Card>
            ))}
        </div>
      </section>
    </div>
  );
};

export default ProjectDetail;