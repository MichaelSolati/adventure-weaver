/**
 * @fileOverview Adventure Generation API Route
 *
 * This API route handles the generation of new adventures using Exa research.
 * It accepts a prompt, creates a research task, and returns the task ID.
 */

import Exa from 'exa-js';
import {NextRequest, NextResponse} from 'next/server';

import {config} from '@/lib/config';

const exa = new Exa(config.ai.exa.apiKey);

const adventureSchema = {
  type: 'object',
  required: ['adventure_title', 'summary', 'plot_hooks', 'npcs', 'locations'],
  properties: {
    adventure_title: {type: 'string'},
    summary: {type: 'string'},
    plot_hooks: {type: 'array', items: {type: 'string'}},
    npcs: {
      type: 'array',
      items: {
        type: 'object',
        properties: {name: {type: 'string'}, description: {type: 'string'}},
        required: ['name', 'description'],
      },
    },
    locations: {
      type: 'array',
      items: {
        type: 'object',
        properties: {name: {type: 'string'}, description: {type: 'string'}},
        required: ['name', 'description'],
      },
    },
  },
};

/**
 * POST handler for generating an adventure.
 *
 * @param {NextRequest} req - The incoming request object containing the prompt.
 * @returns {Promise<NextResponse>} JSON response with the task ID or error.
 */
export async function POST(req: NextRequest) {
  try {
    const {prompt} = await req.json();

    if (!prompt) {
      return NextResponse.json({error: 'Prompt is required'}, {status: 400});
    }

    const instructions = `You are a creative assistant for a TTRPG Game Master. 
    Use the user's prompt to find ideas from blogs, forums, and wikis to generate a compelling adventure.
    Please generate a title, a summary, a few plot hooks, some interesting NPCs, and some key locations for the adventure.
    Each one of the story components should be put into their respective schema.
    Something like the summary should not have the title, plot hooks, NPCs, etc... Those should be in their own schemas.
    For context, here is the user's prompt: ${prompt}`;

    // Create the research task, but don't wait for it to complete.
    const researchTask = await exa.research.create({
      instructions,
      outputSchema: adventureSchema,
    });

    // Immediately return the task ID to the client.
    return NextResponse.json({taskId: researchTask.researchId});
  } catch (error) {
    console.error('Error creating research task:', error);
    const errorMessage =
      error instanceof Error ? error.message : 'An unknown error occurred';
    return NextResponse.json(
      {error: `Failed to start adventure generation: ${errorMessage}`},
      {status: 500},
    );
  }
}
