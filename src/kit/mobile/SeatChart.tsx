import { SeatChart } from '../common/Classroom';

/** 자리 배치(Seat chart)의 mobile 예제. 동작은 common/Classroom.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SeatChart thumb={thumb} />;
}
