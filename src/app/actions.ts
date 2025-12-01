'use server';

import {
  type AdventureSuggestionsOutput,
  suggestAdventures,
} from '@/lib/suggest-adventures';

/**
 * Server action to handle the suggestion of adventures.
 * It calls the `suggestAdventures` library function and handles errors.
 *
 * @returns {Promise<{data: AdventureSuggestionsOutput | null, error: string | null}>} The result of the suggestion generation or an error message.
 */
export async function handleSuggestAdventures(): Promise<{
  data: AdventureSuggestionsOutput | null;
  error: string | null;
}> {
  try {
    const result = await suggestAdventures();
    return {data: result, error: null};
  } catch (e) {
    console.error(e);
    const errorMessage =
      e instanceof Error ? e.message : 'An unknown error occurred.';
    return {data: null, error: `Failed to suggest adventures: ${errorMessage}`};
  }
}
