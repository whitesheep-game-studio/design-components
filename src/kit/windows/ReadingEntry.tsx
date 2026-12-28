import { ReadingEntry } from '../common/Lab';

/** 측정값 적기(Reading entry)의 windows 예제. 동작은 common/Lab.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ReadingEntry thumb={thumb} />;
}
