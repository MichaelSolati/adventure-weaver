import {Citation} from './types';

export class CitationProcessor {
  private taskIdToSection = new Map<string, string>();
  private citationsBySection: Record<string, Citation[]> = {
    adventure_title: [],
    summary: [],
    plot_hooks: [],
    npcs: [],
    locations: [],
  };

  /**
   * Processes an Exa event to extract section mapping or citations.
   * @param event The Exa event object.
   */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  processEvent(event: any) {
    if (event.eventType === 'task-definition') {
      const instructions = event.instructions.toLowerCase();
      let section: string | null = null;
      if (instructions.includes('title')) section = 'adventure_title';
      else if (instructions.includes('summary')) section = 'summary';
      else if (instructions.includes('plot hooks')) section = 'plot_hooks';
      else if (
        instructions.includes('npc') ||
        instructions.includes('character')
      )
        section = 'npcs';
      else if (instructions.includes('location')) section = 'locations';

      if (section) {
        this.taskIdToSection.set(event.taskId, section);
      }
    } else if (
      (event.eventType === 'task-operation' ||
        event.eventType === 'plan-operation') &&
      event.data.type === 'search'
    ) {
      if (event.data.results) {
        // Try to find which section this search belongs to using the taskId
        const section = this.taskIdToSection.get(event.taskId);

        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        for (const result of event.data.results as any[]) {
          const citation: Citation = {
            id: result.url,
            url: result.url,
          };

          // If we know the section, add it there
          if (section && this.citationsBySection[section]) {
            this.citationsBySection[section].push(citation);
          } else {
            // If unknown section, add to all (fallback)
            Object.keys(this.citationsBySection).forEach(key => {
              this.citationsBySection[key].push(citation);
            });
          }
        }
      }
    }
  }

  /**
   * Returns the deduplicated citations organized by section.
   */
  getCitations(): Record<string, Citation[]> {
    const deduplicatedCitations: Record<string, Citation[]> = {
      adventure_title: [],
      summary: [],
      plot_hooks: [],
      npcs: [],
      locations: [],
    };

    Object.keys(this.citationsBySection).forEach(key => {
      const unique = Array.from(
        new Map(this.citationsBySection[key].map(c => [c.url, c])).values(),
      );
      deduplicatedCitations[key] = unique;
    });

    return deduplicatedCitations;
  }
}
