import { JournalEntry } from '../common/BizData';

/** WSDS 1.5.0 Journal entry 명세의 windows 예제. 동작은 common/BizData.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <JournalEntry thumb={thumb} />;
}
