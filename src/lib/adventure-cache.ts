/**
 * @fileOverview Adventure Caching Logic
 *
 * This file handles retrieving and caching adventure results from Exa.
 * It uses Next.js `unstable_cache` to cache the results for a week.
 */

import Exa from 'exa-js';
import {unstable_cache} from 'next/cache';

import {config} from '@/lib/config';

import {CitationProcessor} from './citation-processor';
import {AdventureResult} from './types';

const exa = new Exa(config.ai.exa.apiKey);

/**
 * Retrieves an adventure from Exa by its task ID.
 * Results are cached for 7 days.
 *
 * @param {string} taskId - The ID of the research task.
 * @returns {Promise<AdventureResult | null>} The adventure result or null if not found/completed.
 */
export const getAdventure = unstable_cache(
  async (taskId: string): Promise<AdventureResult | null> => {
    try {
      const task = await exa.research.get(taskId, {events: true});

      if (task.status !== 'completed') {
        return null;
      }

      // Aggregate citations from search events
      const citationProcessor = new CitationProcessor();

      if (task.events) {
        for (const event of task.events) {
          citationProcessor.processEvent(event);
        }
      }

      const deduplicatedCitations =
        citationProcessor.getCitations() as AdventureResult['citations'];

      const resultData: AdventureResult = {
        ...(task.output.parsed as Omit<AdventureResult, 'citations'>),
        citations: deduplicatedCitations,
      };
      return resultData;
    } catch (error) {
      console.error(
        `Failed to fetch adventure for task ${taskId} from Exa:`,
        error,
      );
      return null;
    }
  },
  undefined,
  {
    tags: ['adventures'],
    revalidate: 3600 * 24 * 7, // Cache for a week
  },
);
