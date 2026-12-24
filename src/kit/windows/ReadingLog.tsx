import { ReadingLog } from '../common/Library';

/** 읽은 쪽 적기(Reading log)의 windows 예제. 동작은 common/Library.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ReadingLog thumb={thumb} />;
}
