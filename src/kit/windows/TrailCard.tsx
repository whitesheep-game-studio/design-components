import { TrailCard } from '../common/Outdoor';

/** 등산길 고르기(Trail card)의 windows 예제. 동작은 common/Outdoor.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <TrailCard thumb={thumb} />;
}
