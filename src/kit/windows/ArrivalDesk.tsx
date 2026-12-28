import { ArrivalDesk } from '../common/Hotel';

/** 도착 손님 맞기(Arrival desk)의 windows 예제. 동작은 common/Hotel.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ArrivalDesk thumb={thumb} />;
}
