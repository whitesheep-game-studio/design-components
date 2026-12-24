import { ParkingMap } from '../common/Car';

/** 주차 자리(Parking map)의 windows 예제. 동작은 common/Car.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ParkingMap thumb={thumb} />;
}
