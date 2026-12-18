import type { Lang } from './index';

const LANGS: readonly Lang[] = ['en'];

/** English is built in; no other language chunks are needed. */
export function ensureLang(_l: Lang): Promise<void> {
  return Promise.resolve();
}

export function chunksCached(): boolean {
  return true;
}

export function prefetchLanguages(): void {
  void LANGS;
}

export async function loadStartupLanguages(_l: Lang): Promise<void> {
  return Promise.resolve();
}
