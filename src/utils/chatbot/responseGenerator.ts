import { QuickReplyButton } from '@/types/chat';
import { analyzeIntent } from './intentAnalyzer';
import { generateProjectResponse } from './projectResponses';

export interface ChatResponse {
  content: string;
  buttons?: QuickReplyButton[];
  links?: any[];
}

/**
 * Generates a response based on user input using intent analysis
 * @param userInput - The user's input text
 * @returns Formatted response with content, buttons, and links
 */
export function generateResponse(userInput: string): ChatResponse {
  const intent = analyzeIntent(userInput);

  if (!intent) {
    return generateDefaultResponse();
  }

  const result: ChatResponse = {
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

/**
 * Generates a default response when no intent is matched
 * @returns Default fallback response
 */
function generateDefaultResponse(): ChatResponse {
  return {
    content: "I'm not sure I understand that. I can help you with:\n\n🚀 **Projects** - Explore Akash's portfolio\n🎓 **Qualifications** - View skills and experience\n📝 **Requirements** - Discuss project needs\n📞 **Contact** - Get in touch\n\nWhat would you like to know?",
    buttons: [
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
        id: 'contact',
        label: '📞 Contact Support',
        value: 'contact_support',
        action: 'message'
      }
    ]
  };
}

/**
 * Generates a response for project-specific queries
 * @param projectId - The project identifier
 * @returns Project-specific response
 */
export function generateProjectSpecificResponse(projectId: string): ChatResponse {
  return generateProjectResponse(projectId);
}