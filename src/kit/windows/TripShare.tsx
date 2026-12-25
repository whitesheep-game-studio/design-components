import { TripShare } from '../common/Ride';

/** 타는 중 알리기(Trip share)의 windows 예제. 동작은 common/Ride.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <TripShare thumb={thumb} />;
}
