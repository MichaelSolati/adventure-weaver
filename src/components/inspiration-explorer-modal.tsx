'use client';

import {Globe, Search} from 'lucide-react';
import {useCallback, useState} from 'react';
import React from 'react';
import {toast} from 'react-toastify';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/dialog';
import {Citation, InspirationNode} from '@/lib/types';

import {Button, buttonVariants} from './button';
import {InspirationExplorer} from './inspiration-explorer';

interface InspirationExplorerModalProps {
  citations: Citation[] | undefined;
  section: string;
}

/**
 * A modal component that allows exploring inspiration nodes related to a section.
 * It uses a force-directed graph to visualize relationships between citations.
 */
export const InspirationExplorerModal = ({
  citations,
  section,
}: InspirationExplorerModalProps) => {
  const [selectedNode, setSelectedNode] = useState<InspirationNode | null>(
    null,
  );
  const [graphData, setGraphData] = useState<InspirationNode | null>(null);
  const [isExploring, setIsExploring] = useState(false);

  // Initialize or update graphData when citations/section change
  React.useEffect(() => {
    if (citations) {
      setGraphData({
        id: section,
        url: section,
        group: 'section',
        children: citations.map(c => ({
          ...c,
          id: c.url,
          group: 'citation',
          children: [],
        })) as InspirationNode[],
      });
    }
  }, [citations, section]);

  const handleExploreSimilar = useCallback(async () => {
    if (!selectedNode?.url) return;

    setIsExploring(true);
    try {
      const response = await fetch('/api/explore-similar', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({url: selectedNode.url}),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(
          errorData.error || 'Failed to explore similar content.',
        );
      }

      const newCitations: Citation[] = await response.json();

      setGraphData(prevData => {
        if (!prevData) return null;

        // Function to recursively find and update the node
        const updateNode = (node: InspirationNode): InspirationNode => {
          if (node.id === selectedNode.id) {
            const existingChildUrls = new Set(
              node.children?.map(c => c.url) || [],
            );
            const newChildren = newCitations
              .filter(c => c.url && !existingChildUrls.has(c.url))
              .map(c => ({
                ...c,
                id: c.url,
                group: 'citation',
                children: [],
              }));

            return {
              ...node,
              children: [
                ...(node.children || []),
                ...newChildren,
              ] as InspirationNode[],
            };
          }

          if (node.children) {
            return {
              ...node,
              children: node.children.map(updateNode),
            };
          }

          return node;
        };

        return updateNode(prevData);
      });

      toast.success(
        `Exploration Complete: Found ${newCitations.length} new inspirations.`,
      );
    } catch (error) {
      if (error instanceof Error) {
        toast.error(`Exploration Failed: ${error.message}`);
      } else {
        toast.error('Exploration Failed: An unknown error occurred.');
      }
    }
    setIsExploring(false);
  }, [selectedNode]);

  if (!citations || citations.length === 0) return null;

  const hasBeenExplored =
    selectedNode?.children && selectedNode.children.length > 0;

  return (
    <Dialog>
      <DialogTrigger
        className={buttonVariants({
          variant: 'outline',
          size: 'icon',
          className: 'ml-2 shrink-0 self-start',
        })}
      >
        <Globe className="h-4 w-4" />
      </DialogTrigger>
      <DialogContent
        className="flex h-[90vh] max-h-[90vh] w-[90vw] max-w-[90vw] flex-col overflow-hidden"
        aria-describedby={undefined}
      >
        <DialogHeader>
          <DialogTitle>Inspiration Explorer for {section}</DialogTitle>
        </DialogHeader>
        <div className="h-0 flex-1">
          {graphData && (
            <InspirationExplorer
              graphData={graphData}
              onNodeClick={setSelectedNode}
              selectedNodeId={selectedNode?.id || null}
            />
          )}
        </div>
        {selectedNode && (
          <div className="mt-4 flex flex-col items-start border-t border-gray-200 p-2">
            <h3 className="text-sm font-semibold">
              {new URL(selectedNode.url).hostname}
            </h3>
            <a
              href={selectedNode.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 text-sm text-blue-500 hover:underline"
            >
              {selectedNode.url}
            </a>
            {selectedNode.group !== 'section' && (
              <Button
                onClick={handleExploreSimilar}
                disabled={isExploring || !!hasBeenExplored}
                size="sm"
                className="mt-2"
              >
                <Search className="mr-2 h-4 w-4" />
                {isExploring
                  ? 'Exploring...'
                  : hasBeenExplored
                    ? 'Explored'
                    : 'Explore Similar'}
              </Button>
            )}
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};
