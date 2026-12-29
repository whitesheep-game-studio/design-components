import { TimeTopup } from '../common/PcRoom';

/** 시간 넣기(Time top-up)의 windows 예제. 동작은 common/PcRoom.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <TimeTopup thumb={thumb} />;
}
