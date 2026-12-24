import { TrailReport } from '../common/Outdoor';

/** 길 상황(Trail report)의 windows 예제. 동작은 common/Outdoor.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <TrailReport thumb={thumb} />;
}
