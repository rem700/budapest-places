import type { Cafe } from './types';
import data from './cafes.json';

// The admin page edits the JSON file. validate.ts checks it on every build.
export const cafes = data as readonly unknown[] as readonly Cafe[];
