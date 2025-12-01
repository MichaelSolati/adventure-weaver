/**
 * @fileOverview Adventure Suggestion Generator
 *
 * This file contains logic to generate creative adventure prompts
 * using the configured model.
 */

'use server';

import {generateText} from 'ai';

import {llmModel} from '@/lib/ai-models';
export interface AdventureSuggestionsOutput {
  suggestions: string[];
}

/**
 * Generates a list of adventure suggestions using AI.
 *
 * @returns {Promise<AdventureSuggestionsOutput>} An object containing a list of suggestions.
 */
export async function suggestAdventures(): Promise<AdventureSuggestionsOutput> {
  const result = await generateText({
    model: llmModel,
    prompt: `You are a creative assistant for a TTRPG Game Master. 
  
  Please generate a list of 4 diverse and creative adventure prompts that can be used as inspiration.
  
  Examples:
  - "A one-shot D&D adventure about a heist in a magical, floating city run by sentient constructs"
  - "A horror investigation in a remote fishing village where sailors are going missing."
  - "A diplomatic mission to an ancient dragon's lair that is about to erupt."
  
  Return ONLY the 4 adventure prompts, each on a new line. Do not include numbering, bullets, or any other text.
  Example output:
  Adventure prompt 1
  Adventure prompt 2
  Adventure prompt 3
  Adventure prompt 4`,
  });

  const suggestions = result.text
    .split('\n')
    .map(line => line.trim())
    .filter(line => line.length > 0)
    .slice(0, 4);

  return {suggestions};
}
