import { openai } from '@ai-sdk/openai';
import { anthropic } from '@ai-sdk/anthropic';
import { google } from '@ai-sdk/google';
import { generateText } from 'ai';

export interface AIResponse {
  model: string;
  response: string;
  error?: string;
}

interface AIOptions {
  maxTokens?: number;
}

export async function generateResponseFromModel(
  modelId: string,
  prompt: string,
  apiKey: string,
  options?: AIOptions
): Promise<AIResponse> {
  try {
    let response: string;

    // Set environment variable for the API key
    let envKeyName: string;
    let originalEnvKey: string | undefined;

    switch (modelId) {
      case 'openai':
        envKeyName = 'OPENAI_API_KEY';
        break;
      case 'anthropic':
        envKeyName = 'ANTHROPIC_API_KEY';
        break;
      case 'google':
        envKeyName = 'GOOGLE_GENERATIVE_AI_API_KEY';
        break;
      default:
        throw new Error(`Unsupported model: ${modelId}`);
    }

    originalEnvKey = process.env[envKeyName];
    process.env[envKeyName] = apiKey;

    const maxTokens = options?.maxTokens ?? 300;

    try {
      switch (modelId) {
        case 'openai': {
          const openaiResult = await generateText({
            model: openai('gpt-4o-mini'),
            prompt,
            maxTokens,
          });
          response = openaiResult.text;
          break;
        }
        case 'anthropic': {
          const anthropicResult = await generateText({
            model: anthropic('claude-3-haiku-20240307'),
            prompt,
            maxTokens,
          });
          response = anthropicResult.text;
          break;
        }
        case 'google': {
          const googleResult = await generateText({
            model: google('gemini-1.5-flash'),
            prompt,
            maxTokens,
          });
          response = googleResult.text;
          break;
        }
        default:
          throw new Error(`Unsupported model: ${modelId}`);
      }
    } finally {
      // Restore original environment variable
      if (originalEnvKey) {
        process.env[envKeyName] = originalEnvKey;
      } else {
        delete process.env[envKeyName];
      }
    }

    return {
      model: modelId,
      response,
    };
  } catch (error) {
    console.error(`Error with ${modelId}:`, error);
    
    // Provide more specific error messages
    let errorMessage = 'Unknown error occurred';
    if (error instanceof Error) {
      if (error.message.includes('API key')) {
        errorMessage = `Invalid API key for ${modelId}. Please check your key and try again.`;
      } else if (error.message.includes('rate limit') || error.message.includes('quota')) {
        errorMessage = `Quota exceeded for ${modelId}. Please check your account limits.`;
      } else {
        errorMessage = error.message;
      }
    }
    
    return {
      model: modelId,
      response: '',
      error: errorMessage,
    };
  }
}

export function getModelDisplayName(modelId: string): string {
  const modelNames: Record<string, string> = {
    openai: 'ChatGPT',
    anthropic: 'Claude',
    google: 'Gemini',
  };
  return modelNames[modelId] || modelId;
}
