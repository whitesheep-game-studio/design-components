import { LiftLoad } from '../common/Parking';

/** 기계식 주차 넣기(Lift load)의 windows 예제. 동작은 common/Parking.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <LiftLoad thumb={thumb} />;
}
