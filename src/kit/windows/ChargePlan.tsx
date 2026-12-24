import { ChargePlan } from '../common/Car';

/** 충전 넣은 길(Trip charge plan)의 windows 예제. 동작은 common/Car.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ChargePlan thumb={thumb} />;
}
