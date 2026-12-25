import { BikeUnlock } from '../common/Ride';

/** 공유 자전거 빌리기(Bike unlock)의 windows 예제. 동작은 common/Ride.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <BikeUnlock thumb={thumb} />;
}
