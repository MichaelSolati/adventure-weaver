import Exa from 'exa-js';
import {revalidateTag} from 'next/cache';
import {NextRequest, NextResponse} from 'next/server';

import {getAdventure} from '@/lib/adventure-cache';
import {CitationProcessor} from '@/lib/citation-processor';
import {config} from '@/lib/config';
import {AdventureResult, ANY_IS_OK} from '@/lib/types';

const exa = new Exa(config.ai.exa.apiKey);

export async function GET(_req: NextRequest, context: ANY_IS_OK) {
  const taskId = (await context.params).taskId;
  console.log(
    `[${new Date().toISOString()}] Received request for taskId: ${taskId}`,
  );

  // First, try to get the completed adventure from the cache.
  console.log(
    `[${new Date().toISOString()}] Checking cache for taskId: ${taskId}`,
  );
  const cachedAdventure = await getAdventure(taskId);

  if (cachedAdventure) {
    console.log(
      `[${new Date().toISOString()}] Cache hit for taskId: ${taskId}. Returning cached data.`,
    );
    // If it's in the cache, return it directly as JSON.
    return NextResponse.json(cachedAdventure);
  }

  console.log(
    `[${new Date().toISOString()}] Cache miss for taskId: ${taskId}. Starting stream from Exa.`,
  );
  // If not in the cache, it's either still processing or has never been fetched.
  // We'll stream the progress from Exa.
  const stream = new ReadableStream({
    async start(controller) {
      const encoder = new TextEncoder();
      const citationProcessor = new CitationProcessor();

      try {
        const taskStream = await exa.research.get(taskId, {stream: true});

        for await (const event of taskStream) {
          citationProcessor.processEvent(event);

          if (
            event.eventType === 'task-operation' ||
            event.eventType === 'plan-operation'
          ) {
            const op = event.data;
            let message: string;
            switch (op.type) {
              case 'search':
                message = `Searching: "${op.query}"`;
                break;
              case 'crawl':
                message = `Crawling: ${new URL(op.result.url).hostname}`;
                break;
              case 'think':
                message = op.content;
                break;
              default:
                message = 'Starting an unknown journey...';
            }
            console.log(
              `[${new Date().toISOString()}] [STREAM] taskId: ${taskId} - ${message}`,
            );
            controller.enqueue(
              encoder.encode(
                `data: ${JSON.stringify({type: 'message', content: message})}\n\n`,
              ),
            );
          } else if (
            event.eventType === 'research-output' &&
            event.output.outputType === 'completed'
          ) {
            const finalResult = event.output;

            const deduplicatedCitations =
              citationProcessor.getCitations() as AdventureResult['citations'];

            const resultData: AdventureResult = {
              ...(finalResult.parsed as Omit<AdventureResult, 'citations'>),
              citations: deduplicatedCitations,
            };

            console.log(
              `[${new Date().toISOString()}] [STREAM] taskId: ${taskId} - Completed. Revalidating cache.`,
            );
            // Invalidate the cache for this tag. The next time getAdventure(taskId) is called,
            // it will re-run, find the completed task, and store it in the cache.
            revalidateTag(`adventure:${taskId}`);

            controller.enqueue(
              encoder.encode(
                `data: ${JSON.stringify({type: 'result', content: resultData})}\n\n`,
              ),
            );
            break;
          }
        }
      } catch (error) {
        const errorMessage =
          error instanceof Error
            ? error.message
            : 'An unknown error occurred during streaming.';
        console.error(
          `[${new Date().toISOString()}] [STREAM] Error for taskId: ${taskId}`,
          error,
        );
        controller.enqueue(
          encoder.encode(
            `data: ${JSON.stringify({type: 'error', content: errorMessage})}\n\n`,
          ),
        );
      } finally {
        console.log(
          `[${new Date().toISOString()}] [STREAM] Closing stream for taskId: ${taskId}`,
        );
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      Connection: 'keep-alive',
    },
  });
}
