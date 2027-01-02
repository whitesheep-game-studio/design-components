import { CarLeap } from '../common/CarWash';

/** 차가 튀어 나감(Car leap)의 windows 예제. 동작은 common/CarWash.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <CarLeap thumb={thumb} />;
}
