// Chatbot module exports - following SOLID principles with single responsibility modules

export { analyzeIntent, calculateIntentConfidence } from './intentAnalyzer';
export { generateResponse, generateProjectSpecificResponse, type ChatResponse } from './responseGenerator';
export { generateProjectResponse } from './projectResponses';
export {
  handleQuickReply,
  createWelcomeMessage,
  generateMessageId,
  formatMessagesForAI,
  createSystemPrompt,
  sanitizeUserInput,
  shouldUseAI
} from './chatbotUtils';