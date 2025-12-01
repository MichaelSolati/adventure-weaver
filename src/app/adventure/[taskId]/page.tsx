'use client';

import {BookOpen, Feather, Map, Users} from 'lucide-react';
import Link from 'next/link';
import {useParams} from 'next/navigation';
import {useEffect, useState} from 'react';
import ReactMarkdown from 'react-markdown';
import {toast} from 'react-toastify';
import rehypeRaw from 'rehype-raw';

import {Accordion} from '@/components/accordion';
import {AdventureAccordionItem} from '@/components/adventure-accordion';
import {AdventureLoading} from '@/components/adventure-loading';
import {Button} from '@/components/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/card';
import {InspirationExplorerModal} from '@/components/inspiration-explorer-modal';
import {LayoutWrapper} from '@/components/layout-wrapper';
import {Separator} from '@/components/separator';
import type {AdventureResult} from '@/lib/types';

export default function AdventurePage() {
  const [adventure, setAdventure] = useState<AdventureResult | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadingMessage, setLoadingMessage] = useState(
    'Sending the Maesters to the Citadel...',
  );
  const [error, setError] = useState<string | null>(null);
  const params = useParams();
  const taskId = params.taskId as string;

  useEffect(() => {
    if (!taskId) return;

    const fetchOrStreamAdventure = async () => {
      try {
        const response = await fetch(`/api/adventure/${taskId}`);

        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.error || 'Failed to load adventure.');
        }

        // Check if the response is a stream or JSON
        const contentType = response.headers.get('content-type');
        if (contentType && contentType.includes('application/json')) {
          // It's a cached result, just parse it
          const data = await response.json();
          setAdventure(data);
          setLoading(false);
        } else {
          // It's a stream, process it
          if (!response.body) {
            throw new Error('The response body is empty.');
          }
          const reader = response.body.getReader();
          const decoder = new TextDecoder();
          let buffer = '';

          while (true) {
            const {done, value} = await reader.read();
            if (done) break;

            buffer += decoder.decode(value, {stream: true});
            const lines = buffer.split('\n\n');
            buffer = lines.pop() || '';

            for (const line of lines) {
              if (line.startsWith('data: ')) {
                const jsonStr = line.substring(6);
                const data = JSON.parse(jsonStr);

                if (data.type === 'message') {
                  setLoadingMessage(data.content);
                } else if (data.type === 'result') {
                  setAdventure(data.content);
                  setLoading(false);
                } else if (data.type === 'error') {
                  throw new Error(data.content);
                }
              }
            }
          }
        }
      } catch (err) {
        const errorMessage =
          err instanceof Error ? err.message : 'An unexpected error occurred.';
        setError(errorMessage);
        setLoading(false);
        toast.error(`Error Loading Adventure: ${errorMessage}`);
      }
    };

    void fetchOrStreamAdventure();
  }, [taskId]);

  if (loading) {
    return <AdventureLoading message={loadingMessage} />;
  }

  if (error) {
    return (
      <div className="space-y-4 text-center">
        <p className="text-xl text-destructive">{error}</p>
        <Button>
          <Link href="/">Create a new one</Link>
        </Button>
      </div>
    );
  }

  if (!adventure) {
    return (
      <div className="space-y-4 text-center">
        <p className="text-xl text-destructive">
          Could not find that adventure.
        </p>
        <Button>
          <Link href="/">Create a new one</Link>
        </Button>
      </div>
    );
  }

  return (
    <LayoutWrapper>
      <div className="space-y-8 duration-500 animate-in fade-in-50">
        <Card className="border-secondary bg-card/80 shadow-lg shadow-black/10">
          <CardHeader>
            <CardTitle className="flex items-center justify-between font-headline text-3xl text-primary">
              <ReactMarkdown rehypePlugins={[rehypeRaw]}>
                {adventure.adventure_title}
              </ReactMarkdown>
              <InspirationExplorerModal
                citations={adventure.citations?.adventure_title}
                section="Adventure Title"
              />
            </CardTitle>
            <CardDescription className="flex items-start gap-2 pt-2 font-body text-lg leading-relaxed text-foreground/90">
              <div className="flex-grow">
                <ReactMarkdown rehypePlugins={[rehypeRaw]}>
                  {adventure.summary}
                </ReactMarkdown>
              </div>
              <InspirationExplorerModal
                citations={adventure.citations?.summary}
                section="Summary"
              />
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Separator className="bg-secondary/50" />
            <Accordion defaultValue={['plot-hooks']}>
              <AdventureAccordionItem
                value="plot-hooks"
                title="Plot Hooks"
                icon={BookOpen}
                data={adventure.plot_hooks}
                citations={adventure.citations?.plot_hooks}
                type="plot_hooks"
                defaultOpen
              />
              <AdventureAccordionItem
                value="npcs"
                title="Notable Characters"
                icon={Users}
                data={adventure.npcs}
                citations={adventure.citations?.npcs}
                type="npcs"
              />
              <AdventureAccordionItem
                value="locations"
                title="Key Locations"
                icon={Map}
                data={adventure.locations}
                citations={adventure.citations?.locations}
                type="locations"
              />
            </Accordion>
          </CardContent>
        </Card>
        <div className="flex justify-center pt-4">
          <Button size="lg" variant="outline">
            <Link href="/" className="flex items-center no-underline">
              <Feather className="mr-2" />
              <span>Write New Adventure</span>
            </Link>
          </Button>
        </div>
      </div>
    </LayoutWrapper>
  );
}
