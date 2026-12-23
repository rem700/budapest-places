import { site } from '@/lib/site';

const { owner, name, branch } = site.repo;
const API = `https://api.github.com/repos/${owner}/${name}/contents/`;

/** Opens GitHub with the form for a new key already filled in, except for the choice of the repository. */
export const newTokenUrl =
  'https://github.com/settings/personal-access-tokens/new?' +
  new URLSearchParams({
    name: `${name} admin`,
    description: 'Adding places from the admin page',
    target_name: owner,
    expires_in: '90',
    contents: 'write',
  });

export class GitHubError extends Error {
  constructor(readonly status: number) {
    super(`GitHub answered ${status}`);
  }
}

export class BrokenFileError extends Error {
  constructor(readonly path: string) {
    super(`${path} is not a list of places`);
  }
}

// GitHub sends and takes files as base64. btoa and atob work with bytes, not with Hungarian or Russian letters.
export function toBase64(text: string) {
  let bytes = '';
  for (const byte of new TextEncoder().encode(text)) bytes += String.fromCharCode(byte);
  return btoa(bytes);
}
export const fromBase64 = (data: string) =>
  new TextDecoder().decode(Uint8Array.from(atob(data.replace(/\s/g, '')), (c) => c.charCodeAt(0)));

async function call<T>(token: string, path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(API + path, {
    ...init,
    cache: 'no-store',
    headers: {
      Accept: 'application/vnd.github+json',
      Authorization: `Bearer ${token}`,
      'X-GitHub-Api-Version': '2022-11-28',
    },
  });
  if (!response.ok) throw new GitHubError(response.status);
  return (await response.json()) as T;
}
export async function readList<T>(token: string, path: string): Promise<{ data: T[]; sha: string }> {
  const file = await call<{ content: string; sha: string }>(token, `${path}?ref=${branch}`);
  try {
    const data: unknown = JSON.parse(fromBase64(file.content));
    if (Array.isArray(data) && data.every((p) => typeof p?.slug === 'string' && typeof p.name === 'string'))
      return { data: data as T[], sha: file.sha };
  } catch {
    // Not JSON at all. Reported below
  }
  throw new BrokenFileError(path);
}
/** `sha` is the version being replaced. GitHub refuses the write when the file has changed since. */
export async function writeJson(token: string, path: string, data: unknown, sha: string, message: string) {
  const content = toBase64(JSON.stringify(data, null, 2) + '\n');
  const body = JSON.stringify({ message, content, sha, branch });
  const result = await call<{ commit: { html_url: string } }>(token, path, { method: 'PUT', body });
  return result.commit.html_url;
}
