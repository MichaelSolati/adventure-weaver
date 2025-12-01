'use client';

import * as d3 from 'd3';
import React, {useEffect, useRef} from 'react';

import {ANY_IS_OK, InspirationNode} from '@/lib/types';

interface InspirationExplorerProps {
  graphData: InspirationNode;
  onNodeClick: (node: InspirationNode) => void;
  selectedNodeId: string | null;
}

interface Node
  extends d3.SimulationNodeDatum,
    Omit<InspirationNode, 'children' | 'id'> {
  id: string;
}

interface Link extends d3.SimulationLinkDatum<Node> {
  source: Node | string;
  target: Node | string;
}

/**
 * A component that renders a force-directed graph of inspiration nodes.
 * It uses D3.js for the simulation and rendering.
 */
export const InspirationExplorer: React.FC<InspirationExplorerProps> = ({
  graphData,
  onNodeClick,
  selectedNodeId,
}) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [dimensions, setDimensions] = React.useState({width: 0, height: 0});

  const d3Ref = useRef<{
    simulation: d3.Simulation<Node, Link> | null;
    nodeSelection: d3.Selection<SVGGElement, Node, SVGGElement, unknown> | null;
    linkSelection: d3.Selection<
      SVGLineElement,
      Link,
      SVGGElement,
      unknown
    > | null;
    g: d3.Selection<SVGGElement, unknown, null, undefined> | null;
    drag:
      | ((
          simulation: d3.Simulation<Node, Link>,
        ) => d3.DragBehavior<Element, unknown, unknown>)
      | null;
  }>({
    simulation: null,
    nodeSelection: null,
    linkSelection: null,
    g: null,
    drag: null,
  });

  useEffect(() => {
    const updateDimensions = () => {
      if (containerRef.current) {
        setDimensions({
          width: containerRef.current.offsetWidth,
          height: containerRef.current.offsetHeight,
        });
      }
    };

    updateDimensions();

    const resizeObserver = new ResizeObserver(updateDimensions);
    const currentContainer = containerRef.current;
    if (currentContainer) {
      resizeObserver.observe(currentContainer);
    }

    return () => {
      if (currentContainer) {
        resizeObserver.unobserve(currentContainer);
      }
    };
  }, []);

  useEffect(() => {
    if (dimensions.width === 0 || dimensions.height === 0) return;

    const svg = d3
      .select(svgRef.current)
      .attr('width', dimensions.width)
      .attr('height', dimensions.height)
      .attr('viewBox', [0, 0, dimensions.width, dimensions.height]);

    svg.selectAll('*').remove();

    const g = svg.append('g');
    d3Ref.current.g = g;

    const zoom = d3
      .zoom<SVGSVGElement, unknown>()
      .scaleExtent([0.1, 10])
      .on('zoom', event => {
        g!.attr('transform', event.transform);
      });
    svg.call(zoom as ANY_IS_OK);

    const simulation = d3
      .forceSimulation<Node, Link>()
      .force(
        'link',
        d3
          .forceLink<Node, Link>()
          .id(d => d.id)
          .distance(150),
      )
      .force('charge', d3.forceManyBody().strength(-250))
      .force(
        'center',
        d3.forceCenter(dimensions.width / 2, dimensions.height / 2),
      )
      .force('collide', d3.forceCollide().radius(70));
    d3Ref.current.simulation = simulation;

    d3Ref.current.linkSelection = g
      .append('g')
      .attr('stroke', '#999')
      .attr('stroke-opacity', 0.6)
      .selectAll('line');

    d3Ref.current.nodeSelection = g.append('g').selectAll('g');

    simulation.on('tick', () => {
      d3Ref.current
        .linkSelection!.attr('x1', d => (d.source as Node).x!)
        .attr('y1', d => (d.source as Node).y!)
        .attr('x2', d => (d.target as Node).x!)
        .attr('y2', d => (d.target as Node).y!);

      d3Ref.current.nodeSelection!.attr(
        'transform',
        d => `translate(${d.x!},${d.y!})`,
      );
    });

    function drag(simulation: d3.Simulation<Node, Link>) {
      function dragstarted(event: ANY_IS_OK) {
        if (!event.active) simulation.alphaTarget(0.3).restart();
        event.subject.fx = event.subject.x;
        event.subject.fy = event.subject.y;
      }

      function dragged(event: ANY_IS_OK) {
        event.subject.fx = event.x;
        event.subject.fy = event.y;
      }

      function dragended(event: ANY_IS_OK) {
        if (!event.active) simulation.alphaTarget(0);
        event.subject.fx = null;
        event.subject.fy = null;
      }

      return d3
        .drag()
        .on('start', dragstarted)
        .on('drag', dragged)
        .on('end', dragended);
    }
    d3Ref.current.drag = drag;
  }, [dimensions]);

  useEffect(() => {
    if (
      !d3Ref.current.simulation ||
      !graphData ||
      dimensions.width === 0 ||
      dimensions.height === 0
    )
      return;

    const nodes: Node[] = [];
    const links: Link[] = [];

    function flatten(root: InspirationNode) {
      const {children, ...rest} = root;
      if (!nodes.find(n => n.id === rest.id)) {
        nodes.push(rest);
      }
      if (children) {
        children.forEach(child => {
          links.push({source: root.id, target: child.id});
          flatten(child);
        });
      }
    }

    flatten(graphData);

    d3Ref.current.simulation.nodes(nodes);
    (d3Ref.current.simulation.force('link') as d3.ForceLink<Node, Link>).links(
      links,
    );

    d3Ref.current.linkSelection = d3Ref.current
      .g!.select<SVGGElement>("g[stroke='#999']")
      .selectAll<SVGLineElement, Link>('line')
      .data(links, d => `${(d.source as Node).id}-${(d.target as Node).id}`)
      .join('line')
      .attr('stroke-width', () => Math.sqrt(2));

    const allNodes = d3Ref.current
      .g!.select<SVGGElement>('g:not([stroke])')
      .selectAll<SVGGElement, Node>('g.node')
      .data(nodes, d => d.id);

    allNodes.exit().remove();

    const nodeEnter = allNodes
      .enter()
      .append('g')
      .attr('class', 'node')
      .call(d3Ref.current.drag!(d3Ref.current.simulation!) as ANY_IS_OK)
      .on('click', (_, d) => {
        const fullNodes: InspirationNode[] = [];
        const q = [graphData];
        while (q.length > 0) {
          const node = q.shift()!;
          fullNodes.push(node);
          if (node.children) q.push(...node.children);
        }
        const originalNode = fullNodes.find(n => n.id === d.id);
        if (originalNode) onNodeClick(originalNode);
      });

    nodeEnter
      .append('circle')
      .attr('r', d => (d.group === 'section' ? 20 : 15))
      .attr('fill', d => (d.group === 'section' ? '#fca5a5' : '#93c5fd'));

    nodeEnter
      .append('text')
      .style('font-size', d => (d.group === 'section' ? '14px' : '10px'))
      .attr('text-anchor', 'middle')
      .attr('dominant-baseline', 'middle')
      .attr('fill', 'currentColor')
      .each(function (d) {
        const text = d3.select(this);
        const textContent = (() => {
          try {
            return new URL(d.url).hostname;
          } catch {
            return d.url;
          }
        })();
        const words = textContent.split(/[\s.]+/).reverse();
        let word;
        let line: string[] = [];
        let lineNumber = 0;
        const lineHeight = 1.1;
        const x = 0;
        const y = 0;
        const dy = 0;
        let tspan = text
          .text(null)
          .append('tspan')
          .attr('x', x)
          .attr('y', y)
          .attr('dy', dy + 'em');

        const maxWidth = d.group === 'section' ? 100 : 60;

        while ((word = words.pop())) {
          line.push(word);
          tspan.text(line.join(' '));
          if (
            (tspan.node() as SVGTSpanElement).getComputedTextLength() > maxWidth
          ) {
            line.pop();
            tspan.text(line.join(' '));
            line = [word];
            tspan = text
              .append('tspan')
              .attr('x', x)
              .attr('y', y)
              .attr('dy', ++lineNumber * lineHeight + dy + 'em')
              .text(word);
          }
        }
        const totalHeight = lineNumber * lineHeight;
        text.attr(
          'transform',
          `translate(0, ${((-totalHeight / 2) * parseFloat(text.style('font-size'))) / 16} )`,
        );
      });

    nodeEnter.append('title').text(d => {
      try {
        return new URL(d.url).hostname;
      } catch {
        return d.url;
      }
    });

    const mergedNodes = nodeEnter.merge(allNodes);

    d3Ref.current.nodeSelection = mergedNodes;

    d3Ref.current.simulation.alpha(1).restart();
  }, [graphData, dimensions, onNodeClick]);

  // Separate effect for selection highlighting to avoid restarting simulation
  useEffect(() => {
    if (!d3Ref.current.nodeSelection) return;

    d3Ref.current.nodeSelection
      .select('circle')
      .attr('stroke', (d: Node) =>
        d.id === selectedNodeId ? '#ff0000' : '#fff',
      )
      .attr('stroke-width', (d: Node) => (d.id === selectedNodeId ? 3 : 1.5));
  }, [selectedNodeId]);

  return (
    <div ref={containerRef} className="flex h-full w-full justify-center">
      <svg ref={svgRef}></svg>
    </div>
  );
};
