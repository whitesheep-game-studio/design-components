import { CarIntake } from '../common/Garage';

/** 차 맡기기(Car intake)의 windows 예제. 동작은 common/Garage.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <CarIntake thumb={thumb} />;
}
