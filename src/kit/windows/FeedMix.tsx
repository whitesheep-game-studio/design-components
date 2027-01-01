import { FeedMix } from '../common/Greenhouse';

/** 양액 섞기(Feed mix)의 windows 예제. 동작은 common/Greenhouse.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <FeedMix thumb={thumb} />;
}
