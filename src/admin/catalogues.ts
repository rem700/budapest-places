import type { Cafe, Studio } from '@/data/types';
import { GitHubError, readJson, writeJson } from './github';

export type Kind = 'studio' | 'cafe';
export type Place = Studio | Cafe;
export type Places = Record<Kind, Place[]>;
/** `before` is the place as it was opened, `after` is what to save. No `before` means a new place, no `after` a removal. */
export type Change = { kind: Kind; before?: Place; after?: Place };

const files: Record<Kind, string> = { studio: 'src/data/studios.json', cafe: 'src/data/cafes.json' };

export class ConflictError extends Error {}

export async function loadPlaces(token: string): Promise<Places> {
  const [studio, cafe] = await Promise.all([
    readJson<Studio[]>(token, files.studio),
    readJson<Cafe[]>(token, files.cafe),
  ]);
  return { studio: studio.data, cafe: cafe.data };
}

const same = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);

/** Applies one change to the newest list. Refuses to overwrite a place that someone else has changed meanwhile. */
export function applyChange(places: readonly Place[], { before, after }: Change): Place[] {
  if (!before) {
    if (!after || places.some((p) => p.slug === after.slug)) throw new ConflictError();
    return [...places, after];
  }
  const index = places.findIndex((p) => p.slug === before.slug);
  if (index < 0 || !same(places[index], before)) throw new ConflictError();
  return after ? places.with(index, after) : places.toSpliced(index, 1);
}
export function commitMessage({ kind, before, after }: Change) {
  const action = !before ? 'Add' : after ? 'Update' : 'Remove';
  return `${action} ${kind} ${(after ?? before)?.name}`;
}
export async function saveChange(token: string, change: Change) {
  const path = files[change.kind];
  const attempt = async () => {
    const { data, sha } = await readJson<Place[]>(token, path);
    const places = applyChange(data, change);
    return { places, commitUrl: await writeJson(token, path, places, sha, commitMessage(change)) };
  };
  try {
    return await attempt();
  } catch (error) {
    // Another save got in between reading and writing. The second try starts from its result.
    if (error instanceof GitHubError && error.status === 409) return attempt();
    throw error;
  }
}
