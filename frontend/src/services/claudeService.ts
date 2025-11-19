/**
 * Claude API Service
 * Provides word definitions and explanations using Claude API
 */

import { WordExplanation } from '../components/WordExplanationModal';

const CLAUDE_API_KEY = process.env.REACT_APP_CLAUDE_API_KEY || '';
const CLAUDE_API_URL = 'https://api.anthropic.com/v1/messages';

interface ClaudeAPIRequest {
  model: string;
  max_tokens: number;
  messages: Array<{
    role: 'user' | 'assistant';
    content: string;
  }>;
}

interface ClaudeAPIResponse {
  content: Array<{
    type: string;
    text: string;
  }>;
}

/**
 * Parse Claude's response to extract word explanation
 */
const parseWordExplanation = (text: string): WordExplanation => {
  // Try to extract JSON from Claude's response
  const jsonMatch = text.match(/\{[\s\S]*\}/);

  if (jsonMatch) {
    try {
      const parsed = JSON.parse(jsonMatch[0]);
      return {
        word: parsed.word || '',
        pronunciation: parsed.pronunciation,
        partOfSpeech: parsed.partOfSpeech || parsed.part_of_speech,
        definition: parsed.definition || '',
        examples: parsed.examples || [],
        synonyms: parsed.synonyms || [],
      };
    } catch (e) {
      // JSON parsing failed, fallback to text parsing
    }
  }

  // Fallback: extract information from plain text response
  const explanation: WordExplanation = {
    word: '',
    definition: text,
    examples: [],
    synonyms: [],
  };

  return explanation;
};

/**
 * Generic function to get response from Claude API
 */
export const getClaudeResponse = async (prompt: string): Promise<string> => {
  if (!CLAUDE_API_KEY) {
    throw new Error('Claude API key not configured. Please add REACT_APP_CLAUDE_API_KEY to your environment.');
  }

  try {
    const payload: ClaudeAPIRequest = {
      model: 'claude-3-5-sonnet-20241022',
      max_tokens: 1000,
      messages: [
        {
          role: 'user',
          content: prompt,
        },
      ],
    };

    const response = await fetch(CLAUDE_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': CLAUDE_API_KEY,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    const data: ClaudeAPIResponse = await response.json();
    return data.content[0].text;
  } catch (error) {
    console.error('Error calling Claude API:', error);
    throw error;
  }
};

/**
 * Get word explanation from Claude API
 */
export const getWordExplanation = async (
  word: string
): Promise<WordExplanation> => {
  if (!CLAUDE_API_KEY) {
    return {
      word,
      definition: 'API key not configured',
      error: 'Claude API is not configured. Please add REACT_APP_CLAUDE_API_KEY to your environment.',
    };
  }

  try {
    const prompt = `Provide a clear, concise English definition for the word "${word}".
Format your response as JSON with the following structure:
{
  "word": "${word}",
  "pronunciation": "phonetic pronunciation (optional)",
  "part_of_speech": "noun/verb/adjective/etc",
  "definition": "clear definition in 1-2 sentences",
  "examples": ["example sentence 1", "example sentence 2"],
  "synonyms": ["synonym1", "synonym2"]
}

Only return valid JSON, no additional text.`;

    const payload: ClaudeAPIRequest = {
      model: 'claude-3-5-sonnet-20241022',
      max_tokens: 500,
      messages: [
        {
          role: 'user',
          content: prompt,
        },
      ],
    };

    const response = await fetch(CLAUDE_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': CLAUDE_API_KEY,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const errorData = await response.json();
      console.error('Claude API error:', errorData);

      if (response.status === 401) {
        return {
          word,
          definition: 'Authentication failed',
          error: 'Claude API key is invalid. Please check your configuration.',
        };
      }

      return {
        word,
        definition: `Error: ${response.statusText}`,
        error: 'Failed to fetch definition from Claude API',
      };
    }

    const data: ClaudeAPIResponse = await response.json();
    const responseText = data.content[0]?.text || '';

    const explanation = parseWordExplanation(responseText);
    explanation.word = word;

    return explanation;
  } catch (error) {
    console.error('Error fetching word explanation:', error);

    return {
      word,
      definition: 'Unable to fetch definition',
      error: error instanceof Error ? error.message : 'An error occurred while fetching the definition',
    };
  }
};

/**
 * Get batch explanations for multiple words
 */
export const getWordsExplanations = async (
  words: string[]
): Promise<Record<string, WordExplanation>> => {
  const explanations: Record<string, WordExplanation> = {};

  for (const word of words) {
    try {
      explanations[word] = await getWordExplanation(word);
      // Add a small delay to avoid rate limiting
      await new Promise(resolve => setTimeout(resolve, 500));
    } catch (error) {
      console.error(`Error fetching explanation for "${word}":`, error);
      explanations[word] = {
        word,
        definition: 'Failed to load',
        error: 'Could not fetch definition',
      };
    }
  }

  return explanations;
};

export default {
  getClaudeResponse,
  getWordExplanation,
  getWordsExplanations,
};
