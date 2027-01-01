import { UnitGap } from '../common/AirCon';

/** 실외기 자리(Unit gap)의 windows 예제. 동작은 common/AirCon.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <UnitGap thumb={thumb} />;
}
