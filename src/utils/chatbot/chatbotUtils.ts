import { ChatMessage, QuickReplyButton, MAIN_MENU_OPTIONS } from '@/types/chat';

/**
 * Handles quick reply button clicks and returns appropriate responses
 * @param buttonValue - The value of the clicked button
 * @returns Response object with content, buttons, and links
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
          }
        ]
      };

    default:
      return {
        content: "I'm not sure I understand that. Here are some things I can help you with:",
        buttons: MAIN_MENU_OPTIONS
      };
  }
}

/**
 * Creates a welcome message with main menu options
 * @returns Welcome message with menu buttons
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
 * @returns Unique message identifier
 */
export function generateMessageId(): string {
  return `msg_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
}

/**
 * Formats chat messages for AI API consumption
 * @param messages - Array of chat messages
 * @returns Formatted messages for AI processing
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
 * @returns System prompt string for AI context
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
 * @param input - Raw user input
 * @returns Sanitized input string
 */
export function sanitizeUserInput(input: string): string {
  return input
    .trim()
    .replace(/[<>]/g, '') // Remove potential HTML tags
    .substring(0, 500); // Limit length
}

/**
 * Determines if a message should trigger AI processing or use rule-based responses
 * @param userInput - The user's input text
 * @returns True if AI should be used, false for rule-based responses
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