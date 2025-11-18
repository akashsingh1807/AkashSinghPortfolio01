
/**
 * Utility functions and types for handling project data
 * Provides centralized project information management
 */

export interface ProjectType {
  id: number;
  title: string;
  description: string;
  image: string;
  tags: string[];
  liveUrl: string;
  githubUrl: string;
  attribution?: string;
}


/**
 * Array of all projects displayed on the portfolio
 * Ordered by display priority (first project appears at the top)
 */
export const projectsData: ProjectType[] = [
  {
    id: 1,
    title: 'NLDB Query - Natural Language Database Tool',
    description:
      'An advanced AI-powered database interaction platform that allows users to query Oracle, MySQL, and RDBMS databases using natural language. Built with AWS Bedrock and Llama LLM for intelligent query generation, data analysis, and insights extraction. Features include schema understanding, query optimization, automated report generation, and real-time data visualization.',
    image: 'https://images.pexels.com/photos/1108101/pexels-photo-1108101.jpeg',
    tags: [
      'AWS Bedrock', 'Llama LLM', 'Natural Language Processing', 'Oracle Database', 'MySQL',
      'RDBMS', 'Java', 'Spring Boot', 'Microservices', 'Machine Learning', 'AI',
      'Database Query Optimization', 'Data Analytics', 'REST API', 'Docker', 'Kubernetes'
    ],
    liveUrl: '#',
    githubUrl: '#',
  },
  {
    id: 2,
    title: 'NextGen Healthcare ',
    description:
        'Working as a Senior Software Engineer in the healthcare domain, contributing to the development and enhancement of healthcare solutions. Involved in designing and developing scalable, high-performance applications using Java, Spring Boot, and Microservices architecture. Responsible for building and optimizing RESTful APIs, ensuring seamless integration with healthcare data systems, and implementing cloud-based solutions for improved efficiency.',
    image: 'images/NexGenPatientPortal.webp',
    tags: [
      'Java', 'Spring Boot', 'Microservices', 'REST API', 'AWS',
      'Azure', 'Hibernate', 'MySQL', 'PostgreSQL', 'Docker',
      'Kubernetes', 'FHIR', 'HL7', 'Healthcare IT'
    ],
    liveUrl: 'https://www.nextgen.com/',
    githubUrl: '#',
  }
,
  {
    id: 3,
    title: 'Network Automation - OpenText',
    description:
        'Served as Senior Software Engineer for two years on OpenText\'s enterprise Network Automation platform, a comprehensive solution for automating the operational lifecycle of network devices. Contributed to multiple major releases and feature developments that enhanced the platform\'s capabilities for large-scale network infrastructure management.\n\n**Major Contributions:**\n\n**Source Control Management (SCM) Integration**\nLed the development of GitHub and GitLab integration for the Network Automation platform, enabling version-controlled automation workflows. This feature allows network engineers to source scripts directly from Git repositories for Change Plans and Diagnostic operations, ensuring better collaboration, version tracking, and compliance in network automation processes.\n\n**Ansible Playbook Integration**\nImplemented Ansible as an advanced scripting language within the NetDevOps framework, expanding the platform\'s automation capabilities. This integration supports complex network automation scenarios and enables seamless integration with existing IT infrastructure automation workflows.\n\n**Platform Enhancements**\n• Migrated legacy Java 8 codebase to Java 11, improving performance and security\n• Containerized applications using Docker for better deployment flexibility\n• Enhanced REST API architecture for improved scalability and maintainability\n• Implemented comprehensive test automation reducing regression issues by 40%\n• Contributed to cloud-native deployments on AWS and Azure platforms\n\n**Technical Environment:**\nJava, Spring Framework, Spring Boot, Microservices, REST APIs, Docker, Kubernetes, AWS, Azure, MySQL, JUnit, Mockito, InstallAnywhere, Network Automation, SCM Integration, GitHub, GitLab, Ansible, NetDevOps, Change Management, Configuration Management.',
    image: 'images/network_automation.jpg',
    tags: [
      'Java', 'Spring Framework', 'Spring Boot', 'Microservices', 'REST API',
      'Docker', 'Kubernetes', 'AWS', 'Azure', 'MySQL',
      'JUnit', 'Mockito', 'InstallAnywhere', 'Compliance Automation',
      'Network Automation', 'SCM Integration', 'GitHub', 'GitLab', 'Ansible',
      'NetDevOps', 'Change Management', 'Configuration Management'
    ],
    liveUrl: 'https://www.opentext.com/products/network-automation',
    githubUrl: '#',
  },
  {
    id: 4,
    title: 'Frontier - Business Licensing Platform (Singapore Government)',
    description:
        'Contributed to the development of Frontier, a one-stop Business Licensing platform for Singapore Community end-users, under the Singapore Government. Worked on implementing various licenses, developing and maintaining RESTful APIs, and handling production defect resolution. Involved in backend development using Spring MVC, Java, Hibernate, and MySQL, and frontend development using JSP, JavaScript, jQuery, HTML, and CSS. Ensured seamless integration between modules and optimized system performance.',
    image: 'images/frontier.png',
    tags: [
      'Spring MVC', 'Java', 'Hibernate', 'MySQL', 'RESTful API',
      'JSP', 'JavaScript', 'jQuery', 'HTML', 'CSS',
      'Microservices', 'PostgreSQL', 'Docker', 'AWS'
    ],
    liveUrl: 'https://licence1.business.gov.sg/feportal/web/frontier/home',
    githubUrl: '#',
  },
  {
    id: 5,
    title: 'Traffic Analyzer for HTTP/HTTPS',
    description:
      'A web application that monitors and analyzes HTTP\'s encrypted traffic for security, enabling attack detection and preventing information leakage.',
    image: 'https://images.pexels.com/photos/5473298/pexels-photo-5473298.jpeg',
    tags: ['Java', 'Security', 'Web Applications', 'HTTP Analysis'],
    liveUrl: '#',
    githubUrl: '#',
  },
  {
    id: 6,
    title: 'Complaint Tracking Automation System',
    description:
      'A Java application that provides an interface for clients to register complaints/grievances which are then automatically processed by the company.',
    image: 'https://images.pexels.com/photos/7654096/pexels-photo-7654096.jpeg',
    tags: ['Java', 'J2SE', 'Automation', 'Customer Service'],
    liveUrl: '#',
    githubUrl: '#',
  },
  {
    id: 7,
    title: 'Project RED',
    description:
      'An innovative system that leverages cutting-edge technology to deliver real-time data processing and analytics for enterprise applications.',
    image: 'https://images.pexels.com/photos/5483077/pexels-photo-5483077.jpeg',
    tags: ['React', 'TypeScript', 'Node.js', 'MongoDB', 'AWS'],
    liveUrl: '#',
    githubUrl: '#',
  },
  {
    id: 8,
    title: 'Open Banking API',
    description:
      'Developed critical modules for Open Banking APIs that facilitate secure and standardized financial data sharing between institutions.',
    image: 'https://images.pexels.com/photos/210607/pexels-photo-210607.jpeg',
    tags: ['Java', 'Spring Boot', 'Microservices', 'REST API', 'Security'],
    liveUrl: '#',
    githubUrl: '#',
  },
  {
    id: 9,
    title: 'CICD Pipeline Optimization',
    description:
      'Improved deployment efficiency by optimizing CI/CD pipelines, reducing build times and enhancing automated testing coverage.',
    image: 'https://images.pexels.com/photos/1181677/pexels-photo-1181677.jpeg',
    tags: ['Jenkins', 'Docker', 'Kubernetes', 'DevOps', 'CI/CD'],
    liveUrl: '#',
    githubUrl: '#',
  },
  {
    id: 10,
    title: 'Filming Eye Studio',
    description:
      'A bold, cinematic web application built for a film production studio, featuring responsive frontend development, backend integration, and a showcase-ready platform.',
    image: 'images/filming-eye/hero.jpg',
    tags: ['Full Stack Development', 'Frontend', 'Backend', 'React', 'Node.js', 'JavaScript', 'HTML', 'CSS', 'Angular', 'Illustrator'],
    liveUrl: 'https://filmingeye.com/',
    githubUrl: '#',
  },
  {
    id: 11,
    title: 'Elevito Design Agency',
    description:
      'A gradient-rich web platform and responsive portfolio developed for a college-born agency, highlighting full-stack development, digital solutions, and interactive features.',
    image: 'images/elevito/elevito-thumbnail.jpg',
    tags: ['Full Stack Development', 'Frontend', 'Backend', 'React', 'Node.js', 'JavaScript', 'HTML', 'CSS', 'Angular', 'Illustrator'],
    liveUrl: '#',
    githubUrl: '#',
  },
  {
    id: 12,
    title: 'Feeding Trends',
    description:
      'A responsive storytelling platform redevelopment for Feeding Trends, focused on immersive user experiences, optimized performance, and a robust backend system.',
    image: 'images/feeding-trends/ft-hero-mockup-3.jpg',
    tags: ['Full Stack Development', 'Frontend', 'Backend', 'React', 'Node.js', 'JavaScript', 'HTML', 'CSS', 'Angular', 'Illustrator'],
    liveUrl: 'https://feedingtrends.com/',
    githubUrl: '#',
  },
  {
    id: 13,
    title: 'Java Authentication Tutorial',
    description:
      'An interactive tutorial demonstrating Java authentication mechanisms including JWT, OAuth2, Spring Security, and basic authentication patterns. Learn to implement secure user authentication and authorization in Java applications.',
    image: 'https://images.pexels.com/photos/1108101/pexels-photo-1108101.jpeg',
    tags: ['Java', 'Spring Security', 'JWT', 'OAuth2', 'Authentication', 'Tutorial', 'Spring Boot', 'Security'],
    liveUrl: '#',
    githubUrl: '#',
  },
];

/**
 * Fallback image URL used when project images fail to load
 * Provides a consistent fallback experience across the portfolio
 */
export const fallbackImage = "https://images.pexels.com/photos/3182812/pexels-photo-3182812.jpeg";
