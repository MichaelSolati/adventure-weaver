import React from 'react';
import ReactMarkdown from 'react-markdown';
import rehypeRaw from 'rehype-raw';

import {
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/accordion';
import {Citation, Location, NPC} from '@/lib/types';

import {InspirationExplorerModal} from './inspiration-explorer-modal';

interface AdventureAccordionItemProps {
  /** The unique value for the accordion item. */
  value: string;
  /** The title of the accordion item. */
  title: string;
  /** The icon component to display. */
  icon: React.ElementType;
  /** The data to display (plot hooks, NPCs, or locations). */
  data: string[] | NPC[] | Location[];
  /** Optional citations for the content. */
  citations: Citation[] | undefined;
  /** The type of content being displayed. */
  type: 'plot_hooks' | 'npcs' | 'locations';
  /** Whether the item is open by default. */
  defaultOpen?: boolean;
}

/**
 * An accordion item component specifically for displaying adventure details.
 * It handles different content types (lists, NPCs, locations) and displays citations.
 */
export const AdventureAccordionItem = ({
  value,
  title,
  icon: Icon,
  data,
  citations,
  type,
}: AdventureAccordionItemProps) => {
  return (
    <AccordionItem value={value}>
      <AccordionTrigger
        className="flex-1 font-headline text-xl text-secondary hover:text-secondary/90"
        rightAdornment={
          <InspirationExplorerModal citations={citations} section={title} />
        }
      >
        <div className="flex items-center">
          <Icon className="mr-2 text-accent" /> {title}
        </div>
      </AccordionTrigger>
      <AccordionContent>
        {type === 'plot_hooks' && (
          <ul className="list-disc space-y-2 pl-6 font-body text-base">
            {(data as string[]).map((hook, index) => (
              <li key={index}>
                <ReactMarkdown rehypePlugins={[rehypeRaw]}>
                  {hook}
                </ReactMarkdown>
              </li>
            ))}
          </ul>
        )}
        {(type === 'npcs' || type === 'locations') && (
          <div className="space-y-4">
            {(data as NPC[] | Location[]).map((item, index) => (
              <div key={index}>
                <h4 className="flex items-center font-headline font-bold text-foreground/90">
                  <ReactMarkdown rehypePlugins={[rehypeRaw]}>
                    {item.name}
                  </ReactMarkdown>
                </h4>
                <div className="font-body text-muted-foreground">
                  <ReactMarkdown rehypePlugins={[rehypeRaw]}>
                    {item.description}
                  </ReactMarkdown>
                </div>
              </div>
            ))}
          </div>
        )}
      </AccordionContent>
    </AccordionItem>
  );
};
