import { ParkingPay } from '../common/Car';

/** 주차 요금(Parking payment)의 windows 예제. 동작은 common/Car.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ParkingPay thumb={thumb} />;
}
