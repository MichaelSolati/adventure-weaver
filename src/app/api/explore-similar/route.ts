import Exa from 'exa-js';
import {unstable_cache} from 'next/cache';
import {NextRequest, NextResponse} from 'next/server';

import {config} from '@/lib/config';
import {ANY_IS_OK, Citation} from '@/lib/types';

const exa = new Exa(config.ai.exa.apiKey);

const getSimilarContent = unstable_cache(
  async (url: string): Promise<Citation[]> => {
    try {
      const response = await exa.findSimilarAndContents(url);

      const citations: Citation[] = response.results.map(
        (result: ANY_IS_OK) => ({
          id: result.id,
          url: result.url,
        }),
      );
      return citations;
    } catch (error) {
      console.error(`Failed to find similar content for ${url}:`, error);
      throw error;
    }
  },
  ['explore-similar'],
  {
    revalidate: 3600 * 24 * 7,
  } as ANY_IS_OK,
);

export async function POST(req: NextRequest) {
  try {
    const {url} = await req.json();

    if (!url) {
      return NextResponse.json({error: 'URL is required.'}, {status: 400});
    }

    const citations = await getSimilarContent(url);
    return NextResponse.json(citations);
  } catch (error: ANY_IS_OK) {
    return NextResponse.json({error: error.message}, {status: 500});
  }
}
