import { MinorHours } from '../common/PcRoom';

/** 밤 10시 청소년(Minor hours)의 windows 예제. 동작은 common/PcRoom.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <MinorHours thumb={thumb} />;
}
