import { RoadSweep } from '../common/Refuse';

/** 찻길 옆 쓸기(Road sweep)의 windows 예제. 동작은 common/Refuse.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <RoadSweep thumb={thumb} />;
}
