import { CarCare } from '../common/Car';

/** 차 돌보기(Car care)의 windows 예제. 동작은 common/Car.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <CarCare thumb={thumb} />;
}
