import { CarStatus } from '../common/Car';

/** 내 차 상태(Car status)의 windows 예제. 동작은 common/Car.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <CarStatus thumb={thumb} />;
}
