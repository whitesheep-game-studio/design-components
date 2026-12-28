import { CarCheckup } from '../common/Garage';

/** 차 점검표(Car checkup)의 windows 예제. 동작은 common/Garage.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <CarCheckup thumb={thumb} />;
}
