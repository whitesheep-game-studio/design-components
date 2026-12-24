import { QuoteCompare } from '../common/Moving';

/** 견적 견주기(Quote compare)의 windows 예제. 동작은 common/Moving.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <QuoteCompare thumb={thumb} />;
}
