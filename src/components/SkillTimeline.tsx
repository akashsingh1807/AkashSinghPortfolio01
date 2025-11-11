
import { cn } from '@/lib/utils';
import { Building2, MapPin, Calendar, Briefcase, ExternalLink } from 'lucide-react';

const experiences = [
  {
    company: 'NextGen Healthcare',
    role: 'Senior Software Engineer',
    type: 'Full-time',
    duration: 'Mar 2024 - Present',
    location: 'Bengaluru, Karnataka, India',
    isRemote: true,
    logo: '/images/nextgen.png',
    skills: ['React', 'TypeScript', 'Node.js', 'AWS', 'Microservices'],
    website: 'https://www.nextgen.com'
  },
  {
    company: 'MicroFocus now OpenText (formerly HP / Hewlett Packard Enterprise)',
    role: 'Software Designer 2',
    type: 'Full-time',
    duration: 'May 2022 - Mar 2024',
    location: 'Bengaluru South, Karnataka, India',
    logo: '/images/microfocus.png',
    skills: ['Java', 'Spring Boot', 'Angular', 'Docker', 'Kubernetes'],
    website: 'https://www.microfocus.com'
  },
  {
    company: 'CrimsonLogic Pte Ltd',
    role: 'Software Engineer',
    type: 'Full-time',
    duration: 'Apr 2020 - May 2022',
    location: 'Bengaluru, Karnataka, India',
    logo: '/images/crimsonlogic.png',
    skills: ['Java', 'Spring', 'React', 'MySQL', 'REST APIs'],
    website: 'https://www.crimsonlogic.com'
  },
  {
    company: 'Feeding Trends',
    role: 'Frontend Developer',
    type: 'Full-time',
    duration: 'Aug 2017 - Apr 2019',
    location: 'Lucknow Area, India',
    logo: '/images/feedingtrends.png',
    skills: ['JavaScript', 'React', 'Redux', 'HTML/CSS', 'Bootstrap'],
    website: 'https://feedingtrends.com'
  }
];

const SkillTimeline = () => {
  return (
    <section id="experience" className="py-20 relative overflow-hidden">
      {/* Background gradients */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(var(--primary),0.15),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(var(--primary),0.1),transparent_50%)]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 xl:px-12">
        <div className="mb-12 md:mb-16 text-center">
          <h2 className="text-xs md:text-sm uppercase tracking-wider text-muted-foreground mb-2">My Journey</h2>
          <h3 className="section-heading">Career Timeline</h3>
          <p className="text-muted-foreground text-base md:text-lg max-w-2xl mx-auto px-4">
            Explore my professional journey through the years, highlighting key skills, projects, and milestones that have shaped my career in software development.
          </p>
        </div>

        {/* Split timeline design */}
        <div className="relative">
          {/* Center line with gradient */}
          <div className="absolute left-1/2 top-0 bottom-0 w-0.5 transform -translate-x-1/2 bg-gradient-to-b from-primary/30 via-primary to-primary/30 hidden md:block" />

          {experiences.map((exp, index) => (
            <div
              key={index}
              className={cn(
                'relative mb-8 md:mb-16 lg:mb-32 last:mb-0',
                'grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 lg:gap-16'
              )}
            >
              {/* Content positioning based on index */}
              <div className={cn(
                'relative z-10',
                index % 2 === 0 ? 'md:col-start-1' : 'md:col-start-2'
              )}>
                {/* Content card */}
                <div className="bg-card/80 backdrop-blur-sm border border-border/50 rounded-xl p-4 md:p-6 shadow-lg hover:shadow-primary/10 transition-shadow duration-300">
                  <div className="flex items-start gap-3 md:gap-4">
                    <a
                      href={exp.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-12 h-12 md:w-16 md:h-16 rounded-lg bg-background/50 p-2 flex items-center justify-center shadow-lg border border-border/50 hover:border-primary/50 transition-colors hover:shadow-primary/20 flex-shrink-0"
                    >
                      <img
                        src={exp.logo}
                        alt={`${exp.company} logo`}
                        className="w-full h-full object-contain"
                      />
                    </a>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-col gap-1.5 md:gap-2">
                        <div className="flex items-center gap-2">
                          <Building2 size={14} className="text-primary flex-shrink-0" />
                          <a
                            href={exp.website}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group flex items-center gap-1 min-w-0"
                          >
                            <h4 className="text-base md:text-xl font-bold text-primary group-hover:text-primary/80 transition-colors truncate">
                              {exp.company}
                            </h4>
                            <ExternalLink size={12} className="opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0" />
                          </a>
                        </div>
                        <h5 className="text-sm md:text-lg font-semibold">{exp.role}</h5>
                        <div className="flex flex-wrap items-center gap-1.5 md:gap-2 text-xs md:text-sm text-muted-foreground">
                          <Briefcase size={14} className="flex-shrink-0" />
                          <span>{exp.type}</span>
                          <Calendar size={14} className="ml-1 md:ml-2 flex-shrink-0" />
                          <span>{exp.duration}</span>
                        </div>
                        <div className="flex items-start gap-1.5 md:gap-2 text-xs md:text-sm text-muted-foreground">
                          <MapPin size={14} className="flex-shrink-0 mt-0.5" />
                          <span className="flex-1">{exp.location}</span>
                          {exp.isRemote && (
                            <span className="px-2 py-0.5 text-xs bg-primary/10 text-primary rounded-full flex-shrink-0">
                              Remote
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Skills */}
                  <div className="flex flex-wrap gap-1.5 md:gap-2 mt-3 md:mt-4">
                    {exp.skills.map((skill, skillIndex) => (
                      <span
                        key={skillIndex}
                        className={cn(
                          "px-2 md:px-3 py-0.5 md:py-1 text-xs md:text-sm rounded-full transition-colors duration-300",
                          "bg-gradient-to-r from-primary/10 to-primary/5 text-primary",
                          "hover:from-primary/20 hover:to-primary/10"
                        )}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Timeline node */}
              <div className="absolute left-1/2 top-6 -translate-x-1/2 hidden md:block">
                <div className="w-5 h-5 rounded-full bg-primary relative z-10" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillTimeline;