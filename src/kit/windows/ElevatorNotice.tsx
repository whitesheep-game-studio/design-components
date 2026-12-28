import { ElevatorNotice } from '../common/Facility';

/** 승강기 멈춤 알리기(Elevator notice)의 windows 예제. 동작은 common/Facility.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ElevatorNotice thumb={thumb} />;
}
