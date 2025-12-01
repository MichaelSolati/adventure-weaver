/**
 * Represents a citation or source of information.
 */
export interface Citation {
  id: string;
  url: string;
}

/**
 * Represents a Non-Player Character (NPC).
 */
export interface NPC {
  name: string;
  description: string;
}

/**
 * Represents a location in the adventure.
 */
export interface Location {
  name: string;
  description: string;
}

/**
 * Represents the generated adventure result.
 */
export interface AdventureResult {
  adventure_title: string;
  summary: string;
  plot_hooks: string[];
  npcs: NPC[];
  locations: Location[];
  citations: {
    adventure_title: Citation[];
    summary: Citation[];
    plot_hooks: Citation[];
    npcs: Citation[];
    locations: Citation[];
  };
}

/**
 * Represents a node in the inspiration graph.
 */
export interface InspirationNode extends Citation {
  group: 'section' | 'citation';
  children?: InspirationNode[];
}

/**
 * A type alias for `any` to explicitly indicate that `any` is acceptable in specific contexts.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type ANY_IS_OK = any;
