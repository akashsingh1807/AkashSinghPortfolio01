// Chatbot utility functions for natural language understanding and response generation

import { ChatMessage, ChatIntent, QuickReplyButton, CHAT_INTENTS, MAIN_MENU_OPTIONS } from '@/types/chat';

/**
 * Analyzes user input and determines the most likely intent
 */
export function analyzeIntent(userInput: string): ChatIntent | null {
  const input = userInput.toLowerCase().trim();

  // Find the best matching intent based on patterns
  let bestMatch: { intent: ChatIntent; score: number } | null = null;

  for (const intent of CHAT_INTENTS) {
    let score = 0;

    for (const pattern of intent.patterns) {
      if (input.includes(pattern.toLowerCase())) {
        // Exact match gets higher score
        if (input === pattern.toLowerCase()) {
          score += 10;
        } else {
          score += 5;
        }
      }
    }

    if (score > 0 && (!bestMatch || score > bestMatch.score)) {
      bestMatch = { intent, score };
    }
  }

  return bestMatch ? bestMatch.intent : null;
}

/**
 * Generates a response based on user input using intent analysis
 */
export function generateResponse(userInput: string): {
  content: string;
  buttons?: QuickReplyButton[];
  links?: any[];
} {
  const intent = analyzeIntent(userInput);

  if (intent) {
    const result: { content: string; buttons?: QuickReplyButton[]; links?: any[] } = {
      content: intent.response
    };

    if (intent.buttons) {
      result.buttons = intent.buttons;
    }

    if (intent.links) {
      result.links = intent.links;
    }

    return result;
  }

  // Fallback response for unrecognized input
  return {
    content: "I'm not sure I understand that. Here are some things I can help you with:",
    buttons: MAIN_MENU_OPTIONS
  };
}

/**
 * Handles quick reply button actions
 */
export function handleQuickReply(buttonValue: string): {
  content: string;
  buttons?: QuickReplyButton[];
  links?: any[];
} {
  switch (buttonValue) {
    case 'show_projects':
      return {
        content: "🚀 **Akash's Featured Projects**\n\nHere are some of his most impressive works spanning multiple domains:\n\n🏪 **E-Commerce Platforms** - Full-stack solutions with payment integration\n🏢 **Enterprise Systems** - Scalable microservices architectures\n🤖 **AI & Machine Learning** - Advanced AI applications with LLMs\n📱 **Web Applications** - Modern responsive platforms\n☁️ **Cloud Solutions** - AWS/Azure deployments with DevOps\n\nWhich type of project interests you most?",
        buttons: [
          {
            id: 'ecommerce_projects',
            label: '🛒 E-Commerce',
            value: 'project_category_ecommerce',
            action: 'message'
          },
          {
            id: 'enterprise_projects',
            label: '🏢 Enterprise',
            value: 'project_category_enterprise',
            action: 'message'
          },
          {
            id: 'ai_projects',
            label: '🤖 AI & ML',
            value: 'project_category_ai',
            action: 'message'
          },
          {
            id: 'mobile_projects',
            label: '📱 Web Apps',
            value: 'project_category_mobile',
            action: 'message'
          },
          {
            id: 'all_projects',
            label: '📂 View All',
            value: 'project_category_all',
            action: 'message'
          }
        ]
      };

    case 'show_qualifications':
      return {
        content: "🎯 **Akash's Technical Expertise**\n\n**Core Technologies:**\n• Java & Spring Boot (Expert)\n• React & TypeScript (Advanced)\n• Microservices Architecture\n• Cloud Platforms (AWS/Azure)\n• DevOps & CI/CD Pipelines\n\n**Certifications:**\n• AWS Certified Solutions Architect\n• Oracle Java Certification\n• Spring Professional Certification\n\n**Experience:** 5+ years in Full Stack Development\n\nWhat specific technology would you like to know more about?",
        buttons: [
          {
            id: 'java_spring',
            label: '☕ Java/Spring',
            value: 'tech_java_spring',
            action: 'message'
          },
          {
            id: 'react_typescript',
            label: '⚛️ React/TypeScript',
            value: 'tech_react_ts',
            action: 'message'
          },
          {
            id: 'cloud_devops',
            label: '☁️ Cloud/DevOps',
            value: 'tech_cloud_devops',
            action: 'message'
          },
          {
            id: 'download_resume',
            label: '📄 Get Resume',
            value: 'download_resume',
            action: 'link',
            url: 'mailto:Engg.akashsingh@gmail.com?subject=Resume Request&body=Hi Akash,%0D%0A%0D%0ACould you please send me your resume?%0D%0A%0D%0AThanks!'
          }
        ]
      };

    case 'contact_support':
      return {
        content: "📞 **Let's Get In Touch!**\n\nAkash is always excited to discuss new opportunities. Here are the best ways to reach him:\n\n📧 **Email**: Engg.akashsingh@gmail.com\n💼 **LinkedIn**: https://www.linkedin.com/in/itsmeakashsingh/\n📱 **Phone**: +91 8948479209\n\nWhat's the best way for you to connect?",
        buttons: [
          {
            id: 'email_now',
            label: '📧 Email Now',
            value: 'email_contact',
            action: 'link',
            url: 'mailto:Engg.akashsingh@gmail.com?subject=Hello from Portfolio&body=Hi Akash,%0D%0A%0D%0AI found your portfolio and wanted to connect.%0D%0A%0D%0ABest regards'
          },
          {
            id: 'linkedin_connect',
            label: '💼 LinkedIn',
            value: 'linkedin_contact',
            action: 'link',
            url: 'https://www.linkedin.com/in/itsmeakashsingh/'
          },
          {
            id: 'call_direct',
            label: '📞 Call Now',
            value: 'call_contact',
            action: 'link',
            url: 'tel:+918948479209'
          }
        ]
      };

    case 'submit_requirements':
      return {
        content: "💼 **Ready to Work Together?**\n\nAkash specializes in building scalable, high-performance applications. Whether you need:\n\n🚀 **Web Applications** - Modern SPAs with cutting-edge tech\n📱 **Mobile Apps** - Cross-platform solutions\n🏢 **Enterprise Systems** - Robust, scalable architectures\n🛒 **E-Commerce** - Complete shopping platforms\n\nTell me about your project vision!",
        buttons: [
          {
            id: 'start_project_discussion',
            label: '💬 Discuss My Project',
            value: 'discuss_project_here',
            action: 'message'
          },
          {
            id: 'send_requirements',
            label: '📋 Send Requirements',
            value: 'email_requirements',
            action: 'link',
            url: 'mailto:Engg.akashsingh@gmail.com?subject=Project Requirements&body=Hi Akash,%0D%0A%0D%0AProject Details:%0D%0A- Project Type:%0D%0A- Technology Stack:%0D%0A- Timeline:%0D%0A- Budget Range:%0D%0A%0D%0ADescription:%0D%0A%0D%0ABest regards'
          },
          {
            id: 'schedule_call',
            label: '📅 Schedule a Call',
            value: 'schedule_call',
            action: 'link',
            url: 'mailto:Engg.akashsingh@gmail.com?subject=Schedule a Call&body=Hi Akash,%0D%0A%0D%0AI\'d like to schedule a call to discuss a project opportunity.%0D%0A%0D%0AAvailable times:%0D%0A%0D%0ABest regards'
          }
        ]
      };

    case 'discuss_project_here':
      return {
        content: "Great! I'd love to learn about your project. Please tell me:\n\n🎯 **What type of application** are you looking to build?\n⚙️ **What technologies** do you prefer or need?\n📅 **What's your timeline** for the project?\n💰 **Do you have a budget range** in mind?\n\nFeel free to share as much detail as you'd like - I'm here to help!",
        buttons: [
          {
            id: 'web_app',
            label: '🌐 Web Application',
            value: 'project_type_web',
            action: 'message'
          },
          {
            id: 'mobile_app',
            label: '📱 Mobile App',
            value: 'project_type_mobile',
            action: 'message'
          },
          {
            id: 'enterprise',
            label: '🏢 Enterprise System',
            value: 'project_type_enterprise',
            action: 'message'
          },
          {
            id: 'ecommerce',
            label: '🛒 E-commerce Platform',
            value: 'project_type_ecommerce',
            action: 'message'
          }
        ]
      };

    case 'project_type_web':
      return {
        content: "Excellent choice! Web applications are my specialty. I can help you build:\n\n🚀 **Modern SPAs** with React/TypeScript\n⚡ **Fast APIs** with Spring Boot\n☁️ **Cloud-native** solutions on AWS/Azure\n📊 **Real-time features** with WebSockets\n🔒 **Secure authentication** and authorization\n\nWhat specific features do you need in your web application?",
        buttons: MAIN_MENU_OPTIONS
      };

    case 'project_type_mobile':
      return {
        content: "Great! For mobile development, I can help with:\n\n📱 **React Native** for cross-platform apps\n🌐 **Progressive Web Apps** (PWAs)\n🔗 **API integration** with mobile backends\n📊 **Real-time data sync**\n🔔 **Push notifications**\n\nWhat type of mobile experience are you envisioning?",
        buttons: MAIN_MENU_OPTIONS
      };

    case 'project_type_enterprise':
      return {
        content: "Perfect! Enterprise systems are where I excel. I can help with:\n\n🏗️ **Microservices architecture**\n🔄 **System integration** and APIs\n📈 **Scalable solutions** for high traffic\n🛡️ **Enterprise security** standards\n📊 **Data analytics** and reporting\n☁️ **Cloud migration** strategies\n\nWhat's the scale and complexity of your enterprise needs?",
        buttons: MAIN_MENU_OPTIONS
      };

    case 'project_type_ecommerce':
      return {
        content: "E-commerce is one of my favorite domains! I can build:\n\n🛒 **Complete shopping platforms**\n💳 **Payment gateway integration**\n📦 **Inventory management**\n👥 **User management** and profiles\n📊 **Analytics and reporting**\n📱 **Mobile-responsive** design\n\nWhat's your target market and expected scale?",
        buttons: MAIN_MENU_OPTIONS
      };

    // Project category responses
    case 'project_category_ecommerce':
      return {
        content: "🛒 **E-Commerce & Marketplace Solutions**\n\nAkash specializes in building scalable e-commerce platforms with:\n\n💳 **Payment Integration** - Stripe, PayPal, Razorpay\n📦 **Inventory Management** - Real-time stock tracking\n👥 **User Management** - Customer profiles and authentication\n📊 **Analytics Dashboard** - Sales tracking and reporting\n🚚 **Order Management** - Complete fulfillment workflow\n\n**Featured Project:** NextGen Healthcare Portal\n• Healthcare solutions platform\n• Java, Spring Boot, Microservices\n• AWS/Azure cloud deployment\n\nWould you like to discuss your e-commerce needs?",
        buttons: [
          {
            id: 'view_nextgen',
            label: '🏥 View NextGen Project',
            value: 'view_nextgen_project',
            action: 'link',
            url: 'https://www.nextgen.com/'
          },
          {
            id: 'discuss_ecommerce',
            label: '💬 Discuss E-Commerce',
            value: 'discuss_project_here',
            action: 'message'
          },
          {
            id: 'back_to_projects',
            label: '⬅️ Back to Projects',
            value: 'show_projects',
            action: 'message'
          }
        ]
      };

    case 'project_category_enterprise':
      return {
        content: "🏢 **Enterprise & AI Solutions**\n\nAkash has extensive experience with large-scale enterprise systems and AI-powered tools:\n\n🔧 **Microservices Architecture** - Docker, Kubernetes orchestration\n🤖 **AI/ML Integration** - AWS Bedrock, Llama LLM, NLP\n📈 **High-Performance APIs** - RESTful and GraphQL\n🛡️ **Enterprise Security** - OAuth2, JWT, role-based access\n📊 **Real-time Analytics** - Data processing and visualization\n☁️ **Cloud Migration** - AWS/Azure deployments\n\n**Featured Projects:**\n• **NLDB Query - Natural Language Database Tool**: AI-powered database querying\n• **Network Automation - OpenText**: Compliance and monitoring platform\n• **Frontier - Singapore Government**: Business licensing platform\n\nWhat enterprise challenges are you facing?",
        buttons: [
          {
            id: 'view_nl_db_tool',
            label: '🤖 View AI Database Tool',
            value: 'view_nl_db_tool_project',
            action: 'message'
          },
          {
            id: 'view_opentext',
            label: '🔧 View OpenText Project',
            value: 'view_opentext_project',
            action: 'link',
            url: 'https://www.opentext.com/products/network-automation'
          },
          {
            id: 'view_frontier',
            label: '🇸🇬 View Frontier Project',
            value: 'view_frontier_project',
            action: 'link',
            url: 'https://licence1.business.gov.sg/feportal/web/frontier/home'
          },
          {
            id: 'discuss_enterprise',
            label: '💬 Discuss Enterprise',
            value: 'discuss_project_here',
            action: 'message'
          },
          {
            id: 'back_to_projects',
            label: '⬅️ Back to Projects',
            value: 'show_projects',
            action: 'message'
          }
        ]
      };

    case 'project_category_mobile':
      return {
        content: "📱 **Full-Stack Web Applications**\n\nAkash specializes in modern web applications with responsive design:\n\n⚛️ **React & TypeScript** - Modern frontend development\n🎨 **Responsive Design** - Mobile-first approach\n🔄 **Real-time Features** - WebSocket integration\n📊 **Data Visualization** - Interactive charts and dashboards\n🎬 **Media-Rich Apps** - Video, image, and content management\n\n**Featured Projects:**\n• **Filming Eye Studio**: Cinematic web app for film production\n• **Feeding Trends**: Responsive storytelling platform\n• **Elevito Design Agency**: Gradient-rich portfolio platform\n\nWhat type of web application are you looking to build?",
        buttons: [
          {
            id: 'view_filming_eye',
            label: '🎬 View Filming Eye',
            value: 'view_filming_eye_project',
            action: 'link',
            url: 'https://filmingeye.com/'
          },
          {
            id: 'view_feeding_trends',
            label: '🍽️ View Feeding Trends',
            value: 'view_feeding_trends_project',
            action: 'link',
            url: 'https://feedingtrends.com/'
          },
          {
            id: 'discuss_mobile',
            label: '💬 Discuss Web Apps',
            value: 'discuss_project_here',
            action: 'message'
          },
          {
            id: 'back_to_projects',
            label: '⬅️ Back to Projects',
            value: 'show_projects',
            action: 'message'
          }
        ]
      };

    case 'project_category_ai':
      return {
        content: "🤖 **AI & Machine Learning Solutions**\n\nAkash builds cutting-edge AI applications with advanced language models:\n\n🧠 **Large Language Models** - Integration with Llama, GPT, and custom models\n☁️ **AWS AI Services** - Bedrock, SageMaker, and AI infrastructure\n🔍 **Natural Language Processing** - Text analysis, generation, and understanding\n📊 **Data Intelligence** - Automated insights and predictive analytics\n🔒 **Secure AI** - Enterprise-grade AI with compliance\n\n**Featured Project:**\n• **NLDB Query Tool**: Natural language database interaction\n• Advanced SQL generation and query optimization\n• Multi-database support (Oracle, MySQL, RDBMS)\n\nWhat AI solution interests you?",
        buttons: [
          {
            id: 'view_nldb_tool',
            label: '🗄️ View NLDB Query Tool',
            value: 'view_nldb_project',
            action: 'message'
          },
          {
            id: 'discuss_ai',
            label: '💬 Discuss AI Solutions',
            value: 'discuss_project_here',
            action: 'message'
          },
          {
            id: 'back_to_projects',
            label: '⬅️ Back to Projects',
            value: 'show_projects',
            action: 'message'
          }
        ]
      };

    case 'project_category_all':
      return generateResponse('projects');

    // Technology detail responses
    case 'tech_java_spring':
      return {
        content: "☕ **Java & Spring Boot Expertise**\n\nAkash is a Java expert with deep Spring knowledge:\n\n🚀 **Spring Boot** - Microservices, REST APIs, data access\n🔧 **Spring Cloud** - Service discovery, config management\n🛡️ **Spring Security** - Authentication, authorization\n📊 **Spring Data** - JPA, MongoDB, Redis integration\n⚡ **Performance** - JVM tuning, caching strategies\n\n**Key Achievements:**\n• Built 15+ microservices architectures\n• 99.9% uptime on production systems\n• Led migration from monolith to microservices\n\nWant to know about specific Java implementations?",
        buttons: [
          {
            id: 'ask_java_question',
            label: '❓ Ask About Java',
            value: 'ask_tech_question',
            action: 'message'
          },
          {
            id: 'back_to_skills',
            label: '⬅️ Back to Skills',
            value: 'show_qualifications',
            action: 'message'
          }
        ]
      };

    case 'tech_react_ts':
      return {
        content: "⚛️ **React & TypeScript Mastery**\n\nAkash builds modern, scalable frontend applications:\n\n🎨 **React Ecosystem** - Hooks, Context, Redux Toolkit\n📝 **TypeScript** - Type-safe development, advanced patterns\n⚡ **Performance** - Code splitting, lazy loading, optimization\n🎯 **State Management** - Redux, Zustand, React Query\n🧪 **Testing** - Jest, React Testing Library\n\n**Notable Projects:**\n• Complex SPAs with 100K+ lines of code\n• Real-time dashboards with WebSocket integration\n• PWAs with offline functionality\n\nInterested in modern frontend architecture?",
        buttons: [
          {
            id: 'ask_react_question',
            label: '❓ Ask About React',
            value: 'ask_tech_question',
            action: 'message'
          },
          {
            id: 'back_to_skills',
            label: '⬅️ Back to Skills',
            value: 'show_qualifications',
            action: 'message'
          }
        ]
      };

    case 'tech_cloud_devops':
      return {
        content: "☁️ **Cloud & DevOps Excellence**\n\nAkash has extensive cloud and DevOps experience:\n\n🏗️ **AWS/Azure** - EC2, S3, Lambda, Kubernetes\n🔄 **CI/CD Pipelines** - GitHub Actions, Jenkins, GitLab\n📦 **Containerization** - Docker, Kubernetes orchestration\n📊 **Monitoring** - CloudWatch, Prometheus, Grafana\n🔒 **Infrastructure as Code** - Terraform, CloudFormation\n\n**Certifications:** AWS Certified Solutions Architect\n\n**Achievements:**\n• Architected auto-scaling systems\n• Reduced deployment time by 80%\n• Implemented zero-downtime deployments\n\nNeed cloud architecture advice?",
        buttons: [
          {
            id: 'ask_cloud_question',
            label: '❓ Ask About Cloud',
            value: 'ask_tech_question',
            action: 'message'
          },
          {
            id: 'back_to_skills',
            label: '⬅️ Back to Skills',
            value: 'show_qualifications',
            action: 'message'
          }
        ]
      };

    case 'ask_tech_question':
      return {
        content: "🤔 **Great Question!**\n\nI'm here to help with any technical questions about Akash's expertise. Feel free to ask about:\n\n• Specific technologies or frameworks\n• Architecture decisions\n• Best practices and patterns\n• Project implementation details\n• Performance optimization\n• Troubleshooting and debugging\n\nWhat's on your mind?",
        buttons: [
          {
            id: 'back_to_main',
            label: '🏠 Main Menu',
            value: 'main_menu',
            action: 'message'
          }
        ]
      };

    case 'main_menu':
      return {
        content: "What would you like to explore next?",
        buttons: [
          {
            id: 'projects_menu',
            label: '🚀 Projects',
            value: 'show_projects',
            action: 'message'
          },
          {
            id: 'skills_menu',
            label: '🎯 Skills',
            value: 'show_qualifications',
            action: 'message'
          },
          {
            id: 'contact_menu',
            label: '📞 Contact',
            value: 'contact_support',
            action: 'message'
          }
        ]
      };

    // Specific project view handlers
    case 'view_nextgen_project':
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

    case 'view_opentext_project':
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

    case 'view_frontier_project':
      return {
        content: "🇸🇬 **Frontier - Singapore Government Business Licensing**\n\nAkash contributed to this one-stop Business Licensing platform for Singapore:\n\n**Technologies Used:**\n• Spring MVC & Java\n• Hibernate & MySQL\n• RESTful APIs\n• JSP, JavaScript & jQuery\n• HTML, CSS & PostgreSQL\n• Docker & AWS\n\n**Key Contributions:**\n• Implemented various business license modules\n• Developed and maintained RESTful APIs\n• Handled production defect resolution\n• Ensured seamless module integration\n• Optimized system performance\n\nThis platform serves Singapore community end-users for business licensing needs.",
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

    case 'view_filming_eye_project':
      return {
        content: "🎬 **Filming Eye Studio**\n\nA bold, cinematic web application Akash built for a film production studio:\n\n**Technologies Used:**\n• Full Stack Development\n• React & Node.js\n• JavaScript, HTML & CSS\n• Angular Framework\n• Adobe Illustrator\n\n**Features:**\n• Responsive frontend development\n• Backend integration\n• Showcase-ready platform\n• Cinematic design approach\n• Production studio branding\n\nThis platform serves as a digital showcase for film production services.",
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

    case 'view_feeding_trends_project':
      return {
        content: "🍽️ **Feeding Trends**\n\nA responsive storytelling platform redevelopment showcasing Akash's full-stack expertise:\n\n**Technologies Used:**\n• Full Stack Development\n• React & Node.js\n• JavaScript, HTML & CSS\n• Angular Framework\n• Adobe Illustrator\n\n**Features:**\n• Immersive user experiences\n• Optimized performance\n• Robust backend system\n• Responsive design\n• Content management\n\nThis platform delivers engaging storytelling experiences with modern web technologies.",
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

    case 'view_nldb_project':
      return {
        content: "🗄️ **NLDB Query - Natural Language Database Tool**\n\nAn advanced AI-powered database interaction platform that revolutionizes how users interact with databases:\n\n**Core Technologies:**\n• **AWS Bedrock** - Foundation model orchestration\n• **Llama LLM** - Advanced language understanding\n• **Natural Language Processing** - Intent recognition and SQL generation\n• **Multi-Database Support** - Oracle, MySQL, PostgreSQL, RDBMS\n\n**Key Features:**\n• **Natural Language Queries** - Ask questions in plain English\n• **Intelligent SQL Generation** - Automatic query optimization\n• **Schema Understanding** - Dynamic database structure analysis\n• **Real-time Insights** - Automated data analysis and reporting\n• **Multi-tenant Architecture** - Secure database isolation\n\n**Architecture Highlights:**\n• **Microservices Design** - Scalable service-oriented architecture\n• **Event-Driven Processing** - Asynchronous query execution\n• **Advanced Caching** - Query result optimization\n• **Security Layer** - Row-level security and access control\n\n**Use Cases:**\n• Business analysts querying complex datasets\n• Data scientists exploring large databases\n• Developers prototyping database interactions\n• Executives getting instant business insights\n\nThis tool bridges the gap between technical database operations and business intelligence needs.",
        buttons: [
          {
            id: 'learn_more_nldb',
            label: '📚 Learn More About NLDB',
            value: 'learn_nldb_architecture',
            action: 'message'
          },
          {
            id: 'discuss_database_ai',
            label: '💬 Discuss Database AI',
            value: 'discuss_project_here',
            action: 'message'
          },
          {
            id: 'back_to_projects',
            label: '⬅️ Back to Projects',
            value: 'show_projects',
            action: 'message'
          }
        ]
      };

    case 'learn_nldb_architecture':
      return {
        content: "🏗️ **NLDB Query Architecture Deep Dive**\n\n**System Architecture:**\n\n1. **Frontend Layer (React/TypeScript)**\n   • Interactive query interface\n   • Real-time result visualization\n   • Query history and bookmarks\n\n2. **API Gateway (Spring Boot)**\n   • Request routing and authentication\n   • Rate limiting and security\n   • Multi-tenant request handling\n\n3. **AI Processing Engine**\n   • **AWS Bedrock Integration**\n     - Model selection and orchestration\n     - Token optimization and cost management\n   • **Llama LLM Processing**\n     - Natural language understanding\n     - Context-aware SQL generation\n     - Query intent classification\n\n4. **Database Abstraction Layer**\n   • **Multi-Database Connectors**\n     - Oracle Database adapter\n     - MySQL/PostgreSQL drivers\n     - Generic RDBMS support\n   • **Schema Discovery**\n     - Dynamic table/column analysis\n     - Relationship mapping\n     - Constraint understanding\n\n5. **Query Optimization Engine**\n   • **SQL Analysis & Optimization**\n     - Query performance tuning\n     - Index recommendation\n     - Execution plan optimization\n   • **Result Processing**\n     - Data aggregation and filtering\n     - Format conversion (JSON, CSV, XML)\n     - Pagination and streaming\n\n6. **Security & Compliance**\n   • **Authentication & Authorization**\n     - JWT-based user authentication\n     - Role-based database access\n     - Audit logging\n   • **Data Protection**\n     - Query sanitization\n     - SQL injection prevention\n     - PII data masking\n\n**Performance Metrics:**\n• Query response time: <2 seconds average\n• Natural language accuracy: 95%+\n• Concurrent users: 1000+ supported\n• Database connections: Auto-scaling\n\n**Deployment:** Docker containers on Kubernetes with AWS EKS orchestration.",
        buttons: [
          {
            id: 'back_to_nldb',
            label: '⬅️ Back to NLDB Project',
            value: 'view_nldb_project',
            action: 'message'
          },
          {
            id: 'discuss_implementation',
            label: '💬 Discuss Implementation',
            value: 'discuss_project_here',
            action: 'message'
          }
        ]
      };

    default:
      return {
        content: "How can I help you today?",
        buttons: [
          {
            id: 'explore_projects',
            label: '🚀 Explore Projects',
            value: 'show_projects',
            action: 'message'
          },
          {
            id: 'learn_skills',
            label: '🎯 Technical Skills',
            value: 'show_qualifications',
            action: 'message'
          },
          {
            id: 'get_in_touch',
            label: '📞 Get In Touch',
            value: 'contact_support',
            action: 'message'
          }
        ]
      };
  }
}

/**
 * Creates a welcome message with main menu options
 */
export function createWelcomeMessage(): ChatMessage {
  return {
    id: `msg_${Date.now()}`,
    content: "👋 **Hi there!** I'm Akash's AI assistant, here to help you discover his work and discuss potential collaborations!\n\nI can tell you about his **latest projects**, share his **technical expertise**, or help you **get in touch** with him directly. What interests you most?",
    role: 'assistant',
    timestamp: new Date(),
    type: 'menu',
    metadata: {
      buttons: [
        {
          id: 'projects',
          label: '🚀 See His Projects',
          value: 'show_projects',
          action: 'message'
        },
        {
          id: 'skills',
          label: '🎯 Technical Skills',
          value: 'show_qualifications',
          action: 'message'
        },
        {
          id: 'contact_quick',
          label: '📞 Quick Contact',
          value: 'contact_support',
          action: 'message'
        },
        {
          id: 'hire',
          label: '💼 Hire Akash',
          value: 'submit_requirements',
          action: 'message'
        }
      ]
    }
  };
}

/**
 * Generates a unique message ID
 */
export function generateMessageId(): string {
  return `msg_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
}

/**
 * Formats chat messages for AI API consumption
 */
export function formatMessagesForAI(messages: ChatMessage[]): Array<{role: 'user' | 'assistant'; content: string}> {
  return messages
    .filter(msg => msg.type === 'text' || !msg.type) // Only include text messages for AI context
    .map(msg => ({
      role: msg.role as 'user' | 'assistant',
      content: msg.content
    }));
}

/**
 * Creates a system prompt for the AI to understand the context
 */
export function createSystemPrompt(): string {
  return `You are Akash Singh's AI assistant for his portfolio website. You are conversational, helpful, and knowledgeable about Akash's work.

ABOUT AKASH:
- Full Stack Java Developer with 5+ years experience
- Specializes in Spring Boot, React, TypeScript, Microservices
- Expert in Cloud platforms (AWS/Azure), DevOps, CI/CD
- Advanced AI/ML expertise with AWS Bedrock and Large Language Models
- Built e-commerce platforms, enterprise systems, AI applications, and scalable solutions
- AWS Certified Solutions Architect, Oracle Java Certified
- Bachelor's in Computer Science
- Notable Project: NLDB Query - Natural language database interaction tool
- Contact: Engg.akashsingh@gmail.com | +91 8948479209 | https://www.linkedin.com/in/itsmeakashsingh/

CONVERSATION STYLE:
- Be conversational, friendly, and engaging like a knowledgeable colleague
- Answer ANY question the user asks - never redirect to other pages
- Provide detailed, helpful responses about Akash's experience and projects
- For project inquiries, ask specific follow-up questions to understand requirements
- Share concrete examples and achievements from Akash's work
- Keep responses informative but conversational (150-250 words)
- Use emojis strategically for visual appeal and emphasis
- Always offer to discuss projects in more detail or answer specific questions
- End responses with relevant quick reply options when appropriate
- Be proactive in offering help and showing enthusiasm for collaboration

IMPORTANT: Never redirect users to other pages or sections. Always provide a complete conversational response within the chat.`;
}

/**
 * Validates and sanitizes user input
 */
export function sanitizeUserInput(input: string): string {
  return input
    .trim()
    .replace(/[<>]/g, '') // Remove potential HTML tags
    .substring(0, 500); // Limit length
}

/**
 * Determines if a message should trigger AI processing or use rule-based responses
 */
export function shouldUseAI(userInput: string): boolean {
  const input = userInput.toLowerCase().trim();

  // Use rule-based for very simple, single-word queries
  const simplePatterns = ['hello', 'hi', 'hey', 'projects', 'skills', 'contact'];

  // Only use rule-based for exact matches or very simple greetings
  for (const pattern of simplePatterns) {
    if (input === pattern || input === pattern + '!') {
      return false; // Use rule-based response
    }
  }

  // Use AI for everything else to make it more conversational
  return true;
}
