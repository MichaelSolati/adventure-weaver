/**
 * @fileOverview AI Model Configuration
 *
 * This file configures the AI models used in the application.
 * It uses the Vercel AI SDK to create an OpenAI-compatible provider.
 */

import {createOpenAI, OpenAIProviderSettings} from '@ai-sdk/openai';

import {config} from '@/lib/config';

const providerSettings: OpenAIProviderSettings = {
  apiKey: config.ai.llm.apiKey,
};

if (config.ai.llm.baseURL) {
  providerSettings.baseURL = config.ai.llm.baseURL;
}

const openaiProvider = createOpenAI(providerSettings);

/**
 * The configured LLM model instance.
 * Usage: `await generateText({ model: llmModel, ... })`
 */
export const llmModel = openaiProvider.chat(config.ai.llm.model);
