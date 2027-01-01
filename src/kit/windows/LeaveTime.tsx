import { LeaveTime } from '../common/FuneralHall';

/** 발인 시각 거꾸로 잡기(Leave time)의 windows 예제. 동작은 common/FuneralHall.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <LeaveTime thumb={thumb} />;
}
