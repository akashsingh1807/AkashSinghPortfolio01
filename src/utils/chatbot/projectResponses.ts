import { ChatResponse } from './responseGenerator';

/**
 * Generates project-specific responses based on project ID
 * @param projectId - The project identifier
 * @returns Formatted project response
 */
export function generateProjectResponse(projectId: string): ChatResponse {
  switch (projectId) {
    case 'view_nextgen_project':
      return generateNextGenResponse();
    case 'view_opentext_project':
      return generateOpenTextResponse();
    case 'view_frontier_project':
      return generateFrontierResponse();
    case 'view_filming_eye_project':
      return generateFilmingEyeResponse();
    case 'view_feeding_trends_project':
      return generateFeedingTrendsResponse();
    case 'view_nldb_project':
      return generateNLDBResponse();
    default:
      return generateDefaultProjectResponse();
  }
}

/**
 * Generates response for NextGen Healthcare project
 */
function generateNextGenResponse(): ChatResponse {
  return {
    content: "🏥 **NextGen Healthcare Portal**\n\nAkash worked as a Senior Software Engineer on this healthcare solutions platform:\n\n**Technologies Used:**\n• Java & Spring Boot\n• Microservices Architecture\n• RESTful APIs\n• AWS/Azure Cloud\n• Hibernate & MySQL/PostgreSQL\n• Docker & Kubernetes\n• FHIR & HL7 Standards\n\n**Key Contributions:**\n• Designed scalable, high-performance applications\n• Built and optimized RESTful APIs\n• Implemented cloud-based healthcare solutions\n• Ensured seamless integration with healthcare data systems\n\nThis project serves healthcare providers with robust, compliant solutions.",
    buttons: [
      {
        id: 'visit_nextgen',
        label: '🌐 Visit NextGen',
        value: 'visit_nextgen',
        action: 'link',
        url: 'https://www.nextgen.com/'
      },
      {
        id: 'back_to_projects',
        label: '⬅️ Back to Projects',
        value: 'show_projects',
        action: 'message'
      }
    ]
  };
}

/**
 * Generates response for OpenText Network Automation project
 */
function generateOpenTextResponse(): ChatResponse {
  return {
    content: "🔧 **Network Automation - OpenText**\n\nAkash served as Senior Software Engineer for two years on OpenText's enterprise Network Automation platform, contributing to multiple major releases and feature developments.\n\n**Major Contributions:**\n\n**Source Control Management (SCM) Integration**\nLed the development of GitHub and GitLab integration, enabling version-controlled automation workflows for Change Plans and Diagnostic operations.\n\n**Ansible Playbook Integration**\nImplemented Ansible as an advanced scripting language within the NetDevOps framework, supporting complex network automation scenarios.\n\n**Platform Enhancements:**\n• Migrated Java 8 to Java 11 codebase\n• Containerized applications with Docker\n• Enhanced REST API architecture\n• Implemented comprehensive test automation\n• Contributed to AWS/Azure cloud deployments\n\n**Technologies:** Java, Spring Boot, Microservices, REST APIs, Docker, Kubernetes, AWS, Azure, MySQL, SCM Integration, GitHub, GitLab, Ansible, NetDevOps.\n\nThis enterprise platform automates network device lifecycle management with advanced compliance, monitoring, and provisioning capabilities.",
    buttons: [
      {
        id: 'visit_opentext',
        label: '🔗 Visit OpenText',
        value: 'visit_opentext',
        action: 'link',
        url: 'https://www.opentext.com/products/network-automation'
      },
      {
        id: 'back_to_projects',
        label: '⬅️ Back to Projects',
        value: 'show_projects',
        action: 'message'
      }
    ]
  };
}

/**
 * Generates response for Frontier project
 */
function generateFrontierResponse(): ChatResponse {
  return {
    content: "🇸🇬 **Frontier - Singapore Government Business Licensing**\n\nAkash contributed to this one-stop Business Licensing platform for Singapore Community end-users, under the Singapore Government.\n\n**Technologies Used:**\n• Spring MVC & Java\n• Hibernate & MySQL\n• RESTful APIs\n• JSP, JavaScript & jQuery\n• HTML, CSS & PostgreSQL\n• Docker & AWS\n\n**Key Contributions:**\n• Implemented various business license modules\n• Developed and maintained RESTful APIs\n• Handled production defect resolution\n• Ensured seamless module integration\n• Optimized system performance\n\nThis platform serves Singapore community end-users for business licensing needs.",
    buttons: [
      {
        id: 'visit_frontier',
        label: '🇸🇬 Visit Frontier',
        value: 'visit_frontier',
        action: 'link',
        url: 'https://licence1.business.gov.sg/feportal/web/frontier/home'
      },
      {
        id: 'back_to_projects',
        label: '⬅️ Back to Projects',
        value: 'show_projects',
        action: 'message'
      }
    ]
  };
}

/**
 * Generates response for Filming Eye Studio project
 */
function generateFilmingEyeResponse(): ChatResponse {
  return {
    content: "🎬 **Filming Eye Studio**\n\nAkash developed this bold, cinematic web application for a film production studio, featuring responsive frontend development, backend integration, and a showcase-ready platform.\n\n**Technologies Used:**\n• Full Stack Development\n• Frontend & Backend\n• React & Node.js\n• JavaScript, HTML & CSS\n• Angular & Illustrator\n\n**Key Features:**\n• Responsive frontend development\n• Backend integration\n• Showcase-ready platform\n• Cinematic design approach\n\nThis platform serves the film production industry with professional web presence.",
    buttons: [
      {
        id: 'visit_filming_eye',
        label: '🎬 Visit Filming Eye',
        value: 'visit_filming_eye',
        action: 'link',
        url: 'https://filmingeye.com/'
      },
      {
        id: 'back_to_projects',
        label: '⬅️ Back to Projects',
        value: 'show_projects',
        action: 'message'
      }
    ]
  };
}

/**
 * Generates response for Feeding Trends project
 */
function generateFeedingTrendsResponse(): ChatResponse {
  return {
    content: "🍽️ **Feeding Trends**\n\nAkash led the redevelopment of this responsive storytelling platform, focused on immersive user experiences, optimized performance, and a robust backend system.\n\n**Technologies Used:**\n• Full Stack Development\n• Frontend & Backend\n• React & Node.js\n• JavaScript, HTML & CSS\n• Angular & Illustrator\n\n**Key Features:**\n• Immersive user experiences\n• Optimized performance\n• Robust backend system\n• Responsive storytelling platform\n\nThis platform serves content creators with professional publishing tools.",
    buttons: [
      {
        id: 'visit_feeding_trends',
        label: '🍽️ Visit Feeding Trends',
        value: 'visit_feeding_trends',
        action: 'link',
        url: 'https://feedingtrends.com/'
      },
      {
        id: 'back_to_projects',
        label: '⬅️ Back to Projects',
        value: 'show_projects',
        action: 'message'
      }
    ]
  };
}

/**
 * Generates response for NLDB project
 */
function generateNLDBResponse(): ChatResponse {
  return {
    content: "🤖 **NLDB Query - Natural Language Database Tool**\n\nAkash developed this advanced AI-powered database interaction platform that allows users to query databases using natural language.\n\n**Technologies Used:**\n• AWS Bedrock & Llama LLM\n• Natural Language Processing\n• Oracle & MySQL Databases\n• Java & Spring Boot\n• Microservices Architecture\n• Machine Learning & AI\n• REST APIs & Docker\n\n**Key Features:**\n• Natural language database queries\n• Schema understanding\n• Query optimization\n• Automated report generation\n• Real-time data visualization\n\nThis cutting-edge platform revolutionizes database interaction with AI-powered natural language processing.",
    buttons: [
      {
        id: 'back_to_projects',
        label: '⬅️ Back to Projects',
        value: 'show_projects',
        action: 'message'
      }
    ]
  };
}

/**
 * Generates default project response
 */
function generateDefaultProjectResponse(): ChatResponse {
  return {
    content: "I'd be happy to tell you about Akash's projects! He has extensive experience in healthcare, enterprise systems, AI, and web development. Which project interests you most?",
    buttons: [
      {
        id: 'view_nldb',
        label: '🤖 AI Database Tool',
        value: 'view_nldb_project',
        action: 'message'
      },
      {
        id: 'view_opentext',
        label: '🔧 Network Automation',
        value: 'view_opentext_project',
        action: 'link',
        url: 'https://www.opentext.com/products/network-automation'
      },
      {
        id: 'view_nextgen',
        label: '🏥 Healthcare Platform',
        value: 'view_nextgen_project',
        action: 'link',
        url: 'https://www.nextgen.com/'
      }
    ]
  };
}