import { FitReview } from '../common/Fashion';

/** 입어 본 사람 후기(Fit review)의 windows 예제. 동작은 common/Fashion.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <FitReview thumb={thumb} />;
}
