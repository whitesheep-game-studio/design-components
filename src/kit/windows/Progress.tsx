import { ProgressSet } from '../common/Feedback';

/** WSDS Progress · Skeleton 명세의 windows 예제. 동작은 common/Feedback.tsx 에 있다. */
export function Demo({ thumb }: { thumb?: boolean } = {}) {
  return <ProgressSet thumb={thumb} />;
}
