import { BikeReturn } from '../common/Ride';

/** 자전거 돌려주기(Bike return)의 windows 예제. 동작은 common/Ride.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <BikeReturn thumb={thumb} />;
}
