import { RideRequest } from '../common/Ride';

/** 차 부르기(Ride request)의 windows 예제. 동작은 common/Ride.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <RideRequest thumb={thumb} />;
}
