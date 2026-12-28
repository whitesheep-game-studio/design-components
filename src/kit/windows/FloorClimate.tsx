import { FloorClimate } from '../common/Facility';

/** 층마다 온도(Floor climate)의 windows 예제. 동작은 common/Facility.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <FloorClimate thumb={thumb} />;
}
