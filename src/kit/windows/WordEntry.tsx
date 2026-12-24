import { WordEntry } from '../common/Lang';

/** 낱말 풀이(Word entry)의 windows 예제. 동작은 common/Lang.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <WordEntry thumb={thumb} />;
}
