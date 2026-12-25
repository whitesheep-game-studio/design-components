import { DriverArrival } from '../common/Ride';

/** 오는 차 보기(Driver arrival)의 windows 예제. 동작은 common/Ride.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <DriverArrival thumb={thumb} />;
}
