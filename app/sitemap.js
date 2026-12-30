import { projects } from '../lib/projects';

export const dynamic = 'force-static';
export default function sitemap() {
  const base = 'https://bridgeforge.shop';
  return [
    { url: `${base}/`, priority: 1 },
    { url: `${base}/about`, priority: 0.7 },
    ...projects.filter((p) => !p.soon).map((p) => ({ url: `${base}/work/${p.slug}`, priority: 0.8 })),
  ];
}
