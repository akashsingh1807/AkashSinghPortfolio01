/**
 * Chat context for managing conversational chatbot state
 * Provides centralized state management for the AI chatbot functionality
 */

import React, { createContext, useContext, useState, useCallback } from 'react';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { ChatMessage, ChatContext as ChatContextType } from '@/types/chat';
import {
  generateResponse,
  handleQuickReply,
  createWelcomeMessage,
  generateMessageId,
  formatMessagesForAI,
  createSystemPrompt,
  sanitizeUserInput,
  shouldUseAI
} from '@/utils/chatbot/';
import { logger } from '@/utils/logger';

interface ChatProviderProps {
  children: React.ReactNode;
}

interface ChatContextValue extends ChatContextType {
  sendMessage: (content: string) => Promise<void>;
  sendQuickReply: (buttonValue: string) => Promise<void>;
  clearChat: () => void;
  isTyping: boolean;
}

const ChatContext = createContext<ChatContextValue | undefined>(undefined);

export const ChatProvider: React.FC<ChatProviderProps> = ({ children }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([createWelcomeMessage()]);
  const [isLoading, setIsLoading] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sessionId] = useState(() => `session_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`);

  /**
   * Adds a message to the chat
   */
  const addMessage = useCallback((message: ChatMessage) => {
    setMessages(prev => [...prev, message]);
  }, []);

  /**
   * Generates AI response using Google Gemini
   */
  const generateAIResponse = async (userMessage: string, conversationHistory: ChatMessage[]): Promise<string> => {
    const geminiApiKey = import.meta.env.VITE_GOOGLE_API_KEY || process.env.GOOGLE_API_KEY;

    if (!geminiApiKey) {
      throw new Error('Google API key not configured');
    }

    const genAI = new GoogleGenerativeAI(geminiApiKey);
    const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });

    const systemPrompt = createSystemPrompt();
    const formattedMessages = formatMessagesForAI(conversationHistory);

    // Convert conversation history to Gemini format, starting with system prompt
    const history = [
      {
        role: 'user',
        parts: [{ text: systemPrompt }]
      },
      {
        role: 'model',
        parts: [{ text: 'I understand my role and will follow these guidelines.' }]
      },
      ...formattedMessages.map(msg => ({
        role: msg.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: msg.content }]
      }))
    ];

    const chat = model.startChat({
      history: history,
      generationConfig: {
        maxOutputTokens: 150,
        temperature: 0.7,
      },
    });

    const result = await chat.sendMessage(userMessage);
    const response = await result.response;
    const text = response.text();

    return text || 'I apologize, but I cannot generate a response right now.';
  };

  /**
   * Sends a text message and generates response
   */
  const sendMessage = useCallback(async (content: string) => {
    const sanitizedContent = sanitizeUserInput(content);
    if (!sanitizedContent.trim()) return;

    setError(null);
    setIsLoading(true);
    setIsTyping(true);

    // Add user message
    const userMessage: ChatMessage = {
      id: generateMessageId(),
      content: sanitizedContent,
      role: 'user',
      timestamp: new Date(),
      type: 'text'
    };

    addMessage(userMessage);

    try {
      let responseData;

      // Determine whether to use AI or rule-based response
      if (shouldUseAI(sanitizedContent)) {
        // Use Gemini AI for complex queries
        const aiResponse = await generateAIResponse(sanitizedContent, messages);
        responseData = {
          content: aiResponse,
          buttons: undefined,
          links: undefined
        };
      } else {
        // Use rule-based response for simple queries
        responseData = generateResponse(sanitizedContent);
      }

      // Simulate typing delay
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Add assistant response
      const assistantMessage: ChatMessage = {
        id: generateMessageId(),
        content: responseData.content,
        role: 'assistant',
        timestamp: new Date(),
        type: responseData.buttons ? 'menu' : 'text',
        metadata: {
          buttons: responseData.buttons,
          links: responseData.links
        }
      };

      addMessage(assistantMessage);
    } catch (error) {
      logger.error('Error sending message', error, 'ChatContext');

      // Fallback to rule-based response on AI failure
      const fallbackResponse = generateResponse(sanitizedContent);

      const errorMessage: ChatMessage = {
        id: generateMessageId(),
        content: fallbackResponse.content,
        role: 'assistant',
        timestamp: new Date(),
        type: 'menu',
        metadata: {
          buttons: fallbackResponse.buttons
        }
      };

      addMessage(errorMessage);
      setError('AI service temporarily unavailable. Using fallback responses.');
    } finally {
      setIsLoading(false);
      setIsTyping(false);
    }
  }, [messages, addMessage]);

  /**
   * Handles quick reply button clicks
   */
  const sendQuickReply = useCallback(async (buttonValue: string) => {
    setError(null);
    setIsLoading(true);
    setIsTyping(true);

    try {
      const responseData = handleQuickReply(buttonValue);

      // Simulate processing delay
      await new Promise(resolve => setTimeout(resolve, 500));

      const assistantMessage: ChatMessage = {
        id: generateMessageId(),
        content: responseData.content,
        role: 'assistant',
        timestamp: new Date(),
        type: responseData.buttons ? 'menu' : 'text',
        metadata: {
          buttons: responseData.buttons,
          links: responseData.links
        }
      };

      addMessage(assistantMessage);
    } catch (error) {
      logger.error('Error handling quick reply', error, 'ChatContext');
      setError('Failed to process your request. Please try again.');
    } finally {
      setIsLoading(false);
      setIsTyping(false);
    }
  }, [addMessage]);

  /**
   * Clears the chat and resets to welcome message
   */
  const clearChat = useCallback(() => {
    setMessages([createWelcomeMessage()]);
    setError(null);
    setIsLoading(false);
    setIsTyping(false);
  }, []);

  const value: ChatContextValue = {
    messages,
    isLoading,
    isTyping,
    error,
    sessionId,
    sendMessage,
    sendQuickReply,
    clearChat
  };

  return (
    <ChatContext.Provider value={value}>
      {children}
    </ChatContext.Provider>
  );
};

/**
 * Hook to use the chat context
 */
export const useChat = (): ChatContextValue => {
  const context = useContext(ChatContext);
  if (!context) {
    throw new Error('useChat must be used within a ChatProvider');
  }
  return context;
};
