import { createProcessor } from '@mdx-js/mdx';
import { toString } from 'mdast-util-to-string';

const mdxProcessor = createProcessor();

export function notePreview(body: string, description: string) {
  try {
    return (
      mdxProcessor
        .parse(body)
        .children.map((node) => toString(node))
        .filter(Boolean)
        .join(' ') || description
    );
  } catch {
    return description;
  }
}
