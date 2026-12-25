import { FareBreakdown } from '../common/Ride';

/** 탄 값 보기(Fare breakdown)의 windows 예제. 동작은 common/Ride.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <FareBreakdown thumb={thumb} />;
}
