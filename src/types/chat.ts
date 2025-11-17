// Chat types and interfaces for the conversational chatbot

export interface ChatMessage {
  id: string;
  content: string;
  role: 'user' | 'assistant';
  timestamp: Date;
  type?: 'text' | 'menu' | 'link' | 'form' | undefined;
  metadata?: {
    intent?: string | undefined;
    confidence?: number | undefined;
    buttons?: QuickReplyButton[] | undefined;
    links?: ChatLink[] | undefined;
  } | undefined;
}

export interface QuickReplyButton {
  id: string;
  label: string;
  value: string;
  icon?: string | undefined;
  action?: 'message' | 'link' | 'form' | undefined;
  url?: string | undefined;
}

export interface ChatLink {
  title: string;
  url: string;
  description?: string | undefined;
  type?: 'github' | 'demo' | 'portfolio' | 'contact' | undefined;
}

export interface ChatIntent {
  name: string;
  patterns: string[];
  response: string;
  buttons?: QuickReplyButton[] | undefined;
  links?: ChatLink[] | undefined;
}

export interface ChatContext {
  messages: ChatMessage[];
  isLoading: boolean;
  error: string | null;
  sessionId: string;
}

// Predefined menu options
export const MAIN_MENU_OPTIONS: QuickReplyButton[] = [
  {
    id: 'projects',
    label: '🚀 Explore Projects',
    value: 'show_projects',
    action: 'message'
  },
  {
    id: 'qualifications',
    label: '🎓 View Qualifications',
    value: 'show_qualifications',
    action: 'message'
  },
  {
    id: 'requirements',
    label: '📝 Submit Requirements',
    value: 'submit_requirements',
    action: 'form'
  },
  {
    id: 'contact',
    label: '📞 Contact Support',
    value: 'contact_support',
    action: 'message'
  }
];

// Project links - Updated with correct URLs from actual projects
export const PROJECT_LINKS: ChatLink[] = [
  {
    title: 'NextGen Healthcare Portal',
    url: 'https://www.nextgen.com/',
    description: 'Healthcare solutions with Java, Spring Boot, and Microservices - Senior Software Engineer role',
    type: 'demo'
  },
  {
    title: 'Network Automation - OpenText',
    url: 'https://www.opentext.com/products/network-automation',
    description: 'Network device automation and compliance platform - Senior Software Engineer',
    type: 'demo'
  },
  {
    title: 'Frontier - Singapore Government Business Licensing',
    url: 'https://licence1.business.gov.sg/feportal/web/frontier/home',
    description: 'One-stop Business Licensing platform for Singapore Government',
    type: 'demo'
  },
  {
    title: 'NLDB Query - Natural Language Database Tool',
    url: '#',
    description: 'Advanced AI-powered database interaction platform with AWS Bedrock and Llama LLM - Query Oracle, MySQL, and RDBMS in natural language',
    type: 'demo'
  },
  {
    title: 'Filming Eye Studio',
    url: 'https://filmingeye.com/',
    description: 'Cinematic web application for film production studio - Full Stack Development',
    type: 'demo'
  },
  {
    title: 'Feeding Trends',
    url: 'https://feedingtrends.com/',
    description: 'Responsive storytelling platform redevelopment - Full Stack Development',
    type: 'demo'
  },
  {
    title: 'GitHub Repository',
    url: 'https://github.com/Akashsingh01',
    description: 'View all projects and code repositories on GitHub',
    type: 'github'
  }
];

// Qualification information
export const QUALIFICATIONS = {
  skills: [
    'Java & Spring Boot',
    'React & TypeScript',
    'Microservices Architecture',
    'Cloud Platforms (AWS, Azure)',
    'DevOps & CI/CD',
    'Database Design (SQL, NoSQL)'
  ],
  experience: '5+ years in Full Stack Development',
  certifications: [
    'AWS Certified Solutions Architect',
    'Oracle Java Certification',
    'Spring Professional Certification'
  ],
  education: 'Bachelor\'s in Computer Science'
};

// Intent patterns for natural language understanding
export const CHAT_INTENTS: ChatIntent[] = [
  {
    name: 'greeting',
    patterns: ['hello', 'hi', 'hey', 'good morning', 'good afternoon'],
    response: 'Hello! I\'m Akash\'s AI assistant. I can help you explore his projects, qualifications, or discuss your requirements. What would you like to know?',
    buttons: MAIN_MENU_OPTIONS
  },
  {
    name: 'projects',
    patterns: ['projects', 'work', 'portfolio', 'github', 'demos', 'what have you built'],
    response: '🚀 **Akash\'s Featured Projects**\n\nHere are some of his most impressive works spanning healthcare, enterprise systems, and creative web applications. Each project demonstrates different aspects of his full-stack development expertise:',
    links: PROJECT_LINKS,
    buttons: [
      {
        id: 'view_all_projects',
        label: '📂 View All Projects',
        value: 'view_all_projects',
        action: 'link',
        url: '#projects'
      },
      {
        id: 'github_profile',
        label: '💻 GitHub Profile',
        value: 'github_profile',
        action: 'link',
        url: 'https://github.com/Akashsingh01'
      }
    ]
  },
  {
    name: 'skills',
    patterns: ['skills', 'expertise', 'technologies', 'qualifications', 'experience'],
    response: `Akash is a Full Stack Java Developer with ${QUALIFICATIONS.experience}. His core expertise includes: ${QUALIFICATIONS.skills.join(', ')}. He holds certifications in ${QUALIFICATIONS.certifications.join(', ')}.`,
    buttons: [
      {
        id: 'resume',
        label: '📄 Download Resume',
        value: 'download_resume',
        action: 'link',
        url: 'mailto:Engg.akashsingh@gmail.com?subject=Resume Request'
      },
      {
        id: 'projects_from_skills',
        label: '🚀 See Projects',
        value: 'show_projects',
        action: 'message'
      }
    ]
  },
  {
    name: 'contact',
    patterns: ['contact', 'email', 'hire', 'reach out', 'get in touch', 'phone', 'mobile', 'linkedin'],
    response: 'You can reach Akash through multiple channels:\n\n📧 **Email**: Engg.akashsingh@gmail.com\n💼 **LinkedIn**: https://www.linkedin.com/in/itsmeakashsingh/\n📱 **Phone**: +91 8948479209\n\nFor project inquiries, feel free to email directly or connect on LinkedIn!',
    buttons: [
      {
        id: 'email',
        label: '📧 Send Email',
        value: 'email_contact',
        action: 'link',
        url: 'mailto:Engg.akashsingh@gmail.com?subject=Project Inquiry&body=Hi Akash,%0D%0A%0D%0AI found your portfolio and would like to discuss a project opportunity.%0D%0A%0D%0ABest regards'
      },
      {
        id: 'linkedin',
        label: '💼 LinkedIn Profile',
        value: 'linkedin_contact',
        action: 'link',
        url: 'https://www.linkedin.com/in/itsmeakashsingh/'
      },
      {
        id: 'call',
        label: '📞 Call Now',
        value: 'call_contact',
        action: 'link',
        url: 'tel:+918948479209'
      }
    ]
  },
  {
    name: 'requirements',
    patterns: ['requirements', 'project', 'hire', 'work together', 'collaboration'],
    response: 'I\'d love to hear about your project! Here\'s how you can share your requirements:\n\n📧 **Email**: Send detailed requirements to Engg.akashsingh@gmail.com\n📋 **Include**: Project type, technology stack, timeline, and budget\n💬 **Or**: Continue our conversation here - tell me about your project!',
    buttons: [
      {
        id: 'email_requirements',
        label: '📧 Email Requirements',
        value: 'email_requirements',
        action: 'link',
        url: 'mailto:Engg.akashsingh@gmail.com?subject=Project Requirements&body=Hi Akash,%0D%0A%0D%0AProject Details:%0D%0A- Project Type:%0D%0A- Technology Stack:%0D%0A- Timeline:%0D%0A- Budget Range:%0D%0A%0D%0ADescription:%0D%0A%0D%0ABest regards'
      },
      {
        id: 'discuss_here',
        label: '💬 Discuss Here',
        value: 'discuss_project_here',
        action: 'message'
      }
    ]
  }
];
