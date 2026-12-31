import { WakeCheck } from '../common/SongRoom';

/** 잠든 손님 깨우기(Wake check)의 windows 예제. 동작은 common/SongRoom.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <WakeCheck thumb={thumb} />;
}
