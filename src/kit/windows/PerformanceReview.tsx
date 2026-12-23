import { PerformanceReview } from '../common/People';

/** WSDS 1.11.0 Performance review 명세의 windows 예제. 동작은 common/People.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <PerformanceReview thumb={thumb} />;
}
