import { HazardLevel } from '../common/Safety';

/** 더위와 먼지 단계(Hazard level)의 windows 예제. 동작은 common/Safety.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <HazardLevel thumb={thumb} />;
}
