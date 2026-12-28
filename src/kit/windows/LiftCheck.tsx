import { LiftCheck } from '../common/Garage';

/** 차 올리기 전 확인(Lift check)의 windows 예제. 동작은 common/Garage.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <LiftCheck thumb={thumb} />;
}
