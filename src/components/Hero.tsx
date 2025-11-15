
import { ArrowRight, Github, Linkedin, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useIsMobile } from '@/hooks/use-mobile';

const Hero = () => {
  const isMobile = useIsMobile();

  const handleProjectsClick = () => {
    const projectsSection = document.getElementById('projects');
    if (projectsSection) {
      projectsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleContactClick = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center px-4 md:px-8 lg:px-12 pt-20 md:pt-32 pb-16"
      aria-label="Introduction"
    >
      {/* Simple Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(var(--accent),0.08),transparent_70%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(var(--accent),0.05),transparent_70%)]" />
      </div>

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 lg:gap-12 items-center">
        {/* Left side - Text content */}
        <div className="space-y-4 md:space-y-6 lg:space-y-8 order-1 lg:order-1 text-center lg:text-left">
          <p className="text-muted-foreground tracking-wider uppercase text-xs md:text-sm">
            Hello, I'm
          </p>

          <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tighter">
            <span className="gradient-text">
              <span className="inline-block animate-rotate-once">A</span>
              <span>kash Singh</span>
            </span>
          </h1>

          <h2 className="text-xl md:text-2xl lg:text-3xl xl:text-4xl font-medium">
            <span className="highlight-text">Full Stack Developer</span>
          </h2>

          <p className="text-base md:text-lg text-muted-foreground max-w-xl leading-relaxed">
            Passionate about building scalable applications and creating exceptional user experiences.
            Specialized in Java, Spring Boot, and modern web technologies.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 md:gap-4">
            <Button
              size={isMobile ? "default" : "lg"}
              className="hover-highlight group w-full sm:w-auto"
              aria-label="View my projects"
              onClick={handleProjectsClick}
            >
              <span>View Projects</span>
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button
              size={isMobile ? "default" : "lg"}
              variant="outline"
              className="hover-highlight w-full sm:w-auto"
              aria-label="Contact me"
              onClick={handleContactClick}
            >
              <span>Contact Me</span>
            </Button>
          </div>

          <div className="flex items-center justify-center sm:justify-start gap-4 md:gap-6 pt-4">
            {[
              { href: "https://github.com/akashsingh01", icon: Github, label: "Visit my GitHub profile" },
              { href: "https://linkedin.com/in/akashsingh01", icon: Linkedin, label: "Connect with me on LinkedIn" },
              { href: "mailto:engg.akashsingh@gmail.com", icon: Mail, label: "Send me an email" }
            ].map((social, index) => (
              <a
                key={index}
                href={social.href}
                target={social.href.startsWith('mailto:') ? undefined : "_blank"}
                rel={social.href.startsWith('mailto:') ? undefined : "noopener noreferrer"}
                className="text-muted-foreground hover:text-sky-400 transition-colors duration-300 p-3 hover:bg-sky-400/10 rounded-full touch-button"
                aria-label={social.label}
              >
                <social.icon className="h-5 w-5" />
              </a>
            ))}
          </div>
        </div>

        {/* Right side - Simple visual element */}
        <div className="relative hidden sm:flex h-[250px] md:h-[350px] lg:h-[450px] xl:h-[500px] w-full order-2 lg:order-2 items-center justify-center">
          <div className="w-48 h-48 md:w-64 md:h-64 lg:w-80 lg:h-80 rounded-full bg-gradient-to-br from-primary/20 via-accent/20 to-sky-400/20 blur-3xl" />
        </div>
      </div>
    </section>
  );
};

export default Hero;