// Next.js also writes page data for next/link. The site uses ordinary links (see PageLink.tsx), so these files are not needed.
import { readdirSync, rmSync } from 'node:fs';
import { join } from 'node:path';

const keep = new Set(['robots.txt']);
let removed = 0;
for (const name of readdirSync('out', { recursive: true })) {
  if (!name.endsWith('.txt') || keep.has(name)) continue;
  rmSync(join('out', name));
  removed += 1;
}
console.log(`Removed ${removed} files that the site does not use`);
