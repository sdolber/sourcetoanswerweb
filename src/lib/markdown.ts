import type { SatteriProcessorOptions } from '@astrojs/markdown-satteri';

type HastPlugin = NonNullable<SatteriProcessorOptions['hastPlugins']>[number];

/**
 * - `![alt](photo.png "Caption")` alone on a line becomes a figure with a caption.
 * - Tables get a wrapper that scrolls sideways, so a wide one never stretches the page.
 */
export const captionsAndTables: HastPlugin = {
  name: 'captions-and-tables',
  element: [
    {
      filter: ['p'],
      visit(node, ctx) {
        const [image, ...rest] = node.children;
        if (rest.length || image?.type !== 'element' || image.tagName !== 'img') return;
        const { title, ...properties } = image.properties;
        if (!title) return;
        ctx.replaceNode(node, {
          type: 'element',
          tagName: 'figure',
          properties: {},
          children: [
            { ...image, properties },
            {
              type: 'element',
              tagName: 'figcaption',
              properties: {},
              children: [{ type: 'text', value: String(title) }],
            },
          ],
        });
      },
    },
    {
      filter: ['table'],
      visit(node, ctx) {
        ctx.wrapNode(node, {
          type: 'element',
          tagName: 'div',
          properties: { className: ['table-scroll'], tabIndex: 0, role: 'region', ariaLabel: 'Table' },
          children: [],
        });
      },
    },
  ],
};
