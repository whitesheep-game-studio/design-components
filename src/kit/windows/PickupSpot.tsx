import { PickupSpot } from '../common/Ride';

/** 탈 곳 정하기(Pickup spot)의 windows 예제. 동작은 common/Ride.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <PickupSpot thumb={thumb} />;
}
