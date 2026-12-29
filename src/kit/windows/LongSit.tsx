import { LongSit } from '../common/PcRoom';

/** 오래 앉은 손님(Long sit)의 windows 예제. 동작은 common/PcRoom.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <LongSit thumb={thumb} />;
}
