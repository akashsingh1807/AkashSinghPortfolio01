import { ChatIntent, CHAT_INTENTS } from '@/types/chat';

/**
 * Analyzes user input and determines the most likely intent using pattern matching
 * @param userInput - The user's input text to analyze
 * @returns The best matching intent or null if no match found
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
 * Calculates confidence score for intent matching
 * @param userInput - The user's input text
 * @param intent - The intent to check against
 * @returns Confidence score between 0 and 1
 */
export function calculateIntentConfidence(userInput: string, intent: ChatIntent): number {
  const input = userInput.toLowerCase().trim();
  let matches = 0;
  let totalPatterns = intent.patterns.length;

  for (const pattern of intent.patterns) {
    if (input.includes(pattern.toLowerCase())) {
      matches++;
    }
  }

  return totalPatterns > 0 ? matches / totalPatterns : 0;
}