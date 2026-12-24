import { HikeTracker } from '../common/Outdoor';

/** 걷는 중(Hike tracker)의 windows 예제. 동작은 common/Outdoor.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <HikeTracker thumb={thumb} />;
}
