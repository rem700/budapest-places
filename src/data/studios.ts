import type { Studio } from './types';
import data from './studios.json';

// The admin page edits the JSON file. validate.ts checks it on every build.
export const studios = data as readonly unknown[] as readonly Studio[];
