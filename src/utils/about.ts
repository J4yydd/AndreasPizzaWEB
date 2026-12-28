import type { AboutNarrative } from '@/types/about';

export function isAboutNarrativeVisible(
  block?: AboutNarrative,
): block is AboutNarrative {
  if (!block) {
    return false;
  }

  if (block.published === false) {
    return false;
  }

  return block.title.trim().length > 0 && block.body.trim().length > 0;
}
