import { AbTest } from '../common/Campaign';

/** 두 안 견주기(A/B test)의 windows 예제. 동작은 common/Campaign.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <AbTest thumb={thumb} />;
}
