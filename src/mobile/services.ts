export type SearchItem = { id: string; character: string; meaning: string; reading: string; keywords: string };
export type SearchProvider = (query: string, signal: AbortSignal) => Promise<SearchItem[]>;
export type SupportResult = 'success' | 'cancelled';
export type SupportProvider = (product: string, signal: AbortSignal) => Promise<SupportResult>;
export type SearchScenario = 'auto' | 'loading' | 'empty' | 'error';
export type SupportScenario = 'success' | 'cancelled' | 'error';
export const sampleData: SearchItem[] = [
  { id: 'kanji-ai', character: '愛', meaning: '사랑 애', reading: 'あい · アイ · ai', keywords: '사랑 애 아이 love 사랑하다 愛情 애정' },
  { id: 'kanji-yama', character: '山', meaning: '메 산', reading: 'やま · サン · yama san', keywords: '산 mountain 산악' },
  { id: 'kanji-hito', character: '人', meaning: '사람 인', reading: 'ひと · ジン · hito jin', keywords: '사람 인 person' },
];
function delay(ms: number, signal: AbortSignal) {
  return new Promise<void>((resolve, reject) => {
    const abort = () => { clearTimeout(timer); reject(new DOMException('Aborted', 'AbortError')); };
    const timer = setTimeout(() => { signal.removeEventListener('abort', abort); resolve(); }, ms);
    if (signal.aborted) abort(); else signal.addEventListener('abort', abort, { once: true });
  });
}
export function createMockSearch(scenario: SearchScenario = 'auto'): SearchProvider {
  return async (query, signal) => {
    await delay(scenario === 'loading' ? 60_000 : 350, signal);
    if (scenario === 'error') throw new Error('Mock search failed');
    if (scenario === 'empty') return [];
    const key = query.trim().toLocaleLowerCase().normalize('NFKC');
    return sampleData.filter(item => Object.values(item).join(' ').toLocaleLowerCase().normalize('NFKC').includes(key));
  };
}
export function createMockSupport(scenario: SupportScenario = 'success'): SupportProvider {
  return async (_product, signal) => {
    await delay(700, signal);
    if (scenario === 'error') throw new Error('Mock purchase failed');
    return scenario;
  };
}
